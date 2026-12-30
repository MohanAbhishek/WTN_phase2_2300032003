package com.wipro.talentnext.student.controller;

import com.wipro.talentnext.student.model.Student;
import com.wipro.talentnext.student.model.StudentCoursesResponse;
import com.wipro.talentnext.student.service.StudentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(studentService.getAllStudents());
    }

    @GetMapping("/{id}/courses")
    public ResponseEntity<StudentCoursesResponse> getStudentWithCourses(@PathVariable Long id) {
        return ResponseEntity.ok(studentService.getStudentWithCourses(id));
    }

    @GetMapping("/circuit-breaker/status")
    public ResponseEntity<Map<String, Object>> getCircuitBreakerStatus() {
        return ResponseEntity.ok(studentService.getCircuitBreakerStatus());
    }
}
