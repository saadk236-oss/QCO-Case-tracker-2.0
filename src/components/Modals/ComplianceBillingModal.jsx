import React, { useState } from 'react';

const ComplianceBillingModal = ({ target, onClose, onSave }) => {
  const [decision, setDecision] = useState('');
  const [details, setDetails] = useState({ amount: '', basis: 'Fixed Fee', invoiceDate: '', status: 'Unbilled', reason: 'Non-billable internal compliance', invoiceRef: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(decision, details);
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg p-10 relative animate-in zoom-in duration-200">
        <button onClick={onClose} className="absolute top-8 right-8 p-2 hover:bg-slate-100 rounded-full transition-colors">×</button>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Compliance Billing Decision</h3>
        <p className="text-xs text-slate-500 mb-6">Before closing this item, how should it be billed?</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <select required value={decision} onChange={e => setDecision(e.target.value)} className="w-full p-4 bg-slate-50 border rounded-xl font-bold text-sm outline-none text-blue-600">
            <option value="" disabled>Select Billing Treatment</option>
            <option value="Yes">Yes, create new billing entry</option>
            <option value="No">No, non-billable</option>
            <option value="Retainer">Covered under monthly retainer</option>
            <option value="Already Billed">Already billed</option>
          </select>
          {decision === 'Yes' && (
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl space-y-4 animate-in fade-in">
              <input type="number" required placeholder="Billing Amount (PKR)" value={details.amount} onChange={e => setDetails({ ...details, amount: e.target.value })} className="w-full p-3 border rounded-xl text-sm font-bold" />
              <select required value={details.basis} onChange={e => setDetails({ ...details, basis: e.target.value })} className="w-full p-3 border rounded-xl text-sm font-bold"><option value="Fixed Fee">Fixed Fee</option><option value="Per Filing">Per Filing</option></select>
              <select required value={details.status} onChange={e => setDetails({ ...details, status: e.target.value })} className="w-full p-3 border rounded-xl text-sm font-bold"><option value="Unbilled">Unbilled</option><option value="Billed">Billed</option><option value="Paid">Paid</option></select>
            </div>
          )}
          {decision === 'No' && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl animate-in fade-in">
              <select required value={details.reason} onChange={e => setDetails({ ...details, reason: e.target.value })} className="w-full p-3 border rounded-xl text-sm font-bold">
                <option value="Non-billable internal compliance">Non-billable internal compliance</option>
                <option value="Client not chargeable">Client not chargeable</option>
                <option value="Already included in package">Already included in package</option>
                <option value="Partner approval required">Partner approval required</option>
              </select>
            </div>
          )}
          {decision === 'Already Billed' && (
            <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl animate-in fade-in">
              <input type="text" required placeholder="Link Existing Invoice Reference" value={details.invoiceRef} onChange={e => setDetails({ ...details, invoiceRef: e.target.value })} className="w-full p-3 border rounded-xl text-sm font-bold" />
            </div>
          )}
          {decision === 'Retainer' && (
            <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl animate-in fade-in text-xs font-bold text-indigo-700">
              Will be marked as Covered Under Retainer in Billing Hub.
            </div>
          )}
          <button disabled={!decision} type="submit" className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg hover:bg-blue-600 transition-all uppercase tracking-widest text-xs mt-4 disabled:opacity-50 disabled:hover:bg-slate-900">Confirm & Mark Complied</button>
        </form>
      </div>
    </div>
  );
};

export default ComplianceBillingModal;
