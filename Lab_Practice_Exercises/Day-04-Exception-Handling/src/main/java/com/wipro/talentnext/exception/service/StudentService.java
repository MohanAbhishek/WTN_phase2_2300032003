package com.wipro.talentnext.exception.service;

import com.wipro.talentnext.exception.entity.Student;
import com.wipro.talentnext.exception.exception.DuplicateStudentException;
import com.wipro.talentnext.exception.exception.InvalidMarksException;
import com.wipro.talentnext.exception.exception.StudentNotFoundException;
import com.wipro.talentnext.exception.repository.StudentRepository;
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
            throw new DuplicateStudentException("A student with email '" + student.getEmail() + "' already exists.");
        }
        validateMarksRange(student.getMarks());
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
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
                    throw new DuplicateStudentException(
                            "Email '" + updatedStudent.getEmail() + "' is already used by another student.");
                });

        validateMarksRange(updatedStudent.getMarks());

        existing.setStudentName(updatedStudent.getStudentName());
        existing.setDepartment(updatedStudent.getDepartment());
        existing.setEmail(updatedStudent.getEmail());
        existing.setMarks(updatedStudent.getMarks());
        return studentRepository.save(existing);
    }

    public Student updateStudentMarks(Long id, Double marks) {
        validateMarksRange(marks);
        Student existing = getStudentById(id);
        existing.setMarks(marks);
        return studentRepository.save(existing);
    }

    public void deleteStudent(Long id) {
        Student existing = getStudentById(id);
        studentRepository.delete(existing);
    }

    private void validateMarksRange(Double marks) {
        if (marks == null || marks < 0.0 || marks > 100.0) {
            throw new InvalidMarksException("Invalid marks: " + marks + ". Marks must be between 0 and 100.");
        }
    }
}
