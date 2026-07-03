import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { HazardItem } from '../types';
import { AutoResizingTextarea } from './AutoResizingTextarea';

interface Props {
  hazards: HazardItem[];
  setHazards: React.Dispatch<React.SetStateAction<HazardItem[]>>;
}

export function HazardTable({ hazards, setHazards }: Props) {
  const addHazard = () => {
    const newItem: HazardItem = {
      id: Date.now().toString(),
      process: '',
      hazard: '',
      cause: '',
      significance: '',
      action: '',
    };
    setHazards([...hazards, newItem]);
  };

  const updateHazard = (id: string, field: keyof HazardItem, value: string) => {
    setHazards(hazards.map(h => h.id === id ? { ...h, [field]: value } : h));
  };

  const removeHazard = (id: string) => {
    setHazards(hazards.filter(h => h.id !== id));
  };

  return (
    <div className="mt-12 page-break">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Lembar Analisis Bahaya dan CCP</h2>
        <button 
          onClick={addHazard}
          className="no-print flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors text-sm font-medium"
        >
          <Plus size={16} /> Tambah Analisis
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-3 py-2 w-10 text-center">No</th>
              <th className="border border-gray-300 px-3 py-2 w-32">Tahap Proses</th>
              <th className="border border-gray-300 px-3 py-2 w-48">Identifikasi Bahaya</th>
              <th className="border border-gray-300 px-3 py-2 w-40">Penyebab / Sumber</th>
              <th className="border border-gray-300 px-3 py-2 w-28">Signifikansi</th>
              <th className="border border-gray-300 px-3 py-2">Tindakan Pengendalian</th>
              <th className="border border-gray-300 px-2 py-2 w-10 no-print"></th>
            </tr>
          </thead>
          <tbody>
            {hazards.map((hazard, index) => (
              <tr key={hazard.id}>
                <td className="border border-gray-300 px-3 py-2 text-center align-top">{index + 1}</td>
                <td className="border border-gray-300 px-2 py-1 align-top">
                  <AutoResizingTextarea
                    value={hazard.process}
                    onChange={(e) => updateHazard(hazard.id, 'process', e.target.value)}
                    placeholder="Penerimaan Bahan Baku"
                  />
                </td>
                <td className="border border-gray-300 px-2 py-1 align-top">
                  <AutoResizingTextarea
                    value={hazard.hazard}
                    onChange={(e) => updateHazard(hazard.id, 'hazard', e.target.value)}
                    placeholder="Biologi: Bacillus cereus"
                  />
                </td>
                <td className="border border-gray-300 px-2 py-1 align-top">
                  <AutoResizingTextarea
                    value={hazard.cause}
                    onChange={(e) => updateHazard(hazard.id, 'cause', e.target.value)}
                    placeholder="Bahan Baku"
                  />
                </td>
                <td className="border border-gray-300 px-2 py-1 align-top">
                  <AutoResizingTextarea
                    value={hazard.significance}
                    onChange={(e) => updateHazard(hazard.id, 'significance', e.target.value)}
                    placeholder="Signifikan"
                    className="text-center"
                  />
                </td>
                <td className="border border-gray-300 px-2 py-1 align-top">
                  <AutoResizingTextarea
                    value={hazard.action}
                    onChange={(e) => updateHazard(hazard.id, 'action', e.target.value)}
                    placeholder="Pemeriksaan kesesuaian bahan baku sesuai standar..."
                  />
                </td>
                <td className="border border-gray-300 px-2 py-2 text-center align-top no-print">
                  <button 
                    onClick={() => removeHazard(hazard.id)}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Hapus baris"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {hazards.length === 0 && (
              <tr>
                <td colSpan={7} className="border border-gray-300 p-8 text-center text-gray-500 italic">
                  Belum ada data analisis bahaya. Klik "Tambah Analisis" untuk memulai.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
