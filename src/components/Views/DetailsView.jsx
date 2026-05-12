import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import TimelineEntry from '../ui/TimelineEntry';
import StatusBadge from '../ui/StatusBadge';

const DetailsView = ({ state, setState, caseId, staffId, clientId, back, setEventCaseId, toggleModal }) => {
  const [activeSubTab, setActiveSubTab] = useState('overview');

  if (caseId) {
    const c = state.cases.find(x => x.id === caseId);
    if (!c) return null;
    const cl = state.clients.find(x => x.id === c.clientId);
    const caseBilling = state.billing.find(b => b.caseId === caseId) || {};

    const handleBillingUpdate = (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const req = f.get('billingRequired');
      const amt = parseFloat(f.get('amount')) || 0;
      const rec = parseFloat(f.get('received')) || 0;
      let newStatus = f.get('status');
      if (req === 'No') newStatus = 'Not Applicable';
      else if (req === 'Yes' && amt === 0) newStatus = 'Unbilled';

      const updatedBill = {
        ...caseBilling,
        clientId: c.clientId,
        caseId: c.id,
        trigger: `Case Entry: ${c.entryCategory}`,
        method: req === 'No' ? 'Not Applicable' : f.get('basis'),
        amount: amt,
        received: rec,
        status: newStatus,
        settlementStatus: f.get('settlementStatus'),
        invoiceNo: f.get('invoiceNo'),
        dueDate: f.get('dueDate')
      };

      setState(prev => {
        const existing = prev.billing.find(b => b.caseId === caseId);
        return {
          ...prev,
          billing: existing ? prev.billing.map(b => b.caseId === caseId ? updatedBill : b) : [updatedBill, ...prev.billing]
        };
      });
      alert('Case Billing Details Updated.');
    };

    return (
      <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm animate-in slide-in-from-right-5 duration-300 pb-20">
        <button onClick={() => back('cases')} className="text-blue-600 text-xs font-bold uppercase flex items-center gap-2 mb-8 hover:underline tracking-widest"><ArrowLeft size={16}/> Back to Hub</button>
        <div className="flex justify-between items-start mb-8">
          <div><h2 className="text-4xl font-bold text-slate-900 tracking-tight">{cl?.name || 'Unknown Client'}</h2><p className="text-slate-500 mt-2 font-medium">{c.id} • Sec {c.section} • TY {c.period}</p></div>
          <StatusBadge status={c.status} className="px-5 py-2 rounded-2xl text-xs font-bold uppercase tracking-widest border" />
        </div>

        <div className="flex gap-6 border-b border-slate-200 mb-10">
          <button onClick={() => setActiveSubTab('overview')} className={`pb-3 text-xs font-bold uppercase transition-all ${activeSubTab === 'overview' ? 'border-b-4 border-blue-600 text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}>Matter Portfolio & Chronology</button>
          <button onClick={() => setActiveSubTab('billing')} className={`pb-3 text-xs font-bold uppercase transition-all ${activeSubTab === 'billing' ? 'border-b-4 border-blue-600 text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}>Billing Details</button>
        </div>

        {activeSubTab === 'overview' ? (
          <div className="grid grid-cols-3 gap-12">
            <div className="col-span-2 space-y-10">
              <div className="flex justify-between border-b pb-4 font-bold text-xs uppercase text-slate-400 tracking-widest">
                <h3>Chronology</h3>
                <button onClick={() => { setEventCaseId(c.id); toggleModal('event'); }} className="bg-blue-600 text-white px-5 py-2 rounded-xl text-xs font-bold shadow-lg">Log Update</button>
              </div>
              <div className="space-y-6 relative timeline-line">
                {c.history.slice().reverse().map((h, i) => (
                  <TimelineEntry key={i} item={h} />
                ))}
              </div>
            </div>
            <div className="bg-slate-50 p-8 rounded-[2rem] h-fit">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Brief Facts</h4>
              <p className="text-xs text-slate-600 leading-relaxed italic mb-8">"{c.snapshot || 'No brief facts entry recorded.'}"</p>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Profile</h4>
              <div className="space-y-6">
                <div><p className="text-[10px] font-bold text-slate-400 uppercase">Assigned Forum</p><p className="font-bold text-slate-900">{c.forum}</p></div>
                <div><p className="text-[10px] font-bold text-slate-400 uppercase">Lead Counsel</p><p className="font-bold text-indigo-600">{state.team.find(s => s.id === c.assignedTo)?.name}</p></div>
                <div><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Exposure</p><p className="text-2xl font-black text-slate-900">PKR {c.exposure.toLocaleString()}</p></div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleBillingUpdate} className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 max-w-3xl">
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-2">Billing Required</label>
                <select name="billingRequired" defaultValue={caseBilling.method === 'Not Applicable' ? 'No' : 'Yes'} className="w-full p-3 border rounded-xl font-bold text-sm outline-none">
                  <option value="Yes">Yes</option><option value="No">No</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-2">Billing Basis</label>
                <select name="basis" defaultValue={caseBilling.method || 'Fixed Fee'} className="w-full p-3 border rounded-xl font-bold text-sm outline-none">
                  <option value="Fixed Fee">Fixed Fee</option><option value="Per Hearing">Per Hearing</option><option value="Per Filing">Per Filing</option><option value="Monthly Retainer">Monthly Retainer</option><option value="Completion Based">Completion Based</option><option value="Refund Percentage">Refund Percentage</option><option value="Success Fee">Success Fee</option><option value="Advisory Fee">Advisory Fee</option><option value="Not Applicable">Not Applicable</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-2">Billing Amount (PKR)</label>
                <input type="number" name="amount" defaultValue={caseBilling.amount || ''} className="w-full p-3 border rounded-xl font-bold text-sm outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-2">Invoice Number</label>
                <input type="text" name="invoiceNo" defaultValue={caseBilling.invoiceNo || ''} className="w-full p-3 border rounded-xl font-bold text-sm outline-none" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-2">Due Date</label>
                <input type="date" name="dueDate" defaultValue={caseBilling.dueDate || ''} className="w-full p-3 border rounded-xl font-bold text-sm outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-2">Amount Received (PKR)</label>
                <input type="number" name="received" defaultValue={caseBilling.received || ''} className="w-full p-3 border rounded-xl font-bold text-sm outline-none" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-2">Billing Status</label>
                <select name="status" defaultValue={caseBilling.status || 'Unbilled'} className="w-full p-3 border rounded-xl font-bold text-sm outline-none">
                  <option value="Unbilled">Unbilled</option><option value="Billed">Billed</option><option value="Partially Billed">Partially Billed</option><option value="Receivable">Receivable</option><option value="Paid">Paid</option><option value="Partially Received">Partially Received</option><option value="Received">Received</option><option value="Overdue">Overdue</option><option value="Bill on Completion">Bill on Completion</option><option value="Not Applicable">Not Applicable</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-2">Settlement Status</label>
                <select name="settlementStatus" defaultValue={caseBilling.settlementStatus || 'Not Settled'} className="w-full p-3 border rounded-xl font-bold text-sm outline-none">
                  <option value="Not Settled">Not Settled</option><option value="Partially Settled">Partially Settled</option><option value="Settled">Settled</option>
                </select>
              </div>
            </div>
            <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl flex justify-between items-center mb-6">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Balance Receivable</span>
              <span className="text-xl font-black text-indigo-900">PKR {((caseBilling.amount || 0) - (caseBilling.received || 0)).toLocaleString()}</span>
            </div>
            <button type="submit" className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:bg-blue-600 transition-all uppercase tracking-widest text-xs">Save Billing Details</button>
          </form>
        )}
      </div>
    );
  }

  if (staffId) {
    const s = state.team.find(x => x.id === staffId);
    if (!s) return null;
    return (
      <div className="bg-white p-10 rounded-[3rem] border border-slate-200 animate-in slide-in-from-right-5 duration-300 pb-20">
        <button onClick={() => back('team')} className="text-blue-600 text-xs font-bold uppercase flex items-center gap-2 mb-8 hover:underline"><ArrowLeft size={16}/> Back</button>
        <div className="flex justify-between items-start mb-12"><div><h2 className="text-3xl font-bold text-slate-900">{s.name}</h2><p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">{s.role}</p></div></div>
        <div className="mt-12 grid grid-cols-2 gap-4">{state.cases.filter(c => c.assignedTo === staffId).map(c => (<div key={c.id} onClick={() => { back('cases'); }} className="p-6 bg-slate-50 border rounded-3xl hover:bg-white transition-all cursor-pointer"><p className="text-[10px] font-bold text-slate-400 uppercase">{c.id}</p><p className="font-bold text-slate-900">{state.clients.find(cl => cl.id === c.clientId)?.name}</p></div>))}</div>
      </div>
    );
  }

  if (clientId) {
    const cl = state.clients.find(x => x.id === clientId);
    if (!cl) return null;
    return (
      <div className="bg-white p-10 rounded-[3rem] border border-slate-200 animate-in slide-in-from-right-5 duration-300 pb-20">
        <button onClick={() => back('clients')} className="text-blue-600 text-xs font-bold uppercase flex items-center gap-2 mb-8 hover:underline"><ArrowLeft size={16}/> Back</button>
        <h2 className="text-3xl font-bold text-slate-900">{cl.name}</h2><p className="text-slate-400 font-bold text-sm tracking-tight font-mono uppercase">{cl.ntn}</p>
        <div className="mt-12 grid grid-cols-2 gap-4">{state.cases.filter(c => c.clientId === clientId).map((c, idx) => (
          <div key={`${c.id}-${idx}`} onClick={() => { back('cases'); }} className="p-6 bg-slate-50 border rounded-3xl hover:bg-white transition-all cursor-pointer group">
            <p className="text-[10px] font-bold text-slate-400 uppercase">{c.entryCategory}</p>
            <p className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">Sec {c.section} — {c.taxType}</p>
            <div className="mt-4 pt-4 border-t flex justify-between text-[9px] font-bold uppercase text-slate-300"><span>{c.forum}</span><span>{c.status}</span></div>
          </div>
        ))}</div>
      </div>
    );
  }

  return null;
};

export default DetailsView;
