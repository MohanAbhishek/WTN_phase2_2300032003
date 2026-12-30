import React, { useRef, useState } from 'react';

function RefsDemo() {
  const inputRef = useRef(null);
  const boxRef = useRef(null);
  const [readValue, setReadValue] = useState('');
  const [domInfo, setDomInfo] = useState('');

  const handleFocusInput = () => {
    inputRef.current?.focus();
  };

  const handleReadValue = () => {
    const val = inputRef.current?.value || '';
    setReadValue(val || '(Input is empty)');
  };

  const handleInspectDomElement = () => {
    if (!boxRef.current) return;
    boxRef.current.style.backgroundColor = '#dbeafe';
    boxRef.current.style.borderColor = '#2563eb';
    const rect = boxRef.current.getBoundingClientRect();
    setDomInfo(
      `Tag: <${boxRef.current.tagName.toLowerCase()}> | Width: ${Math.round(rect.width)}px | Height: ${Math.round(rect.height)}px`
    );
  };

  const handleResetDomElement = () => {
    if (!boxRef.current) return;
    boxRef.current.style.backgroundColor = '#f8fafc';
    boxRef.current.style.borderColor = '#cbd5e1';
    setDomInfo('');
  };

  return (
    <section className="panel">
      <h2>Exercise 2: useRef Hook (Focus, Read Value &amp; DOM Access)</h2>
      <p className="muted">
        Demonstrates focusing an input, reading its value without controlled state, and directly accessing a DOM element.
      </p>

      <div className="inline-form">
        <input
          ref={inputRef}
          type="text"
          placeholder="Type student roll number or note..."
        />
        <button type="button" className="btn btn-primary" onClick={handleFocusInput}>
          Focus Input
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleReadValue}>
          Read Value
        </button>
      </div>

      {readValue && (
        <p className="info-banner">
          Value read via <code>inputRef.current.value</code>: <strong>{readValue}</strong>
        </p>
      )}

      <div ref={boxRef} className="dom-box">
        <p><strong>Target DOM Element (boxRef)</strong></p>
        <p className="muted">Click "Highlight &amp; Measure DOM" to mutate styles and read bounding dimensions via ref.</p>
        <div className="btn-row">
          <button type="button" className="btn btn-primary" onClick={handleInspectDomElement}>
            Highlight &amp; Measure DOM
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleResetDomElement}>
            Reset Box
          </button>
        </div>
        {domInfo && <p className="dom-metrics">{domInfo}</p>}
      </div>
    </section>
  );
}

export default RefsDemo;
