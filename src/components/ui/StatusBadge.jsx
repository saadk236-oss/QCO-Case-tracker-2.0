import React from 'react';

const statusClasses = {
  closed: 'bg-slate-50 text-slate-400 border-slate-200',
  open: 'bg-blue-50 text-blue-700 border-blue-200',
  paid: 'bg-green-100 text-green-700',
  unbilled: 'bg-red-100 text-red-700',
  retainer: 'bg-indigo-100 text-indigo-700',
  pending: 'bg-amber-100 text-amber-700'
};

const StatusBadge = ({ status, children, className = '' }) => {
  const key = String(status || '').toLowerCase().replace(/ /g, '-');
  const badgeClass = statusClasses[key] || 'bg-slate-50 text-slate-700 border-slate-200';

  return (
    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border ${badgeClass} ${className}`}>
      {children || status}
    </span>
  );
};

export default StatusBadge;
