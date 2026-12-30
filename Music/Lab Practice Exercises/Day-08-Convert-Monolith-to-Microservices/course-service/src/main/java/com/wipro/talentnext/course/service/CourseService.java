package com.wipro.talentnext.course.service;

import com.wipro.talentnext.course.entity.Course;
import com.wipro.talentnext.course.repository.CourseRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    public Course createCourse(Course course) {
        return courseRepository.save(course);
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Optional<Course> getCourseById(Long id) {
        return courseRepository.findById(id);
    }

    public List<Course> getCoursesByDepartment(String department) {
        return courseRepository.findByDepartmentIgnoreCase(department);
    }

    public Optional<Course> updateCourse(Long id, Course updated) {
        return courseRepository.findById(id).map(existing -> {
            existing.setCourseName(updated.getCourseName());
            existing.setDepartment(updated.getDepartment());
            existing.setCredits(updated.getCredits());
            return courseRepository.save(existing);
        });
    }

    public boolean deleteCourse(Long id) {
        if (!courseRepository.existsById(id)) {
            return false;
        }
        courseRepository.deleteById(id);
        return true;
    }
}
