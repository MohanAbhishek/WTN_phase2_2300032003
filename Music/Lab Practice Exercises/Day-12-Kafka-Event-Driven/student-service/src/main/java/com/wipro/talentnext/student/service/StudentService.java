package com.wipro.talentnext.student.service;

import com.wipro.talentnext.student.event.StudentRegistrationEvent;
import com.wipro.talentnext.student.kafka.StudentEventProducer;
import com.wipro.talentnext.student.model.Student;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class StudentService {

    private final Map<Long, Student> studentStore = new ConcurrentHashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(1);
    private final StudentEventProducer eventProducer;

    public StudentService(StudentEventProducer eventProducer) {
        this.eventProducer = eventProducer;
    }

    public Student registerStudent(Student student) {
        Long id = idGenerator.getAndIncrement();
        student.setStudentId(id);
        studentStore.put(id, student);

        // Publish Kafka event asynchronously to student-events topic
        StudentRegistrationEvent event = new StudentRegistrationEvent(
                student.getStudentId(),
                student.getStudentName(),
                student.getDepartment(),
                student.getEmail()
        );
        eventProducer.sendStudentRegisteredEvent(event);

        return student;
    }

    public List<Student> getAllStudents() {
        return new ArrayList<>(studentStore.values());
    }
}
