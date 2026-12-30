package com.wipro.talentnext.student.service;

import com.wipro.talentnext.student.model.CourseDTO;
import com.wipro.talentnext.student.model.Student;
import com.wipro.talentnext.student.model.StudentCoursesResponse;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Arrays;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class StudentService {

    private static final Logger log = LoggerFactory.getLogger(StudentService.class);
    public static final String COURSE_SERVICE_CB = "courseServiceCB";

    private final RestTemplate restTemplate;
    private final CircuitBreakerRegistry circuitBreakerRegistry;

    @Value("${course.service.url:http://localhost:8082}")
    private String courseServiceUrl;

    private final Map<Long, Student> students = Map.of(
            1L, new Student(1L, "Aarav Sharma", "CSE", "aarav@example.com"),
            2L, new Student(2L, "Priya Nair", "ECE", "priya@example.com")
    );

    public StudentService(RestTemplate restTemplate, CircuitBreakerRegistry circuitBreakerRegistry) {
        this.restTemplate = restTemplate;
        this.circuitBreakerRegistry = circuitBreakerRegistry;
    }

    public List<Student> getAllStudents() {
        return List.copyOf(students.values());
    }

    // Exercise 2: @CircuitBreaker with fallbackMethod
    @CircuitBreaker(name = COURSE_SERVICE_CB, fallbackMethod = "courseServiceFallback")
    public StudentCoursesResponse getStudentWithCourses(Long studentId) {
        Student student = students.get(studentId);
        if (student == null) {
            throw new IllegalArgumentException("Student not found with ID: " + studentId);
        }

        String url = courseServiceUrl + "/courses/department/" + student.getDepartment();
        log.info("Calling Course Service at: {}", url);

        CourseDTO[] response = restTemplate.getForObject(url, CourseDTO[].class);
        List<CourseDTO> courses = response != null ? Arrays.asList(response) : Collections.emptyList();

        String state = circuitBreakerRegistry.circuitBreaker(COURSE_SERVICE_CB).getState().name();
        return new StudentCoursesResponse(
                student,
                courses,
                false,
                state,
                "Successfully fetched courses from Course Service."
        );
    }

    // Exercise 2 & 4: Fallback method invoked when Course Service fails or circuit is OPEN
    public StudentCoursesResponse courseServiceFallback(Long studentId, Throwable ex) {
        log.warn("Fallback triggered for studentId={} due to: {}", studentId, ex.getMessage());
        Student student = students.get(studentId);
        String state = circuitBreakerRegistry.circuitBreaker(COURSE_SERVICE_CB).getState().name();

        return new StudentCoursesResponse(
                student,
                Collections.emptyList(),
                true,
                state,
                "Course Service is currently unavailable. Returning fallback response. Reason: " + ex.getClass().getSimpleName()
        );
    }

    // Exercise 5: Helper endpoint to inspect Circuit Breaker state (CLOSED, OPEN, HALF_OPEN)
    public Map<String, Object> getCircuitBreakerStatus() {
        io.github.resilience4j.circuitbreaker.CircuitBreaker cb = circuitBreakerRegistry.circuitBreaker(COURSE_SERVICE_CB);
        var metrics = cb.getMetrics();
        Map<String, Object> status = new LinkedHashMap<>();
        status.put("circuitBreakerName", COURSE_SERVICE_CB);
        status.put("state", cb.getState().name());
        status.put("failureRatePercent", metrics.getFailureRate());
        status.put("numberOfBufferedCalls", metrics.getNumberOfBufferedCalls());
        status.put("numberOfFailedCalls", metrics.getNumberOfFailedCalls());
        status.put("numberOfSuccessfulCalls", metrics.getNumberOfSuccessfulCalls());
        status.put("numberOfNotPermittedCalls", metrics.getNumberOfNotPermittedCalls());
        return status;
    }
}
