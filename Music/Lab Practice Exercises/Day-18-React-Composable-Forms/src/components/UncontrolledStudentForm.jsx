import React, { useRef, useState } from 'react';
import FormCard from './FormCard';
import FormField from './FormField';
import { validateStudentForm } from '../utils/validation';

function UncontrolledStudentForm({ onSubmitStudent }) {
  const formRef = useRef(null);
  const nameRef = useRef(null);
  const rollRef = useRef(null);
  const emailRef = useRef(null);
  const deptRef = useRef(null);

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const formElement = formRef.current;
    const selectedGender = formElement.querySelector('input[name="unctrl-gender"]:checked')?.value || '';

    const values = {
      studentName: nameRef.current?.value || '',
      rollNumber: rollRef.current?.value || '',
      email: emailRef.current?.value || '',
      department: deptRef.current?.value || '',
      gender: selectedGender
    };

    const validationErrors = validateStudentForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmitStudent({
      id: Date.now(),
      studentName: values.studentName.trim(),
      rollNumber: values.rollNumber.trim().toUpperCase(),
      email: values.email.trim(),
      department: values.department,
      gender: values.gender,
      formType: 'Uncontrolled'
    });

    formElement.reset();
    setErrors({});
  };

  return (
    <FormCard
      title="Student Registration Form"
      subtitle="Exercise 3 & 4: Uncontrolled inputs read directly from the DOM via useRef on submit."
      badge="Uncontrolled"
    >
      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        <FormField label="Student Name *" htmlFor="unctrl-name" error={errors.studentName}>
          <input id="unctrl-name" ref={nameRef} type="text" placeholder="e.g., Priya Nair" />
        </FormField>

        <FormField label="Roll Number *" htmlFor="unctrl-roll" error={errors.rollNumber}>
          <input id="unctrl-roll" ref={rollRef} type="text" placeholder="e.g., 23ECE204" />
        </FormField>

        <FormField label="Email *" htmlFor="unctrl-email" error={errors.email}>
          <input id="unctrl-email" ref={emailRef} type="email" placeholder="e.g., priya@example.com" />
        </FormField>

        <FormField label="Department *" htmlFor="unctrl-dept" error={errors.department}>
          <select id="unctrl-dept" ref={deptRef} defaultValue="">
            <option value="">-- Select Department --</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="IT">IT</option>
            <option value="AI & DS">AI &amp; DS</option>
            <option value="MECH">MECH</option>
          </select>
        </FormField>

        <FormField label="Gender *" htmlFor="unctrl-gender" error={errors.gender}>
          <div className="radio-group" id="unctrl-gender">
            {['Male', 'Female', 'Other'].map((option) => (
              <label key={option} className="radio-label">
                <input type="radio" name="unctrl-gender" value={option} />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </FormField>

        <button type="submit" className="btn btn-secondary btn-full">
          Register Student (Uncontrolled)
        </button>
      </form>
    </FormCard>
  );
}

export default UncontrolledStudentForm;
