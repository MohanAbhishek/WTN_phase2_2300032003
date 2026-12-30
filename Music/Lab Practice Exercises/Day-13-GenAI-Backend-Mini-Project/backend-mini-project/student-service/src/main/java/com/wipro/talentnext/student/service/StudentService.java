package com.wipro.talentnext.student.service;

import com.wipro.talentnext.student.client.CourseServiceClient;
import com.wipro.talentnext.student.dto.CourseDTO;
import com.wipro.talentnext.student.dto.StudentCoursesResponse;
import com.wipro.talentnext.student.dto.StudentRegistrationEvent;
import com.wipro.talentnext.student.entity.Student;
import com.wipro.talentnext.student.kafka.StudentEventProducer;
import com.wipro.talentnext.student.repository.StudentRepository;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final CourseServiceClient courseServiceClient;
    private final StudentEventProducer eventProducer;

    public StudentService(StudentRepository studentRepository,
                          CourseServiceClient courseServiceClient,
                          StudentEventProducer eventProducer) {
        this.studentRepository = studentRepository;
        this.courseServiceClient = courseServiceClient;
        this.eventProducer = eventProducer;
    }

    public Student registerStudent(Student student) {
        Student saved = studentRepository.save(student);
        eventProducer.publishStudentRegistered(new StudentRegistrationEvent(
                saved.getStudentId(), saved.getStudentName(), saved.getDepartment(), saved.getEmail()
        ));
        return saved;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    public boolean deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            return false;
        }
        studentRepository.deleteById(id);
        return true;
    }

    @CircuitBreaker(name = "courseServiceCB", fallbackMethod = "courseServiceFallback")
    public StudentCoursesResponse getStudentWithCourses(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new IllegalArgumentException("Student not found with ID: " + studentId));
        List<CourseDTO> courses = courseServiceClient.getCoursesByDepartment(student.getDepartment());
        return new StudentCoursesResponse(student, courses, false, "Fetched live courses from Course Service.");
    }

    public StudentCoursesResponse courseServiceFallback(Long studentId, Throwable ex) {
        Student student = studentRepository.findById(studentId).orElse(null);
        return new StudentCoursesResponse(
                student,
                Collections.emptyList(),
                true,
                "Course Service unavailable. Returning fallback response (" + ex.getClass().getSimpleName() + ")."
        );
    }
}
