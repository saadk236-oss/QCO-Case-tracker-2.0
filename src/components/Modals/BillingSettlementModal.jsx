import React, { useState } from 'react';

const BillingSettlementModal = ({ targetBill, onClose, onSave }) => {
  const [localForm, setLocalForm] = useState({
    receivedToAdd: '',
    settlementDate: new Date().toISOString().split('T')[0],
    paymentMode: 'Bank Transfer',
    receiptRef: '',
    remarks: targetBill.remarks || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(targetBill.id, localForm);
  };

  const newReceived = (parseFloat(targetBill.received) || 0) + (parseFloat(localForm.receivedToAdd) || 0);
  const balance = (parseFloat(targetBill.amount) || 0) - newReceived;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg p-10 relative animate-in zoom-in duration-200">
        <button onClick={onClose} className="absolute top-8 right-8 p-2 hover:bg-slate-100 rounded-full transition-colors">×</button>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Record Settlement</h3>
        <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-6">Ref: {targetBill.trigger}</p>
        <div className="flex gap-4 mb-6">
          <div className="flex-1 p-3 bg-slate-50 border rounded-xl"><p className="text-[10px] text-slate-400 uppercase font-bold">Billed</p><p className="font-black">{(targetBill.amount || 0).toLocaleString()}</p></div>
          <div className="flex-1 p-3 bg-slate-50 border rounded-xl"><p className="text-[10px] text-slate-400 uppercase font-bold">Prev. Recv</p><p className="font-black text-green-600">{(targetBill.received || 0).toLocaleString()}</p></div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Amount Received Now</label>
              <input required type="number" value={localForm.receivedToAdd} onChange={e => setLocalForm({ ...localForm, receivedToAdd: e.target.value })} className="w-full p-3 bg-blue-50 border border-blue-100 rounded-xl font-bold text-sm outline-none focus:ring-2 focus:ring-blue-500/20" />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Settlement Date</label>
              <input required type="date" value={localForm.settlementDate} onChange={e => setLocalForm({ ...localForm, settlementDate: e.target.value })} className="w-full p-3 bg-slate-50 border rounded-xl font-bold text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Payment Mode</label>
              <select value={localForm.paymentMode} onChange={e => setLocalForm({ ...localForm, paymentMode: e.target.value })} className="w-full p-3 bg-slate-50 border rounded-xl font-bold text-sm">
                <option>Bank Transfer</option><option>Cheque</option><option>Cash</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Receipt Reference</label>
              <input type="text" value={localForm.receiptRef} onChange={e => setLocalForm({ ...localForm, receiptRef: e.target.value })} className="w-full p-3 bg-slate-50 border rounded-xl font-bold text-sm" />
            </div>
          </div>
          <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl flex justify-between items-center">
            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">New Balance</span>
            <span className="text-xl font-black text-indigo-900">PKR {balance.toLocaleString()}</span>
          </div>
          <textarea value={localForm.remarks} onChange={e => setLocalForm({ ...localForm, remarks: e.target.value })} placeholder="Settlement remarks..." className="w-full p-3 bg-slate-50 border rounded-xl font-medium h-20 text-sm outline-none" />
          <button type="submit" className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg hover:bg-slate-800 transition-all uppercase tracking-widest text-xs">Confirm Settlement</button>
        </form>
      </div>
    </div>
  );
};

export default BillingSettlementModal;
