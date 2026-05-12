import React from 'react';
import { Gavel, Banknote, Receipt, UserCircle2, Briefcase, ChevronRight } from 'lucide-react';
import { StatCard } from '../ui/UiHelpers';

const DashboardView = ({ filteredStats, dashboardUpcoming, state, setSelectedCaseId, setActiveTab }) => (
  <div className="space-y-8 animate-in fade-in duration-500 pb-20">
    <div className="grid grid-cols-4 gap-6">
      <StatCard title="Active Appeals" value={filteredStats.lits} icon={<Gavel className="text-blue-500"/>} trend="Across Forums" />
      <StatCard title="Refund Claims" value={filteredStats.refs} icon={<Banknote className="text-emerald-500"/>} trend="Verified & Pending" />
      <StatCard title="Unpaid Billing" value={filteredStats.unbilled} icon={<Receipt className="text-amber-500"/>} trend="Awaiting Settlement" />
      <StatCard title="Total Clients" value={filteredStats.clientCount} icon={<UserCircle2 className="text-indigo-500"/>} trend="Master Database" />
    </div>
    <div className="grid grid-cols-1 gap-6">
      <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-2"><Briefcase size={16} className="text-blue-600" /> Active Matters Quick Snapshot</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {state.cases.slice(0, 6).map(c => (
            <div key={c.id} onClick={() => { setSelectedCaseId(c.id); setActiveTab('case-detail'); }} className="bg-slate-50 border rounded-3xl p-5 hover:bg-white hover:shadow-xl transition-all cursor-pointer border-slate-100">
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{c.id}</span>
                <span className="text-[9px] font-black bg-blue-100 text-blue-700 px-2 py-0.5 rounded uppercase">{c.status}</span>
              </div>
              <p className="font-bold text-slate-900 leading-tight mb-1">{state.clients.find(cl => cl.id === c.clientId)?.name}</p>
              <p className="text-[10px] font-bold text-blue-600 uppercase mb-4">Sec {c.section} — TY {c.period}</p>
              <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-3 italic">"{c.snapshot || 'No facts recorded.'}"</p>
              <div className="mt-4 pt-4 border-t flex justify-between items-center text-[10px] font-bold uppercase text-slate-400">
                <span>{c.forum}</span>
                <ChevronRight size={14}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default DashboardView;
