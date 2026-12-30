import React from 'react';

function PatternsComparison() {
  const rows = [
    {
      criteria: 'Definition',
      normal: 'Standard function/class returning JSX directly.',
      hoc: 'Function that takes a component and returns an enhanced component (e.g., withLogger(StudentList)).',
      renderProps: 'Component that accepts a function prop (e.g., render={...}) to share state/logic dynamically.'
    },
    {
      criteria: 'Primary Use Case',
      normal: 'Direct UI rendering and local component logic.',
      hoc: 'Cross-cutting concerns like logging, auth guards, analytics, or theming.',
      renderProps: 'Sharing stateful logic while giving the consumer full control over the rendered JSX.'
    },
    {
      criteria: 'Data Flow & Transparency',
      normal: 'Explicit via props and local state.',
      hoc: 'Implicit—props are injected by the wrapper, which can cause prop-name collisions.',
      renderProps: 'Explicit—arguments passed into the render function are clearly visible at the call site.'
    },
    {
      criteria: 'Composability',
      normal: 'Composed via JSX nesting and children.',
      hoc: 'Statically composed at module/export time; deep nesting creates "wrapper hell".',
      renderProps: 'Dynamically composed inside JSX at render time; deep nesting can cause callback nesting.'
    },
    {
      criteria: 'Modern React Note',
      normal: 'Foundation of every React application.',
      hoc: 'Still useful for legacy codebases and boundary wrappers (e.g., React.memo).',
      renderProps: 'Often replaced by Custom Hooks, though still great for headless UI libraries.'
    }
  ];

  return (
    <section className="panel">
      <h2>Exercise 4: Normal Components vs. Higher Order Components vs. Render Props</h2>
      <p className="muted">Side-by-side comparison of React code-reuse patterns (full notes also in <code>docs/PATTERNS_COMPARISON.md</code>).</p>
      <div className="table-wrap">
        <table className="compare-table">
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Normal Components</th>
              <th>Higher Order Components (HOC)</th>
              <th>Render Props</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.criteria}>
                <td><strong>{row.criteria}</strong></td>
                <td>{row.normal}</td>
                <td>{row.hoc}</td>
                <td>{row.renderProps}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default PatternsComparison;
