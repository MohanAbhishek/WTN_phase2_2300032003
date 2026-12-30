import React, { createContext, useContext, useState } from 'react';

const StudentContext = createContext(null);

const INITIAL_STUDENTS = [
  { id: 101, name: 'Aarav Sharma', department: 'CSE', email: 'aarav@example.com', marks: 91 },
  { id: 102, name: 'Priya Nair', department: 'ECE', email: 'priya@example.com', marks: 88 },
  { id: 103, name: 'Rohan Verma', department: 'IT', email: 'rohan@example.com', marks: 82 },
  { id: 104, name: 'Sneha Reddy', department: 'CSE', email: 'sneha@example.com', marks: 95 }
];

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(INITIAL_STUDENTS);

  const addStudent = ({ name, department, email, marks }) => {
    const nextId = students.length > 0 ? Math.max(...students.map((s) => s.id)) + 1 : 101;
    const newStudent = {
      id: nextId,
      name: name.trim(),
      department,
      email: email.trim(),
      marks: Number(marks)
    };
    setStudents((prev) => [newStudent, ...prev]);
  };

  return (
    <StudentContext.Provider value={{ students, addStudent }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudents must be used inside a StudentProvider');
  }
  return context;
}
