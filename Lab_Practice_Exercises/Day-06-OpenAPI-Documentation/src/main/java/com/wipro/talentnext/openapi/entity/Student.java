package com.wipro.talentnext.openapi.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "students")
@Schema(name = "Student", description = "Represents a student record in the Student Management system")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "student_id")
    @Schema(description = "Unique auto-generated student ID", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long studentId;

    @NotBlank(message = "Student name cannot be empty")
    @Column(name = "student_name", nullable = false, length = 100)
    @Schema(description = "Full name of the student", example = "Aarav Sharma", requiredMode = Schema.RequiredMode.REQUIRED)
    private String studentName;

    @NotBlank(message = "Department cannot be empty")
    @Column(name = "department", nullable = false, length = 50)
    @Schema(description = "Academic department of the student", example = "CSE", requiredMode = Schema.RequiredMode.REQUIRED)
    private String department;

    @NotBlank(message = "Email cannot be empty")
    @Email(message = "Email must be valid")
    @Column(name = "email", nullable = false, unique = true, length = 120)
    @Schema(description = "Unique email address of the student", example = "aarav.sharma@example.com", requiredMode = Schema.RequiredMode.REQUIRED)
    private String email;

    @NotNull(message = "Marks are required")
    @DecimalMin(value = "0.0", message = "Marks must be between 0 and 100")
    @DecimalMax(value = "100.0", message = "Marks must be between 0 and 100")
    @Column(name = "marks", nullable = false)
    @Schema(description = "Student marks on a scale of 0 to 100", example = "89.5", minimum = "0", maximum = "100", requiredMode = Schema.RequiredMode.REQUIRED)
    private Double marks;

    public Student() {
    }

    public Student(Long studentId, String studentName, String department, String email, Double marks) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.marks = marks;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Double getMarks() {
        return marks;
    }

    public void setMarks(Double marks) {
        this.marks = marks;
    }
}
