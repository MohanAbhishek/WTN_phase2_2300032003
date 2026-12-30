import React from 'react';

function Welcome() {
  const student = {
    studentId: 'STU-101',
    studentName: 'Aarav Sharma',
    department: 'Computer Science & Engineering (CSE)',
    email: 'aarav.sharma@example.com',
    semester: 'Semester 8',
    marks: 91.5,
    status: 'Active'
  };

  return (
    <section className="welcome-card">
      <span className="welcome-badge">Wipro TalentNext – React JS Lab</span>
      <h2>Welcome, {student.studentName}!</h2>
      <p className="welcome-subtitle">
        You are logged into the Student Management Portal. Here is your academic profile summary:
      </p>

      <div className="info-grid">
        <div className="info-item">
          <span className="info-label">Student ID</span>
          <span className="info-value">{student.studentId}</span>
        </div>

        <div className="info-item">
          <span className="info-label">Department</span>
          <span className="info-value">{student.department}</span>
        </div>

        <div className="info-item">
          <span className="info-label">Email</span>
          <span className="info-value">{student.email}</span>
        </div>

        <div className="info-item">
          <span className="info-label">Semester</span>
          <span className="info-value">{student.semester}</span>
        </div>

        <div className="info-item">
          <span className="info-label">Marks</span>
          <span className="info-value">{student.marks} / 100</span>
        </div>

        <div className="info-item">
          <span className="info-label">Enrollment Status</span>
          <span className="info-value status-pass">{student.status}</span>
        </div>
      </div>
    </section>
  );
}

export default Welcome;
