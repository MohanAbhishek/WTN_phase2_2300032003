package com.wipro.talentnext.marks.service;

import com.wipro.talentnext.marks.event.StudentRegistrationEvent;
import com.wipro.talentnext.marks.model.MarksRecord;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class MarksService {

    private final Map<Long, MarksRecord> marksStore = new ConcurrentHashMap<>();
    private final List<StudentRegistrationEvent> receivedEvents = Collections.synchronizedList(new ArrayList<>());

    // Called automatically by StudentEventConsumer when a Kafka event arrives
    public void handleStudentRegisteredEvent(StudentRegistrationEvent event) {
        receivedEvents.add(event);
        marksStore.put(
                event.getStudentId(),
                new MarksRecord(
                        event.getStudentId(),
                        event.getStudentName(),
                        event.getDepartment(),
                        0.0,
                        "PENDING_EXAM"
                )
        );
    }

    public List<MarksRecord> getAllMarksRecords() {
        return new ArrayList<>(marksStore.values());
    }

    public List<StudentRegistrationEvent> getReceivedEvents() {
        return new ArrayList<>(receivedEvents);
    }

    public Optional<MarksRecord> updateScore(Long studentId, Double score) {
        MarksRecord record = marksStore.get(studentId);
        if (record == null) {
            return Optional.empty();
        }
        record.setScore(score);
        record.setStatus(score >= 40.0 ? "PASS" : "FAIL");
        return Optional.of(record);
    }
}
