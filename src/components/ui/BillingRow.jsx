import React from 'react';
import StatusBadge from './StatusBadge';

const BillingRow = ({ billing, clientName, onSettle }) => {
  const balance = (billing.amount || 0) - (billing.received || 0);
  const isCase = !!billing.caseId;
  const refLabel = isCase ? billing.caseId : 'Compliance Task';

  return (
    <tr className={`${billing.status === 'Paid' || billing.status === 'Covered Under Retainer' ? 'bg-slate-50/50 opacity-80' : ''} hover:bg-slate-50 transition-colors`}>
      <td className="p-6">
        <p className="font-bold text-slate-900">{clientName || 'Unknown'}</p>
        <p className="text-[10px] font-mono text-slate-500 mt-1">{refLabel}</p>
      </td>
      <td className="p-6 font-bold text-slate-700 text-xs">{billing.trigger}</td>
      <td className="p-6"><span className="text-[9px] font-bold uppercase px-2 py-1 bg-slate-100 rounded-md text-slate-600">{billing.method}</span></td>
      <td className="p-6 text-right font-black">{(billing.amount || 0).toLocaleString()}</td>
      <td className="p-6 text-right font-black text-green-600">{(billing.received || 0).toLocaleString()}</td>
      <td className="p-6 text-right font-black text-indigo-900">{balance.toLocaleString()}</td>
      <td className="p-6 text-center">
        <StatusBadge status={billing.status} />
      </td>
      <td className="p-6 text-right">
        <button onClick={() => onSettle(billing)} className="bg-slate-900 text-white px-4 py-2 rounded-xl text-[10px] font-bold uppercase hover:bg-blue-600 transition-all shadow-sm">Record Settlement</button>
      </td>
    </tr>
  );
};

export default BillingRow;
