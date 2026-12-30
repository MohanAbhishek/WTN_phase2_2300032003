package com.wipro.talentnext.marks.kafka;

import com.wipro.talentnext.marks.event.StudentRegistrationEvent;
import com.wipro.talentnext.marks.service.MarksService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);
    private final MarksService marksService;

    public StudentEventConsumer(MarksService marksService) {
        this.marksService = marksService;
    }

    // Exercise 5, 6 & 7: Consume and display student registration event, then initialize MarksRecord
    @KafkaListener(topics = "student-events", groupId = "marks-service-group")
    public void consumeStudentRegistrationEvent(StudentRegistrationEvent event) {
        log.info("============================================================");
        log.info("[Kafka Consumer - Marks Service] Received Student Registration Event:");
        log.info("  {}", event);
        log.info("============================================================");

        marksService.handleStudentRegisteredEvent(event);
    }
}
