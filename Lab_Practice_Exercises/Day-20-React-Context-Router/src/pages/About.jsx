import React from 'react';

function About() {
  return (
    <section className="panel">
      <span className="tag">About This Application</span>
      <h1>Wipro TalentNext – Day 20 Lab</h1>
      <p className="muted">
        This React application demonstrates client-side routing with React Router v6 and global state management
        using the React Context API.
      </p>

      <ul className="about-list">
        <li><strong>Multi-Page SPA Navigation:</strong> Seamless transitions across Home, Student Dashboard, Courses, and About without full page reloads.</li>
        <li><strong>AuthContext:</strong> Manages authenticated user state, login, and logout across the entire component tree.</li>
        <li><strong>StudentContext:</strong> Shares student records across Home and Student Dashboard without prop drilling.</li>
        <li><strong>ProtectedRoute:</strong> Blocks unauthenticated access to <code>/student</code>, redirects to <code>/login</code>, and returns the user to the dashboard after signing in.</li>
      </ul>
    </section>
  );
}

export default About;
