package com.eventplatform.ticket.repository;

import com.eventplatform.ticket.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    Optional<Booking> findByBookingReference(String bookingReference);
    List<Booking> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Booking> findByEventIdOrderByCreatedAtDesc(Long eventId);
    List<Booking> findByOrganizerUserIdOrderByCreatedAtDesc(Long organizerUserId);
}
