import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [username, setUsername] = useState('Aarav Sharma');
  const [email, setEmail] = useState('aarav.sharma@example.com');
  const [role, setRole] = useState('Student');
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = location.state?.from?.pathname || '/student';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !email.trim()) {
      setError('Please enter both username and email.');
      return;
    }
    login({ username, email, role });
    navigate(fromPath, { replace: true });
  };

  return (
    <section className="panel login-panel">
      <span className="tag">Authentication Context</span>
      <h1>Sign In to Student Portal</h1>
      {location.state?.from && (
        <p className="alert-info">
          You must log in to access <strong>{fromPath}</strong>.
        </p>
      )}
      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit} className="stack">
        <label className="field">
          <span>Username</span>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your name"
          />
        </label>

        <label className="field">
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </label>

        <label className="field">
          <span>Role</span>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="Student">Student</option>
            <option value="Faculty">Faculty</option>
            <option value="Admin">Admin</option>
          </select>
        </label>

        <button type="submit" className="btn btn-primary">
          Login &amp; Continue
        </button>
      </form>
    </section>
  );
}

export default Login;
