import React, { useState } from 'react';

function EventsDemo() {
  const [studentName, setStudentName] = useState('');
  const [department, setDepartment] = useState('CSE');
  const [submissions, setSubmissions] = useState([
    { id: 1, studentName: 'Aarav Sharma', department: 'CSE' }
  ]);
  const [clickCount, setClickCount] = useState(0);

  const handleNameChange = (e) => {
    setStudentName(e.target.value);
  };

  const handleDeptChange = (e) => {
    setDepartment(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!studentName.trim()) {
      return;
    }
    setSubmissions((prev) => [
      ...prev,
      { id: Date.now(), studentName: studentName.trim(), department }
    ]);
    setStudentName('');
  };

  const handleQuickClick = () => {
    setClickCount((prev) => prev + 1);
  };

  return (
    <section className="panel">
      <h2>Exercise 1: React Events (onClick, onChange, onSubmit)</h2>
      <p className="muted">
        Type a student name (<code>onChange</code>), submit the form (<code>onSubmit</code>), or test the click counter (<code>onClick</code>).
      </p>

      <form className="inline-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter student name..."
          value={studentName}
          onChange={handleNameChange}
        />
        <select value={department} onChange={handleDeptChange}>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
          <option value="AI & DS">AI &amp; DS</option>
        </select>
        <button type="submit" className="btn btn-primary">Add Student</button>
      </form>

      <div className="event-toolbar">
        <button type="button" className="btn btn-secondary" onClick={handleQuickClick}>
          onClick Counter: {clickCount}
        </button>
        <span className="preview-text">
          Live onChange preview: <strong>{studentName || '(empty)'}</strong> ({department})
        </span>
      </div>

      <ul className="item-list">
        {submissions.map((item) => (
          <li key={item.id}>
            <span>{item.studentName}</span>
            <span className="badge">{item.department}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default EventsDemo;
