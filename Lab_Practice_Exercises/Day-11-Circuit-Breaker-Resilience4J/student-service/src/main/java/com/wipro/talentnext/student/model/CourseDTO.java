package com.wipro.talentnext.student.model;

public class CourseDTO {
    private Long courseId;
    private String courseName;
    private String department;
    private Integer credits;

    public CourseDTO() {}

    public CourseDTO(Long courseId, String courseName, String department, Integer credits) {
        this.courseId = courseId;
        this.courseName = courseName;
        this.department = department;
        this.credits = credits;
    }

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public String getCourseName() { return courseName; }
    public void setCourseName(String courseName) { this.courseName = courseName; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public Integer getCredits() { return credits; }
    public void setCredits(Integer credits) { this.credits = credits; }
}
