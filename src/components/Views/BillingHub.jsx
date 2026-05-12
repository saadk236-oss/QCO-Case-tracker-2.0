import React, { useState } from 'react';
import BillingRow from '../ui/BillingRow';

const BillingHub = ({ state, openSettlement }) => {
  const [filter, setFilter] = useState('All');
  const filteredBilling = filter === 'All' ? state.billing : state.billing.filter(b => b.status === filter || b.settlementStatus === filter);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Financial Billing Hub</h2>
          <p className="text-slate-500 mt-1">Central repository for all case, retainer, and compliance settlements.</p>
        </div>
        <div className="flex gap-2 bg-white border rounded-xl p-1 shadow-sm">
          {['All', 'Unbilled', 'Pending', 'Paid', 'Covered Under Retainer'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filter === f ? 'bg-blue-50 text-blue-700' : 'text-slate-500 hover:bg-slate-50'}`}>{f}</button>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <tr>
              <th className="p-6">Client / Ref</th>
              <th className="p-6">Trigger Event / Matter</th>
              <th className="p-6">Basis</th>
              <th className="p-6 text-right">Billed</th>
              <th className="p-6 text-right">Received</th>
              <th className="p-6 text-right">Balance</th>
              <th className="p-6 text-center">Status</th>
              <th className="p-6 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredBilling.map(b => (
              <BillingRow key={b.id} billing={b} clientName={state.clients.find(cl => cl.id === b.clientId)?.name} onSettle={openSettlement} />
            ))}
          </tbody>
        </table>
        {filteredBilling.length === 0 && <p className="text-center py-12 text-slate-400 text-sm font-medium italic">No billing records found for this filter.</p>}
      </div>
    </div>
  );
};

export default BillingHub;
