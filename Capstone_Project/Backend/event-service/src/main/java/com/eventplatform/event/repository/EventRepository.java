package com.eventplatform.event.repository;

import com.eventplatform.event.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EventRepository extends JpaRepository<Event, Long>, JpaSpecificationExecutor<Event> {

    List<Event> findByOrganizerUserIdOrderByCreatedAtDesc(Long organizerUserId);

    @Modifying
    @Query("UPDATE Event e SET e.availableSeats = e.availableSeats - :quantity WHERE e.id = :eventId AND e.status = com.eventplatform.event.model.EventStatus.PUBLISHED AND e.availableSeats >= :quantity")
    int reserveSeats(@Param("eventId") Long eventId, @Param("quantity") Integer quantity);

    @Modifying
    @Query("UPDATE Event e SET e.availableSeats = e.availableSeats + :quantity WHERE e.id = :eventId AND (e.availableSeats + :quantity) <= e.totalCapacity")
    int releaseSeats(@Param("eventId") Long eventId, @Param("quantity") Integer quantity);
}
