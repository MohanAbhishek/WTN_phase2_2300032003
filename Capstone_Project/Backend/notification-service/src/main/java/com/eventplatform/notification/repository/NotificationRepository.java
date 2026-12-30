package com.eventplatform.notification.repository;

import com.eventplatform.notification.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByUserIdOrderBySentAtDesc(Long userId);
    List<Notification> findByUserIdAndReadFlagFalseOrderBySentAtDesc(Long userId);
    long countByUserIdAndReadFlagFalse(Long userId);
    List<Notification> findByEventIdOrderBySentAtDesc(Long eventId);
}
