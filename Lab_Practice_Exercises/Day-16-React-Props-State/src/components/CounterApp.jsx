import React, { useState } from 'react';

function CounterApp() {
  const [count, setCount] = useState(0);

  return (
    <section className="panel">
      <h2>Exercise 2: Counter Application (useState)</h2>
      <p className="muted">Demonstrates state updates with increment, decrement, and reset controls.</p>

      <div className="counter-display">{count}</div>

      <div className="btn-row">
        <button type="button" className="btn btn-secondary" onClick={() => setCount((prev) => prev - 1)}>
          - Decrement
        </button>
        <button type="button" className="btn btn-danger" onClick={() => setCount(0)}>
          Reset
        </button>
        <button type="button" className="btn btn-primary" onClick={() => setCount((prev) => prev + 1)}>
          + Increment
        </button>
      </div>
    </section>
  );
}

export default CounterApp;
