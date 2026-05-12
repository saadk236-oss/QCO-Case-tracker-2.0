import React from 'react';

const TimelineEntry = ({ item }) => (
  <div className="relative pl-10">
    <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-blue-600 border-4 border-white shadow-lg z-10"></div>
    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
      <div className="flex justify-between font-bold text-slate-900"><span>{item.type}</span><span className="text-[10px] text-slate-400">{item.date}</span></div>
      <p className="text-sm text-slate-500 mt-2">{item.remarks}</p>
      {item.ndh && <p className="mt-4 text-[9px] font-bold text-blue-600 uppercase tracking-widest">Next Action: {item.ndh}</p>}
    </div>
  </div>
);

export default TimelineEntry;
