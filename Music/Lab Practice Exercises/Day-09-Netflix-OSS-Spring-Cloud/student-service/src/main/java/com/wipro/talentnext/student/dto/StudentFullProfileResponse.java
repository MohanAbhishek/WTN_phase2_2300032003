package com.wipro.talentnext.student.dto;

import com.wipro.talentnext.student.entity.Student;
import java.util.List;

public class StudentFullProfileResponse {
    private Student student;
    private List<CourseDTO> departmentCourses;
    private List<MarksDTO> marks;

    public StudentFullProfileResponse(Student student, List<CourseDTO> departmentCourses, List<MarksDTO> marks) {
        this.student = student;
        this.departmentCourses = departmentCourses;
        this.marks = marks;
    }

    public Student getStudent() { return student; }
    public List<CourseDTO> getDepartmentCourses() { return departmentCourses; }
    public List<MarksDTO> getMarks() { return marks; }
}
