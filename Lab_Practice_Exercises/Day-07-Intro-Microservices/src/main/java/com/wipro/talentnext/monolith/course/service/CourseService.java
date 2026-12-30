package com.wipro.talentnext.monolith.course.service;

import com.wipro.talentnext.monolith.course.entity.Course;
import com.wipro.talentnext.monolith.course.repository.CourseRepository;
import com.wipro.talentnext.monolith.department.service.DepartmentService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CourseService {

    private final CourseRepository courseRepository;
    // Direct in-process dependency on Department Module
    private final DepartmentService departmentService;

    public CourseService(CourseRepository courseRepository, DepartmentService departmentService) {
        this.courseRepository = courseRepository;
        this.departmentService = departmentService;
    }

    public Course createCourse(Course course) {
        if (departmentService.getDepartmentById(course.getDepartmentId()).isEmpty()) {
            throw new IllegalArgumentException("Department not found with ID: " + course.getDepartmentId());
        }
        return courseRepository.save(course);
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Optional<Course> getCourseById(Long id) {
        return courseRepository.findById(id);
    }
}
