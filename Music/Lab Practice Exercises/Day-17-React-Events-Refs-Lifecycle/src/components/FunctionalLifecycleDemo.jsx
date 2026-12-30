import React, { useEffect, useRef, useState } from 'react';

function FunctionalLifecycleDemo({ onLog }) {
  const [seconds, setSeconds] = useState(0);
  const [studentCount, setStudentCount] = useState(5);
  const isFirstRender = useRef(true);

  // Equivalent to componentDidMount() + componentWillUnmount()
  useEffect(() => {
    onLog('[useEffect] Mount -> Component mounted & timer started');
    const timerId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timerId);
      onLog('[useEffect] Cleanup (Unmount) -> Timer cleared & component unmounted');
    };
  }, [onLog]);

  // Equivalent to componentDidUpdate() for studentCount
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    onLog(`[useEffect] Update -> studentCount updated to ${studentCount}`);
  }, [studentCount, onLog]);

  return (
    <div className="lifecycle-card func-card">
      <h3>Functional Component (useEffect)</h3>
      <p className="muted">Implements identical mount, update, and unmount cleanup using <code>useEffect</code>.</p>
      <div className="metrics-row">
        <span>Active Timer: <strong>{seconds}s</strong></span>
        <span>Students: <strong>{studentCount}</strong></span>
      </div>
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => setStudentCount((prev) => prev + 1)}
      >
        Enroll Student (+1)
      </button>
    </div>
  );
}

export default FunctionalLifecycleDemo;
