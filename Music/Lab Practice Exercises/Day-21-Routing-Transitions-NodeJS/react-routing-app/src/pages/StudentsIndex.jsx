import React from 'react';
import { Link } from 'react-router-dom';
import { students } from '../data/students';

function StudentsIndex() {
  return (
    <section className="panel page-transition">
      <h2>Select a Student Profile</h2>
      <p className="muted">Click any student from the sidebar or below to open their dynamic route.</p>
      <div className="cards-grid">
        {students.map((s) => (
          <Link key={s.id} to={`/students/${s.id}`} className="student-link-card">
            <strong>{s.name}</strong>
            <span className="muted">ID #{s.id} &bull; {s.department}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default StudentsIndex;
