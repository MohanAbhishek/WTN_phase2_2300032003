import React from 'react';

function StudentDetails({ student }) {
  if (!student) {
    return (
      <aside className="panel details-panel">
        <h2>Student Details</h2>
        <p className="muted">Select a student from the list to inspect their profile.</p>
      </aside>
    );
  }

  const status = student.marks >= 40 ? 'Pass' : 'Fail';

  return (
    <aside className="panel details-panel">
      <h2>Student Details</h2>
      <div className="details-avatar">
        {student.studentName
          .split(' ')
          .map((part) => part[0])
          .join('')}
      </div>
      <h3>{student.studentName}</h3>
      <p className="muted">{student.email}</p>

      <dl className="details-list">
        <div className="details-row">
          <dt>Student ID</dt>
          <dd>#{student.studentId}</dd>
        </div>
        <div className="details-row">
          <dt>Department</dt>
          <dd>{student.department}</dd>
        </div>
        <div className="details-row">
          <dt>Semester</dt>
          <dd>{student.semester}</dd>
        </div>
        <div className="details-row">
          <dt>City</dt>
          <dd>{student.city}</dd>
        </div>
        <div className="details-row">
          <dt>Marks</dt>
          <dd>{student.marks} / 100</dd>
        </div>
        <div className="details-row">
          <dt>Result</dt>
          <dd className="status-pass">{status}</dd>
        </div>
      </dl>
    </aside>
  );
}

export default StudentDetails;
