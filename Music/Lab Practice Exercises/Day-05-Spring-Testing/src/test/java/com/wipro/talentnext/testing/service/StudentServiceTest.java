package com.wipro.talentnext.testing.service;

import com.wipro.talentnext.testing.entity.Student;
import com.wipro.talentnext.testing.exception.StudentNotFoundException;
import com.wipro.talentnext.testing.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    private Student sampleStudent;

    @BeforeEach
    void setUp() {
        sampleStudent = new Student(1L, "Aarav Sharma", "CSE", "aarav@example.com", 89.5);
    }

    @Test
    @DisplayName("Exercise 2 & 3: Test Student Creation using Mockito")
    void testCreateStudent() {
        when(studentRepository.save(any(Student.class))).thenReturn(sampleStudent);

        Student created = studentService.createStudent(sampleStudent);

        assertNotNull(created);
        assertEquals(1L, created.getStudentId());
        assertEquals("Aarav Sharma", created.getStudentName());
        assertEquals("CSE", created.getDepartment());
        verify(studentRepository, times(1)).save(sampleStudent);
    }

    @Test
    @DisplayName("Exercise 2 & 3: Test Student Retrieval by ID")
    void testGetStudentById() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(sampleStudent));

        Student found = studentService.getStudentById(1L);

        assertNotNull(found);
        assertEquals("Aarav Sharma", found.getStudentName());
        assertEquals(89.5, found.getMarks());
        verify(studentRepository, times(1)).findById(1L);
    }

    @Test
    @DisplayName("Exercise 2 & 3: Test Retrieving All Students")
    void testGetAllStudents() {
        Student secondStudent = new Student(2L, "Priya Nair", "ECE", "priya@example.com", 94.0);
        when(studentRepository.findAll()).thenReturn(Arrays.asList(sampleStudent, secondStudent));

        List<Student> students = studentService.getAllStudents();

        assertEquals(2, students.size());
        assertEquals("Priya Nair", students.get(1).getStudentName());
        verify(studentRepository, times(1)).findAll();
    }

    @Test
    @DisplayName("Exercise 2 & 3: Test Student Not Found throws StudentNotFoundException")
    void testGetStudentByIdNotFound() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        StudentNotFoundException exception = assertThrows(
                StudentNotFoundException.class,
                () -> studentService.getStudentById(99L)
        );

        assertEquals("Student not found with ID: 99", exception.getMessage());
        verify(studentRepository, times(1)).findById(99L);
    }

    @Test
    @DisplayName("Exercise 2 & 3: Test Student Deletion when student exists")
    void testDeleteStudentSuccess() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(sampleStudent));
        doNothing().when(studentRepository).delete(sampleStudent);

        studentService.deleteStudent(1L);

        verify(studentRepository, times(1)).findById(1L);
        verify(studentRepository, times(1)).delete(sampleStudent);
    }

    @Test
    @DisplayName("Exercise 2 & 3: Test Student Deletion when student does not exist")
    void testDeleteStudentNotFound() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(StudentNotFoundException.class, () -> studentService.deleteStudent(99L));

        verify(studentRepository, times(1)).findById(99L);
        verify(studentRepository, never()).delete(any(Student.class));
    }
}
