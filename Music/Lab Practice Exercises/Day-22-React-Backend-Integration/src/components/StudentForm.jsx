import React, { useEffect, useState } from 'react';

const EMPTY_FORM = {
  studentName: '',
  department: 'CSE',
  email: '',
  marks: ''
};

function StudentForm({ editingStudent, onSave, onCancelEdit, submitting }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        studentName: editingStudent.studentName || '',
        department: editingStudent.department || 'CSE',
        email: editingStudent.email || '',
        marks: editingStudent.marks !== undefined && editingStudent.marks !== null ? String(editingStudent.marks) : ''
      });
      setValidationError('');
    } else {
      setFormData(EMPTY_FORM);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = formData.studentName.trim();
    const email = formData.email.trim();
    const marksNum = Number(formData.marks);

    if (!name) {
      setValidationError('Student name is required.');
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setValidationError('Please enter a valid email address.');
      return;
    }
    if (formData.marks === '' || Number.isNaN(marksNum) || marksNum < 0 || marksNum > 100) {
      setValidationError('Marks must be a number between 0 and 100.');
      return;
    }

    onSave({
      studentName: name,
      department: formData.department,
      email,
      marks: marksNum
    });
  };

  return (
    <section className="panel">
      <h2>{editingStudent ? `Update Student #${editingStudent.studentId}` : 'Register New Student'}</h2>
      <p className="muted">
        {editingStudent
          ? 'Modify the fields below and click Update Student to send a PUT /students/{id} request.'
          : 'Fill out the form below to send a POST /students request to the Spring Boot backend.'}
      </p>

      {validationError && <div className="alert alert-error">{validationError}</div>}

      <form className="student-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <label className="field">
            <span>Student Name *</span>
            <input
              type="text"
              name="studentName"
              placeholder="e.g., Aarav Sharma"
              value={formData.studentName}
              onChange={handleChange}
              disabled={submitting}
            />
          </label>

          <label className="field">
            <span>Department *</span>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              disabled={submitting}
            >
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="IT">IT</option>
              <option value="AI & DS">AI &amp; DS</option>
              <option value="MECH">MECH</option>
            </select>
          </label>

          <label className="field">
            <span>Email *</span>
            <input
              type="email"
              name="email"
              placeholder="e.g., aarav@example.com"
              value={formData.email}
              onChange={handleChange}
              disabled={submitting}
            />
          </label>

          <label className="field">
            <span>Marks (0–100) *</span>
            <input
              type="number"
              name="marks"
              min="0"
              max="100"
              step="0.5"
              placeholder="e.g., 89.5"
              value={formData.marks}
              onChange={handleChange}
              disabled={submitting}
            />
          </label>
        </div>

        <div className="btn-row">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting
              ? 'Saving...'
              : editingStudent
              ? 'Update Student (PUT)'
              : 'Register Student (POST)'}
          </button>

          {editingStudent && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
              disabled={submitting}
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
