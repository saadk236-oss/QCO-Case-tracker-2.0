import React from 'react';

const ServiceAssignmentModal = ({ state, setState, clientId, onClose }) => {
  const client = state.clients.find(c => c.id === clientId);
  const currentSvcs = state.clientServices[clientId] || [];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg p-10 relative">
        <button onClick={onClose} className="absolute top-8 right-8 p-2 hover:bg-slate-100 rounded-full transition-colors">×</button>
        <h3 className="text-xl font-bold text-slate-900 mb-6 tracking-tight">Assign Statutory Tasks: {client?.name}</h3>
        <form onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.target);
          const svcs = f.getAll('services');
          setState(prev => ({ ...prev, clientServices: { ...prev.clientServices, [clientId]: svcs } }));
          onClose();
        }} className="space-y-4">
          {['st_fbr', 'st_prov', 'wht', 'adv', 'ait'].map(svc => (
            <label key={svc} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white transition-all cursor-pointer group">
              <span className="font-bold text-slate-700">{svc === 'st_fbr' ? 'Monthly Sales Tax (FBR)' : svc === 'st_prov' ? 'Provincial Sales Tax' : svc === 'wht' ? 'Withholding Statements' : svc === 'adv' ? 'Advance Tax (Section 147)' : 'Annual IT Return'}</span>
              <input type="checkbox" name="services" value={svc} defaultChecked={currentSvcs.includes(svc)} className="w-5 h-5 rounded-lg text-blue-600" />
            </label>
          ))}
          <button type="submit" className="w-full py-5 bg-green-600 text-white rounded-2xl font-bold shadow-lg hover:bg-green-700 transition-all uppercase tracking-widest text-xs mt-6">Save Mapping</button>
        </form>
      </div>
    </div>
  );
};

export default ServiceAssignmentModal;
