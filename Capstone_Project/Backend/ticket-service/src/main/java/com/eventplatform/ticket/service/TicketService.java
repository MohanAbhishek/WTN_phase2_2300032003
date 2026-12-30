package com.eventplatform.ticket.service;

import com.eventplatform.ticket.client.AuthServiceClient;
import com.eventplatform.ticket.client.EventServiceClient;
import com.eventplatform.ticket.client.NotificationServiceClient;
import com.eventplatform.ticket.client.PaymentServiceClient;
import com.eventplatform.ticket.dto.*;
import com.eventplatform.ticket.exception.*;
import com.eventplatform.ticket.model.*;
import com.eventplatform.ticket.repository.BookingRepository;
import com.eventplatform.ticket.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class TicketService {

    private final BookingRepository bookingRepository;
    private final TicketRepository ticketRepository;
    private final EventServiceClient eventServiceClient;
    private final AuthServiceClient authServiceClient;
    private final PaymentServiceClient paymentServiceClient;
    private final NotificationServiceClient notificationServiceClient;
    private final QrCodeService qrCodeService;

    @Transactional
    public BookingResponse bookEvent(Long userId, String userEmail, String userName, BookEventRequest request) {
        // 1. Fetch event details
        ApiResponse<EventResponse> eventResp = eventServiceClient.getEventById(request.getEventId());
        if (eventResp == null || !eventResp.isSuccess() || eventResp.getData() == null) {
            throw new BookingNotFoundException("Event not found with id: " + request.getEventId());
        }
        EventResponse event = eventResp.getData();

        if (!"PUBLISHED".equalsIgnoreCase(event.getStatus())) {
            throw new InsufficientSeatsException("Event is not published for booking. Current status: " + event.getStatus());
        }

        // 2. Atomically reserve seats
        try {
            ApiResponse<Boolean> reserveResp = eventServiceClient.reserveSeats(
                    request.getEventId(), new SeatReserveRequest(request.getQuantity()));
            if (reserveResp == null || !reserveResp.isSuccess() || Boolean.FALSE.equals(reserveResp.getData())) {
                throw new InsufficientSeatsException("Failed to reserve seats for event id: " + request.getEventId());
            }
        } catch (Exception e) {
            throw new InsufficientSeatsException("Insufficient available seats for event id: " + request.getEventId());
        }

        // 3. Fetch user details (fallback to headers if auth service fails)
        String attendeeName = userName != null ? userName : "Attendee";
        String attendeeEmail = userEmail != null ? userEmail : "user@example.com";
        try {
            ApiResponse<UserSummaryDto> userResp = authServiceClient.getUserById(userId);
            if (userResp != null && userResp.isSuccess() && userResp.getData() != null) {
                UserSummaryDto user = userResp.getData();
                if (user.getFullName() != null) attendeeName = user.getFullName();
                if (user.getEmail() != null) attendeeEmail = user.getEmail();
            }
        } catch (Exception e) {
            log.warn("Could not fetch user details from auth-service for userId {}: {}", userId, e.getMessage());
        }

        // 4. Calculate pricing
        BigDecimal unitPrice = event.getTicketPrice() != null ? event.getTicketPrice() : BigDecimal.ZERO;
        BigDecimal totalAmount = unitPrice.multiply(BigDecimal.valueOf(request.getQuantity()));

        String bookingReference = generateBookingReference();

        boolean isFree = totalAmount.compareTo(BigDecimal.ZERO) == 0;
        BookingStatus bookingStatus = isFree ? BookingStatus.CONFIRMED : BookingStatus.PENDING_PAYMENT;

        Booking booking = Booking.builder()
                .bookingReference(bookingReference)
                .eventId(event.getId())
                .eventTitle(event.getTitle())
                .eventStartTime(event.getStartTime())
                .venueName(event.getVenueName())
                .organizerUserId(event.getOrganizerUserId())
                .userId(userId)
                .attendeeName(attendeeName)
                .attendeeEmail(attendeeEmail)
                .quantity(request.getQuantity())
                .unitPrice(unitPrice)
                .totalAmount(totalAmount)
                .status(bookingStatus)
                .build();

        Booking savedBooking = bookingRepository.save(booking);

        // 5. If free, generate tickets immediately and notify
        if (isFree) {
            List<Ticket> tickets = generateTicketsForBooking(savedBooking);
            savedBooking.setTickets(tickets);

            sendNotificationAsync(
                    userId, attendeeEmail, attendeeName, event.getId(), bookingReference,
                    "BOOKING_CONFIRMED",
                    "Booking Confirmed: " + event.getTitle(),
                    String.format("Hello %s, your free booking %s for '%s' is confirmed. Quantity: %d. Ticket codes generated.",
                            attendeeName, bookingReference, event.getTitle(), request.getQuantity())
            );
        }

        return BookingResponse.fromEntity(savedBooking);
    }

    @Transactional
    public BookingResponse payBooking(Long bookingId, Long userId, String userRole, PayBookingRequest request) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new BookingNotFoundException("Booking not found with id: " + bookingId));

        boolean isAdmin = "ROLE_ADMIN".equals(userRole);
        boolean isOwner = booking.getUserId().equals(userId);
        if (!isAdmin && !isOwner) {
            throw new ForbiddenException("You do not own this booking");
        }

        if (booking.getStatus() != BookingStatus.PENDING_PAYMENT) {
            throw new PaymentConflictException("Booking is not pending payment. Current status: " + booking.getStatus());
        }

        ProcessPaymentRequest paymentRequest = ProcessPaymentRequest.builder()
                .bookingId(booking.getId())
                .bookingReference(booking.getBookingReference())
                .userId(booking.getUserId())
                .eventId(booking.getEventId())
                .amount(booking.getTotalAmount())
                .paymentMethod(request.getPaymentMethod())
                .paymentDetails(request.getPaymentDetails())
                .simulateFailure(request.getSimulateFailure())
                .build();

        try {
            ApiResponse<PaymentResponse> paymentResp = paymentServiceClient.processPayment(paymentRequest);
            if (paymentResp == null || !paymentResp.isSuccess() || paymentResp.getData() == null) {
                handlePaymentFailure(booking);
                throw new PaymentRequiredException("Payment processing failed");
            }

            PaymentResponse payment = paymentResp.getData();
            if (payment.getStatus() == PaymentStatus.SUCCESS) {
                booking.setStatus(BookingStatus.CONFIRMED);
                booking.setPaymentId(payment.getId());
                booking.setTransactionId(payment.getTransactionId());

                List<Ticket> tickets = generateTicketsForBooking(booking);
                booking.setTickets(tickets);

                Booking saved = bookingRepository.save(booking);

                sendNotificationAsync(
                        booking.getUserId(), booking.getAttendeeEmail(), booking.getAttendeeName(),
                        booking.getEventId(), booking.getBookingReference(),
                        "BOOKING_CONFIRMED",
                        "Payment & Booking Confirmed: " + booking.getEventTitle(),
                        String.format("Hello %s, your payment was successful and booking %s for '%s' is confirmed. Quantity: %d.",
                                booking.getAttendeeName(), booking.getBookingReference(), booking.getEventTitle(), booking.getQuantity())
                );

                return BookingResponse.fromEntity(saved);
            } else {
                handlePaymentFailure(booking);
                throw new PaymentRequiredException("Payment failed: " + payment.getFailureReason());
            }
        } catch (Exception e) {
            handlePaymentFailure(booking);
            if (e instanceof PaymentRequiredException) {
                throw (PaymentRequiredException) e;
            }
            throw new PaymentRequiredException("Payment processing error: " + e.getMessage());
        }
    }

    @Transactional
    public BookingResponse cancelBooking(Long bookingId, Long userId, String userRole) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new BookingNotFoundException("Booking not found with id: " + bookingId));

        boolean isAdmin = "ROLE_ADMIN".equals(userRole);
        boolean isOwner = booking.getUserId().equals(userId);
        if (!isAdmin && !isOwner) {
            throw new ForbiddenException("You do not have permission to cancel this booking");
        }

        // Check if any ticket is USED
        boolean hasUsedTickets = booking.getTickets().stream()
                .anyMatch(t -> Boolean.TRUE.equals(t.getCheckedIn()) || t.getStatus() == TicketStatus.USED);
        if (hasUsedTickets) {
            throw new PaymentConflictException("Cannot cancel booking because one or more tickets have already been checked in/used");
        }

        if (booking.getStatus() == BookingStatus.CANCELLED) {
            return BookingResponse.fromEntity(booking);
        }

        // Refund payment if paid
        if (booking.getPaymentId() != null) {
            try {
                paymentServiceClient.refundPayment(booking.getPaymentId());
            } catch (Exception e) {
                log.warn("Failed to refund payment {} for booking {}: {}", booking.getPaymentId(), bookingId, e.getMessage());
            }
        }

        // Release seats
        try {
            eventServiceClient.releaseSeats(booking.getEventId(), new SeatReleaseRequest(booking.getQuantity()));
        } catch (Exception e) {
            log.error("Failed to release seats for event {} during booking cancellation {}: {}", booking.getEventId(), bookingId, e.getMessage());
        }

        booking.setStatus(BookingStatus.CANCELLED);
        for (Ticket ticket : booking.getTickets()) {
            ticket.setStatus(TicketStatus.CANCELLED);
        }

        Booking saved = bookingRepository.save(booking);

        sendNotificationAsync(
                booking.getUserId(), booking.getAttendeeEmail(), booking.getAttendeeName(),
                booking.getEventId(), booking.getBookingReference(),
                "BOOKING_CANCELLED",
                "Booking Cancelled & Refunded: " + booking.getBookingReference(),
                String.format("Hello %s, your booking %s for '%s' has been cancelled and refund initiated.",
                        booking.getAttendeeName(), booking.getBookingReference(), booking.getEventTitle())
        );

        return BookingResponse.fromEntity(saved);
    }

    public List<BookingResponse> getMyBookings(Long userId) {
        return bookingRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(BookingResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public TicketResponse getTicketByCode(String ticketCode, Long userId, String userRole) {
        Ticket ticket = ticketRepository.findByTicketCode(ticketCode)
                .orElseThrow(() -> new TicketNotFoundException("Ticket not found with code: " + ticketCode));

        boolean isAdmin = "ROLE_ADMIN".equals(userRole);
        boolean isOwner = ticket.getUserId().equals(userId);
        boolean isOrganizer = false;
        try {
            ApiResponse<EventResponse> eventResp = eventServiceClient.getEventById(ticket.getEventId());
            if (eventResp != null && eventResp.isSuccess() && eventResp.getData() != null) {
                if (eventResp.getData().getOrganizerUserId().equals(userId)) {
                    isOrganizer = true;
                }
            }
        } catch (Exception ignored) {}

        if (!isAdmin && !isOwner && !isOrganizer) {
            throw new ForbiddenException("You do not have permission to view this ticket");
        }

        return TicketResponse.fromEntity(ticket);
    }

    public byte[] getTicketQrPng(String ticketCode, Long userId, String userRole) {
        Ticket ticket = ticketRepository.findByTicketCode(ticketCode)
                .orElseThrow(() -> new TicketNotFoundException("Ticket not found with code: " + ticketCode));

        boolean isAdmin = "ROLE_ADMIN".equals(userRole);
        boolean isOwner = ticket.getUserId().equals(userId);
        boolean isOrganizer = false;
        try {
            ApiResponse<EventResponse> eventResp = eventServiceClient.getEventById(ticket.getEventId());
            if (eventResp != null && eventResp.isSuccess() && eventResp.getData() != null) {
                if (eventResp.getData().getOrganizerUserId().equals(userId)) {
                    isOrganizer = true;
                }
            }
        } catch (Exception ignored) {}

        if (!isAdmin && !isOwner && !isOrganizer) {
            throw new ForbiddenException("You do not have permission to download this QR code");
        }

        return qrCodeService.generateQrPngBytes(ticket.getQrPayload());
    }

    public List<BookingResponse> getEventBookings(Long eventId, Long userId, String userRole) {
        boolean isAdmin = "ROLE_ADMIN".equals(userRole);
        boolean isOrganizer = "ROLE_ORGANIZER".equals(userRole);
        if (!isAdmin && !isOrganizer) {
            throw new ForbiddenException("Organizer or Admin role required");
        }

        if (isOrganizer && !isAdmin) {
            try {
                ApiResponse<EventResponse> eventResp = eventServiceClient.getEventById(eventId);
                if (eventResp == null || !eventResp.isSuccess() || eventResp.getData() == null ||
                        !eventResp.getData().getOrganizerUserId().equals(userId)) {
                    throw new ForbiddenException("You do not own this event");
                }
            } catch (ForbiddenException fe) {
                throw fe;
            } catch (Exception e) {
                throw new ForbiddenException("Could not verify event ownership");
            }
        }

        return bookingRepository.findByEventIdOrderByCreatedAtDesc(eventId).stream()
                .map(BookingResponse::fromEntity)
                .collect(Collectors.toList());
    }

    // Inter-service check-in methods
    public TicketValidationDto validateTicket(String ticketCode) {
        Ticket ticket = ticketRepository.findByTicketCode(ticketCode)
                .orElseThrow(() -> new TicketNotFoundException("Ticket not found with code: " + ticketCode));
        return TicketValidationDto.fromEntity(ticket);
    }

    @Transactional
    public TicketValidationDto markCheckedIn(String ticketCode) {
        Ticket ticket = ticketRepository.findByTicketCode(ticketCode)
                .orElseThrow(() -> new TicketNotFoundException("Ticket not found with code: " + ticketCode));

        if (ticket.getStatus() != TicketStatus.VALID || Boolean.TRUE.equals(ticket.getCheckedIn())) {
            throw new PaymentConflictException("Ticket is already used, checked in, or invalid. Status: " + ticket.getStatus() + ", CheckedIn: " + ticket.getCheckedIn());
        }

        ticket.setCheckedIn(true);
        ticket.setCheckedInAt(LocalDateTime.now());
        ticket.setStatus(TicketStatus.USED);

        Ticket saved = ticketRepository.save(ticket);
        return TicketValidationDto.fromEntity(saved);
    }

    private List<Ticket> generateTicketsForBooking(Booking booking) {
        List<Ticket> tickets = new ArrayList<>();
        for (int i = 0; i < booking.getQuantity(); i++) {
            String uuidPart = UUID.randomUUID().toString().replace("-", "").substring(0, 8).toUpperCase();
            String ticketCode = "TKT-" + booking.getEventId() + "-" + uuidPart;
            String qrPayload = String.format("{\"ticketCode\":\"%s\",\"bookingReference\":\"%s\",\"eventId\":%d,\"userId\":%d}",
                    ticketCode, booking.getBookingReference(), booking.getEventId(), booking.getUserId());

            String qrCodeBase64 = qrCodeService.generateQrBase64(qrPayload);

            Ticket ticket = Ticket.builder()
                    .booking(booking)
                    .ticketCode(ticketCode)
                    .eventId(booking.getEventId())
                    .userId(booking.getUserId())
                    .attendeeName(booking.getAttendeeName())
                    .attendeeEmail(booking.getAttendeeEmail())
                    .qrPayload(qrPayload)
                    .qrCodeBase64(qrCodeBase64)
                    .status(TicketStatus.VALID)
                    .checkedIn(false)
                    .build();

            tickets.add(ticketRepository.save(ticket));
        }
        return tickets;
    }

    private void handlePaymentFailure(Booking booking) {
        booking.setStatus(BookingStatus.PAYMENT_FAILED);
        bookingRepository.save(booking);
        try {
            eventServiceClient.releaseSeats(booking.getEventId(), new SeatReleaseRequest(booking.getQuantity()));
        } catch (Exception e) {
            log.error("Failed to release seats after payment failure for booking {}: {}", booking.getId(), e.getMessage());
        }

        sendNotificationAsync(
                booking.getUserId(), booking.getAttendeeEmail(), booking.getAttendeeName(),
                booking.getEventId(), booking.getBookingReference(),
                "PAYMENT_FAILED",
                "Payment Failed for Booking: " + booking.getBookingReference(),
                String.format("Hello %s, payment for booking %s on event '%s' failed. Seats have been released.",
                        booking.getAttendeeName(), booking.getBookingReference(), booking.getEventTitle())
        );
    }

    private void sendNotificationAsync(Long userId, String email, String name, Long eventId, String referenceCode, String type, String subject, String message) {
        try {
            SendNotificationRequest req = SendNotificationRequest.builder()
                    .userId(userId)
                    .recipientEmail(email)
                    .recipientName(name)
                    .eventId(eventId)
                    .referenceCode(referenceCode)
                    .type(type)
                    .channel("EMAIL")
                    .subject(subject)
                    .message(message)
                    .build();
            notificationServiceClient.sendNotification(req);
        } catch (Exception ex) {
            log.warn("Failed to dispatch notification of type {} for reference {}: {}", type, referenceCode, ex.getMessage());
        }
    }

    private String generateBookingReference() {
        String uuidPart = UUID.randomUUID().toString().replace("-", "").substring(0, 8).toUpperCase();
        return "BK-" + uuidPart;
    }
}
