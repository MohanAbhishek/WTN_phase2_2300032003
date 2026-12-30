package com.wipro.talentnext.student.dto;

import com.wipro.talentnext.student.entity.Student;
import java.util.List;

public class StudentCoursesResponse {
    private Student student;
    private List<CourseDTO> courses;
    private boolean fallbackTriggered;
    private String message;

    public StudentCoursesResponse(Student student, List<CourseDTO> courses, boolean fallbackTriggered, String message) {
        this.student = student;
        this.courses = courses;
        this.fallbackTriggered = fallbackTriggered;
        this.message = message;
    }

    public Student getStudent() { return student; }
    public List<CourseDTO> getCourses() { return courses; }
    public boolean isFallbackTriggered() { return fallbackTriggered; }
    public String getMessage() { return message; }
}
