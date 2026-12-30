package com.eventplatform.organizer.repository;

import com.eventplatform.organizer.model.OrganizerProfile;
import com.eventplatform.organizer.model.VerificationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrganizerProfileRepository extends JpaRepository<OrganizerProfile, Long> {
    Optional<OrganizerProfile> findByUserId(Long userId);
    boolean existsByUserId(Long userId);
    List<OrganizerProfile> findByVerificationStatus(VerificationStatus status);
}
