import React from 'react';
import withLogger from '../hoc/withLogger';

function StudentList({ students, onAddStudent }) {
  return (
    <div className="inner-card">
      <div className="card-header">
        <h3>StudentList ({students.length})</h3>
        <button type="button" className="btn btn-primary" onClick={onAddStudent}>
          + Add Sample Student
        </button>
      </div>
      <ul className="list-items">
        {students.map((student) => (
          <li key={student.id}>
            <div>
              <strong>{student.name}</strong>
              <span className="subtext"> &bull; ID #{student.id}</span>
            </div>
            <div className="right-meta">
              <span className="badge">{student.department}</span>
              <span className="score">{student.marks}%</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const StudentListWithLogger = withLogger(StudentList, 'StudentList');
export default StudentListWithLogger;
