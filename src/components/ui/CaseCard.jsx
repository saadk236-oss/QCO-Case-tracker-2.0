import React from 'react';
import { ChevronRight } from 'lucide-react';
import StatusBadge from './StatusBadge';

const CaseCard = ({ caseRecord, clientName, onClick }) => {
  const lastEvent = caseRecord.history[caseRecord.history.length - 1];
  const isClosed = ['Decided', 'Closed', 'Disposed'].includes(caseRecord.status);

  return (
    <div onClick={onClick} className="bg-white rounded-[2rem] border border-slate-200 p-6 shadow-sm hover:shadow-xl transition-all cursor-pointer group">
      <div className="flex justify-between mb-4">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{caseRecord.id}</span>
        <StatusBadge status={caseRecord.status} className={isClosed ? 'border-slate-200' : 'border-blue-200'} />
      </div>
      <h4 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors">{clientName}</h4>
      <p className="text-xs text-slate-500 mt-1 font-medium italic">Section {caseRecord.section} — TY {caseRecord.period}</p>
      <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 italic text-[11px] text-slate-500">"{caseRecord.snapshot || 'No snapshot entry.'}"</div>
      <div className="mt-6 pt-6 border-t border-slate-50 flex justify-between items-center">
        <div>
          <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none">{isClosed ? 'Conclusion Date' : 'Next Action'}</p>
          <p className={`text-sm font-black mt-1 ${isClosed ? 'text-slate-900' : 'text-blue-600 animate-pulse'}`}>{isClosed ? (lastEvent?.date || 'N/A') : (lastEvent?.ndh || 'TBD')}</p>
        </div>
        <span className="text-[9px] font-bold uppercase text-slate-300">{caseRecord.forum}</span>
      </div>
    </div>
  );
};

export default CaseCard;
