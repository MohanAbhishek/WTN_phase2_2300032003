import React, { useCallback, useState } from 'react';
import StudentListWithLogger from './components/StudentList';
import CourseListWithLogger from './components/CourseList';
import FilterProvider from './components/FilterProvider';
import PatternsComparison from './components/PatternsComparison';
import { initialStudents, initialCourses } from './data/mockData';

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [courses, setCourses] = useState(initialCourses);
  const [showStudentList, setShowStudentList] = useState(true);
  const [showCourseList, setShowCourseList] = useState(true);
  const [logs, setLogs] = useState([]);

  const addLog = useCallback((message) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [`[${timestamp}] ${message}`, ...prev].slice(0, 14));
  }, []);

  const handleAddStudent = () => {
    const nextId = students.length > 0 ? Math.max(...students.map((s) => s.id)) + 1 : 101;
    setStudents((prev) => [
      ...prev,
      { id: nextId, name: `Student ${nextId}`, department: 'CSE', marks: 85 }
    ]);
  };

  const handleAddCourse = () => {
    const nextNum = 400 + courses.length;
    setCourses((prev) => [
      ...prev,
      { id: `CS${nextNum}`, title: `Elective Course ${nextNum}`, department: 'IT', credits: 3 }
    ]);
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <h1>Student Management System</h1>
        <p>Day 19 – Higher Order Components (withLogger) &amp; Render Props</p>
      </header>

      <main className="container">
        {/* Exercises 1 & 2: HOC withLogger wrapping StudentList and CourseList */}
        <section className="panel">
          <h2>Exercises 1 &amp; 2: Higher Order Component (<code>withLogger</code>)</h2>
          <p className="muted">
            Both <code>StudentList</code> and <code>CourseList</code> are wrapped with <code>withLogger</code>.
            Add records or toggle mount/unmount to observe logs in the panel below and in the browser DevTools Console.
          </p>

          <div className="btn-row" style={{ marginBottom: '16px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowStudentList((prev) => !prev)}
            >
              {showStudentList ? 'Unmount StudentList' : 'Mount StudentList'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowCourseList((prev) => !prev)}
            >
              {showCourseList ? 'Unmount CourseList' : 'Mount CourseList'}
            </button>
            <button type="button" className="btn btn-danger" onClick={() => setLogs([])}>
              Clear Logs
            </button>
          </div>

          <div className="two-col">
            {showStudentList && (
              <StudentListWithLogger
                students={students}
                onAddStudent={handleAddStudent}
                onLog={addLog}
              />
            )}
            {showCourseList && (
              <CourseListWithLogger
                courses={courses}
                onAddCourse={handleAddCourse}
                onLog={addLog}
              />
            )}
          </div>

          <div className="log-panel">
            <h4>withLogger Live Output (also printed to browser console)</h4>
            {logs.length === 0 ? (
              <p className="muted">No HOC logs recorded yet.</p>
            ) : (
              <ul>
                {logs.map((entry, idx) => (
                  <li key={idx}>{entry}</li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Exercise 3: Render Props Example */}
        <section className="panel">
          <h2>Exercise 3: Render Props Example (<code>FilterProvider</code>)</h2>
          <p className="muted">
            <code>FilterProvider</code> encapsulates search and department filtering state and passes it to any custom UI via its <code>render</code> prop.
          </p>

          <FilterProvider
            items={students}
            searchField="name"
            render={({ query, setQuery, department, setDepartment, filteredItems, totalCount }) => (
              <div>
                <div className="filter-bar">
                  <input
                    type="text"
                    placeholder="Filter students by name via Render Prop..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <select value={department} onChange={(e) => setDepartment(e.target.value)}>
                    <option value="ALL">All Departments</option>
                    <option value="CSE">CSE</option>
                    <option value="ECE">ECE</option>
                    <option value="IT">IT</option>
                  </select>
                  <span className="count-tag">
                    Showing {filteredItems.length} of {totalCount}
                  </span>
                </div>

                <div className="mini-grid">
                  {filteredItems.map((student) => (
                    <div key={student.id} className="mini-card">
                      <strong>{student.name}</strong>
                      <span className="subtext">
                        ID #{student.id} &bull; {student.department} &bull; {student.marks}%
                      </span>
                    </div>
                  ))}
                  {filteredItems.length === 0 && (
                    <p className="muted">No students match your current filter.</p>
                  )}
                </div>
              </div>
            )}
          />
        </section>

        {/* Exercise 4: Comparison */}
        <PatternsComparison />
      </main>
    </div>
  );
}

export default App;
