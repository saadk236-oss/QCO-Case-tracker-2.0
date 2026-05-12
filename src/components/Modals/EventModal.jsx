import React from 'react';

const EventModal = ({ onClose, onSubmit, formState, setFormState }) => (
  <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
    <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg p-10 relative">
      <button onClick={onClose} className="absolute top-8 right-8 p-2 hover:bg-slate-100 rounded-full">×</button>
      <h3 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight">Stage Update</h3>
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid grid-cols-2 gap-4"><input type="date" name="date" required className="px-5 py-3 bg-slate-50 border rounded-2xl font-bold outline-none" /><select value={formState.eventType} onChange={e => setFormState({ ...formState, eventType: e.target.value })} className="px-5 py-3 bg-slate-50 border rounded-2xl font-bold outline-none"><option value="Hearing Concluded">Hearing Concluded</option><option value="Adjournment Applied">Adjournment Applied</option><option value="Stay Order Granted">Stay Order Granted</option><option value="Order Received">Order Received</option></select></div>
        <textarea name="remarks" placeholder="Detailed outcome..." className="w-full px-5 py-3 bg-slate-50 border rounded-2xl font-bold h-32 outline-none"></textarea>
        {!['Hearing Concluded', 'Order Received'].includes(formState.eventType) && <input type="date" name="ndh" className="w-full px-5 py-3 bg-slate-50 border rounded-2xl font-bold outline-none" placeholder="Next Date" />}
        {formState.eventType === 'Stay Order Granted' && <div className="p-6 bg-blue-50 border border-blue-100 rounded-3xl flex gap-4"><input type="date" name="stayDate" className="px-4 py-2 border rounded-xl font-bold" /><input type="number" name="stayDays" placeholder="Days" className="px-4 py-2 border rounded-xl font-bold" /></div>}
        <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg uppercase tracking-widest text-xs">Finalize Log</button>
      </form>
    </div>
  </div>
);

export default EventModal;
