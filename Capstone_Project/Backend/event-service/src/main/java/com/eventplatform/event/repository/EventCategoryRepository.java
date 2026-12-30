package com.eventplatform.event.repository;

import com.eventplatform.event.model.EventCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EventCategoryRepository extends JpaRepository<EventCategory, Long> {
    Optional<EventCategory> findByNameIgnoreCase(String name);
    Optional<EventCategory> findBySlugIgnoreCase(String slug);
    List<EventCategory> findByActiveTrue();
    boolean existsByNameIgnoreCase(String name);
}
