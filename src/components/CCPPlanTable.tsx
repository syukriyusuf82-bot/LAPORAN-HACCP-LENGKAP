import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { CCPPlanItem } from '../types';
import { AutoResizingTextarea } from './AutoResizingTextarea';

interface Props {
  ccpPlans: CCPPlanItem[];
  setCCPPlans: React.Dispatch<React.SetStateAction<CCPPlanItem[]>>;
}

export function CCPPlanTable({ ccpPlans, setCCPPlans }: Props) {
  const addCCP = () => {
    const newItem: CCPPlanItem = {
      id: Date.now().toString(),
      step: '',
      hazard: '',
      control: '',
      criticalLimit: '',
      monitoring: '',
      correction: '',
      verification: '',
      documentation: ''
    };
    setCCPPlans([...ccpPlans, newItem]);
  };

  const updateCCP = (id: string, field: keyof CCPPlanItem, value: string) => {
    setCCPPlans(ccpPlans.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const removeCCP = (id: string) => {
    setCCPPlans(ccpPlans.filter(c => c.id !== id));
  };

  return (
    <div className="mt-12 page-break">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">LEMBAR CCP PLAN</h2>
        <button 
          onClick={addCCP}
          className="no-print flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors text-sm font-medium"
        >
          <Plus size={16} /> Tambah CCP Plan
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-2 py-2 w-8 text-center">No</th>
              <th className="border border-gray-300 px-2 py-2 w-24">Tahapan Proses</th>
              <th className="border border-gray-300 px-2 py-2 w-32">Bahaya</th>
              <th className="border border-gray-300 px-2 py-2 w-32">Tindakan Pengendalian</th>
              <th className="border border-gray-300 px-2 py-2 w-28">Critical Limit</th>
              <th className="border border-gray-300 px-2 py-2 w-40">Prosedur Pemantauan</th>
              <th className="border border-gray-300 px-2 py-2 w-32">Tindakan Koreksi</th>
              <th className="border border-gray-300 px-2 py-2 w-32">Verifikasi</th>
              <th className="border border-gray-300 px-2 py-2 w-32">Dokumentasi & Record</th>
              <th className="border border-gray-300 px-1 py-1 w-8 no-print"></th>
            </tr>
          </thead>
          <tbody>
            {ccpPlans.map((ccp, index) => (
              <tr key={ccp.id}>
                <td className="border border-gray-300 px-2 py-1 text-center align-top">{index + 1}</td>
                <td className="border border-gray-300 px-2 py-1 align-top">
                  <AutoResizingTextarea value={ccp.step} onChange={e => updateCCP(ccp.id, 'step', e.target.value)} />
                </td>
                <td className="border border-gray-300 px-2 py-1 align-top">
                  <AutoResizingTextarea value={ccp.hazard} onChange={e => updateCCP(ccp.id, 'hazard', e.target.value)} />
                </td>
                <td className="border border-gray-300 px-2 py-1 align-top">
                  <AutoResizingTextarea value={ccp.control} onChange={e => updateCCP(ccp.id, 'control', e.target.value)} />
                </td>
                <td className="border border-gray-300 px-2 py-1 align-top">
                  <AutoResizingTextarea value={ccp.criticalLimit} onChange={e => updateCCP(ccp.id, 'criticalLimit', e.target.value)} />
                </td>
                <td className="border border-gray-300 px-2 py-1 align-top">
                  <AutoResizingTextarea value={ccp.monitoring} onChange={e => updateCCP(ccp.id, 'monitoring', e.target.value)} />
                </td>
                <td className="border border-gray-300 px-2 py-1 align-top">
                  <AutoResizingTextarea value={ccp.correction} onChange={e => updateCCP(ccp.id, 'correction', e.target.value)} />
                </td>
                <td className="border border-gray-300 px-2 py-1 align-top">
                  <AutoResizingTextarea value={ccp.verification} onChange={e => updateCCP(ccp.id, 'verification', e.target.value)} />
                </td>
                <td className="border border-gray-300 px-2 py-1 align-top">
                  <AutoResizingTextarea value={ccp.documentation} onChange={e => updateCCP(ccp.id, 'documentation', e.target.value)} />
                </td>
                <td className="border border-gray-300 px-1 py-1 text-center align-top no-print">
                  <button onClick={() => removeCCP(ccp.id)} className="p-1 text-gray-400 hover:text-red-600 rounded">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {ccpPlans.length === 0 && (
              <tr>
                <td colSpan={10} className="border border-gray-300 p-8 text-center text-gray-500 italic">
                  Belum ada data CCP Plan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
