package com.wipro.talentnext.jpa.controller;

import com.wipro.talentnext.jpa.dto.StudentRequest;
import com.wipro.talentnext.jpa.entity.Course;
import com.wipro.talentnext.jpa.entity.Department;
import com.wipro.talentnext.jpa.entity.Student;
import com.wipro.talentnext.jpa.service.StudentAdvancedService;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api")
public class StudentAdvancedController {

    private final StudentAdvancedService service;

    public StudentAdvancedController(StudentAdvancedService service) {
        this.service = service;
    }

    // --- Department Endpoints ---
    @PostMapping("/departments")
    public ResponseEntity<Department> createDepartment(@RequestBody Department department) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.createDepartment(department));
    }

    @GetMapping("/departments")
    public ResponseEntity<List<Department>> getAllDepartments() {
        return ResponseEntity.ok(service.getAllDepartments());
    }

    // --- Course Endpoints ---
    @PostMapping("/courses")
    public ResponseEntity<Course> createCourse(@RequestBody Course course) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.createCourse(course));
    }

    @GetMapping("/courses")
    public ResponseEntity<List<Course>> getAllCourses() {
        return ResponseEntity.ok(service.getAllCourses());
    }

    // --- Exercise 2: Student + Relationships Endpoints ---
    @PostMapping("/students")
    public ResponseEntity<?> createStudent(@RequestBody StudentRequest request) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(service.createStudent(request));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of("message", ex.getMessage()));
        }
    }

    @GetMapping("/students/{id}")
    public ResponseEntity<?> getStudentById(@PathVariable Long id) {
        Optional<Student> student = service.getStudentById(id);
        if (student.isPresent()) {
            return ResponseEntity.ok(student.get());
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("message", "Student not found with ID: " + id));
    }

    @PostMapping("/students/{studentId}/courses/{courseId}")
    public ResponseEntity<?> enrollStudentInCourse(@PathVariable Long studentId, @PathVariable Long courseId) {
        Optional<Student> updated = service.enrollStudentInCourse(studentId, courseId);
        if (updated.isPresent()) {
            return ResponseEntity.ok(updated.get());
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("message", "Student or Course not found."));
    }

    // --- Exercise 1: Pagination and Sorting Endpoints ---
    @GetMapping("/students/paginated")
    public ResponseEntity<Page<Student>> getStudentsPaginated(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "2") int size,
            @RequestParam(defaultValue = "studentId") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {
        return ResponseEntity.ok(service.getStudentsPaginated(page, size, sortBy, sortDir));
    }

    @GetMapping("/students/sort/name")
    public ResponseEntity<List<Student>> getStudentsSortedByName(
            @RequestParam(defaultValue = "asc") String sortDir) {
        return ResponseEntity.ok(service.getStudentsSortedByName(sortDir));
    }

    @GetMapping("/students/sort/marks")
    public ResponseEntity<List<Student>> getStudentsSortedByMarks(
            @RequestParam(defaultValue = "desc") String sortDir) {
        return ResponseEntity.ok(service.getStudentsSortedByMarks(sortDir));
    }

    @GetMapping("/students/department/{departmentName}")
    public ResponseEntity<Page<Student>> getStudentsByDepartment(
            @PathVariable String departmentName,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        return ResponseEntity.ok(service.getStudentsByDepartment(departmentName, page, size));
    }

    // --- Exercise 3: Custom JPQL Query Endpoints ---
    @GetMapping("/students/jpql/top-performers")
    public ResponseEntity<List<Student>> getTopPerformers(@RequestParam(defaultValue = "85") Double minMarks) {
        return ResponseEntity.ok(service.findTopPerformers(minMarks));
    }

    @GetMapping("/students/jpql/search")
    public ResponseEntity<List<Student>> searchByNameKeyword(@RequestParam String keyword) {
        return ResponseEntity.ok(service.searchByNameKeyword(keyword));
    }

    @GetMapping("/students/jpql/course/{courseName}")
    public ResponseEntity<List<Student>> getStudentsByCourseName(@PathVariable String courseName) {
        return ResponseEntity.ok(service.findStudentsByCourseName(courseName));
    }

    @GetMapping("/students/jpql/average-marks-by-department")
    public ResponseEntity<Map<String, Double>> getAverageMarksByDepartment() {
        return ResponseEntity.ok(service.getAverageMarksByDepartment());
    }
}
