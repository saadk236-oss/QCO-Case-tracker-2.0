import React from 'react';

const ClientEntryModal = ({ onClose, onSubmit }) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
    <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl p-10 relative animate-in zoom-in duration-200">
      <button onClick={onClose} className="absolute top-8 right-8 p-2 hover:bg-slate-100 rounded-full transition-colors">×</button>
      <h3 className="text-2xl font-bold text-slate-900 mb-8 tracking-tight uppercase text-xs tracking-widest text-slate-400">Client Onboarding</h3>
      <form onSubmit={onSubmit} className="space-y-6">
        <div>
          <label className="block mb-2 font-bold text-[10px] uppercase text-slate-400">Full Legal Name</label>
          <input required name="name" type="text" placeholder="e.g. Acme Corporation" className="w-full px-5 py-3 bg-slate-50 border rounded-2xl font-bold outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-2 font-bold text-[10px] uppercase text-slate-400">NTN / CNIC</label>
            <input required name="ntn" type="text" placeholder="1234567-8" className="w-full px-5 py-3 bg-slate-50 border rounded-2xl font-bold outline-none" />
          </div>
          <div>
            <label className="block mb-2 font-bold text-[10px] uppercase text-slate-400">STRN (Optional)</label>
            <input name="strn" type="text" placeholder="11-22-3333-444" className="w-full px-5 py-3 bg-slate-50 border rounded-2xl font-bold outline-none" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-2 font-bold text-[10px] uppercase text-slate-400">Entity Type</label>
            <select name="type" className="w-full px-5 py-3 bg-slate-50 border rounded-2xl font-bold outline-none">
              <option value="Company">Company</option><option value="Individual">Individual</option><option value="AOP">AOP</option><option value="Sole Proprietor">Sole Proprietor</option>
            </select>
          </div>
          <div>
            <label className="block mb-2 font-bold text-[10px] uppercase text-slate-400">Contact Person</label>
            <input name="contact" type="text" placeholder="Name / Number" className="w-full px-5 py-3 bg-slate-50 border rounded-2xl font-bold outline-none" />
          </div>
        </div>
        <div>
          <label className="block mb-2 font-bold text-[10px] uppercase text-slate-400">Services Provided</label>
          <div className="flex gap-4 p-4 bg-slate-50 border rounded-2xl">
            <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" name="services" value="Income Tax" /> Income Tax</label>
            <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" name="services" value="Sales Tax" /> Sales Tax</label>
            <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" name="services" value="Corporate" /> Corporate</label>
          </div>
        </div>
        <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-[1.5rem] font-bold shadow-lg hover:bg-blue-700 transition-all uppercase tracking-widest text-sm">Register Client</button>
      </form>
    </div>
  </div>
);

export default ClientEntryModal;
