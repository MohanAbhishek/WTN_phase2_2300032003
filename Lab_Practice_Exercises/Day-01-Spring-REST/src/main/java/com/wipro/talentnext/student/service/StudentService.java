package com.wipro.talentnext.student.service;

import com.wipro.talentnext.student.model.Student;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

@Service
public class StudentService {

    private final Map<Long, Student> studentStore = new ConcurrentHashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    public StudentService() {
        // Seed initial sample records for immediate GET testing
        createStudent(new Student(null, "Aarav Sharma", "CSE", "aarav.sharma@example.com", 88.5));
        createStudent(new Student(null, "Priya Nair", "ECE", "priya.nair@example.com", 92.0));
        createStudent(new Student(null, "Rohan Verma", "IT", "rohan.verma@example.com", 79.0));
    }

    public List<Student> getAllStudents() {
        return studentStore.values()
                .stream()
                .sorted(Comparator.comparing(Student::getStudentId))
                .collect(Collectors.toList());
    }

    public Optional<Student> getStudentById(Long id) {
        return Optional.ofNullable(studentStore.get(id));
    }

    public Student createStudent(Student student) {
        if (student.getStudentId() == null) {
            student.setStudentId(idGenerator.getAndIncrement());
        } else {
            idGenerator.accumulateAndGet(student.getStudentId() + 1, Math::max);
        }
        studentStore.put(student.getStudentId(), student);
        return student;
    }

    public Optional<Student> updateStudent(Long id, Student updatedStudent) {
        Student existing = studentStore.get(id);
        if (existing == null) {
            return Optional.empty();
        }
        existing.setStudentName(updatedStudent.getStudentName());
        existing.setDepartment(updatedStudent.getDepartment());
        existing.setEmail(updatedStudent.getEmail());
        existing.setMarks(updatedStudent.getMarks());
        studentStore.put(id, existing);
        return Optional.of(existing);
    }

    public boolean deleteStudent(Long id) {
        return studentStore.remove(id) != null;
    }
}
