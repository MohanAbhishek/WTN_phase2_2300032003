import React from 'react';
import { useOutletContext } from 'react-router-dom';

function StudentCoursesTab() {
  const { student } = useOutletContext();
  return (
    <div className="page-transition">
      <h3>Enrolled Courses (Nested Route: /students/{student.id}/courses)</h3>
      <ul className="simple-list">
        {student.courses.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ul>
    </div>
  );
}

export default StudentCoursesTab;
