import React, { useState } from 'react';
import ControlledStudentForm from './components/ControlledStudentForm';
import UncontrolledStudentForm from './components/UncontrolledStudentForm';
import SubmittedStudentsList from './components/SubmittedStudentsList';

function App() {
  const [submittedStudents, setSubmittedStudents] = useState([]);

  const handleAddStudent = (student) => {
    setSubmittedStudents((prev) => [student, ...prev]);
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <h1>Student Registration Portal</h1>
        <p>Day 18 – Composable Components, Controlled &amp; Uncontrolled Forms, and Validation</p>
      </header>

      <main className="container">
        <div className="forms-grid">
          <ControlledStudentForm onSubmitStudent={handleAddStudent} />
          <UncontrolledStudentForm onSubmitStudent={handleAddStudent} />
        </div>

        <SubmittedStudentsList students={submittedStudents} />
      </main>
    </div>
  );
}

export default App;
