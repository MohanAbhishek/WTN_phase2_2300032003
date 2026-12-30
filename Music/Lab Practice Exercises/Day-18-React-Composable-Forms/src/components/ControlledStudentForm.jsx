import React, { useState } from 'react';
import FormCard from './FormCard';
import FormField from './FormField';
import { validateStudentForm } from '../utils/validation';

const INITIAL_STATE = {
  studentName: '',
  rollNumber: '',
  email: '',
  department: '',
  gender: ''
};

function ControlledStudentForm({ onSubmitStudent }) {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateStudentForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmitStudent({
      id: Date.now(),
      ...formData,
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim().toUpperCase(),
      email: formData.email.trim(),
      formType: 'Controlled'
    });

    setFormData(INITIAL_STATE);
    setErrors({});
  };

  return (
    <FormCard
      title="Student Registration Form"
      subtitle="Exercise 1, 2 & 4: Controlled inputs managed by React useState with live validation."
      badge="Controlled"
    >
      <form onSubmit={handleSubmit} noValidate>
        <FormField label="Student Name *" htmlFor="ctrl-name" error={errors.studentName}>
          <input
            id="ctrl-name"
            name="studentName"
            type="text"
            placeholder="e.g., Aarav Sharma"
            value={formData.studentName}
            onChange={handleChange}
          />
        </FormField>

        <FormField label="Roll Number *" htmlFor="ctrl-roll" error={errors.rollNumber}>
          <input
            id="ctrl-roll"
            name="rollNumber"
            type="text"
            placeholder="e.g., 23CSE101"
            value={formData.rollNumber}
            onChange={handleChange}
          />
        </FormField>

        <FormField label="Email *" htmlFor="ctrl-email" error={errors.email}>
          <input
            id="ctrl-email"
            name="email"
            type="email"
            placeholder="e.g., aarav@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </FormField>

        <FormField label="Department *" htmlFor="ctrl-dept" error={errors.department}>
          <select id="ctrl-dept" name="department" value={formData.department} onChange={handleChange}>
            <option value="">-- Select Department --</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="IT">IT</option>
            <option value="AI & DS">AI &amp; DS</option>
            <option value="MECH">MECH</option>
          </select>
        </FormField>

        <FormField label="Gender *" htmlFor="ctrl-gender" error={errors.gender}>
          <div className="radio-group" id="ctrl-gender">
            {['Male', 'Female', 'Other'].map((option) => (
              <label key={option} className="radio-label">
                <input
                  type="radio"
                  name="gender"
                  value={option}
                  checked={formData.gender === option}
                  onChange={handleChange}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </FormField>

        <button type="submit" className="btn btn-primary btn-full">
          Register Student (Controlled)
        </button>
      </form>
    </FormCard>
  );
}

export default ControlledStudentForm;
