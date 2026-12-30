package com.wipro.talentnext.marks.event;

public class StudentRegistrationEvent {
    private String eventType;
    private Long studentId;
    private String studentName;
    private String department;
    private String email;
    private String registeredAt;

    public StudentRegistrationEvent() {}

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

    @Override
    public String toString() {
        return "StudentRegistrationEvent{" +
                "eventType='" + eventType + '\'' +
                ", studentId=" + studentId +
                ", studentName='" + studentName + '\'' +
                ", department='" + department + '\'' +
                ", email='" + email + '\'' +
                ", registeredAt='" + registeredAt + '\'' +
                '}';
    }
}
