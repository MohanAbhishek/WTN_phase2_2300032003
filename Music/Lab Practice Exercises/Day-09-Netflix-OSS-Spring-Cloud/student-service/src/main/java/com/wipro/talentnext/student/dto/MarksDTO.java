package com.wipro.talentnext.student.dto;

public class MarksDTO {
    private Long marksId;
    private Long studentId;
    private Long courseId;
    private Double score;
    private String grade;

    public Long getMarksId() { return marksId; }
    public void setMarksId(Long marksId) { this.marksId = marksId; }
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public Double getScore() { return score; }
    public void setScore(Double score) { this.score = score; }
    public String getGrade() { return grade; }
    public void setGrade(String grade) { this.grade = grade; }
}
