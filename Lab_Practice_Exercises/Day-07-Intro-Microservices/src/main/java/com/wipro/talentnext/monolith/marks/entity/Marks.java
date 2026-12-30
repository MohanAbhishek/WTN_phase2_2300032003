package com.wipro.talentnext.monolith.marks.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "marks")
public class Marks {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long marksId;

    // Cross-module dependency: references Student Module
    @Column(nullable = false)
    private Long studentId;

    // Cross-module dependency: references Course Module
    @Column(nullable = false)
    private Long courseId;

    @Column(nullable = false)
    private Double score;

    @Column(length = 5)
    private String grade;

    public Marks() {
    }

    public Marks(Long marksId, Long studentId, Long courseId, Double score, String grade) {
        this.marksId = marksId;
        this.studentId = studentId;
        this.courseId = courseId;
        this.score = score;
        this.grade = grade;
    }

    public Long getMarksId() {
        return marksId;
    }

    public void setMarksId(Long marksId) {
        this.marksId = marksId;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public Long getCourseId() {
        return courseId;
    }

    public void setCourseId(Long courseId) {
        this.courseId = courseId;
    }

    public Double getScore() {
        return score;
    }

    public void setScore(Double score) {
        this.score = score;
    }

    public String getGrade() {
        return grade;
    }

    public void setGrade(String grade) {
        this.grade = grade;
    }
}
