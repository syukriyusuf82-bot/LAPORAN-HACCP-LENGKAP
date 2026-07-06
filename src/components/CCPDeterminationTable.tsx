import React from 'react';
import { Section } from "./Section";
import { Plus, Trash2 } from 'lucide-react';
import { CCPDetItem } from '../types';
import { AutoResizingTextarea } from './AutoResizingTextarea';

interface Props {
  ccpDets: CCPDetItem[];
  setCCPDets: React.Dispatch<React.SetStateAction<CCPDetItem[]>>;
}

export function CCPDeterminationTable({ ccpDets, setCCPDets }: Props) {
  const addItem = () => {
    const newItem: CCPDetItem = {
      id: Date.now().toString(),
      step: '',
      hazard: '',
      q1: '',
      q2: '',
      q3: '',
      q4: '',
      result: ''
    };
    setCCPDets([...ccpDets, newItem]);
  };

  const updateItem = (id: string, field: keyof CCPDetItem, value: string) => {
    setCCPDets(ccpDets.map(h => h.id === id ? { ...h, [field]: value } : h));
  };

  return (
    <Section>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">PENETAPAN CCP (P2)</h2>
        <button onClick={addItem} className="no-print flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded">
          <Plus size={16} /> Tambah Data
        </button>
      </div>

      <div className="w-full">
        <table className="w-full border-collapse border border-gray-300 text-sm table-fixed break-words">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-2 py-2 w-48">Bahan/Tahap Proses</th>
              <th className="border border-gray-300 px-2 py-2 w-48">Potensi Bahaya</th>
              <th className="border border-gray-300 px-2 py-2 w-12 text-center">Q1</th>
              <th className="border border-gray-300 px-2 py-2 w-12 text-center">Q2</th>
              <th className="border border-gray-300 px-2 py-2 w-12 text-center">Q3</th>
              <th className="border border-gray-300 px-2 py-2 w-12 text-center">Q4</th>
              <th className="border border-gray-300 px-2 py-2 w-32 text-center">CCP / NOT CCP</th>
              <th className="border border-gray-300 px-1 py-1 w-8 no-print"></th>
            </tr>
          </thead>
          <tbody>
            {ccpDets.map((item) => (
              <tr key={item.id}>
                <td className="border border-gray-300 px-2 py-1 align-top"><AutoResizingTextarea value={item.step} onChange={e => updateItem(item.id, 'step', e.target.value)} /></td>
                <td className="border border-gray-300 px-2 py-1 align-top"><AutoResizingTextarea value={item.hazard} onChange={e => updateItem(item.id, 'hazard', e.target.value)} /></td>
                <td className="border border-gray-300 px-2 py-1 align-top text-center"><AutoResizingTextarea value={item.q1} onChange={e => updateItem(item.id, 'q1', e.target.value)} className="text-center" /></td>
                <td className="border border-gray-300 px-2 py-1 align-top text-center"><AutoResizingTextarea value={item.q2} onChange={e => updateItem(item.id, 'q2', e.target.value)} className="text-center" /></td>
                <td className="border border-gray-300 px-2 py-1 align-top text-center"><AutoResizingTextarea value={item.q3} onChange={e => updateItem(item.id, 'q3', e.target.value)} className="text-center" /></td>
                <td className="border border-gray-300 px-2 py-1 align-top text-center"><AutoResizingTextarea value={item.q4} onChange={e => updateItem(item.id, 'q4', e.target.value)} className="text-center" /></td>
                <td className="border border-gray-300 px-2 py-1 align-top text-center font-bold"><AutoResizingTextarea value={item.result} onChange={e => updateItem(item.id, 'result', e.target.value)} className="text-center" /></td>
                <td className="border border-gray-300 px-1 py-1 text-center align-top no-print">
                  <button onClick={() => setCCPDets(ccpDets.filter(h => h.id !== item.id))} className="p-1 text-gray-400 hover:text-red-600">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
