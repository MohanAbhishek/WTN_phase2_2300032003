// Exercise 6: Simple Node.js HTTP server returning student information in JSON format
const http = require('http');
const { calculateGrade } = require('./modules/studentHelper');

const PORT = 3002;

const students = [
  { studentId: 101, studentName: 'Aarav Sharma', department: 'CSE', email: 'aarav@example.com', marks: 92 },
  { studentId: 102, studentName: 'Priya Nair', department: 'ECE', email: 'priya@example.com', marks: 88 },
  { studentId: 103, studentName: 'Rohan Verma', department: 'IT', email: 'rohan@example.com', marks: 81 },
  { studentId: 104, studentName: 'Sneha Reddy', department: 'CSE', email: 'sneha@example.com', marks: 95 }
].map((s) => ({ ...s, grade: calculateGrade(s.marks) }));

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'GET' && (req.url === '/' || req.url === '/api/students')) {
    res.writeHead(200);
    res.end(JSON.stringify({ count: students.length, students }, null, 2));
    return;
  }

  const match = req.url.match(/^\/api\/students\/(\d+)$/);
  if (req.method === 'GET' && match) {
    const id = Number(match[1]);
    const student = students.find((s) => s.studentId === id);
    if (student) {
      res.writeHead(200);
      res.end(JSON.stringify(student, null, 2));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ message: `Student not found with ID: ${id}` }, null, 2));
    }
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ message: 'Route not found. Try GET /api/students or GET /api/students/101' }, null, 2));
});

server.listen(PORT, () => {
  console.log(`[Exercise 6] Student JSON Server running at http://localhost:${PORT}/api/students`);
});
