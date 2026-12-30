package com.wipro.talentnext.student.event;

import java.time.LocalDateTime;

public class StudentRegistrationEvent {
    private String eventType;
    private Long studentId;
    private String studentName;
    private String department;
    private String email;
    private String registeredAt;

    public StudentRegistrationEvent() {}

    public StudentRegistrationEvent(Long studentId, String studentName, String department, String email) {
        this.eventType = "STUDENT_REGISTERED";
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.registeredAt = LocalDateTime.now().toString();
    }

    public String getEventType() { return eventType; }
    public void setEventType(String eventType) { this.eventType = eventType; }
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getRegisteredAt() { return registeredAt; }
    public void setRegisteredAt(String registeredAt) { this.registeredAt = registeredAt; }
}
