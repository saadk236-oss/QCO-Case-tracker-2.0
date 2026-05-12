import React from 'react';
import { FileUp, Download } from 'lucide-react';

const BulkUploadModal = ({ onClose }) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
    <div className="bg-white rounded-[2.5rem] p-10 max-w-xl w-full relative">
      <button onClick={onClose} className="absolute top-8 right-8 p-2 hover:bg-slate-100 rounded-full">×</button>
      <h3 className="text-2xl font-bold mb-4">Bulk Import</h3>
      <div className="border-2 border-dashed rounded-[2rem] p-12 text-center bg-slate-50 mb-8">
        <FileUp size={48} className="mx-auto text-slate-300 mb-4" />
        <p className="text-sm font-bold text-slate-400">Click to upload .CSV</p>
      </div>
      <div className="flex gap-4">
        <button className="flex-1 py-4 border rounded-2xl text-xs font-bold text-slate-500 flex items-center justify-center gap-2 hover:bg-white"><Download size={16}/> Template</button>
        <button className="flex-1 py-4 bg-blue-600 text-white rounded-2xl text-xs font-bold">Process Batch</button>
      </div>
    </div>
  </div>
);

export default BulkUploadModal;
