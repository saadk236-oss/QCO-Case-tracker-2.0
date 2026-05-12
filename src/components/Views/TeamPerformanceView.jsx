import React from 'react';
import { PlusCircle } from 'lucide-react';

const TeamPerformanceView = ({ state, toggleModal, getStaffMetrics, setSelectedStaffId, setActiveTab }) => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <div className="flex justify-between items-end">
      <div><h2 className="text-3xl font-bold text-slate-900 tracking-tight">Personnel Matrix</h2><p className="text-slate-500 mt-1">Numerical case allocation metrics across the firm hierarchy.</p></div>
      <button onClick={() => toggleModal('team')} className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg hover:bg-blue-700 transition-all flex items-center gap-2"><PlusCircle size={18}/> Register Staff</button>
    </div>
    <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest">
          <tr>
            <th className="p-6">Personnel</th>
            <th className="p-6 text-center">Active Cases</th>
            <th className="p-6 text-center">Hearings (Wk)</th>
            <th className="p-6 text-center">Compliance</th>
            <th className="p-6 text-center">Overdue</th>
            <th className="p-6 text-right">Portfolio</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {state.team.map(m => {
            const metrics = getStaffMetrics(m.id);
            return (
              <tr key={m.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-lg shadow-indigo-100">{m.name[0]}</div>
                    <div><p className="font-bold text-slate-900">{m.name}</p><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{m.role}</p></div>
                  </div>
                </td>
                <td className="p-6 text-center"><span className="text-lg font-black text-slate-900">{metrics.active}</span></td>
                <td className="p-6 text-center"><span className={`text-lg font-black ${metrics.hearingsThisWeek > 0 ? 'text-blue-600' : 'text-slate-300'}`}>{metrics.hearingsThisWeek}</span></td>
                <td className="p-6 text-center"><span className="text-lg font-black text-slate-900">{metrics.active + metrics.closed}</span></td>
                <td className="p-6 text-center"><span className={`text-lg font-black ${metrics.overdue > 0 ? 'text-red-600' : 'text-slate-300'}`}>{metrics.overdue}</span></td>
                <td className="p-6 text-right">
                  <button onClick={() => { setSelectedStaffId(m.id); setActiveTab('staff-detail'); }} className="bg-white border border-slate-200 text-slate-900 px-4 py-1.5 rounded-xl text-[10px] font-bold uppercase shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">Details</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);

export default TeamPerformanceView;
