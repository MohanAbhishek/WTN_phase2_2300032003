package com.wipro.talentnext.marks.model;

public class MarksRecord {
    private Long studentId;
    private String studentName;
    private String department;
    private Double score;
    private String status;

    public MarksRecord() {}

    public MarksRecord(Long studentId, String studentName, String department, Double score, String status) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.score = score;
        this.status = status;
    }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public Double getScore() { return score; }
    public void setScore(Double score) { this.score = score; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
