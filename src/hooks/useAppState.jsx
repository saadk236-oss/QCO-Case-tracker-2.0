import { useState, useMemo } from 'react';
import { initialState } from '../data/initialState';

const useAppState = () => {
  const [state, setState] = useState(initialState);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [refundSubTab, setRefundSubTab] = useState('Income Tax');
  const [selectedCaseId, setSelectedCaseId] = useState(null);
  const [selectedStaffId, setSelectedStaffId] = useState(null);
  const [selectedClientId, setSelectedClientId] = useState(null);
  const [eventCaseId, setEventCaseId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [targetCompliance, setTargetCompliance] = useState(null);
  const [targetBilling, setTargetBilling] = useState(null);
  const [formState, setFormState] = useState({
    clientId: 'C-101',
    entryCategory: 'Litigation',
    taxType: 'Income Tax',
    period: '',
    section: '',
    forum: 'CIR Appeals',
    assignedTo: 'S-01',
    exposure: '',
    snapshot: '',
    eventType: 'Hearing Concluded'
  });

  const toggleCompliance = (cid, skey, subId) => {
    const key = `${cid}-${skey}-${subId}`;
    const current = state.complianceTracking[key];

    if (!current || current === 'Pending' || current.status === 'Pending') {
      setTargetCompliance({ cid, skey, subId, key });
      return true;
    }

    setState(prev => ({
      ...prev,
      complianceTracking: {
        ...prev.complianceTracking,
        [key]: { status: 'Pending' }
      }
    }));

    return false;
  };

  const finalizeComplianceBilling = (decision, details) => {
    setState(prev => {
      const newBillings = [...prev.billing];
      let finalBillStatus = 'Unbilled';

      if (decision === 'Yes') {
        finalBillStatus = details.status;
        newBillings.push({
          id: Date.now(),
          clientId: targetCompliance.cid,
          complianceKey: targetCompliance.key,
          trigger: `Compliance: ${targetCompliance.skey.toUpperCase()}`,
          method: details.basis,
          amount: parseFloat(details.amount) || 0,
          received: 0,
          status: details.status,
          settlementStatus: 'Not Settled',
          locked: false
        });
      } else if (decision === 'Retainer') {
        finalBillStatus = 'Covered Under Retainer';
        newBillings.push({
          id: Date.now(),
          clientId: targetCompliance.cid,
          complianceKey: targetCompliance.key,
          trigger: `Compliance: ${targetCompliance.skey.toUpperCase()}`,
          method: 'Monthly Retainer',
          amount: 0,
          received: 0,
          status: 'Covered Under Retainer',
          settlementStatus: 'Settled',
          locked: true
        });
      } else if (decision === 'Already Billed') {
        finalBillStatus = 'Already Billed';
      } else if (decision === 'No') {
        finalBillStatus = 'Not Applicable';
      }

      return {
        ...prev,
        billing: newBillings,
        complianceTracking: {
          ...prev.complianceTracking,
          [targetCompliance.key]: {
            status: 'Complied',
            billingStatus: finalBillStatus,
            decision,
            ...details
          }
        }
      };
    });
  };

  const openSettlement = (billRecord) => {
    setTargetBilling(billRecord);
  };

  const handleSettlementSave = (billId, data) => {
    setState(prev => ({
      ...prev,
      billing: prev.billing.map(b => {
        if (b.id !== billId) return b;

        const newRecv = (parseFloat(b.received) || 0) + (parseFloat(data.receivedToAdd) || 0);
        const bal = (parseFloat(b.amount) || 0) - newRecv;
        let newStatus = b.status;
        let newSettlement = 'Partially Settled';

        if (bal <= 0 && b.amount > 0) {
          newStatus = 'Paid';
          newSettlement = 'Settled';
        } else if (newRecv > 0) {
          newStatus = 'Partially Received';
        }

        return { ...b, received: newRecv, status: newStatus, settlementStatus: newSettlement, remarks: data.remarks };
      })
    }));

    alert('Settlement Recorded Successfully.');
  };

  const rollbackDemoData = () => {
    if (!window.confirm('This will remove only demo data. Real records will remain untouched. Continue?')) return;

    setState(prev => ({
      ...prev,
      clients: prev.clients.filter(c => !c.isDemo),
      team: prev.team.filter(t => !t.isDemo),
      cases: prev.cases.filter(c => !c.isDemo),
      billing: prev.billing.filter(b => !b.isDemo)
    }));
    setActiveTab('dashboard');
  };

  const seedDemoData = () => {
    const demoStaff = [];
    for (let i = 1; i <= 25; i += 1) {
      demoStaff.push({ id: `DEMO-S-${i}`, name: `Staff Member ${i}`, role: i % 2 === 0 ? 'Manager' : 'Associate', isDemo: true });
    }

    const demoClients = [];
    for (let i = 1; i <= 50; i += 1) {
      demoClients.push({ id: `DEMO-C-${i}`, name: `Demo Entity ${i} Ltd`, ntn: `DEMO-${1000 + i}`, type: 'Company', isDemo: true });
    }

    const demoCases = [];
    for (let i = 1; i <= 150; i += 1) {
      demoCases.push({
        id: `DEMO-LT/${i}`,
        clientId: demoClients[i % 50].id,
        entryCategory: i % 2 === 0 ? 'Litigation' : 'Refund',
        taxType: 'Income Tax',
        period: '2024',
        section: '122(5A)',
        forum: i % 2 === 0 ? 'High Court' : 'ACIR/DCIR',
        assignedTo: demoStaff[i % 25].id,
        exposure: Math.floor(Math.random() * 5000000),
        status: i % 10 === 0 ? 'Decided' : 'Active',
        history: [],
        snapshot: 'Case facts populated for UI testing.',
        isDemo: true
      });
    }

    setState(prev => ({
      ...prev,
      clients: [...prev.clients.filter(c => !c.isDemo), ...demoClients],
      team: [...prev.team.filter(t => !t.isDemo), ...demoStaff],
      cases: [...prev.cases.filter(c => !c.isDemo), ...demoCases]
    }));
  };

  const handleCreateEntry = (e) => {
    e.preventDefault();

    const newCase = {
      ...formState,
      id: `LT/${formState.clientId.slice(-3)}/${Date.now().toString().slice(-4)}`,
      exposure: parseInt(formState.exposure, 10) || 0,
      history: [],
      status: 'Active',
      isDemo: false
    };

    const newBill = {
      id: Date.now(),
      clientId: formState.clientId,
      caseId: newCase.id,
      trigger: `Case Setup: ${newCase.entryCategory}`,
      method: 'Not Applicable',
      amount: 0,
      received: 0,
      status: 'Unbilled',
      settlementStatus: 'Not Settled',
      locked: false
    };

    setState(prev => ({ ...prev, cases: [newCase, ...prev.cases], billing: [newBill, ...prev.billing] }));
  };

  const handleCreateClient = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const newClient = {
      id: `C-${Date.now().toString().slice(-4)}`,
      name: f.get('name'),
      ntn: f.get('ntn'),
      strn: f.get('strn'),
      type: f.get('type'),
      services: f.getAll('services'),
      contact: f.get('contact'),
      isDemo: false
    };

    setState(prev => ({ ...prev, clients: [...prev.clients, newClient] }));
  };

  const handleEventUpdate = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const type = f.get('type');

    setState(prev => ({
      ...prev,
      cases: prev.cases.map(c => c.id === eventCaseId ? {
        ...c,
        status: type === 'Order Received' ? 'Decided' : 'Active',
        history: [...c.history, { type, date: f.get('date'), remarks: f.get('remarks'), ndh: f.get('ndh') }]
      } : c)
    }));
  };

  const getStaffMetrics = (staffId) => {
    const staffCases = state.cases.filter(c => c.assignedTo === staffId);

    return {
      active: staffCases.filter(c => !['Decided', 'Closed'].includes(c.status)).length,
      closed: staffCases.filter(c => ['Decided', 'Closed'].includes(c.status)).length,
      appeals: staffCases.filter(c => c.entryCategory === 'Litigation').length,
      refunds: staffCases.filter(c => ['Refund', 'Exemption'].includes(c.entryCategory)).length,
      clients: new Set(staffCases.map(c => c.clientId)).size,
      overdue: 0,
      hearingsThisWeek: 0,
      forums: {
        departmental: staffCases.filter(c => ['ACIR/DCIR', 'CIR'].includes(c.forum)).length,
        appeals: staffCases.filter(c => c.forum === 'CIR Appeals').length,
        atir: staffCases.filter(c => c.forum === 'ATIR').length,
        highCourt: staffCases.filter(c => c.forum === 'High Court').length,
        fcc: staffCases.filter(c => c.forum === 'FCC').length
      }
    };
  };

  const filteredStats = useMemo(() => ({
    lits: state.cases.filter(c => c.entryCategory === 'Litigation').length,
    refs: state.cases.filter(c => c.entryCategory === 'Refund').length,
    unbilled: state.billing.filter(b => b.status === 'Unbilled').length,
    clientCount: state.clients.length
  }), [state]);

  const dashboardUpcoming = useMemo(
    () => state.cases
      .flatMap(c => c.history
        .filter(h => h.ndh)
        .map(h => ({ ...h, caseId: c.id, clientName: state.clients.find(cl => cl.id === c.clientId)?.name })))
      .sort((a, b) => new Date(a.ndh) - new Date(b.ndh))
      .slice(0, 5),
    [state]
  );

  const filteredCases = useMemo(
    () => state.cases.filter(c => {
      const client = state.clients.find(cl => cl.id === c.clientId);
      const searchStr = `${client?.name} ${c.id} ${c.section} ${c.period} ${c.forum} ${c.status} ${c.snapshot}`.toLowerCase();
      return searchStr.includes(searchTerm.toLowerCase());
    }),
    [state, searchTerm]
  );

  return {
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
    eventCaseId,
    setEventCaseId,
    searchTerm,
    setSearchTerm,
    targetCompliance,
    setTargetCompliance,
    targetBilling,
    setTargetBilling,
    formState,
    setFormState,
    filteredStats,
    dashboardUpcoming,
    filteredCases,
    toggleCompliance,
    finalizeComplianceBilling,
    openSettlement,
    handleSettlementSave,
    rollbackDemoData,
    seedDemoData,
    handleCreateEntry,
    handleCreateClient,
    handleEventUpdate,
    getStaffMetrics
  };
};

export default useAppState;
