package com.wipro.talentnext.student.service;

import com.wipro.talentnext.student.client.CourseServiceClient;
import com.wipro.talentnext.student.dto.StudentRegistrationEvent;
import com.wipro.talentnext.student.entity.Student;
import com.wipro.talentnext.student.kafka.StudentEventProducer;
import com.wipro.talentnext.student.repository.StudentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @Mock
    private CourseServiceClient courseServiceClient;

    @Mock
    private StudentEventProducer eventProducer;

    @InjectMocks
    private StudentService studentService;

    @Test
    void testRegisterStudentSavesAndPublishesKafkaEvent() {
        Student input = new Student(null, "Aarav Sharma", "CSE", "aarav@example.com");
        Student saved = new Student(1L, "Aarav Sharma", "CSE", "aarav@example.com");

        when(studentRepository.save(any(Student.class))).thenReturn(saved);

        Student result = studentService.registerStudent(input);

        assertEquals(1L, result.getStudentId());
        assertEquals("Aarav Sharma", result.getStudentName());
        verify(studentRepository, times(1)).save(input);
        verify(eventProducer, times(1)).publishStudentRegistered(any(StudentRegistrationEvent.class));
    }

    @Test
    void testGetStudentById() {
        Student saved = new Student(1L, "Aarav Sharma", "CSE", "aarav@example.com");
        when(studentRepository.findById(1L)).thenReturn(Optional.of(saved));

        Optional<Student> found = studentService.getStudentById(1L);

        assertTrue(found.isPresent());
        assertEquals("CSE", found.get().getDepartment());
        verify(studentRepository, times(1)).findById(1L);
    }
}
