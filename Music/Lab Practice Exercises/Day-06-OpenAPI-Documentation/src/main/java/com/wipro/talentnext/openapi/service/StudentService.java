package com.wipro.talentnext.openapi.service;

import com.wipro.talentnext.openapi.entity.Student;
import com.wipro.talentnext.openapi.exception.DuplicateStudentException;
import com.wipro.talentnext.openapi.exception.StudentNotFoundException;
import com.wipro.talentnext.openapi.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student createStudent(Student student) {
        if (studentRepository.existsByEmail(student.getEmail())) {
            throw new DuplicateStudentException("Student with email '" + student.getEmail() + "' already exists.");
        }
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents(String department) {
        if (department != null && !department.isBlank()) {
            return studentRepository.findByDepartmentIgnoreCase(department);
        }
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException("Student not found with ID: " + id));
    }

    public Student updateStudent(Long id, Student updatedStudent) {
        Student existing = getStudentById(id);
        studentRepository.findByEmail(updatedStudent.getEmail())
                .filter(other -> !other.getStudentId().equals(id))
                .ifPresent(other -> {
                    throw new DuplicateStudentException("Email '" + updatedStudent.getEmail() + "' is already in use.");
                });

        existing.setStudentName(updatedStudent.getStudentName());
        existing.setDepartment(updatedStudent.getDepartment());
        existing.setEmail(updatedStudent.getEmail());
        existing.setMarks(updatedStudent.getMarks());
        return studentRepository.save(existing);
    }

    public void deleteStudent(Long id) {
        Student existing = getStudentById(id);
        studentRepository.delete(existing);
    }
}
