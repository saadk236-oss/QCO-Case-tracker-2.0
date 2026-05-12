import React from 'react';
import { Info, Settings2, DollarSign } from 'lucide-react';

const ComplianceMatrixView = ({ state, toggleCompliance, toggleModal, setSelectedClientId }) => {
  const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex justify-between items-end">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Compliance Tracking</h2>
        <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-[10px] font-bold uppercase border border-blue-100 flex items-center gap-2">
          <Info size={14}/> Click pending items to mark complete & prompt billing
        </div>
      </div>
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left min-w-[1100px] border-collapse">
          <thead className="bg-slate-900 text-white text-[9px] font-bold uppercase tracking-widest">
            <tr>
              <th className="p-6 border-r border-slate-800 sticky left-0 bg-slate-900 z-10">Entity Name</th>
              <th className="p-6 text-center">Monthly Sales Tax</th>
              <th className="p-6 text-center">Provincial Returns</th>
              <th className="p-6 text-center">WHT Statements</th>
              <th className="p-6 text-center">Adv Tax 147</th>
              <th className="p-6 text-center">Settlement Status</th>
              <th className="p-6 text-right">Config</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {state.clients.map(c => {
              const svcs = state.clientServices[c.id] || [];
              const renderGrid = (key, items) => !svcs.includes(key) ? <span className="text-slate-200 italic text-[9px]">N/A</span> : (
                <div className="flex gap-1 justify-center">
                  {items.map((l, i) => {
                    const rawData = state.complianceTracking[`${c.id}-${key}-${i}`];
                    const data = typeof rawData === 'string' ? { status: rawData, billingStatus: 'Unbilled' } : (rawData || { status: 'Pending' });
                    const isComplied = data.status === 'Complied';
                    const isPaid = ['Paid', 'Received', 'Covered Under Retainer', 'Already Billed', 'Not Applicable'].includes(data.billingStatus);
                    const boxClass = isComplied ? 'bg-emerald-500 text-white border-emerald-600 shadow-sm' : 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100';
                    return (
                      <div key={`${c.id}-${key}-${i}`} onClick={() => toggleCompliance(c.id, key, i)} className={`w-6 h-6 flex items-center justify-center text-[7px] font-black rounded-lg cursor-pointer border transition-all relative ${boxClass}`} title={l}>
                        {isPaid ? <DollarSign size={8} strokeWidth={4}/> : l[0]}
                      </div>
                    );
                  })}
                </div>
              );
              return (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-6 font-bold text-slate-900 border-r bg-slate-50/20 sticky left-0 bg-white z-10">{c.name}</td>
                  <td className="p-6">{renderGrid('st_fbr', months)}</td>
                  <td className="p-6">{renderGrid('st_prov', months)}</td>
                  <td className="p-6">{renderGrid('wht', quarters)}</td>
                  <td className="p-6">{renderGrid('adv', quarters)}</td>
                  <td className="p-6 text-center"><span className="text-[10px] font-bold uppercase text-slate-400">View in Billing Hub</span></td>
                  <td className="p-6 text-right">
                    <button onClick={() => { setSelectedClientId(c.id); toggleModal('service'); }} className="p-2 hover:bg-blue-100 rounded-xl text-blue-600 transition-colors shadow-sm bg-blue-50"><Settings2 size={16}/></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComplianceMatrixView;
