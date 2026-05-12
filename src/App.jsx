import React from 'react';
import useAppState from './hooks/useAppState';
import useModalManager from './hooks/useModalManager';
import AppShell from './components/Layout/AppShell';

const App = () => {
  const app = useAppState();
  const { modals, toggleModal } = useModalManager({
    activeTab: app.activeTab,
    refundSubTab: app.refundSubTab,
    setFormState: app.setFormState
  });

  const handleOpenSettlement = (billRecord) => {
    app.openSettlement(billRecord);
    toggleModal('settlement');
  };

  const handleToggleCompliance = (cid, skey, subId) => {
    if (app.toggleCompliance(cid, skey, subId)) {
      toggleModal('compBill');
    }
  };

  return (
    <AppShell
      app={app}
      modals={modals}
      toggleModal={toggleModal}
      onSettlementOpen={handleOpenSettlement}
      onToggleCompliance={handleToggleCompliance}
    />
  );
};

export default App;
