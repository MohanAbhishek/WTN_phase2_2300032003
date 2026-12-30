import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import StudentsLayout from './pages/StudentsLayout';
import StudentsIndex from './pages/StudentsIndex';
import StudentDetailLayout from './pages/StudentDetailLayout';
import StudentOverviewTab from './pages/StudentOverviewTab';
import StudentCoursesTab from './pages/StudentCoursesTab';
import StudentMarksTab from './pages/StudentMarksTab';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/students" element={<StudentsLayout />}>
              <Route index element={<StudentsIndex />} />
              <Route path=":id" element={<StudentDetailLayout />}>
                <Route index element={<StudentOverviewTab />} />
                <Route path="courses" element={<StudentCoursesTab />} />
                <Route path="marks" element={<StudentMarksTab />} />
              </Route>
            </Route>
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
