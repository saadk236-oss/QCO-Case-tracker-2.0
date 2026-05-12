import React from 'react';
import { LayoutDashboard, Gavel, UserCircle2, User, Briefcase, Banknote, ClipboardCheck, Receipt, Zap, Trash2 } from 'lucide-react';
import { NavItem } from './ui/UiHelpers';

const Sidebar = ({ activeTab, setActiveTab, state, seedDemoData, rollbackDemoData, setSelectedCaseId, setSelectedStaffId, setSelectedClientId }) => (
  <aside className="w-64 bg-slate-900 text-slate-400 flex flex-col h-screen sticky top-0 border-r border-slate-800 p-4">
    <div className="flex items-center gap-3 px-2 mb-10 mt-2"><div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg"><Gavel size={24} /></div><span className="text-xl font-bold text-white tracking-tight">LexTax ERP</span></div>
    <div className="space-y-1 flex-1 overflow-y-auto">
      <NavItem active={activeTab === 'dashboard'} onClick={() => { setActiveTab('dashboard'); setSelectedCaseId(null); setSelectedStaffId(null); setSelectedClientId(null); }} icon={<LayoutDashboard size={20}/>} label="Dashboard" />
      <div className="pt-6 pb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-600">Database</div>
      <NavItem active={activeTab === 'clients'} onClick={() => setActiveTab('clients')} icon={<UserCircle2 size={20}/>} label="Client Records" badge={state.clients.filter(c => c.isDemo).length} />
      <NavItem active={activeTab === 'team'} onClick={() => setActiveTab('team')} icon={<User size={20}/>} label="Personnel Matrix" />
      <div className="pt-6 pb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-600">Operations</div>
      <NavItem active={activeTab === 'cases'} onClick={() => setActiveTab('cases')} icon={<Briefcase size={20}/>} label="Litigation Hub" badge={state.cases.filter(c => c.isDemo).length} />
      <NavItem active={activeTab === 'refunds'} onClick={() => setActiveTab('refunds')} icon={<Banknote size={20}/>} label="Refunds Hub" />
      <NavItem active={activeTab === 'compliance'} onClick={() => setActiveTab('compliance')} icon={<ClipboardCheck size={20}/>} label="Compliance Matrix" />
      <div className="pt-6 pb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-600">Finance</div>
      <NavItem active={activeTab === 'billing'} onClick={() => setActiveTab('billing')} icon={<Receipt size={20}/>} label="Billing Hub" />
    </div>
    <div className="p-4 border-t border-slate-800 mt-4 space-y-2">
      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">System Utilities</p>
      <button onClick={seedDemoData} className="w-full flex items-center gap-2 px-3 py-2 bg-blue-900/30 text-blue-400 rounded-xl text-[10px] font-bold hover:bg-blue-900/50 uppercase transition-all"><Zap size={14}/> Seed Demo Data</button>
      <button onClick={rollbackDemoData} className="w-full flex items-center gap-2 px-3 py-2 bg-red-900/30 text-red-400 rounded-xl text-[10px] font-bold hover:bg-red-900/50 uppercase transition-all"><Trash2 size={14}/> Wipe Demo Data</button>
    </div>
  </aside>
);

export default Sidebar;
