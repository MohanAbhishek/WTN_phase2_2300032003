function calculateGrade(marks) {
  if (marks >= 90) return 'A+';
  if (marks >= 80) return 'A';
  if (marks >= 70) return 'B';
  if (marks >= 60) return 'C';
  return 'F';
}

function formatStudentSummary(student) {
  return `#${student.studentId} ${student.studentName} (${student.department}) - Marks: ${student.marks} [Grade ${calculateGrade(student.marks)}]`;
}

module.exports = {
  calculateGrade,
  formatStudentSummary
};
