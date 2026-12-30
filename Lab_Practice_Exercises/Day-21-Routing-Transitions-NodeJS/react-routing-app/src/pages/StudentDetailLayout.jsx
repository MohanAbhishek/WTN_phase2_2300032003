import React from 'react';
import { NavLink, Outlet, useNavigate, useParams } from 'react-router-dom';
import { students } from '../data/students';

function StudentDetailLayout() {
  const { id } = useParams();
  const navigate = useNavigate();

  const currentIndex = students.findIndex((s) => s.id === id);
  const student = students[currentIndex];

  if (!student) {
    return (
      <section className="panel page-transition">
        <h2>Student Not Found</h2>
        <p className="muted">No student exists with ID <strong>{id}</strong>.</p>
        <button type="button" className="btn btn-primary" onClick={() => navigate('/students')}>
          Back to Students
        </button>
      </section>
    );
  }

  const prevStudent = students[(currentIndex - 1 + students.length) % students.length];
  const nextStudent = students[(currentIndex + 1) % students.length];

  return (
    <section className="panel page-transition" key={student.id}>
      <div className="detail-header">
        <div>
          <span className="tag">Dynamic Route: /students/{student.id}</span>
          <h2>{student.name}</h2>
          <p className="muted">{student.department} &bull; Semester {student.semester} &bull; {student.email}</p>
        </div>
        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={() => navigate(`/students/${prevStudent.id}`)}>
            &larr; Prev
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate(`/students/${nextStudent.id}`)}>
            Next &rarr;
          </button>
        </div>
      </div>

      {/* Nested child tabs inside /students/:id */}
      <nav className="sub-tabs">
        <NavLink to={`/students/${student.id}`} end className={({ isActive }) => (isActive ? 'tab active' : 'tab')}>
          Overview
        </NavLink>
        <NavLink to={`/students/${student.id}/courses`} className={({ isActive }) => (isActive ? 'tab active' : 'tab')}>
          Courses
        </NavLink>
        <NavLink to={`/students/${student.id}/marks`} className={({ isActive }) => (isActive ? 'tab active' : 'tab')}>
          Marks
        </NavLink>
      </nav>

      <div className="tab-body">
        <Outlet context={{ student }} />
      </div>
    </section>
  );
}

export default StudentDetailLayout;
