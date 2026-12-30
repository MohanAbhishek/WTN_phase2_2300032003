package com.wipro.talentnext.student.kafka;

import com.wipro.talentnext.student.config.KafkaTopicConfig;
import com.wipro.talentnext.student.dto.StudentRegistrationEvent;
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

    public void publishStudentRegistered(StudentRegistrationEvent event) {
        try {
            kafkaTemplate.send(KafkaTopicConfig.STUDENT_EVENTS_TOPIC, String.valueOf(event.getStudentId()), event);
            log.info("[Kafka] Published STUDENT_REGISTERED for studentId={}", event.getStudentId());
        } catch (Exception ex) {
            log.warn("[Kafka] Could not publish event (broker may be offline): {}", ex.getMessage());
        }
    }
}
