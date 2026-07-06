import React, { useState } from 'react';
import { Section } from "./Section";
import { AutoResizingTextarea } from './AutoResizingTextarea';
import { Plus, Trash2 } from 'lucide-react';
import { P3Table, P3Row } from '../types';

interface Props {
  tables: P3Table[];
  setTables: React.Dispatch<React.SetStateAction<P3Table[]>>;
}

export function HACCPPlanWorksheet({ tables, setTables }: Props) {
  const addTable = () => {
    setTables([...tables, {
      id: Date.now().toString(),
      title: 'HACCP PLAN WORKSHEET (P3 - P7)',
      rows: [
        { id: '1', ccp: 'Proses thawing', hazard: 'E.Coli, Salmonella, Clostridium', control: 'Pemindahan bahan dari freezer ke chiller atau direndam menggunakan air bersih', criticalLimit: 'Daging ayam fillet yang beku mencair dengan baik', monitoringWhat: 'teknik/cara thawing', monitoringWhere: 'ruang persiapan', monitoringWhen: 'saat persiapan bahan', monitoringWho: 'tim persiapan', monitoringHow: 'Memindahkan bahan dari freezer ke chiller atau direndam menggunakan air bersih', correctiveAction: 'Melakukan pengecekan terhadap cara/teknik proses thawing yang dilakukan', verification: 'Menegur atau memperingatkan kepada tim persiapan agar selalu memperhatikan cara proses thawing', records: '' }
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
          rows: [...t.rows, { id: Date.now().toString(), ccp: '', hazard: '', control: '', criticalLimit: '', monitoringWhat: '', monitoringWhere: '', monitoringWhen: '', monitoringWho: '', monitoringHow: '', correctiveAction: '', verification: '', records: '' }]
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

  const updateRow = (tableId: string, rowId: string, field: keyof P3Row, value: string) => {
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
            <table className="w-full border-collapse border border-gray-900 text-[11px] text-left table-fixed break-words">
              <thead>
                <tr className="bg-gray-100 text-center">
                  <th className="border border-gray-900 px-1 py-1 w-16" rowSpan={2}>CCP</th>
                  <th className="border border-gray-900 px-1 py-1 w-16" rowSpan={2}>Bahaya</th>
                  <th className="border border-gray-900 px-1 py-1 w-24" rowSpan={2}>Tindakan pengendalian</th>
                  <th className="border border-gray-900 px-1 py-1 w-20" rowSpan={2}>Batas Kritis</th>
                  <th className="border border-gray-900 px-1 py-1 w-40" colSpan={5}>Prosedur Pemantauan<br/>(4W + 1H)</th>
                  <th className="border border-gray-900 px-1 py-1 w-24" rowSpan={2}>Tindakan Koreksi</th>
                  <th className="border border-gray-900 px-1 py-1 w-24" rowSpan={2}>Verifikasi</th>
                  <th className="border border-gray-900 px-1 py-1 w-20" rowSpan={2}>Dokumentasi dan record</th>
                  <th className="border border-gray-900 px-1 py-1 w-6 no-print" rowSpan={2}></th>
                </tr>
                <tr className="bg-gray-100 text-center">
                  <th className="border border-gray-900 px-1 py-1 w-16">Apa</th>
                  <th className="border border-gray-900 px-1 py-1 w-16">Di mana</th>
                  <th className="border border-gray-900 px-1 py-1 w-16">Kapan</th>
                  <th className="border border-gray-900 px-1 py-1 w-16">Siapa</th>
                  <th className="border border-gray-900 px-1 py-1 w-24">Bagaimana</th>
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, index) => {
                  return (
                    <tr key={row.id}>
                      <td className="border border-gray-900 px-1 py-1 align-top text-center">
                        <AutoResizingTextarea value={row.ccp} onChange={(e) => updateRow(table.id, row.id, 'ccp', e.target.value)} className="text-center" />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top">
                        <AutoResizingTextarea value={row.hazard} onChange={(e) => updateRow(table.id, row.id, 'hazard', e.target.value)} className="text-center" />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top">
                        <AutoResizingTextarea value={row.control} onChange={(e) => updateRow(table.id, row.id, 'control', e.target.value)} />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top">
                        <AutoResizingTextarea value={row.criticalLimit} onChange={(e) => updateRow(table.id, row.id, 'criticalLimit', e.target.value)} />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top">
                        <AutoResizingTextarea value={row.monitoringWhat} onChange={(e) => updateRow(table.id, row.id, 'monitoringWhat', e.target.value)} />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top">
                        <AutoResizingTextarea value={row.monitoringWhere} onChange={(e) => updateRow(table.id, row.id, 'monitoringWhere', e.target.value)} />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top">
                        <AutoResizingTextarea value={row.monitoringWhen} onChange={(e) => updateRow(table.id, row.id, 'monitoringWhen', e.target.value)} />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top">
                        <AutoResizingTextarea value={row.monitoringWho} onChange={(e) => updateRow(table.id, row.id, 'monitoringWho', e.target.value)} />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top">
                        <AutoResizingTextarea value={row.monitoringHow} onChange={(e) => updateRow(table.id, row.id, 'monitoringHow', e.target.value)} />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top">
                        <AutoResizingTextarea value={row.correctiveAction} onChange={(e) => updateRow(table.id, row.id, 'correctiveAction', e.target.value)} />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top">
                        <AutoResizingTextarea value={row.verification} onChange={(e) => updateRow(table.id, row.id, 'verification', e.target.value)} />
                      </td>
                      <td className="border border-gray-900 px-1 py-1 align-top">
                        <AutoResizingTextarea value={row.records} onChange={(e) => updateRow(table.id, row.id, 'records', e.target.value)} />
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
          <span>Tambah Tabel HACCP PLAN WORKSHEET (P3 - P7)</span>
        </button>
      </div>
    </>
  );
}
