import React from 'react';
import { Search, PlusCircle } from 'lucide-react';
import Sidebar from '../Sidebar';
import DashboardView from '../Views/DashboardView';
import ClientManagementView from '../Views/ClientManagementView';
import TeamPerformanceView from '../Views/TeamPerformanceView';
import LitigationHubView from '../Views/LitigationHubView';
import RefundsHub from '../Views/RefundsHub';
import ComplianceMatrixView from '../Views/ComplianceMatrixView';
import BillingHub from '../Views/BillingHub';
import DetailsView from '../Views/DetailsView';
import EntryModal from '../Modals/EntryModal';
import ClientEntryModal from '../Modals/ClientEntryModal';
import BulkUploadModal from '../Modals/BulkUploadModal';
import EventModal from '../Modals/EventModal';
import ServiceAssignmentModal from '../Modals/ServiceAssignmentModal';
import ComplianceBillingModal from '../Modals/ComplianceBillingModal';
import BillingSettlementModal from '../Modals/BillingSettlementModal';

const AppShell = ({ app, modals, toggleModal, onSettlementOpen, onToggleCompliance }) => {
  const {
    state,
    setState,
    activeTab,
    setActiveTab,
    refundSubTab,
    setRefundSubTab,
    selectedCaseId,
    setSelectedCaseId,
    selectedStaffId,
    setSelectedStaffId,
    selectedClientId,
    setSelectedClientId,
    setEventCaseId,
    searchTerm,
    setSearchTerm,
    formState,
    setFormState,
    filteredStats,
    dashboardUpcoming,
    filteredCases,
    seedDemoData,
    rollbackDemoData,
    handleCreateEntry,
    handleCreateClient,
    handleEventUpdate,
    finalizeComplianceBilling,
    handleSettlementSave
  } = app;

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900 overflow-hidden">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        state={state}
        seedDemoData={seedDemoData}
        rollbackDemoData={rollbackDemoData}
        setSelectedCaseId={setSelectedCaseId}
        setSelectedStaffId={setSelectedStaffId}
        setSelectedClientId={setSelectedClientId}
      />

      <main className="flex-1 overflow-y-auto h-screen relative">
        <header className="h-20 border-b border-slate-200 bg-white sticky top-0 z-40 px-10 flex items-center justify-between">
          <div className="flex items-center gap-6 flex-1">
            <div className="bg-slate-900 text-white font-bold px-3 py-1.5 rounded-lg">LexTax</div>
            <div className="relative w-96 ml-10">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by NTN, Section, snapshot..."
                className="w-full pl-11 pr-4 py-2.5 bg-slate-100 border-none rounded-xl outline-none text-sm focus:ring-2 focus:ring-blue-500/20 shadow-inner"
              />
            </div>
          </div>
          <button
            onClick={() => toggleModal('entry')}
            className="bg-slate-900 text-white px-8 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 hover:bg-slate-800 transition-all active:scale-95"
          >
            <PlusCircle size={18} /> New Case Entry
          </button>
        </header>

        <div className="p-10 max-w-7xl mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardView
              filteredStats={filteredStats}
              dashboardUpcoming={dashboardUpcoming}
              state={state}
              setSelectedCaseId={setSelectedCaseId}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'clients' && (
            <ClientManagementView
              state={state}
              setSelectedClientId={setSelectedClientId}
              setActiveTab={setActiveTab}
              toggleModal={toggleModal}
            />
          )}

          {activeTab === 'team' && (
            <TeamPerformanceView
              state={state}
              toggleModal={toggleModal}
              getStaffMetrics={app.getStaffMetrics}
              setSelectedStaffId={setSelectedStaffId}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'cases' && (
            <LitigationHubView
              filteredCases={filteredCases}
              state={state}
              setSelectedCaseId={setSelectedCaseId}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'refunds' && (
            <RefundsHub
              state={state}
              subTab={refundSubTab}
              setSubTab={setRefundSubTab}
              setSelectedCaseId={setSelectedCaseId}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'compliance' && (
            <ComplianceMatrixView
              state={state}
              toggleCompliance={onToggleCompliance}
              toggleModal={toggleModal}
              setSelectedClientId={setSelectedClientId}
            />
          )}

          {activeTab === 'billing' && (
            <BillingHub
              state={state}
              openSettlement={onSettlementOpen}
            />
          )}

          {['case-detail', 'staff-detail', 'client-detail'].includes(activeTab) && (
            <DetailsView
              state={state}
              setState={setState}
              caseId={selectedCaseId}
              staffId={selectedStaffId}
              clientId={selectedClientId}
              back={(tab) => {
                setActiveTab(tab);
                setSelectedCaseId(null);
                setSelectedStaffId(null);
                setSelectedClientId(null);
              }}
              setEventCaseId={setEventCaseId}
              toggleModal={toggleModal}
            />
          )}
        </div>
      </main>

      {modals.entry && (
        <EntryModal
          clients={state.clients}
          staff={state.team}
          onClose={() => toggleModal('entry')}
          onSubmit={handleCreateEntry}
          formState={formState}
          setFormState={setFormState}
        />
      )}
      {modals.clientEntry && <ClientEntryModal onClose={() => toggleModal('clientEntry')} onSubmit={handleCreateClient} />}
      {modals.bulk && <BulkUploadModal onClose={() => toggleModal('bulk')} />}
      {modals.event && (
        <EventModal
          onClose={() => toggleModal('event')}
          onSubmit={handleEventUpdate}
          formState={formState}
          setFormState={setFormState}
        />
      )}
      {modals.service && (
        <ServiceAssignmentModal
          state={state}
          setState={setState}
          clientId={selectedClientId}
          onClose={() => toggleModal('service')}
        />
      )}
      {modals.compBill && (
        <ComplianceBillingModal
          target={app.targetCompliance}
          onClose={() => toggleModal('compBill')}
          onSave={finalizeComplianceBilling}
        />
      )}
      {modals.settlement && (
        <BillingSettlementModal
          targetBill={app.targetBilling}
          onClose={() => toggleModal('settlement')}
          onSave={handleSettlementSave}
        />
      )}
    </div>
  );
};

export default AppShell;
