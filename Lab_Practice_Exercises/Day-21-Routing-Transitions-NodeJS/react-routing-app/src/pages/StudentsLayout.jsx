import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { students } from '../data/students';

function StudentsLayout() {
  return (
    <div className="nested-layout page-transition">
      <aside className="sidebar panel">
        <h3>Students ({students.length})</h3>
        <p className="muted">Select a student (Dynamic Route <code>/students/:id</code>)</p>
        <ul className="sidebar-list">
          {students.map((student) => (
            <li key={student.id}>
              <NavLink
                to={`/students/${student.id}`}
                className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')}
              >
                <span>{student.name}</span>
                <span className="badge">#{student.id}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </aside>

      <div className="nested-content">
        <Outlet />
      </div>
    </div>
  );
}

export default StudentsLayout;
