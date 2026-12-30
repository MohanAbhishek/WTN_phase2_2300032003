import React, { useCallback, useState } from 'react';
import EventsDemo from './components/EventsDemo';
import RefsDemo from './components/RefsDemo';
import ClassLifecycleDemo from './components/ClassLifecycleDemo';
import FunctionalLifecycleDemo from './components/FunctionalLifecycleDemo';

function App() {
  const [showClassComp, setShowClassComp] = useState(true);
  const [showFuncComp, setShowFuncComp] = useState(true);
  const [logs, setLogs] = useState([]);

  const addLog = useCallback((message) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [`[${time}] ${message}`, ...prev].slice(0, 14));
  }, []);

  return (
    <div className="app-shell">
      <header className="site-header">
        <h1>Student Management System</h1>
        <p>Day 17 – React Events, useRef, Class Lifecycle Methods &amp; useEffect</p>
      </header>

      <main className="container">
        <EventsDemo />
        <RefsDemo />

        <section className="panel">
          <h2>Exercises 3 &amp; 4: Class Lifecycle vs. useEffect</h2>
          <p className="muted">
            Mount/unmount each component or click "Enroll Student (+1)" to watch lifecycle callbacks fire in real time.
          </p>

          <div className="btn-row" style={{ marginBottom: '16px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowClassComp((prev) => !prev)}
            >
              {showClassComp ? 'Unmount Class Component' : 'Mount Class Component'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowFuncComp((prev) => !prev)}
            >
              {showFuncComp ? 'Unmount Functional Component' : 'Mount Functional Component'}
            </button>
            <button type="button" className="btn btn-danger" onClick={() => setLogs([])}>
              Clear Log
            </button>
          </div>

          <div className="lifecycle-grid">
            {showClassComp && <ClassLifecycleDemo onLog={addLog} />}
            {showFuncComp && <FunctionalLifecycleDemo onLog={addLog} />}
          </div>

          <div className="log-panel">
            <h4>Lifecycle Event Log</h4>
            {logs.length === 0 ? (
              <p className="muted">No lifecycle events logged yet.</p>
            ) : (
              <ul>
                {logs.map((entry, idx) => (
                  <li key={idx}>{entry}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
