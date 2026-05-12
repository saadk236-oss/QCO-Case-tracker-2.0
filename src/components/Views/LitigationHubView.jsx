import React from 'react';
import CaseCard from '../ui/CaseCard';

const LitigationHubView = ({ filteredCases, state, setSelectedCaseId, setActiveTab }) => (
  <div className="space-y-6 animate-in fade-in duration-500 pb-20">
    <div className="flex justify-between items-end mb-6">
      <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Litigation Portfolio</h2>
      <div className="flex gap-2">
        <div className="bg-white border rounded-xl px-4 py-2 flex items-center gap-2 text-sm text-slate-500 shadow-sm">
          <span>All Matters</span>
        </div>
      </div>
    </div>
    <div className="grid grid-cols-3 gap-6">
      {filteredCases.map((c, idx) => (
        <CaseCard
          key={`${c.id}-${idx}`}
          caseRecord={c}
          clientName={state.clients.find(cl => cl.id === c.clientId)?.name}
          onClick={() => { setSelectedCaseId(c.id); setActiveTab('case-detail'); }}
        />
      ))}
    </div>
  </div>
);

export default LitigationHubView;
