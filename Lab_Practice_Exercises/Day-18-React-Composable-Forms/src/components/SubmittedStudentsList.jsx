import React from 'react';

function SubmittedStudentsList({ students }) {
  return (
    <section className="panel">
      <h2>Exercise 5: Submitted Student Details ({students.length})</h2>
      <p className="muted">All validated submissions from both Controlled and Uncontrolled forms appear below.</p>

      {students.length === 0 ? (
        <p className="empty-state">No students registered yet. Submit either form above to see details here.</p>
      ) : (
        <div className="table-wrap">
          <table className="students-table">
            <thead>
              <tr>
                <th>Roll Number</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Gender</th>
                <th>Form Mode</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td><strong>{student.rollNumber}</strong></td>
                  <td>{student.studentName}</td>
                  <td>{student.email}</td>
                  <td>{student.department}</td>
                  <td>{student.gender}</td>
                  <td>
                    <span className={`pill ${student.formType === 'Controlled' ? 'pill-blue' : 'pill-purple'}`}>
                      {student.formType}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default SubmittedStudentsList;
