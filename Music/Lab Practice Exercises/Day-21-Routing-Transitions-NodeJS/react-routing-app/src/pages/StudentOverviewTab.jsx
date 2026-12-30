import React from 'react';
import { useOutletContext } from 'react-router-dom';

function StudentOverviewTab() {
  const { student } = useOutletContext();
  return (
    <div className="page-transition">
      <h3>Profile Overview</h3>
      <p><strong>Student ID:</strong> #{student.id}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Enrolled Courses:</strong> {student.courses.length}</p>
    </div>
  );
}

export default StudentOverviewTab;
