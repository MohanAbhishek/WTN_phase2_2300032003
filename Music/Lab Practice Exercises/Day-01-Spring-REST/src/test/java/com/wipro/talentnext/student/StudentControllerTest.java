package com.wipro.talentnext.student;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.talentnext.student.model.Student;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void testGetAllStudents() throws Exception {
        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(3))
                .andExpect(jsonPath("$[0].studentName").value("Aarav Sharma"));
    }

    @Test
    void testGetStudentByIdFound() throws Exception {
        mockMvc.perform(get("/students/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentId").value(1))
                .andExpect(jsonPath("$.department").value("CSE"));
    }

    @Test
    void testGetStudentByIdNotFound() throws Exception {
        mockMvc.perform(get("/students/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Student not found with ID: 999"));
    }

    @Test
    void testCreateStudent() throws Exception {
        Student newStudent = new Student(null, "Sneha Reddy", "CSE", "sneha.reddy@example.com", 95.5);

        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(newStudent)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentId").value(4))
                .andExpect(jsonPath("$.studentName").value("Sneha Reddy"))
                .andExpect(jsonPath("$.marks").value(95.5));
    }

    @Test
    void testUpdateStudent() throws Exception {
        Student updated = new Student(null, "Aarav Sharma", "AI & DS", "aarav.updated@example.com", 91.0);

        mockMvc.perform(put("/students/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updated)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentId").value(1))
                .andExpect(jsonPath("$.department").value("AI & DS"))
                .andExpect(jsonPath("$.marks").value(91.0));
    }

    @Test
    void testDeleteStudent() throws Exception {
        mockMvc.perform(delete("/students/2"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Student deleted successfully with ID: 2"));

        mockMvc.perform(get("/students/2"))
                .andExpect(status().isNotFound());
    }
}
