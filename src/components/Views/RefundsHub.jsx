import React from 'react';
import { ChevronRight } from 'lucide-react';

const RefundsHub = ({ state, subTab, setSubTab, setSelectedCaseId, setActiveTab }) => (
  <div className="space-y-8 animate-in fade-in duration-500 pb-20">
    <div className="flex gap-10 border-b border-slate-200 mb-6">
      {['Income Tax', 'Sales Tax', 'Exemption'].map(t => <button key={t} onClick={() => setSubTab(t)} className={`pb-3 text-xs font-bold uppercase transition-all ${subTab === t ? 'border-b-4 border-blue-600 text-blue-600' : 'text-slate-400'}`}>{t}</button>)}
    </div>
    <div className="grid grid-cols-3 gap-6">
      {state.cases.filter(c => subTab === 'Exemption' ? c.entryCategory === 'Exemption' : (c.entryCategory === 'Refund' && c.taxType.includes(subTab))).map((c, idx) => (
        <div key={`${c.id}-${idx}`} onClick={() => { setSelectedCaseId(c.id); setActiveTab('case-detail'); }} className="bg-white rounded-[2rem] border border-slate-200 p-6 shadow-sm hover:shadow-xl cursor-pointer group">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{c.id}</span>
          <h4 className="font-bold text-slate-900 text-lg mt-2 group-hover:text-emerald-600">{state.clients.find(cl => cl.id === c.clientId)?.name}</h4>
          <p className="text-xs font-bold text-emerald-600 uppercase mt-2">Claim Value: PKR {c.exposure.toLocaleString()}</p>
          <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between text-[9px] font-bold uppercase text-slate-400"><span>Status: {c.status}</span><ChevronRight size={14}/></div>
        </div>
      ))}
    </div>
  </div>
);

export default RefundsHub;
