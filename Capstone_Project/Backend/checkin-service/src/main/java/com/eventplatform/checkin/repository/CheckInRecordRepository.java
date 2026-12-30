package com.eventplatform.checkin.repository;

import com.eventplatform.checkin.model.CheckInRecord;
import com.eventplatform.checkin.model.CheckInStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CheckInRecordRepository extends JpaRepository<CheckInRecord, Long> {
    List<CheckInRecord> findByEventIdOrderByCheckedInAtDesc(Long eventId);
    List<CheckInRecord> findByEventIdAndStatusOrderByCheckedInAtDesc(Long eventId, CheckInStatus status);
    List<CheckInRecord> findFirst20ByEventIdOrderByCheckedInAtDesc(Long eventId);
    CheckInRecord findFirstByTicketCodeAndStatusOrderByCheckedInAtDesc(String ticketCode, CheckInStatus status);
    long countByEventIdAndStatus(Long eventId, CheckInStatus status);
}
