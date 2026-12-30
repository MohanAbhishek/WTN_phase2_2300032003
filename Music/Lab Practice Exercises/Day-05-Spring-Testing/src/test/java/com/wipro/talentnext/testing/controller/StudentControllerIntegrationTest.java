package com.wipro.talentnext.testing.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.talentnext.testing.entity.Student;
import com.wipro.talentnext.testing.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class StudentControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private StudentRepository studentRepository;

    @BeforeEach
    void cleanDatabase() {
        studentRepository.deleteAll();
    }

    @Test
    @DisplayName("Exercise 4 (MockMvc): POST /students creates a student")
    void testCreateStudentEndpoint() throws Exception {
        Student student = new Student(null, "Aarav Sharma", "CSE", "aarav@example.com", 90.0);

        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(student)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentId").isNumber())
                .andExpect(jsonPath("$.studentName").value("Aarav Sharma"))
                .andExpect(jsonPath("$.department").value("CSE"))
                .andExpect(jsonPath("$.marks").value(90.0));
    }

    @Test
    @DisplayName("Exercise 4 (MockMvc): GET /students returns all students")
    void testGetAllStudentsEndpoint() throws Exception {
        studentRepository.save(new Student(null, "Aarav Sharma", "CSE", "aarav@example.com", 90.0));
        studentRepository.save(new Student(null, "Priya Nair", "ECE", "priya@example.com", 93.5));

        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2))
                .andExpect(jsonPath("$[0].studentName").value("Aarav Sharma"))
                .andExpect(jsonPath("$[1].studentName").value("Priya Nair"));
    }

    @Test
    @DisplayName("Exercise 4 (MockMvc): GET /students/{id} returns student when found")
    void testGetStudentByIdFound() throws Exception {
        Student saved = studentRepository.save(new Student(null, "Rohan Verma", "IT", "rohan@example.com", 84.0));

        mockMvc.perform(get("/students/" + saved.getStudentId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Rohan Verma"))
                .andExpect(jsonPath("$.email").value("rohan@example.com"));
    }

    @Test
    @DisplayName("Exercise 4 (MockMvc): GET /students/{id} returns 404 when not found")
    void testGetStudentByIdNotFound() throws Exception {
        mockMvc.perform(get("/students/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Student not found with ID: 999"));
    }

    @Test
    @DisplayName("Exercise 4 (MockMvc): PUT /students/{id} updates an existing student")
    void testUpdateStudentEndpoint() throws Exception {
        Student saved = studentRepository.save(new Student(null, "Aarav Sharma", "CSE", "aarav@example.com", 85.0));
        Student updatedPayload = new Student(null, "Aarav Sharma", "AI & DS", "aarav.new@example.com", 96.0);

        mockMvc.perform(put("/students/" + saved.getStudentId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updatedPayload)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.department").value("AI & DS"))
                .andExpect(jsonPath("$.marks").value(96.0));
    }

    @Test
    @DisplayName("Exercise 4 (MockMvc): DELETE /students/{id} deletes student and returns 200")
    void testDeleteStudentEndpoint() throws Exception {
        Student saved = studentRepository.save(new Student(null, "Sneha Reddy", "CSE", "sneha@example.com", 91.0));

        mockMvc.perform(delete("/students/" + saved.getStudentId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Student deleted successfully with ID: " + saved.getStudentId()));

        mockMvc.perform(get("/students/" + saved.getStudentId()))
                .andExpect(status().isNotFound());
    }
}
