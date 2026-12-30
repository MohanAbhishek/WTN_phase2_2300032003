import React from 'react';

function FormField({ label, htmlFor, error, children }) {
  return (
    <div className="form-field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {error && <span className="error-text">{error}</span>}
    </div>
  );
}

export default FormField;
