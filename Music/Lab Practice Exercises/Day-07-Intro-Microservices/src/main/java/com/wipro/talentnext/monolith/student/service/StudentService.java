package com.wipro.talentnext.monolith.student.service;

import com.wipro.talentnext.monolith.department.service.DepartmentService;
import com.wipro.talentnext.monolith.student.entity.Student;
import com.wipro.talentnext.monolith.student.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    // Direct in-process dependency on Department Module
    private final DepartmentService departmentService;

    public StudentService(StudentRepository studentRepository, DepartmentService departmentService) {
        this.studentRepository = studentRepository;
        this.departmentService = departmentService;
    }

    public Student createStudent(Student student) {
        if (departmentService.getDepartmentById(student.getDepartmentId()).isEmpty()) {
            throw new IllegalArgumentException("Department not found with ID: " + student.getDepartmentId());
        }
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    public List<Student> getStudentsByDepartment(Long departmentId) {
        return studentRepository.findByDepartmentId(departmentId);
    }
}
