import React from 'react';

export const NavItem = ({ active, onClick, icon, label, badge }) => (
  <button onClick={onClick} className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all ${active ? 'bg-blue-600 text-white shadow-xl shadow-blue-900/40 font-bold' : 'hover:bg-slate-800 hover:text-white'}`}>
    <div className="flex items-center gap-3">{icon} <span className="text-sm">{label}</span></div>
    {badge > 0 && <span className="text-[9px] bg-red-500 text-white font-bold px-1.5 py-0.5 rounded-full">{badge}</span>}
  </button>
);

export const StatCard = ({ title, value, icon, trend }) => (
  <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-lg transition-all group">
    <div className="flex justify-between items-start mb-4">
      <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-blue-50 transition-colors">{icon}</div>
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{trend}</span>
    </div>
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{title}</p>
    <p className="text-3xl font-black text-slate-900 mt-1">{value}</p>
  </div>
);

export const MetricPill = ({ label, value, color }) => (
  <div className={`px-4 py-2 rounded-2xl bg-${color}-50 border border-${color}-100 flex flex-col items-center min-w-[70px]`}>
    <span className={`text-[9px] font-black uppercase text-${color}-600`}>{label}</span>
    <span className="text-xl font-black text-slate-900">{value}</span>
  </div>
);

export const MetricBox = ({ label, value, sub, icon, alert }) => (
  <div className={`p-5 rounded-3xl border transition-all ${alert ? 'bg-red-50 border-red-100' : 'bg-slate-50 border-slate-100 hover:bg-white'}`}>
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2 rounded-lg ${alert ? 'bg-red-600 text-white' : 'bg-slate-900 text-white'}`}>{icon}</div>
      <span className={`text-xl font-black ${alert ? 'text-red-600' : 'text-slate-900'}`}>{value}</span>
    </div>
    <p className="text-[10px] font-bold text-slate-900 uppercase tracking-tighter leading-none">{label}</p>
    <p className="text-[9px] font-medium text-slate-400 mt-1 uppercase">{sub}</p>
  </div>
);

export const ForumBar = ({ label, count }) => (
  <div className="space-y-1">
    <div className="flex justify-between items-end">
      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">{label}</span>
      <span className="text-xs font-black text-slate-900">{count}</span>
    </div>
    <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
      <div className="h-full bg-slate-900 transition-all duration-1000" style={{ width: `${Math.min(count * 20, 100)}%` }}></div>
    </div>
  </div>
);
