import React from 'react';
import { FileUp, PlusCircle } from 'lucide-react';

const ClientManagementView = ({ state, setSelectedClientId, setActiveTab, toggleModal }) => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <div className="flex justify-between items-end">
      <div><h2 className="text-3xl font-bold text-slate-900 tracking-tight">Taxpayer Management</h2><p className="text-slate-500 mt-1">Master registry with bulk import and single-client onboarding.</p></div>
      <div className="flex gap-4">
        <button onClick={() => toggleModal('bulk')} className="bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-2xl font-bold text-sm shadow-sm flex items-center gap-2 hover:bg-slate-50 transition-all"><FileUp size={18}/> Bulk Upload</button>
        <button onClick={() => toggleModal('clientEntry')} className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg flex items-center gap-2 hover:bg-blue-700 transition-all"><PlusCircle size={18}/> New Client</button>
      </div>
    </div>
    <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <tr><th className="p-6">Client Name</th><th className="p-6">NTN / STRN</th><th className="p-6">Type</th><th className="p-6">Lead</th><th className="p-6 text-right">Action</th></tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {state.clients.map(c => (
            <tr key={c.id} className="hover:bg-slate-50/50 transition-colors group">
              <td className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">{c.name[0]}</div>
                  <span className="font-bold text-slate-900">{c.name} {c.isDemo && <span className="ml-2 text-[8px] bg-amber-100 text-amber-700 px-1 rounded uppercase font-bold tracking-widest">Demo</span>}</span>
                </div>
              </td>
              <td className="p-6">
                <p className="text-sm font-mono font-bold text-slate-500">{c.ntn}</p>
                <p className="text-[10px] text-slate-300 font-medium">{c.strn || 'No STRN'}</p>
              </td>
              <td className="p-6"><span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-bold uppercase text-slate-500">{c.type}</span></td>
              <td className="p-6 text-sm text-slate-500">{c.contact}</td>
              <td className="p-6 text-right">
                <button onClick={() => { setSelectedClientId(c.id); setActiveTab('client-detail'); }} className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-600 hover:text-white transition-all">Records</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default ClientManagementView;
