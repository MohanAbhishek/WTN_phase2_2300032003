package com.wipro.talentnext.jpa.service;

import com.wipro.talentnext.jpa.dto.StudentRequest;
import com.wipro.talentnext.jpa.entity.Course;
import com.wipro.talentnext.jpa.entity.Department;
import com.wipro.talentnext.jpa.entity.Student;
import com.wipro.talentnext.jpa.repository.CourseRepository;
import com.wipro.talentnext.jpa.repository.DepartmentRepository;
import com.wipro.talentnext.jpa.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

@Service
public class StudentAdvancedService {

    private final StudentRepository studentRepository;
    private final DepartmentRepository departmentRepository;
    private final CourseRepository courseRepository;

    public StudentAdvancedService(StudentRepository studentRepository,
                                  DepartmentRepository departmentRepository,
                                  CourseRepository courseRepository) {
        this.studentRepository = studentRepository;
        this.departmentRepository = departmentRepository;
        this.courseRepository = courseRepository;
    }

    // --- Department & Course helpers ---
    public Department createDepartment(Department department) {
        return departmentRepository.save(department);
    }

    public List<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

    public Course createCourse(Course course) {
        return courseRepository.save(course);
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    // --- Exercise 2: Create Student with One-to-One Address, Many-to-One Department, Many-to-Many Courses ---
    public Student createStudent(StudentRequest request) {
        Student student = new Student();
        student.setStudentName(request.getStudentName());
        student.setEmail(request.getEmail());
        student.setMarks(request.getMarks());
        student.setAddress(request.getAddress());

        if (request.getDepartmentId() != null) {
            Department department = departmentRepository.findById(request.getDepartmentId())
                    .orElseThrow(() -> new IllegalArgumentException("Department not found with ID: " + request.getDepartmentId()));
            student.setDepartment(department);
        }

        if (request.getCourseIds() != null && !request.getCourseIds().isEmpty()) {
            Set<Course> courses = new HashSet<>(courseRepository.findAllById(request.getCourseIds()));
            student.setCourses(courses);
        }

        return studentRepository.save(student);
    }

    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    public Optional<Student> enrollStudentInCourse(Long studentId, Long courseId) {
        Optional<Student> studentOpt = studentRepository.findById(studentId);
        Optional<Course> courseOpt = courseRepository.findById(courseId);
        if (studentOpt.isEmpty() || courseOpt.isEmpty()) {
            return Optional.empty();
        }
        Student student = studentOpt.get();
        student.getCourses().add(courseOpt.get());
        return Optional.of(studentRepository.save(student));
    }

    // --- Exercise 1: Pagination and Sorting ---
    public Page<Student> getStudentsPaginated(int page, int size, String sortBy, String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return studentRepository.findAll(pageable);
    }

    public List<Student> getStudentsSortedByName(String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase("desc")
                ? Sort.by("studentName").descending()
                : Sort.by("studentName").ascending();
        return studentRepository.findAll(sort);
    }

    public List<Student> getStudentsSortedByMarks(String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase("asc")
                ? Sort.by("marks").ascending()
                : Sort.by("marks").descending();
        return studentRepository.findAll(sort);
    }

    public Page<Student> getStudentsByDepartment(String departmentName, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("studentName").ascending());
        return studentRepository.findByDepartment_DepartmentNameIgnoreCase(departmentName, pageable);
    }

    // --- Exercise 3: Custom JPQL Queries ---
    public List<Student> findTopPerformers(Double minMarks) {
        return studentRepository.findTopPerformers(minMarks);
    }

    public List<Student> searchByNameKeyword(String keyword) {
        return studentRepository.searchByNameKeyword(keyword);
    }

    public List<Student> findStudentsByCourseName(String courseName) {
        return studentRepository.findStudentsByCourseName(courseName);
    }

    public Map<String, Double> getAverageMarksByDepartment() {
        List<Object[]> results = studentRepository.findAverageMarksByDepartment();
        Map<String, Double> averages = new LinkedHashMap<>();
        for (Object[] row : results) {
            String deptName = (String) row[0];
            Double avgMarks = row[1] != null ? Math.round(((Double) row[1]) * 100.0) / 100.0 : 0.0;
            averages.put(deptName, avgMarks);
        }
        return averages;
    }
}
