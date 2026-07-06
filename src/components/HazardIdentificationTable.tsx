import React from 'react';
import { Section } from "./Section";
import { Plus, Trash2 } from 'lucide-react';
import { HazardIdItem } from '../types';
import { AutoResizingTextarea } from './AutoResizingTextarea';

interface Props {
  hazardIds: HazardIdItem[];
  setHazardIds: React.Dispatch<React.SetStateAction<HazardIdItem[]>>;
}

export function HazardIdentificationTable({ hazardIds, setHazardIds }: Props) {
  const addHazardId = () => {
    const newItem: HazardIdItem = {
      id: Date.now().toString(),
      material: '',
      category: '',
      hazard: '',
      source: '',
      probability: '',
      severity: '',
      significance: '',
      control: ''
    };
    setHazardIds([...hazardIds, newItem]);
  };

  const updateHazardId = (id: string, field: keyof HazardIdItem, value: string) => {
    setHazardIds(hazardIds.map(h => h.id === id ? { ...h, [field]: value } : h));
  };

  return (
    <Section>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">IDENTIFIKASI DAN ANALISIS BAHAYA (P1)</h2>
        <button onClick={addHazardId} className="no-print flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded">
          <Plus size={16} /> Tambah Data
        </button>
      </div>

      <div className="w-full">
        <table className="w-full border-collapse border border-gray-300 text-sm table-fixed break-words">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-2 py-2 w-8" rowSpan={2}>No</th>
              <th className="border border-gray-300 px-2 py-2 w-32" rowSpan={2}>Bahan/proses</th>
              <th className="border border-gray-300 px-2 py-2" colSpan={3}>Identifikasi Bahaya</th>
              <th className="border border-gray-300 px-2 py-2" colSpan={3}>Analisis Bahaya</th>
              <th className="border border-gray-300 px-2 py-2 w-48" rowSpan={2}>Control Measure (Pengendalian)</th>
              <th className="border border-gray-300 px-1 py-1 w-8 no-print" rowSpan={2}></th>
            </tr>
            <tr className="bg-gray-50">
              <th className="border border-gray-300 px-2 py-1 w-16">Kategori</th>
              <th className="border border-gray-300 px-2 py-1 w-32">Bahaya</th>
              <th className="border border-gray-300 px-2 py-1 w-32">Sumber bahaya</th>
              <th className="border border-gray-300 px-2 py-1 w-20">Peluang</th>
              <th className="border border-gray-300 px-2 py-1 w-20">Keparahan</th>
              <th className="border border-gray-300 px-2 py-1 w-24">Signifikansi</th>
            </tr>
          </thead>
          <tbody>
            {hazardIds.map((item, index) => (
              <tr key={item.id}>
                <td className="border border-gray-300 px-2 py-1 text-center align-top">{index + 1}</td>
                <td className="border border-gray-300 px-2 py-1 align-top"><AutoResizingTextarea value={item.material} onChange={e => updateHazardId(item.id, 'material', e.target.value)} /></td>
                <td className="border border-gray-300 px-2 py-1 align-top text-center"><AutoResizingTextarea value={item.category} onChange={e => updateHazardId(item.id, 'category', e.target.value)} /></td>
                <td className="border border-gray-300 px-2 py-1 align-top"><AutoResizingTextarea value={item.hazard} onChange={e => updateHazardId(item.id, 'hazard', e.target.value)} /></td>
                <td className="border border-gray-300 px-2 py-1 align-top"><AutoResizingTextarea value={item.source} onChange={e => updateHazardId(item.id, 'source', e.target.value)} /></td>
                <td className="border border-gray-300 px-2 py-1 align-top text-center"><AutoResizingTextarea value={item.probability} onChange={e => updateHazardId(item.id, 'probability', e.target.value)} /></td>
                <td className="border border-gray-300 px-2 py-1 align-top text-center"><AutoResizingTextarea value={item.severity} onChange={e => updateHazardId(item.id, 'severity', e.target.value)} /></td>
                <td className="border border-gray-300 px-2 py-1 align-top text-center"><AutoResizingTextarea value={item.significance} onChange={e => updateHazardId(item.id, 'significance', e.target.value)} /></td>
                <td className="border border-gray-300 px-2 py-1 align-top"><AutoResizingTextarea value={item.control} onChange={e => updateHazardId(item.id, 'control', e.target.value)} /></td>
                <td className="border border-gray-300 px-1 py-1 text-center align-top no-print">
                  <button onClick={() => setHazardIds(hazardIds.filter(h => h.id !== item.id))} className="p-1 text-gray-400 hover:text-red-600">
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
