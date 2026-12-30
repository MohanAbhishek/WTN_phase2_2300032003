import React from 'react';
import { useOutletContext } from 'react-router-dom';

function StudentMarksTab() {
  const { student } = useOutletContext();
  return (
    <div className="page-transition">
      <h3>Subject Marks (Nested Route: /students/{student.id}/marks)</h3>
      <ul className="simple-list">
        {student.marks.map((item) => (
          <li key={item.subject}>
            <span>{item.subject}</span>
            <strong>{item.score} / 100</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentMarksTab;
