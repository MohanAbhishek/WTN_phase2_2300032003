import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useStudents } from '../context/StudentContext';

function Home() {
  const { isAuthenticated, user } = useAuth();
  const { students } = useStudents();

  return (
    <section className="panel">
      <span className="tag">Day 20 – Context API &amp; React Router</span>
      <h1>Welcome to the Student Management Portal</h1>
      <p className="muted">
        Navigate seamlessly between Home, Student Dashboard, Courses, and About using React Router v6,
        powered by global state from Context API and route protection.
      </p>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Registered Students (Context API)</span>
          <strong className="stat-number">{students.length}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Authentication Status</span>
          <strong className={`stat-number ${isAuthenticated ? 'text-green' : 'text-amber'}`}>
            {isAuthenticated ? `Logged in as ${user.username}` : 'Guest (Not Logged In)'}
          </strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Protected Route</span>
          <strong className="stat-number">/student</strong>
        </div>
      </div>

      <div className="btn-row">
        <Link to="/student" className="btn btn-primary">
          Open Student Dashboard
        </Link>
        <Link to="/courses" className="btn btn-secondary">
          Browse Courses
        </Link>
        {!isAuthenticated && (
          <Link to="/login" className="btn btn-outline">
            Sign In
          </Link>
        )}
      </div>
    </section>
  );
}

export default Home;
