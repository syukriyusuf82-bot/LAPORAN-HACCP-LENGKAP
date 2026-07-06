import React from 'react';
import { Plus, Trash2, Wand2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { HazardTableData, HazardRow } from '../types';
import { AutoResizingTextarea } from './AutoResizingTextarea';
import { Section } from './Section';

interface Props {
  hazardTables: HazardTableData[];
  setHazardTables: React.Dispatch<React.SetStateAction<HazardTableData[]>>;
}

export function HazardTable({ hazardTables, setHazardTables }: Props) {
  const [isGenerating, setIsGenerating] = useState<Record<string, boolean>>({});
  
  const generateHazardAnalysis = async (tableId: string, rowId: string, step: string, material: string, category: string) => {
    if ((!step || step.trim() === '') && (!material || material.trim() === '')) {
      alert('Silakan isi "Tahap Proses" atau "Bahan yang diidentifikasi" terlebih dahulu.');
      return;
    }
    
    setIsGenerating(prev => ({ ...prev, [rowId]: true }));
    try {
      const res = await fetch('/api/generate-hazard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ step, material, category })
      });
      
      if (!res.ok) throw new Error('Failed to generate');
      const data = await res.json();
      
      setHazardTables(hazardTables.map(t => {
        if (t.id === tableId) {
          return {
            ...t,
            rows: t.rows.map(r => {
              if (r.id === rowId) {
                return {
                  ...r,
                  step: r.step,
                  material: r.material,
                  category: r.category,
                  hazard: data.hazard || '-',
                  cause: data.cause || '-',
                  probability: data.probability || '-',
                  severity: data.severity || '-',
                  significance: data.significance || '-',
                  p1: data.p1 || '-',
                  p2: data.p2 || '-',
                  p3: data.p3 || '-',
                  p4: data.p4 || '-',
                  result: data.result || '-',
                  action: data.action || '-'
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
      alert('Gagal menghasilkan data analisis dari AI.');
    } finally {
      setIsGenerating(prev => ({ ...prev, [rowId]: false }));
    }
  };

  const addTable = () => {
    setHazardTables([
      ...hazardTables,
      {
        id: Date.now().toString(),
        title: 'ANALISIS BAHAYA DAN CCP BARU',
        rows: []
      }
    ]);
  };

  const removeTable = (tableId: string) => {
    setHazardTables(hazardTables.filter(t => t.id !== tableId));
  };

  const updateTableTitle = (tableId: string, title: string) => {
    setHazardTables(hazardTables.map(t => t.id === tableId ? { ...t, title } : t));
  };


  const generateGroupHazardAnalysis = async (tableId: string, groupRows: any[], step: string, material: string) => {
    if ((!step || step.trim() === '') && (!material || material.trim() === '')) {
      alert('Silakan isi "Tahap Proses" atau "Bahan yang diidentifikasi" terlebih dahulu.');
      return;
    }
    
    // Set generating for all rows in the group
    const newGeneratingState = { ...isGenerating };
    groupRows.forEach(r => newGeneratingState[r.id] = true);
    setIsGenerating(newGeneratingState);
    
    try {
      const successfulUpdates = new Map();
      
      for (const row of groupRows) {
        try {
          const res = await fetch('/api/generate-hazard', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ step, material, category: row.category })
          });
          
          if (!res.ok) {
            const errorData = await res.json().catch(() => ({}));
            if (res.status === 429) {
              console.warn('Rate limit exceeded. Waiting before continuing...');
              await new Promise(resolve => setTimeout(resolve, 3000));
              throw new Error('Rate limit exceeded');
            }
            throw new Error('Failed to generate for ' + row.category);
          }
          
          const data = await res.json();
          successfulUpdates.set(row.id, data);
          
          // Delay between requests to avoid hitting rate limits
          await new Promise(resolve => setTimeout(resolve, 2000));
        } catch (err) {
          console.error(err);
        }
      }
      
      setHazardTables(hazardTables.map(t => {
        if (t.id === tableId) {
          return {
            ...t,
            rows: t.rows.map(r => {
              if (successfulUpdates.has(r.id)) {
                const data = successfulUpdates.get(r.id);
                return {
                  ...r,
                  step: r.step,
                  material: r.material,
                  category: r.category,
                  hazard: data.hazard || '-',
                  cause: data.cause || '-',
                  probability: data.probability || '-',
                  severity: data.severity || '-',
                  significance: data.significance || '-',
                  p1: data.p1 || '-',
                  p2: data.p2 || '-',
                  p3: data.p3 || '-',
                  p4: data.p4 || '-',
                  result: data.result || '-',
                  action: data.action || '-'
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
      alert('Gagal menghasilkan analisis bahaya untuk beberapa kategori');
    } finally {
      setIsGenerating(prev => {
        const resetState = { ...prev };
        groupRows.forEach(r => resetState[r.id] = false);
        return resetState;
      });
    }
  };

  const addRow = (tableId: string) => {
    const now = Date.now();
    setHazardTables(hazardTables.map(t => {
      if (t.id === tableId) {
        return {
          ...t,
          rows: [
            ...t.rows,
            { id: `${now}-1`, step: '', material: '', category: 'Biologi', hazard: '', cause: '', probability: '', severity: '', significance: '', p1: '', p2: '', p3: '', p4: '', result: '', action: '' },
            { id: `${now}-2`, step: '', material: '', category: 'Kimia', hazard: '', cause: '', probability: '', severity: '', significance: '', p1: '', p2: '', p3: '', p4: '', result: '', action: '' },
            { id: `${now}-3`, step: '', material: '', category: 'Fisik', hazard: '', cause: '', probability: '', severity: '', significance: '', p1: '', p2: '', p3: '', p4: '', result: '', action: '' },
            { id: `${now}-4`, step: '', material: '', category: 'Alergen', hazard: '', cause: '', probability: '', severity: '', significance: '', p1: '', p2: '', p3: '', p4: '', result: '', action: '' }
          ]
        };
      }
      return t;
    }));
  };

  const updateRow = (tableId: string, rowId: string, field: keyof HazardRow, value: string) => {
    setHazardTables(hazardTables.map(t => {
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
    setHazardTables(hazardTables.map(t => {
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
        <h2 className="text-xl font-bold text-gray-900 section-title">Lembar Analisis Bahaya dan CCP</h2>
        <button 
          onClick={addTable}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded shadow-sm hover:bg-indigo-700 transition-colors text-sm font-medium"
        >
          <Plus size={16} /> Tambah Lembar Analisis Bahaya
        </button>
      </div>

      <div className="print:block hidden mb-8">
        <h2 className="text-xl font-bold text-center uppercase section-title">LEMBAR ANALISIS BAHAYA DAN CCP</h2>
      </div>

      <div className="space-y-16">
        {hazardTables.map((table, tableIndex) => (
          <Section key={table.id} defaultLandscape={true} className="relative group page-break-inside-avoid">
            <div className="flex justify-between items-start mb-4 toc-anchor" data-toc-title={table.title || "JUDUL TABEL"}>
              <AutoResizingTextarea
                value={table.title}
                onChange={(e) => updateTableTitle(table.id, e.target.value)}
                className="font-bold text-lg w-full outline-none border-b border-transparent hover:border-gray-300 focus:border-blue-400 print:border-none"
                placeholder="JUDUL TABEL"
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
              <table className="w-full border-collapse border border-gray-900 text-[11px] text-center table-fixed break-words">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-900 px-1 py-1 w-8" rowSpan={2}>No</th>
                    <th className="border border-gray-900 px-1 py-1 w-20" rowSpan={2}>Tahap Proses</th>
                    <th className="border border-gray-900 px-1 py-1 w-20" rowSpan={2}>Bahan yang diidentifikasi</th>
                    <th className="border border-gray-900 px-1 py-1 w-16" rowSpan={2}>Kategori</th>
                    <th className="border border-gray-900 px-1 py-1 w-32" rowSpan={2}>Identifikasi Bahaya</th>
                    <th className="border border-gray-900 px-1 py-1 w-24" rowSpan={2}>Analisa Penyebab / Sumber</th>
                    <th className="border border-gray-900 px-1 py-1" colSpan={3}>Penilaian Potensi Bahaya</th>
                    <th className="border border-gray-900 px-1 py-1" colSpan={5}>Pohon Keputusan</th>
                    <th className="border border-gray-900 px-1 py-1 w-40" rowSpan={2}>Tindakan pengendalian</th>
                    <th className="border border-gray-300 px-1 py-1 w-8 no-print" rowSpan={2}></th>
                  </tr>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-900 px-1 py-1 w-12">Peluang</th>
                    <th className="border border-gray-900 px-1 py-1 w-16">Keparahan</th>
                    <th className="border border-gray-900 px-1 py-1 w-20">Signifikansi</th>
                    <th className="border border-gray-900 px-1 py-1 w-8">P1</th>
                    <th className="border border-gray-900 px-1 py-1 w-8">P2</th>
                    <th className="border border-gray-900 px-1 py-1 w-8">P3</th>
                    <th className="border border-gray-900 px-1 py-1 w-8">P4</th>
                    <th className="border border-gray-900 px-1 py-1 w-16">CCP/ Bukan CCP</th>
                  </tr>
                </thead>
                <tbody>
                  {(() => {
                    const groups = [];
                    let currentGroup = [];
                    table.rows.forEach((row, i) => {
                      if (i === 0 || row.category.trim().toLowerCase() === 'biologi') {
                        if (currentGroup.length > 0) groups.push(currentGroup);
                        currentGroup = [row];
                      } else {
                        currentGroup.push(row);
                      }
                    });
                    if (currentGroup.length > 0) groups.push(currentGroup);

                    let displayIndex = 0;
                    
                    return groups.map((group, groupIndex) => {
                      displayIndex++;
                      
                      return group.map((row, rowIndex) => {
                        const isFirstInGroup = rowIndex === 0;
                        const rowSpan = isFirstInGroup ? group.length : 1;
                        
                        const isCCP = row.result.trim().toUpperCase() === 'CCP';
                        const rowClassName = isCCP ? "bg-red-100" : "";
                        
                        // Effective step and material (inheriting from the first row in the group)
                        const effectiveStep = isFirstInGroup ? row.step : group[0].step;
                        const effectiveMaterial = isFirstInGroup ? row.material : group[0].material;

                        return (
                          <tr key={row.id} className={rowClassName}>
                            {isFirstInGroup && (
                              <td rowSpan={rowSpan} className="border border-gray-900 px-1 py-1 align-middle text-center font-medium">
                                {displayIndex}
                              </td>
                            )}
                            {isFirstInGroup && (
                              <td rowSpan={rowSpan} className="border border-gray-900 px-1 py-1 align-middle">
                                <AutoResizingTextarea
                                  value={row.step}
                                  onChange={(e) => {
                                    // Optionally update all rows in the group, but we only store it on the first one
                                    updateRow(table.id, row.id, 'step', e.target.value)
                                  }}
                                  className="text-center font-medium w-full"
                                />
                              </td>
                            )}
                            {isFirstInGroup && (
                              <td rowSpan={rowSpan} className="border border-gray-900 px-1 py-1 align-middle">
                                <AutoResizingTextarea
                                  value={row.material}
                                  onChange={(e) => updateRow(table.id, row.id, 'material', e.target.value)}
                                  className="text-center font-medium w-full"
                                />
                              </td>
                            )}
                            <td className="border border-gray-900 px-1 py-1 align-top">
                              <AutoResizingTextarea
                                value={row.category}
                                onChange={(e) => updateRow(table.id, row.id, 'category', e.target.value)}
                                className="text-center w-full"
                              />
                            </td>
                            <td className="border border-gray-900 px-1 py-1 align-top text-left">
                              <AutoResizingTextarea
                                value={row.hazard}
                                onChange={(e) => updateRow(table.id, row.id, 'hazard', e.target.value)}
                                className="w-full text-left"
                              />
                            </td>
                            <td className="border border-gray-900 px-1 py-1 align-top">
                              <AutoResizingTextarea
                                value={row.cause}
                                onChange={(e) => updateRow(table.id, row.id, 'cause', e.target.value)}
                                className="text-center w-full"
                              />
                            </td>
                            <td className="border border-gray-900 px-1 py-1 align-top">
                              <AutoResizingTextarea
                                value={row.probability}
                                onChange={(e) => updateRow(table.id, row.id, 'probability', e.target.value)}
                                className="text-center w-full"
                              />
                            </td>
                            <td className="border border-gray-900 px-1 py-1 align-top">
                              <AutoResizingTextarea
                                value={row.severity}
                                onChange={(e) => updateRow(table.id, row.id, 'severity', e.target.value)}
                                className="text-center w-full"
                              />
                            </td>
                            <td className="border border-gray-900 px-1 py-1 align-top">
                              <AutoResizingTextarea
                                value={row.significance}
                                onChange={(e) => updateRow(table.id, row.id, 'significance', e.target.value)}
                                className="text-center w-full"
                              />
                            </td>
                            <td className="border border-gray-900 px-1 py-1 align-top">
                              <AutoResizingTextarea
                                value={row.p1}
                                onChange={(e) => updateRow(table.id, row.id, 'p1', e.target.value)}
                                className="text-center w-full"
                              />
                            </td>
                            <td className="border border-gray-900 px-1 py-1 align-top">
                              <AutoResizingTextarea
                                value={row.p2}
                                onChange={(e) => updateRow(table.id, row.id, 'p2', e.target.value)}
                                className="text-center w-full"
                              />
                            </td>
                            <td className="border border-gray-900 px-1 py-1 align-top">
                              <AutoResizingTextarea
                                value={row.p3}
                                onChange={(e) => updateRow(table.id, row.id, 'p3', e.target.value)}
                                className="text-center w-full"
                              />
                            </td>
                            <td className="border border-gray-900 px-1 py-1 align-top">
                              <AutoResizingTextarea
                                value={row.p4}
                                onChange={(e) => updateRow(table.id, row.id, 'p4', e.target.value)}
                                className="text-center w-full"
                              />
                            </td>
                            <td className="border border-gray-900 px-1 py-1 align-top">
                              <AutoResizingTextarea
                                value={row.result}
                                onChange={(e) => updateRow(table.id, row.id, 'result', e.target.value)}
                                className="text-center w-full font-bold"
                              />
                            </td>
                            <td className="border border-gray-900 px-1 py-1 align-top text-left">
                              <AutoResizingTextarea
                                value={row.action}
                                onChange={(e) => updateRow(table.id, row.id, 'action', e.target.value)}
                                className="w-full text-left"
                              />
                            </td>
                            
                            <td className="border border-gray-300 px-1 py-1 text-center align-middle no-print">
                              <div className="flex flex-col items-center gap-1">
                              {isFirstInGroup && group.length > 1 && (
                                <button 
                                  onClick={() => generateGroupHazardAnalysis(table.id, group, effectiveStep, effectiveMaterial)}
                                  disabled={group.some(r => isGenerating[r.id])}
                                  className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors disabled:opacity-50 flex items-center justify-center flex-col text-[10px]"
                                  title="Generate AI Semua Kategori"
                                >
                                  {group.some(r => isGenerating[r.id]) ? <Loader2 size={14} className="animate-spin mb-1" /> : <Wand2 size={14} className="mb-1" />}
                                  <span>Generate All</span>
                                </button>
                              )}
                              {(!isFirstInGroup || group.length === 1) && (
                                <button 
                                  onClick={() => generateHazardAnalysis(table.id, row.id, effectiveStep, effectiveMaterial, row.category)}
                                  disabled={isGenerating[row.id]}
                                  className="p-1 text-indigo-500 hover:text-indigo-700 hover:bg-indigo-50 rounded transition-colors disabled:opacity-50"
                                  title="Generate AI Baris Ini"
                                >
                                  {isGenerating[row.id] ? <Loader2 size={14} className="animate-spin" /> : <Wand2 size={14} />}
                                </button>
                              )}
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
                        );
                      });
                    });
                  })()}
                  {table.rows.length === 0 && (
                    <tr>
                      <td colSpan={10} className="border border-gray-300 p-8 text-center text-gray-500 italic">
                        Belum ada data identifikasi bahaya.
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

