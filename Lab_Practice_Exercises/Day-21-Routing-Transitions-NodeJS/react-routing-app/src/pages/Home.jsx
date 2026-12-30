import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="panel page-transition">
      <span className="tag">Day 21 – Exercises 1, 2 &amp; 3</span>
      <h1>Nested Routing, Dynamic Student IDs &amp; Navigation</h1>
      <p className="muted">
        Explore nested routes under <code>/students</code>, dynamic profile pages via <code>/students/:id</code>,
        and nested sub-tabs (<code>overview</code>, <code>courses</code>, <code>marks</code>) with smooth CSS route transitions.
      </p>
      <div className="btn-row">
        <Link to="/students" className="btn btn-primary">Open Students Directory</Link>
        <Link to="/students/101" className="btn btn-secondary">Jump to Student #101</Link>
      </div>
    </section>
  );
}

export default Home;
