import React from 'react';

function StudentTable({
  students,
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  onEdit,
  onDelete,
  onRefresh,
  loading,
  deletingId
}) {
  return (
    <section className="panel">
      <div className="table-header-row">
        <div>
          <h2>Student Directory ({students.length})</h2>
          <p className="muted">Live records fetched from Spring Boot REST API (<code>GET /students</code>).</p>
        </div>
        <button type="button" className="btn btn-secondary" onClick={onRefresh} disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh List'}
        </button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name, email, or student ID..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <select value={departmentFilter} onChange={(e) => onDepartmentChange(e.target.value)}>
          <option value="ALL">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
          <option value="AI & DS">AI &amp; DS</option>
          <option value="MECH">MECH</option>
        </select>
      </div>

      {loading ? (
        <div className="loading-box">
          <div className="spinner" />
          <p>Loading students from Spring Boot API...</p>
        </div>
      ) : students.length === 0 ? (
        <p className="empty-state">No matching student records found.</p>
      ) : (
        <div className="table-wrap">
          <table className="students-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Email</th>
                <th>Marks</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => {
                const isPass = Number(student.marks) >= 40;
                return (
                  <tr key={student.studentId}>
                    <td><strong>#{student.studentId}</strong></td>
                    <td>{student.studentName}</td>
                    <td><span className="dept-badge">{student.department}</span></td>
                    <td>{student.email}</td>
                    <td><strong>{student.marks}</strong> / 100</td>
                    <td>
                      <span className={`pill ${isPass ? 'pill-pass' : 'pill-fail'}`}>
                        {isPass ? 'PASS' : 'FAIL'}
                      </span>
                    </td>
                    <td>
                      <div className="action-btns">
                        <button
                          type="button"
                          className="btn-sm btn-edit"
                          onClick={() => onEdit(student)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn-sm btn-delete"
                          onClick={() => onDelete(student.studentId)}
                          disabled={deletingId === student.studentId}
                        >
                          {deletingId === student.studentId ? 'Deleting...' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentTable;
