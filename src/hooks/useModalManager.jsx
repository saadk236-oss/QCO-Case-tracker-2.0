import { useState } from 'react';

const initialModalState = {
  entry: false,
  clientEntry: false,
  event: false,
  team: false,
  bulk: false,
  compBill: false,
  settlement: false,
  service: false
};

const useModalManager = ({ activeTab, refundSubTab, setFormState }) => {
  const [modals, setModals] = useState(initialModalState);

  const toggleModal = (m) => {
    if (m === 'entry' && !modals.entry) {
      let cat = 'Litigation';
      let forum = 'CIR Appeals';

      if (activeTab === 'refunds') {
        cat = refundSubTab === 'Exemption' ? 'Exemption' : 'Refund';
        forum = 'CIR';
      } else if (activeTab === 'compliance') {
        cat = 'Compliance';
        forum = 'ACIR/DCIR';
      }

      setFormState(prev => ({ ...prev, entryCategory: cat, forum }));
    }

    setModals(prev => ({ ...prev, [m]: !prev[m] }));
  };

  return { modals, toggleModal };
};

export default useModalManager;
