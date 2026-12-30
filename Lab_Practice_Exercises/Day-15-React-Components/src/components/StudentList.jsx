import React from 'react';
import StudentCard from './StudentCard';

function StudentList({ students, selectedStudentId, onSelectStudent }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Student Directory ({students.length} Records)</h2>
        <p>Click any student card to view full details.</p>
      </div>

      <div className="cards-grid">
        {students.map((student) => (
          <StudentCard
            key={student.studentId}
            student={student}
            isSelected={student.studentId === selectedStudentId}
            onSelect={onSelectStudent}
          />
        ))}
      </div>
    </section>
  );
}

export default StudentList;
