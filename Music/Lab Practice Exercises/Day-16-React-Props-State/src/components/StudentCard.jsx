import React from 'react';

function StudentCard({ studentId, studentName, department, marks }) {
  const isPass = marks >= 40;

  return (
    <article className="student-card">
      <div className="card-header">
        <span className="student-id">ID #{studentId}</span>
        <span className="dept-badge">{department}</span>
      </div>
      <h3>{studentName}</h3>
      <div className="card-meta">
        <span>Marks: <strong>{marks}</strong> / 100</span>
        <span className={`result-pill ${isPass ? 'pass' : 'fail'}`}>
          {isPass ? 'Pass' : 'Fail'}
        </span>
      </div>
    </article>
  );
}

export default StudentCard;
