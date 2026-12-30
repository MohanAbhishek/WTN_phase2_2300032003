import React from 'react';

function StudentCard({ student, isSelected, onSelect }) {
  const grade = student.marks >= 90 ? 'A+' : student.marks >= 80 ? 'A' : 'B';

  return (
    <article
      className={`student-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(student)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onSelect(student);
        }
      }}
    >
      <div className="card-top">
        <span className="student-id">ID #{student.studentId}</span>
        <span className="dept-tag">{student.department}</span>
      </div>
      <h3>{student.studentName}</h3>
      <p className="card-email">{student.email}</p>
      <div className="card-footer">
        <span>Marks: <strong>{student.marks}</strong>/100</span>
        <span className="grade-badge">Grade {grade}</span>
      </div>
    </article>
  );
}

export default StudentCard;
