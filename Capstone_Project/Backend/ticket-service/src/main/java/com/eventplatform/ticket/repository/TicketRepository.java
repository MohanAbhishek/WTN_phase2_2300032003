package com.eventplatform.ticket.repository;

import com.eventplatform.ticket.model.Ticket;
import com.eventplatform.ticket.model.TicketStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, Long> {
    Optional<Ticket> findByTicketCode(String ticketCode);
    List<Ticket> findByBookingId(Long bookingId);
    List<Ticket> findByUserIdOrderByIssuedAtDesc(Long userId);
    List<Ticket> findByEventIdOrderByIssuedAtDesc(Long eventId);
    long countByEventIdAndStatus(Long eventId, TicketStatus status);
    long countByEventIdAndCheckedInTrue(Long eventId);
}
