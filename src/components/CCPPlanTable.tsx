import React from 'react';
import { Plus, Trash2, Wand2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { CCPPlanTableData, CCPPlanRow } from '../types';
import { AutoResizingTextarea } from './AutoResizingTextarea';
import { Section } from './Section';

interface Props {
  ccpPlanTables: CCPPlanTableData[];
  setCcpPlanTables: React.Dispatch<React.SetStateAction<CCPPlanTableData[]>>;
}

export function CCPPlanTable({ ccpPlanTables, setCcpPlanTables }: Props) {
  const [isGenerating, setIsGenerating] = useState<Record<string, boolean>>({});
  
  const generateCCPAnalysis = async (tableId: string, rowId: string, step: string, hazard: string) => {
    if ((!step || step.trim() === '') && (!hazard || hazard.trim() === '')) {
      alert('Silakan isi "Tahapan Proses" atau "Bahaya" terlebih dahulu.');
      return;
    }
    
    setIsGenerating(prev => ({ ...prev, [rowId]: true }));
    try {
      const res = await fetch('/api/generate-ccp-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ step, hazard })
      });
      
      if (!res.ok) throw new Error('Failed to generate');
      const data = await res.json();
      
      setCcpPlanTables(ccpPlanTables.map(t => {
        if (t.id === tableId) {
          return {
            ...t,
            rows: t.rows.map(r => {
              if (r.id === rowId) {
                return {
                  ...r,
                  control: data.control || '',
                  criticalLimit: data.criticalLimit || '',
                  monitoring: data.monitoring || '',
                  correction: data.correction || '',
                  verification: data.verification || '',
                  documentation: data.documentation || ''
                };
              }
              return r;
            })
          };
        }
        return t;
      }));
    } catch (error) {
      console.error(error);
      alert('Gagal menghasilkan data analisis CCP dari AI.');
    } finally {
      setIsGenerating(prev => ({ ...prev, [rowId]: false }));
    }
  };

  const addTable = () => {
    setCcpPlanTables([
      ...ccpPlanTables,
      {
        id: Date.now().toString(),
        title: 'LEMBAR CCP PLAN BARU',
        rows: []
      }
    ]);
  };

  const removeTable = (tableId: string) => {
    setCcpPlanTables(ccpPlanTables.filter(t => t.id !== tableId));
  };

  const updateTableTitle = (tableId: string, title: string) => {
    setCcpPlanTables(ccpPlanTables.map(t => t.id === tableId ? { ...t, title } : t));
  };

  const addRow = (tableId: string) => {
    setCcpPlanTables(ccpPlanTables.map(t => {
      if (t.id === tableId) {
        return {
          ...t,
          rows: [
            ...t.rows,
            {
              id: Date.now().toString(),
              step: '',
              hazard: '',
              control: '',
              criticalLimit: '',
              monitoring: '',
              correction: '',
              verification: '',
              documentation: ''
            }
          ]
        };
      }
      return t;
    }));
  };

  const updateRow = (tableId: string, rowId: string, field: keyof CCPPlanRow, value: string) => {
    setCcpPlanTables(ccpPlanTables.map(t => {
      if (t.id === tableId) {
        return {
          ...t,
          rows: t.rows.map(r => r.id === rowId ? { ...r, [field]: value } : r)
        };
      }
      return t;
    }));
  };

  const removeRow = (tableId: string, rowId: string) => {
    setCcpPlanTables(ccpPlanTables.map(t => {
      if (t.id === tableId) {
        return {
          ...t,
          rows: t.rows.filter(r => r.id !== rowId)
        };
      }
      return t;
    }));
  };

  return (
    <div className="mt-12">
      <div className="flex justify-between items-center mb-6 no-print">
        <h2 className="text-xl font-bold text-gray-900 section-title">LEMBAR CCP PLAN</h2>
        <button 
          onClick={addTable}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded shadow-sm hover:bg-indigo-700 transition-colors text-sm font-medium"
        >
          <Plus size={16} /> Tambah Lembar CCP Plan
        </button>
      </div>

      <div className="print:block hidden mb-8">
        <h2 className="text-xl font-bold text-center uppercase section-title">LEMBAR CCP PLAN</h2>
      </div>

      <div className="space-y-16">
        {ccpPlanTables.map((table, tableIndex) => (
          <Section key={table.id} defaultLandscape={true} className="relative group page-break-inside-avoid">
            <div className="flex justify-between items-start mb-4 toc-anchor" data-toc-title={table.title || "JUDUL TABEL"}>
              <AutoResizingTextarea
                value={table.title}
                onChange={(e) => updateTableTitle(table.id, e.target.value)}
                className="font-bold text-lg w-full outline-none border-b border-transparent hover:border-gray-300 focus:border-blue-400 print:border-none uppercase"
                placeholder="JUDUL TABEL CCP PLAN"
              />
              <button 
                onClick={() => removeTable(table.id)}
                className="no-print p-1.5 bg-red-50 text-red-600 rounded hover:bg-red-100 opacity-0 group-hover:opacity-100 transition-opacity ml-4"
                title="Hapus Tabel Ini"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="w-full">
              <table className="w-full border-collapse border border-gray-900 text-[11px] table-fixed break-words">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-900 px-2 py-2 w-8 text-center">No</th>
                    <th className="border border-gray-900 px-2 py-2 w-24">Tahapan Proses</th>
                    <th className="border border-gray-900 px-2 py-2 w-32">Bahaya</th>
                    <th className="border border-gray-900 px-2 py-2 w-32">Tindakan Pengendalian</th>
                    <th className="border border-gray-900 px-2 py-2 w-28">Critical Limit</th>
                    <th className="border border-gray-900 px-2 py-2 w-40">Prosedur Pemantauan</th>
                    <th className="border border-gray-900 px-2 py-2 w-32">Tindakan Koreksi</th>
                    <th className="border border-gray-900 px-2 py-2 w-32">Verifikasi</th>
                    <th className="border border-gray-900 px-2 py-2 w-32">Dokumentasi & Record</th>
                    <th className="border border-gray-300 px-1 py-1 w-8 no-print"></th>
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row, index) => (
                    <tr key={row.id}>
                      <td className="border border-gray-900 px-2 py-1 text-center align-top">{index + 1}</td>
                      <td className="border border-gray-900 px-2 py-1 align-top">
                        <AutoResizingTextarea value={row.step} onChange={e => updateRow(table.id, row.id, 'step', e.target.value)} className="w-full" />
                      </td>
                      <td className="border border-gray-900 px-2 py-1 align-top">
                        <AutoResizingTextarea value={row.hazard} onChange={e => updateRow(table.id, row.id, 'hazard', e.target.value)} className="w-full" />
                      </td>
                      <td className="border border-gray-900 px-2 py-1 align-top">
                        <AutoResizingTextarea value={row.control} onChange={e => updateRow(table.id, row.id, 'control', e.target.value)} className="w-full" />
                      </td>
                      <td className="border border-gray-900 px-2 py-1 align-top">
                        <AutoResizingTextarea value={row.criticalLimit} onChange={e => updateRow(table.id, row.id, 'criticalLimit', e.target.value)} className="w-full" />
                      </td>
                      <td className="border border-gray-900 px-2 py-1 align-top">
                        <AutoResizingTextarea value={row.monitoring} onChange={e => updateRow(table.id, row.id, 'monitoring', e.target.value)} className="w-full" />
                      </td>
                      <td className="border border-gray-900 px-2 py-1 align-top">
                        <AutoResizingTextarea value={row.correction} onChange={e => updateRow(table.id, row.id, 'correction', e.target.value)} className="w-full" />
                      </td>
                      <td className="border border-gray-900 px-2 py-1 align-top">
                        <AutoResizingTextarea value={row.verification} onChange={e => updateRow(table.id, row.id, 'verification', e.target.value)} className="w-full" />
                      </td>
                      <td className="border border-gray-900 px-2 py-1 align-top">
                        <AutoResizingTextarea value={row.documentation} onChange={e => updateRow(table.id, row.id, 'documentation', e.target.value)} className="w-full" />
                      </td>
                      
                      <td className="border border-gray-300 px-1 py-1 text-center align-top no-print">
                        <div className="flex flex-col items-center gap-1">
                          <button 
                            onClick={() => generateCCPAnalysis(table.id, row.id, row.step, row.hazard)}
                            disabled={isGenerating[row.id]}
                            className="p-1 text-indigo-500 hover:text-indigo-700 hover:bg-indigo-50 rounded transition-colors disabled:opacity-50 block mx-auto"
                            title="Generate dengan AI"
                          >
                            {isGenerating[row.id] ? <Loader2 size={14} className="animate-spin" /> : <Wand2 size={14} />}
                          </button>
                          <button 
                            onClick={() => removeRow(table.id, row.id)}
                            className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors block mx-auto"
                            title="Hapus baris"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))}
                  {table.rows.length === 0 && (
                    <tr>
                      <td colSpan={10} className="border border-gray-300 p-8 text-center text-gray-500 italic">
                        Belum ada data CCP Plan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              <div className="mt-2 no-print flex justify-start">
                <button 
                  onClick={() => addRow(table.id)}
                  className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors text-xs font-medium"
                >
                  <Plus size={14} /> Tambah Baris
                </button>
              </div>
            </div>
          </Section>
        ))}
      </div>
    </div>
  );
}
