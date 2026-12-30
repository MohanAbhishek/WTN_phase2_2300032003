import React, { useState } from 'react';
import StudentCard from './StudentCard';

const INITIAL_STUDENTS = [
  { studentId: 101, studentName: 'Aarav Sharma', department: 'CSE', marks: 92 },
  { studentId: 102, studentName: 'Priya Nair', department: 'ECE', marks: 88 },
  { studentId: 103, studentName: 'Rohan Verma', department: 'IT', marks: 76 },
  { studentId: 104, studentName: 'Sneha Reddy', department: 'CSE', marks: 95 },
  { studentId: 105, studentName: 'Vikram Das', department: 'MECH', marks: 35 }
];

function StudentSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');

  const filteredStudents = INITIAL_STUDENTS.filter((student) => {
    const matchesQuery =
      student.studentName.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      String(student.studentId).includes(searchQuery.trim());
    const matchesDept = selectedDept === 'ALL' || student.department === selectedDept;
    return matchesQuery && matchesDept;
  });

  return (
    <section className="panel">
      <h2>Exercise 1 &amp; 4: StudentCard (Props) &amp; Student Search (State)</h2>
      <p className="muted">
        Search by student name or ID and filter by department. Each card receives <code>studentId</code>,{' '}
        <code>studentName</code>, <code>department</code>, and <code>marks</code> as props.
      </p>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by student name or ID..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select value={selectedDept} onChange={(e) => setSelectedDept(e.target.value)}>
          <option value="ALL">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
          <option value="MECH">MECH</option>
        </select>
      </div>

      {filteredStudents.length === 0 ? (
        <p className="empty-state">No students match "{searchQuery}".</p>
      ) : (
        <div className="cards-grid">
          {filteredStudents.map((student) => (
            <StudentCard
              key={student.studentId}
              studentId={student.studentId}
              studentName={student.studentName}
              department={student.department}
              marks={student.marks}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default StudentSearch;
