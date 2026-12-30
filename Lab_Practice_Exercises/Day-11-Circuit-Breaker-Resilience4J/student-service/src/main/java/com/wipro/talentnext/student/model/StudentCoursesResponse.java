package com.wipro.talentnext.student.model;

import java.util.List;

public class StudentCoursesResponse {
    private Student student;
    private List<CourseDTO> courses;
    private boolean fallbackTriggered;
    private String circuitBreakerState;
    private String message;

    public StudentCoursesResponse(Student student, List<CourseDTO> courses, boolean fallbackTriggered,
                                  String circuitBreakerState, String message) {
        this.student = student;
        this.courses = courses;
        this.fallbackTriggered = fallbackTriggered;
        this.circuitBreakerState = circuitBreakerState;
        this.message = message;
    }

    public Student getStudent() { return student; }
    public List<CourseDTO> getCourses() { return courses; }
    public boolean isFallbackTriggered() { return fallbackTriggered; }
    public String getCircuitBreakerState() { return circuitBreakerState; }
    public String getMessage() { return message; }
}
