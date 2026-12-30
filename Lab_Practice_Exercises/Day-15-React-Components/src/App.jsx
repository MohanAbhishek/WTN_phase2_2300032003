import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import StudentList from './components/StudentList';
import StudentDetails from './components/StudentDetails';
import { studentsData } from './data/students';

function App() {
  const [selectedStudent, setSelectedStudent] = useState(studentsData[0]);

  return (
    <div className="app-shell">
      <Header />

      <main className="main-layout">
        <StudentList
          students={studentsData}
          selectedStudentId={selectedStudent.studentId}
          onSelectStudent={setSelectedStudent}
        />
        <StudentDetails student={selectedStudent} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
