import React, { useState } from 'react';
import { Section } from "./Section";
import { AutoResizingTextarea } from './AutoResizingTextarea';
import { Plus, Trash2 } from 'lucide-react';
import { P1Table, P1Row } from '../types';

interface Props {
  tables: P1Table[];
  setTables: React.Dispatch<React.SetStateAction<P1Table[]>>;
}

export function HazardAnalysisP1({ tables, setTables }: Props) {
  const addTable = () => {
    setTables([...tables, {
      id: Date.now().toString(),
      title: 'IDENTIFIKASI DAN ANALISIS BAHAYA (P1)',
      rows: [
        { id: '1', step: 'Daging ayam fillet', category: 'F', hazard: 'Tulang, bulu, darah', source: 'Lingkungan pemotongan yang kurang menerapkan hygiene sanitasi', prob: 'L', sev: 'L', sig: 'Bukan bahaya signifikan', control: 'Proses penerimaan bahan dari supplier harus sesuai dengan spesifikasi' }
      ]
    }]);
  };

  const removeTable = (id: string) => {
    setTables(tables.filter(t => t.id !== id));
  };

  const addRow = (tableId: string) => {
    setTables(tables.map(t => {
      if (t.id === tableId) {
        return {
          ...t,
          rows: [...t.rows, { id: Date.now().toString(), step: '', category: '', hazard: '', source: '', prob: '', sev: '', sig: '', control: '' }]
        };
      }
      return t;
    }));
  };

  const removeRow = (tableId: string, rowId: string) => {
    setTables(tables.map(t => {
      if (t.id === tableId) {
        return { ...t, rows: t.rows.filter(r => r.id !== rowId) };
      }
      return t;
    }));
  };

  const updateTitle = (tableId: string, title: string) => {
    setTables(tables.map(t => t.id === tableId ? { ...t, title } : t));
  };

  const updateRow = (tableId: string, rowId: string, field: keyof P1Row, value: string) => {
    setTables(tables.map(t => {
      if (t.id === tableId) {
        return {
          ...t,
          rows: t.rows.map(r => r.id === rowId ? { ...r, [field]: value } : r)
        };
      }
      return t;
    }));
  };

  return (
    <>
      {tables.map((table, tIndex) => (
        <Section key={table.id}>
          <div className="flex justify-between items-center mb-6">
            <div className="flex-1 text-center toc-anchor" data-toc-title={table.title || "JUDUL TABEL"}>
              <AutoResizingTextarea
                value={table.title}
                onChange={(e) => updateTitle(table.id, e.target.value)}
                className="text-xl font-bold text-center uppercase w-full max-w-2xl mx-auto border-b border-transparent hover:border-gray-300 focus:border-blue-400 print:border-none"
              />
            </div>
            <button
              onClick={() => removeTable(table.id)}
              className="text-red-500 hover:text-red-700 p-2 no-print ml-4"
              title="Hapus Tabel Ini"
            >
              <Trash2 size={24} />
            </button>
          </div>

          <div className="w-full">
            <table className="w-full border-collapse border border-gray-900 text-[11px] text-center table-fixed break-words">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-900 px-1 py-1 w-8" rowSpan={2}>No.</th>
                  <th className="border border-gray-900 px-1 py-1 w-24" rowSpan={2}>Bahan/proses</th>
                  <th className="border border-gray-900 px-1 py-1" colSpan={3}>Identifikasi Bahaya</th>
                  <th className="border border-gray-900 px-1 py-1" colSpan={3}>Analisis Bahaya</th>
                  <th className="border border-gray-900 px-1 py-1 w-32" rowSpan={2}>Control Measure (Pengendalian)</th>
                  <th className="border border-gray-900 px-1 py-1 w-8 no-print" rowSpan={2}></th>
                </tr>
                <tr className="bg-gray-100">
                  <th className="border border-gray-900 px-1 py-1 w-12">Kategori</th>
                  <th className="border border-gray-900 px-1 py-1 w-24">Bahaya</th>
                  <th className="border border-gray-900 px-1 py-1 w-32">Sumber bahaya</th>
                  <th className="border border-gray-900 px-1 py-1 w-12">Probability (Peluang)</th>
                  <th className="border border-gray-900 px-1 py-1 w-12">Severity (Keparahan)</th>
                  <th className="border border-gray-900 px-1 py-1 w-16">Signifikansi</th>
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, index) => {
                  const isNewGroup = row.step.trim() !== '';
                  return (
                    <tr key={row.id}>
                      <td className="border border-gray-900 px-1 py-1 align-top">{isNewGroup ? index + 1 : ''}</td>
                      <td className="border border-gray-900 px-1 py-1 align-top">
                        <AutoResizingTextarea value={row.step} onChange={(e) => updateRow(table.id, row.id, 'step', e.target.value)} />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top">
                        <AutoResizingTextarea value={row.category} onChange={(e) => updateRow(table.id, row.id, 'category', e.target.value)} className="text-center" />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top">
                        <AutoResizingTextarea value={row.hazard} onChange={(e) => updateRow(table.id, row.id, 'hazard', e.target.value)} />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top text-left">
                        <AutoResizingTextarea value={row.source} onChange={(e) => updateRow(table.id, row.id, 'source', e.target.value)} />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top text-center">
                        <AutoResizingTextarea value={row.prob} onChange={(e) => updateRow(table.id, row.id, 'prob', e.target.value)} className="text-center" />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top text-center">
                        <AutoResizingTextarea value={row.sev} onChange={(e) => updateRow(table.id, row.id, 'sev', e.target.value)} className="text-center" />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top text-center">
                        <AutoResizingTextarea value={row.sig} onChange={(e) => updateRow(table.id, row.id, 'sig', e.target.value)} className="text-center" />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top text-left">
                        <AutoResizingTextarea value={row.control} onChange={(e) => updateRow(table.id, row.id, 'control', e.target.value)} />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-middle text-center no-print">
                        <button onClick={() => removeRow(table.id, row.id)} className="text-red-500 hover:text-red-700 p-1" title="Hapus Baris">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex gap-4 no-print">
            <button
              onClick={() => addRow(table.id)}
              className="flex items-center gap-2 bg-blue-50 text-blue-600 px-3 py-1.5 rounded text-sm hover:bg-blue-100 transition-colors"
            >
              <Plus size={16} />
              <span>Tambah Baris</span>
            </button>
          </div>
        </Section>
      ))}

      <div className="flex justify-center mb-8 no-print">
        <button
          onClick={addTable}
          className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-md hover:bg-blue-200 transition-colors"
        >
          <Plus size={20} />
          <span>Tambah Tabel Identifikasi & Analisis Bahaya (P1)</span>
        </button>
      </div>
    </>
  );
}
