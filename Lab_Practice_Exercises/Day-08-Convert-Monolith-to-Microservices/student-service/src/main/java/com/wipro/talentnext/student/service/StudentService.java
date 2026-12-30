package com.wipro.talentnext.student.service;

import com.wipro.talentnext.student.entity.Student;
import com.wipro.talentnext.student.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student createStudent(Student student) {
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    public List<Student> getStudentsByDepartment(String department) {
        return studentRepository.findByDepartmentIgnoreCase(department);
    }

    public Optional<Student> updateStudent(Long id, Student updated) {
        return studentRepository.findById(id).map(existing -> {
            existing.setStudentName(updated.getStudentName());
            existing.setDepartment(updated.getDepartment());
            existing.setEmail(updated.getEmail());
            return studentRepository.save(existing);
        });
    }

    public boolean deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            return false;
        }
        studentRepository.deleteById(id);
        return true;
    }
}
