package com.wipro.talentnext.student.kafka;

import com.wipro.talentnext.student.config.KafkaTopicConfig;
import com.wipro.talentnext.student.event.StudentRegistrationEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
public class StudentEventProducer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventProducer.class);
    private final KafkaTemplate<String, StudentRegistrationEvent> kafkaTemplate;

    public StudentEventProducer(KafkaTemplate<String, StudentRegistrationEvent> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    // Exercise 3 & 4: Publish student registration event to 'student-events' topic
    public void sendStudentRegisteredEvent(StudentRegistrationEvent event) {
        String key = String.valueOf(event.getStudentId());
        log.info("[Kafka Producer] Publishing event to topic '{}': studentId={}, name={}, dept={}",
                KafkaTopicConfig.STUDENT_EVENTS_TOPIC,
                event.getStudentId(),
                event.getStudentName(),
                event.getDepartment());

        kafkaTemplate.send(KafkaTopicConfig.STUDENT_EVENTS_TOPIC, key, event);
    }
}
