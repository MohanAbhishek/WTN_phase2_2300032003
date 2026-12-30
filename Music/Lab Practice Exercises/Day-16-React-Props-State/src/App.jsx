import React from 'react';
import CounterApp from './components/CounterApp';
import MarksCalculator from './components/MarksCalculator';
import StudentSearch from './components/StudentSearch';

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <h1>Student Management System</h1>
        <p>Day 16 – React Props &amp; State (StudentCard, Counter, Marks Calculator, Student Search)</p>
      </header>

      <main className="container">
        <div className="top-grid">
          <CounterApp />
          <MarksCalculator />
        </div>
        <StudentSearch />
      </main>
    </div>
  );
}

export default App;
