import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useStudents } from '../context/StudentContext';

function StudentDashboard() {
  const { user } = useAuth();
  const { students, addStudent } = useStudents();

  const [form, setForm] = useState({
    name: '',
    department: 'CSE',
    email: '',
    marks: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || form.marks === '') {
      return;
    }
    addStudent(form);
    setForm({ name: '', department: 'CSE', email: '', marks: '' });
  };

  return (
    <div className="stack">
      <section className="panel">
        <div className="dashboard-header">
          <div>
            <span className="tag tag-green">Protected Route Unlocked</span>
            <h1>Student Dashboard</h1>
            <p className="muted">
              Signed in as <strong>{user.username}</strong> ({user.email}) &bull; Role: <strong>{user.role}</strong> &bull; Session started at {user.loggedInAt}
            </p>
          </div>
        </div>

        <form className="inline-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Student name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <select name="department" value={form.department} onChange={handleChange}>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="IT">IT</option>
            <option value="AI & DS">AI &amp; DS</option>
          </select>
          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="marks"
            min="0"
            max="100"
            placeholder="Marks"
            value={form.marks}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn btn-primary">Add Student</button>
        </form>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Email</th>
                <th>Marks</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>#{student.id}</td>
                  <td><strong>{student.name}</strong></td>
                  <td><span className="dept-badge">{student.department}</span></td>
                  <td>{student.email}</td>
                  <td>{student.marks} / 100</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default StudentDashboard;
