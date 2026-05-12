export const initialState = {
  clients: [
    { id: 'C-101', name: 'Lucky Cement Ltd', ntn: '1234567-8', strn: '11-22-3333-444', type: 'Company', services: ['Income Tax', 'Sales Tax'], contact: 'Ahmed Khan', isDemo: false },
    { id: 'C-102', name: 'Habib Bank Ltd', ntn: '9988776-5', strn: '55-66-7777-888', type: 'Company', services: ['Refunds'], contact: 'Sarah Ali', isDemo: false },
  ],
  team: [
    { id: 'S-01', name: 'Ahmed Khan', role: 'Partner', isDemo: false },
    { id: 'S-02', name: 'Zaid Hassan', role: 'Director', isDemo: false },
  ],
  cases: [
    {
      id: 'LT/101/L/01', clientId: 'C-101', entryCategory: 'Litigation', taxType: 'Sales Tax', period: '2024', section: '11E',
      forum: 'High Court', assignedTo: 'S-01', exposure: 15000000,
      snapshot: 'Interim stay granted. Awaiting final arguments on jurisdictional grounds.',
      history: [{ type: 'Stay Order Granted', date: '2026-05-01', remarks: 'Interim relief.', stayDays: 180, expiryDate: '2026-05-07' }],
      status: 'Stayed', isDemo: false
    }
  ],
  billing: [
    { id: 1, clientId: 'C-101', caseId: 'LT/101/L/01', trigger: 'Case Setup: Litigation', method: 'Billed', amount: 500000, received: 100000, status: 'Partially Received', settlementStatus: 'Partially Settled', locked: false, isDemo: false }
  ],
  clientServices: { 'C-101': ['st_fbr', 'st_prov'], 'C-102': ['wht'] },
  complianceTracking: { 'C-101-st_fbr-0': { status: 'Complied', billingStatus: 'Paid', invoiceNo: 'INV-001', amount: 15000 } },
  documents: [],
};
