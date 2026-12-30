package com.wipro.talentnext.student.service;

import com.wipro.talentnext.student.client.CourseServiceClient;
import com.wipro.talentnext.student.client.MarksServiceClient;
import com.wipro.talentnext.student.dto.CourseDTO;
import com.wipro.talentnext.student.dto.MarksDTO;
import com.wipro.talentnext.student.dto.StudentFullProfileResponse;
import com.wipro.talentnext.student.entity.Student;
import com.wipro.talentnext.student.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final CourseServiceClient courseServiceClient;
    private final MarksServiceClient marksServiceClient;

    public StudentService(StudentRepository studentRepository,
                          CourseServiceClient courseServiceClient,
                          MarksServiceClient marksServiceClient) {
        this.studentRepository = studentRepository;
        this.courseServiceClient = courseServiceClient;
        this.marksServiceClient = marksServiceClient;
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

    // Exercise 6: Service-to-service communication via OpenFeign + Spring Cloud LoadBalancer
    public Optional<StudentFullProfileResponse> getStudentFullProfile(Long studentId) {
        Optional<Student> studentOpt = studentRepository.findById(studentId);
        if (studentOpt.isEmpty()) {
            return Optional.empty();
        }
        Student student = studentOpt.get();
        List<CourseDTO> courses = courseServiceClient.getCoursesByDepartment(student.getDepartment());
        List<MarksDTO> marks = marksServiceClient.getMarksByStudentId(studentId);
        return Optional.of(new StudentFullProfileResponse(student, courses, marks));
    }
}
