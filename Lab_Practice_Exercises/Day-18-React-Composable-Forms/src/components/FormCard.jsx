import React from 'react';

function FormCard({ title, subtitle, badge, children }) {
  return (
    <section className="panel">
      <div className="panel-top">
        <div>
          <h2>{title}</h2>
          <p className="muted">{subtitle}</p>
        </div>
        {badge && <span className="mode-badge">{badge}</span>}
      </div>
      {children}
    </section>
  );
}

export default FormCard;
