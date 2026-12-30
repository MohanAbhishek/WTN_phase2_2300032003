import React from 'react';

export const StatusBadge = ({ status }) => {
  if (!status) return null;

  const upper = String(status).toUpperCase();

  let styles = 'bg-slate-100 text-slate-700 border-slate-200';

  if (['CONFIRMED', 'SUCCESS', 'VALID', 'SENT', 'PUBLISHED', 'ACTIVE'].includes(upper)) {
    styles = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  } else if (['PENDING_PAYMENT', 'PENDING', 'DRAFT'].includes(upper)) {
    styles = 'bg-amber-50 text-amber-700 border-amber-200';
  } else if (['CANCELLED', 'FAILED', 'PAYMENT_FAILED', 'INVALID_TICKET', 'CANCELLED_TICKET', 'EVENT_MISMATCH', 'INACTIVE'].includes(upper)) {
    styles = 'bg-rose-50 text-rose-700 border-rose-200';
  } else if (['USED', 'CHECKED_IN', 'REFUNDED', 'READ'].includes(upper)) {
    styles = 'bg-indigo-50 text-indigo-700 border-indigo-200';
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles}`}>
      {upper.replace(/_/g, ' ')}
    </span>
  );
};
