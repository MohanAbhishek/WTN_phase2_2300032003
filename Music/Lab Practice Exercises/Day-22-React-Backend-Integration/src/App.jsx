import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  createStudent,
  deleteStudent,
  extractErrorMessage,
  getAllStudents,
  updateStudent
} from './api/studentApi';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [editingStudent, setEditingStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('ALL');

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getAllStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const showSuccess = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const handleSaveStudent = async (payload) => {
    setSubmitting(true);
    setError('');
    setSuccessMsg('');
    try {
      if (editingStudent) {
        const updated = await updateStudent(editingStudent.studentId, payload);
        setStudents((prev) =>
          prev.map((s) => (s.studentId === editingStudent.studentId ? updated : s))
        );
        setEditingStudent(null);
        showSuccess(`Student #${updated.studentId} (${updated.studentName}) updated successfully.`);
      } else {
        const created = await createStudent(payload);
        setStudents((prev) => [...prev, created]);
        showSuccess(`Student #${created.studentId} (${created.studentName}) registered successfully.`);
      }
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteStudent = async (id) => {
    const confirmed = window.confirm(`Are you sure you want to delete student ID #${id}?`);
    if (!confirmed) return;

    setDeletingId(id);
    setError('');
    setSuccessMsg('');
    try {
      await deleteStudent(id);
      setStudents((prev) => prev.filter((s) => s.studentId !== id));
      if (editingStudent?.studentId === id) {
        setEditingStudent(null);
      }
      showSuccess(`Student #${id} deleted successfully.`);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  };

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return students.filter((s) => {
      const matchesQuery =
        !q ||
        String(s.studentName || '').toLowerCase().includes(q) ||
        String(s.email || '').toLowerCase().includes(q) ||
        String(s.studentId || '').includes(q);
      const matchesDept = departmentFilter === 'ALL' || s.department === departmentFilter;
      return matchesQuery && matchesDept;
    });
  }, [students, searchQuery, departmentFilter]);

  const averageMarks = useMemo(() => {
    if (students.length === 0) return '0.0';
    const sum = students.reduce((acc, s) => acc + Number(s.marks || 0), 0);
    return (sum / students.length).toFixed(1);
  }, [students]);

  const passCount = useMemo(
    () => students.filter((s) => Number(s.marks || 0) >= 40).length,
    [students]
  );

  return (
    <div className="app-shell">
      <header className="site-header">
        <h1>Student Management System – Mini Project</h1>
        <p>Day 22 – React JS Frontend Integrated with Spring Boot REST APIs (Axios)</p>
      </header>

      <main className="container">
        {/* Summary Stats */}
        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Total Students</span>
            <strong className="stat-value">{students.length}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Average Marks</span>
            <strong className="stat-value">{averageMarks}%</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Pass Count (&ge; 40)</span>
            <strong className="stat-value text-pass">
              {passCount} / {students.length}
            </strong>
          </div>
        </section>

        {/* Exercise 3: Global Error & Success Banners */}
        {error && (
          <div className="alert alert-error alert-flex">
            <span>{error}</span>
            <button type="button" className="btn-sm btn-retry" onClick={fetchStudents}>
              Retry
            </button>
          </div>
        )}

        {successMsg && <div className="alert alert-success">{successMsg}</div>}

        {/* Exercise 2: Registration & Update Form */}
        <StudentForm
          editingStudent={editingStudent}
          onSave={handleSaveStudent}
          onCancelEdit={() => setEditingStudent(null)}
          submitting={submitting}
        />

        {/* Exercise 2 & 3: Student List, Search, Delete & Loading State */}
        <StudentTable
          students={filteredStudents}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          departmentFilter={departmentFilter}
          onDepartmentChange={setDepartmentFilter}
          onEdit={setEditingStudent}
          onDelete={handleDeleteStudent}
          onRefresh={fetchStudents}
          loading={loading}
          deletingId={deletingId}
        />
      </main>
    </div>
  );
}

export default App;
