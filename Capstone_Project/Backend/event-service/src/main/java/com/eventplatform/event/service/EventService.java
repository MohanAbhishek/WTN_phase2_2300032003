package com.eventplatform.event.service;

import com.eventplatform.event.client.OrganizerServiceClient;
import com.eventplatform.event.dto.*;
import com.eventplatform.event.exception.CategoryNotFoundException;
import com.eventplatform.event.exception.EventNotFoundException;
import com.eventplatform.event.exception.ForbiddenException;
import com.eventplatform.event.exception.InsufficientSeatsException;
import com.eventplatform.event.model.Event;
import com.eventplatform.event.model.EventCategory;
import com.eventplatform.event.model.EventStatus;
import com.eventplatform.event.repository.EventCategoryRepository;
import com.eventplatform.event.repository.EventRepository;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class EventService {

    private final EventRepository eventRepository;
    private final EventCategoryRepository categoryRepository;
    private final OrganizerServiceClient organizerServiceClient;

    @Transactional
    public EventResponse createEvent(Long organizerUserId, EventRequest request) {
        // Fetch organizer profile
        OrganizerSummaryDto organizerProfile = null;
        try {
            ApiResponse<OrganizerSummaryDto> response = organizerServiceClient.getProfileByUserId(organizerUserId);
            if (response != null && response.isSuccess()) {
                organizerProfile = response.getData();
            }
        } catch (Exception e) {
            log.warn("Failed to fetch organizer profile for user ID {}: {}", organizerUserId, e.getMessage());
        }

        if (organizerProfile == null) {
            throw new ForbiddenException("Organizer profile not found. Please create an organizer profile before publishing events.");
        }

        EventCategory category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new CategoryNotFoundException("Category not found with id: " + request.getCategoryId()));

        Event event = Event.builder()
                .organizerUserId(organizerUserId)
                .organizerProfileId(organizerProfile.getId())
                .organizerName(organizerProfile.getBusinessName() != null ? organizerProfile.getBusinessName() : organizerProfile.getContactName())
                .category(category)
                .title(request.getTitle())
                .description(request.getDescription())
                .venueName(request.getVenueName())
                .venueAddress(request.getVenueAddress())
                .city(request.getCity())
                .startTime(request.getStartTime())
                .endTime(request.getEndTime())
                .ticketPrice(request.getTicketPrice())
                .totalCapacity(request.getTotalCapacity())
                .availableSeats(request.getTotalCapacity())
                .bannerUrl(request.getBannerUrl())
                .status(request.getStatus() != null ? request.getStatus() : EventStatus.PUBLISHED)
                .build();

        Event saved = eventRepository.save(event);
        log.info("Created event ID {} titled '{}' for organizer ID {}", saved.getId(), saved.getTitle(), organizerUserId);
        return EventResponse.fromEntity(saved);
    }

    @Transactional
    public EventResponse updateEvent(Long organizerUserId, Long eventId, EventRequest request, String role) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new EventNotFoundException("Event not found with id: " + eventId));

        boolean isAdmin = "ROLE_ADMIN".equals(role);
        if (!isAdmin && !event.getOrganizerUserId().equals(organizerUserId)) {
            throw new ForbiddenException("You do not have permission to update this event");
        }

        if (request.getCategoryId() != null && !request.getCategoryId().equals(event.getCategory().getId())) {
            EventCategory category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new CategoryNotFoundException("Category not found with id: " + request.getCategoryId()));
            event.setCategory(category);
        }

        if (request.getTitle() != null) event.setTitle(request.getTitle());
        if (request.getDescription() != null) event.setDescription(request.getDescription());
        if (request.getVenueName() != null) event.setVenueName(request.getVenueName());
        if (request.getVenueAddress() != null) event.setVenueAddress(request.getVenueAddress());
        if (request.getCity() != null) event.setCity(request.getCity());
        if (request.getStartTime() != null) event.setStartTime(request.getStartTime());
        if (request.getEndTime() != null) event.setEndTime(request.getEndTime());
        if (request.getTicketPrice() != null) event.setTicketPrice(request.getTicketPrice());
        if (request.getTotalCapacity() != null) {
            int diff = request.getTotalCapacity() - event.getTotalCapacity();
            event.setTotalCapacity(request.getTotalCapacity());
            event.setAvailableSeats(Math.max(0, event.getAvailableSeats() + diff));
        }
        if (request.getBannerUrl() != null) event.setBannerUrl(request.getBannerUrl());
        if (request.getStatus() != null) event.setStatus(request.getStatus());

        Event updated = eventRepository.save(event);
        return EventResponse.fromEntity(updated);
    }

    @Transactional
    public EventResponse updateEventStatus(Long organizerUserId, Long eventId, EventStatus status, String role) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new EventNotFoundException("Event not found with id: " + eventId));
        boolean isAdmin = "ROLE_ADMIN".equals(role);
        if (!isAdmin && !event.getOrganizerUserId().equals(organizerUserId)) {
            throw new ForbiddenException("You do not have permission to update this event status");
        }
        event.setStatus(status);
        Event updated = eventRepository.save(event);
        return EventResponse.fromEntity(updated);
    }

    @Transactional(readOnly = true)
    public EventResponse getEventById(Long id) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new EventNotFoundException("Event not found with id: " + id));
        return EventResponse.fromEntity(event);
    }

    @Transactional(readOnly = true)
    public PagedResponse<EventResponse> searchEvents(
            String search, Long categoryId, String city, BigDecimal maxPrice,
            EventStatus status, LocalDateTime upcomingFrom, Pageable pageable) {

        Specification<Event> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (status != null) {
                predicates.add(cb.equal(root.get("status"), status));
            } else {
                predicates.add(cb.equal(root.get("status"), EventStatus.PUBLISHED));
            }

            if (categoryId != null) {
                predicates.add(cb.equal(root.get("category").get("id"), categoryId));
            }

            if (city != null && !city.isBlank()) {
                predicates.add(cb.like(cb.lower(root.get("city")), "%" + city.toLowerCase().trim() + "%"));
            }

            if (maxPrice != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("ticketPrice"), maxPrice));
            }

            if (upcomingFrom != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("startTime"), upcomingFrom));
            }

            if (search != null && !search.isBlank()) {
                String searchPattern = "%" + search.toLowerCase().trim() + "%";
                Predicate titleMatch = cb.like(cb.lower(root.get("title")), searchPattern);
                Predicate descMatch = cb.like(cb.lower(root.get("description")), searchPattern);
                Predicate venueMatch = cb.like(cb.lower(root.get("venueName")), searchPattern);
                Predicate cityMatch = cb.like(cb.lower(root.get("city")), searchPattern);
                predicates.add(cb.or(titleMatch, descMatch, venueMatch, cityMatch));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        Page<Event> page = eventRepository.findAll(spec, pageable);
        Page<EventResponse> responsePage = page.map(EventResponse::fromEntity);
        return PagedResponse.from(responsePage);
    }

    @Transactional(readOnly = true)
    public List<EventResponse> getEventsByOrganizer(Long organizerUserId) {
        return eventRepository.findByOrganizerUserIdOrderByCreatedAtDesc(organizerUserId)
                .stream()
                .map(EventResponse::fromEntity)
                .toList();
    }

    @Transactional
    public boolean reserveSeats(Long eventId, int quantity) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new EventNotFoundException("Event not found with id: " + eventId));

        if (event.getStatus() != EventStatus.PUBLISHED) {
            throw new InsufficientSeatsException("Event is not published for bookings");
        }

        if (event.getAvailableSeats() < quantity) {
            throw new InsufficientSeatsException("Not enough seats available. Requested: " + quantity + ", Available: " + event.getAvailableSeats());
        }

        int updatedRows = eventRepository.reserveSeats(eventId, quantity);
        if (updatedRows == 0) {
            throw new InsufficientSeatsException("Failed to reserve seats due to concurrent modification or insufficient capacity.");
        }
        return true;
    }

    @Transactional
    public boolean releaseSeats(Long eventId, int quantity) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new EventNotFoundException("Event not found with id: " + eventId));

        int updatedRows = eventRepository.releaseSeats(eventId, quantity);
        if (updatedRows == 0) {
            log.warn("Failed to release {} seats for event ID {} (exceeds total capacity)", quantity, eventId);
        }
        return true;
    }

    @Transactional
    public void deleteEvent(Long organizerUserId, Long eventId, String role) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new EventNotFoundException("Event not found with id: " + eventId));

        boolean isAdmin = "ROLE_ADMIN".equals(role);
        if (!isAdmin && !event.getOrganizerUserId().equals(organizerUserId)) {
            throw new ForbiddenException("You do not have permission to delete this event");
        }

        eventRepository.delete(event);
        log.info("Deleted event ID {} by user ID {} (role: {})", eventId, organizerUserId, role);
    }
}
