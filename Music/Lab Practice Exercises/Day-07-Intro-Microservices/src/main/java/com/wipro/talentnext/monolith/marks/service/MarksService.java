package com.wipro.talentnext.monolith.marks.service;

import com.wipro.talentnext.monolith.course.service.CourseService;
import com.wipro.talentnext.monolith.marks.entity.Marks;
import com.wipro.talentnext.monolith.marks.repository.MarksRepository;
import com.wipro.talentnext.monolith.student.service.StudentService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    private final MarksRepository marksRepository;
    // Direct in-process dependencies on Student Module and Course Module
    private final StudentService studentService;
    private final CourseService courseService;

    public MarksService(MarksRepository marksRepository,
                        StudentService studentService,
                        CourseService courseService) {
        this.marksRepository = marksRepository;
        this.studentService = studentService;
        this.courseService = courseService;
    }

    public Marks recordMarks(Marks marks) {
        if (studentService.getStudentById(marks.getStudentId()).isEmpty()) {
            throw new IllegalArgumentException("Student not found with ID: " + marks.getStudentId());
        }
        if (courseService.getCourseById(marks.getCourseId()).isEmpty()) {
            throw new IllegalArgumentException("Course not found with ID: " + marks.getCourseId());
        }
        marks.setGrade(calculateGrade(marks.getScore()));
        return marksRepository.save(marks);
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public List<Marks> getMarksByStudent(Long studentId) {
        return marksRepository.findByStudentId(studentId);
    }

    private String calculateGrade(Double score) {
        if (score >= 90) return "A+";
        if (score >= 80) return "A";
        if (score >= 70) return "B";
        if (score >= 60) return "C";
        return "F";
    }
}
