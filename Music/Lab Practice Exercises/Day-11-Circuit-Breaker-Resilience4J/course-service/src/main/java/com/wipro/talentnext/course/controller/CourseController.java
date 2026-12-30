package com.wipro.talentnext.course.controller;

import com.wipro.talentnext.course.model.Course;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/courses")
public class CourseController {

    private final List<Course> courses = List.of(
            new Course(1L, "Spring Boot & REST APIs", "CSE", 4),
            new Course(2L, "Microservices with Spring Cloud", "CSE", 4),
            new Course(3L, "Digital Signal Processing", "ECE", 3)
    );

    @GetMapping
    public ResponseEntity<List<Course>> getAllCourses() {
        return ResponseEntity.ok(courses);
    }

    @GetMapping("/department/{department}")
    public ResponseEntity<List<Course>> getCoursesByDepartment(@PathVariable String department) {
        List<Course> filtered = courses.stream()
                .filter(c -> c.getDepartment().equalsIgnoreCase(department))
                .collect(Collectors.toList());
        return ResponseEntity.ok(filtered);
    }
}
