import React, { useState } from 'react';

function MarksCalculator() {
  const [marks, setMarks] = useState({
    java: '85',
    springBoot: '90',
    reactJs: '88',
    mysql: '82'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMarks((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const scores = Object.values(marks).map((val) => {
    const num = parseFloat(val);
    return Number.isNaN(num) ? 0 : Math.min(100, Math.max(0, num));
  });

  const total = scores.reduce((sum, score) => sum + score, 0);
  const average = scores.length > 0 ? total / scores.length : 0;
  const allSubjectsPassed = scores.every((score) => score >= 40);
  const isPass = average >= 40 && allSubjectsPassed;

  return (
    <section className="panel">
      <h2>Exercise 3: Marks Calculator</h2>
      <p className="muted">Enter subject marks (0–100) to calculate Total, Average, and Pass/Fail status.</p>

      <div className="form-grid">
        <label className="field">
          <span>Java</span>
          <input type="number" name="java" min="0" max="100" value={marks.java} onChange={handleChange} />
        </label>
        <label className="field">
          <span>Spring Boot</span>
          <input type="number" name="springBoot" min="0" max="100" value={marks.springBoot} onChange={handleChange} />
        </label>
        <label className="field">
          <span>React JS</span>
          <input type="number" name="reactJs" min="0" max="100" value={marks.reactJs} onChange={handleChange} />
        </label>
        <label className="field">
          <span>MySQL</span>
          <input type="number" name="mysql" min="0" max="100" value={marks.mysql} onChange={handleChange} />
        </label>
      </div>

      <div className="calc-summary">
        <div className="stat-box">
          <span className="stat-label">Total Marks</span>
          <span className="stat-value">{total} / 400</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Average</span>
          <span className="stat-value">{average.toFixed(2)}%</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Result</span>
          <span className={`stat-value ${isPass ? 'text-pass' : 'text-fail'}`}>
            {isPass ? 'PASS' : 'FAIL'}
          </span>
        </div>
      </div>
    </section>
  );
}

export default MarksCalculator;
