package com.wipro.talentnext.marks.kafka;

import com.wipro.talentnext.marks.entity.Marks;
import com.wipro.talentnext.marks.event.StudentRegistrationEvent;
import com.wipro.talentnext.marks.repository.MarksRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);
    private final MarksRepository marksRepository;

    public StudentEventConsumer(MarksRepository marksRepository) {
        this.marksRepository = marksRepository;
    }

    @KafkaListener(topics = "student-events", groupId = "mini-marks-group")
    public void onStudentRegistered(StudentRegistrationEvent event) {
        log.info("[Kafka Consumer] Received STUDENT_REGISTERED for studentId={}, name={}",
                event.getStudentId(), event.getStudentName());
        marksRepository.save(new Marks(null, event.getStudentId(), 0L, 0.0, "PENDING"));
    }
}
