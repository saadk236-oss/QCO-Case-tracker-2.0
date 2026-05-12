import React, { useMemo } from 'react';

const EntryModal = ({ clients, staff, onClose, onSubmit, formState, setFormState }) => {
  const forumOptions = useMemo(() => {
    if (['Departmental', 'Compliance', 'Refund', 'Exemption'].includes(formState.entryCategory)) return ['ACIR / DCIR', 'CIR'];
    return ['CIR Appeals', 'ATIR', 'High Court', 'FCC', 'Federal Tax Ombudsman'];
  }, [formState.entryCategory]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl p-10 relative animate-in zoom-in duration-200">
        <button onClick={onClose} className="absolute top-8 right-8 p-2 hover:bg-slate-100 rounded-full transition-colors">×</button>
        <h3 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight uppercase text-xs tracking-widest text-slate-400">Matter Registry</h3>
        <form onSubmit={onSubmit} className="space-y-6">
          <div>
            <label className="block mb-2 font-bold text-[10px] uppercase text-slate-400">Taxpayer Profile</label>
            <select required value={formState.clientId} onChange={e => setFormState({ ...formState, clientId: e.target.value })} className="w-full px-5 py-3 bg-slate-50 border rounded-2xl font-bold outline-none">
              <option value="" disabled>Select Existing Client</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.name} ({c.ntn})</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <select value={formState.entryCategory} onChange={e => setFormState({ ...formState, entryCategory: e.target.value })} className="px-5 py-3 bg-slate-50 border rounded-2xl font-bold text-blue-600 outline-none"><option value="Litigation">Litigation (Appeals+)</option><option value="Departmental">Departmental Proceeding</option><option value="Refund">Refund Application</option><option value="Compliance">Compliance</option></select>
            <select value={formState.taxType} onChange={e => setFormState({ ...formState, taxType: e.target.value })} className="px-5 py-3 bg-slate-50 border rounded-2xl font-bold outline-none"><option value="Income Tax">Income Tax</option><option value="Sales Tax">Sales Tax</option></select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input value={formState.period} onChange={e => setFormState({ ...formState, period: e.target.value })} placeholder="Tax Year (e.g. 2024)" className="px-5 py-3 bg-slate-50 border rounded-2xl font-bold outline-none" required />
            <input value={formState.section} onChange={e => setFormState({ ...formState, section: e.target.value })} placeholder="u/s Reference" className="px-5 py-3 bg-slate-50 border rounded-2xl font-bold outline-none" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <select value={formState.forum} onChange={e => setFormState({ ...formState, forum: e.target.value })} className="px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold outline-none">{forumOptions.map(f => <option key={f} value={f}>{f}</option>)}</select>
            <select value={formState.assignedTo} onChange={e => setFormState({ ...formState, assignedTo: e.target.value })} className="px-5 py-3 bg-indigo-50 border border-indigo-100 rounded-2xl font-bold text-indigo-700 outline-none">{staff.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
          </div>
          <textarea value={formState.snapshot} onChange={e => setFormState({ ...formState, snapshot: e.target.value })} placeholder="Brief facts..." className="w-full px-5 py-4 bg-slate-50 border rounded-[1.5rem] font-medium h-24 outline-none text-sm"></textarea>
          <button type="submit" className="w-full py-5 bg-slate-900 text-white rounded-[1.5rem] font-bold shadow-2xl hover:bg-slate-800 transition-all uppercase tracking-widest text-sm">Deploy Matter</button>
        </form>
      </div>
    </div>
  );
};

export default EntryModal;
