/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Printer, FileDown } from 'lucide-react';
import { CoverPage } from './components/CoverPage';
import { TableOfContents } from './components/TableOfContents';
import { TeamStructure } from './components/TeamStructure';
import { ProductCategorySection } from './components/ProductCategorySection';
import { Flowcharts } from './components/Flowcharts';
import { HazardTable } from './components/HazardTable';
import { CCPPlanTable } from './components/CCPPlanTable';
import { StaticTables } from './components/StaticTables';
import { DecisionTree } from './components/DecisionTree';
import { MenuIdentification } from './components/MenuIdentification';
import { HazardAnalysisP1 } from './components/HazardAnalysisP1';
import { CCPDeterminationP2 } from './components/CCPDeterminationP2';
import { HACCPPlanWorksheet } from './components/HACCPPlanWorksheet';
import { Documentation } from './components/Documentation';
import { PageWrapper } from './components/PageWrapper';
import { CustomPage } from './components/CustomPage';
import { TeamMember, TOCItem, ProductCategory, FlowchartItem, HazardTableData, CCPPlanTableData, P1Table, P2Table, P3Table } from './types';
import { initialProductCategories, initialFlowcharts, initialHazardTables, initialCcpPlanTables, initialP1Tables, initialP2Tables, initialP3Tables, initialTocItems } from './defaultState';

import { useEffect } from 'react';
import * as XLSX from 'xlsx';

export default function App() {
  const [paperSize, setPaperSize] = useState<'A4' | 'F4'>('A4');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('landscape');
  
  const [coverData, setCoverData] = useState({
    title: 'LAPORAN HACCP\n(Hazard Analysis Critical Control Point)',
    subtitle: '',
    logo: null as string | null,
    institution: 'SPPG MUNA BARAT SAWERIGADI ONDOKE',
    department: 'YAYASAN LAWOROKU',
    region: 'KABUPATEN MUNA BARAT',
    period: new Date().toISOString().slice(0, 7),
  });

  const [tocItems, setTocItems] = useState<TOCItem[]>(initialTocItems);

  const [team, setTeam] = useState<TeamMember[]>([
    { id: 'leader', role: 'KETUA HACCP', name: 'JABARNUR SALIM, S. H.' },
    { id: 'm1', role: 'PRODUKSI', name: 'Nur Hani Ntarawe' },
    { id: 'm2', role: 'QUALITY', name: 'A. Hamsih Saban R.' },
    { id: 'm3', role: 'GIZI', name: 'LM. Sukri Y, S.Tr.Gz' },
    { id: 'm4', role: 'LOGISTIK', name: 'Nisa Sa\'ban, S. Ak' },
    { id: 'm5', role: 'DISTRIBUSI', name: 'La Ode Mulyadi' },
    { id: 'm6', role: 'K3', name: 'Hapsa Siifu' },
  ]);

  const [productCategories, setProductCategories] = useState<ProductCategory[]>(initialProductCategories);

  const [flowcharts, setFlowcharts] = useState<FlowchartItem[]>(initialFlowcharts);
  const [menuFlowcharts, setMenuFlowcharts] = useState<FlowchartItem[]>([{ id: 'mf1', title: 'DIAGRAM ALIR PROSES', images: [null] }]);

  const [hazardTables, setHazardTables] = useState<HazardTableData[]>(initialHazardTables);

  const [ccpPlanTables, setCcpPlanTables] = useState<CCPPlanTableData[]>(initialCcpPlanTables);

  const [p1Tables, setP1Tables] = useState<P1Table[]>(initialP1Tables);

  const [p2Tables, setP2Tables] = useState<P2Table[]>(initialP2Tables);

  const [p3Tables, setP3Tables] = useState<P3Table[]>(initialP3Tables);

  const [documentationImages, setDocumentationImages] = useState<string[]>(['', '', '', '']);

  const [sections, setSections] = useState([
    { id: 'team', type: 'TeamStructure' },
    ...initialProductCategories.map(c => ({ id: `prod-${c.id}`, type: 'ProductCategorySection', refId: c.id })),
    { id: 'flowcharts', type: 'Flowcharts' },
    { id: 'hazard', type: 'HazardTable' },
    { id: 'ccp-plan', type: 'CCPPlanTable' },
    { id: 'menu-id', type: 'MenuIdentification' },
    { id: 'menu-flowcharts', type: 'FlowchartsMenu' },
    { id: 'static', type: 'StaticTables' },
    { id: 'decision', type: 'DecisionTree' },
    { id: 'hazard-p1', type: 'HazardAnalysisP1' },
    { id: 'ccp-p2', type: 'CCPDeterminationP2' },
    { id: 'haccp-p3', type: 'HACCPPlanWorksheet' },
    { id: 'doc', type: 'Documentation' }
  ]);
  
  const [customPages, setCustomPages] = useState<Record<string, {title: string, content: string}>>({});


  
  useEffect(() => {
    const handleBeforePrint = () => {
      handleRefreshTOC();
    };
    window.addEventListener('beforeprint', handleBeforePrint);
    return () => window.removeEventListener('beforeprint', handleBeforePrint);
  }, []);

  const handleRefreshTOC = () => {
    const headers = Array.from(document.querySelectorAll('h2, .section-title, .toc-anchor'));
    const pxMM = 3.78; 
    const pageHeight = orientation === 'landscape' ? 210 * pxMM : (paperSize === 'A4' ? 297 * pxMM : 330 * pxMM);
    
    const newToc: TOCItem[] = [];
    newToc.push({ id: 'cover', title: 'LAPORAN HACCP', page: '1' });
    newToc.push({ id: 'toc', title: 'DAFTAR ISI', page: '2' });
    
    headers.forEach((h, i) => {
      const title = (h as HTMLElement).dataset.tocTitle || h.textContent?.trim() || (h.querySelector('textarea, input') as HTMLInputElement | HTMLTextAreaElement)?.value || '';
      // Skip unwanted empty or duplicate headers
      if (!title || title.toLowerCase().includes('daftar isi') || title.length < 4) return;
      
      const rect = (h as HTMLElement).getBoundingClientRect();
      const absoluteTop = rect.top + window.scrollY;
      
      // Rough page estimation. The cover and TOC take some space.
      // 500px offset roughly accounts for the cover layout variation
      const estPage = Math.max(3, Math.floor((absoluteTop + 500) / pageHeight) + 1);
      
      newToc.push({
        id: Date.now().toString() + i,
        title: title,
        page: estPage.toString()
      });
    });
    
    setTocItems(newToc);
  };

  
  const handleAddSection = (type: string) => {
    const newId = `sec-${Date.now()}`;
    if (type === 'ProductCategorySection') {
      const newCatId = `cat-${Date.now()}`;
      setProductCategories([...productCategories, {
        id: newCatId,
        title: 'KATEGORI PRODUK BARU',
        products: []
      }]);
      setSections([...sections, { id: newId, type: 'ProductCategorySection', refId: newCatId }]);
    } else if (type === 'CustomPage') {
      setCustomPages({ ...customPages, [newId]: { title: 'Halaman Kustom', content: '' } });
      setSections([...sections, { id: newId, type: 'CustomPage' }]);
    } else {
      setSections([...sections, { id: newId, type }]);
    }
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newSections = [...sections];
    if (direction === 'up' && index > 0) {
      [newSections[index - 1], newSections[index]] = [newSections[index], newSections[index - 1]];
    } else if (direction === 'down' && index < newSections.length - 1) {
      [newSections[index + 1], newSections[index]] = [newSections[index], newSections[index + 1]];
    }
    setSections(newSections);
  };

  const removeSection = (index: number) => {
    const sec = sections[index];
    if (confirm('Apakah Anda yakin ingin menghapus halaman ini?')) {
      const newSections = [...sections];
      newSections.splice(index, 1);
      setSections(newSections);
      
      // Optional: cleanup state if it's a product category or custom page
      if (sec.type === 'ProductCategorySection' && sec.refId) {
        setProductCategories(productCategories.filter(c => c.id !== sec.refId));
      }
      if (sec.type === 'CustomPage') {
        const newCustom = { ...customPages };
        delete newCustom[sec.id];
        setCustomPages(newCustom);
      }
    }
  };


  const updateCategory = (id: string, updatedCategory: ProductCategory) => {
    setProductCategories(productCategories.map(c => c.id === id ? updatedCategory : c));
  };

  const removeCategory = (id: string) => {
    setProductCategories(productCategories.filter(c => c.id !== id));
  };

  const handlePrint = () => {
    window.print();
  };

  
  const downloadExcel = () => {
    const element = document.getElementById('document-content');
    if (!element) return;
    
    // Clone the element so we don't modify the actual DOM
    const clone = element.cloneNode(true) as HTMLElement;
    
    // Replace textareas with divs containing their values
    const originalTextareas = element.querySelectorAll('textarea');
    const clonedTextareas = clone.querySelectorAll('textarea');
    
    originalTextareas.forEach((textarea, index) => {
      const div = document.createElement('div');
      div.innerText = textarea.value;
      if (clonedTextareas[index] && clonedTextareas[index].parentNode) {
        clonedTextareas[index].parentNode?.replaceChild(div, clonedTextareas[index]);
      }
    });

    // Replace inputs with spans
    const originalInputs = element.querySelectorAll('input');
    const clonedInputs = clone.querySelectorAll('input');
    
    originalInputs.forEach((input, index) => {
      if (input.type !== 'file') {
        const span = document.createElement('span');
        span.innerText = input.value;
        if (clonedInputs[index] && clonedInputs[index].parentNode) {
          clonedInputs[index].parentNode?.replaceChild(span, clonedInputs[index]);
        }
      }
    });
    
    // Remove no-print elements
    const noPrintElements = clone.querySelectorAll('.no-print');
    noPrintElements.forEach(el => el.remove());

    const wb = XLSX.utils.book_new();
    const tables = clone.querySelectorAll('table');
    let sheetCount = 1;
    tables.forEach((table) => {
      let sheetName = 'Tabel ' + sheetCount;
      const prev = table.previousElementSibling;
      if (prev && (prev.tagName.match(/^H[1-6]$/) || prev.querySelector('h2, h3'))) {
        const titleText = prev.textContent?.trim().substring(0, 31).replace(/[:\\/?*[]]/g, '');
        if (titleText) sheetName = titleText;
      } else if (table.parentElement && table.parentElement.previousElementSibling && table.parentElement.previousElementSibling.tagName.match(/^H[1-6]$/)) {
        const titleText = table.parentElement.previousElementSibling.textContent?.trim().substring(0, 31).replace(/[:\\/?*[]]/g, '');
        if (titleText) sheetName = titleText;
      }
      
      const ws = XLSX.utils.table_to_sheet(table);
      // Try to append, if sheet name duplicate it will throw
      try {
        XLSX.utils.book_append_sheet(wb, ws, sheetName);
      } catch (e) {
        XLSX.utils.book_append_sheet(wb, ws, 'Tabel ' + sheetCount);
      }
      sheetCount++;
    });
    
    XLSX.writeFile(wb, 'Laporan_HACCP.xlsx');
  };

  const downloadWord = () => {
    const element = document.getElementById('document-content');
    if (!element) return;
    
    // Clone the element so we don't modify the actual DOM
    const clone = element.cloneNode(true) as HTMLElement;
    
    // Replace textareas with divs containing their values
    const originalTextareas = element.querySelectorAll('textarea');
    const clonedTextareas = clone.querySelectorAll('textarea');
    
    originalTextareas.forEach((textarea, index) => {
      const div = document.createElement('div');
      div.innerText = textarea.value;
      div.style.whiteSpace = 'pre-wrap';
      div.style.border = '1px solid #ccc';
      div.style.padding = '4px';
      
      if (clonedTextareas[index] && clonedTextareas[index].parentNode) {
        clonedTextareas[index].parentNode?.replaceChild(div, clonedTextareas[index]);
      }
    });

    // Replace inputs with spans
    const originalInputs = element.querySelectorAll('input');
    const clonedInputs = clone.querySelectorAll('input');
    
    originalInputs.forEach((input, index) => {
      if (input.type !== 'file') {
        const span = document.createElement('span');
        span.innerText = input.value;
        if (clonedInputs[index] && clonedInputs[index].parentNode) {
          clonedInputs[index].parentNode?.replaceChild(span, clonedInputs[index]);
        }
      }
    });

    // Remove no-print elements
    const noPrintElements = clone.querySelectorAll('.no-print');
    noPrintElements.forEach(el => el.remove());

    const header = `<html xmlns:o='urn:schemas-microsoft-com:office:office' 
          xmlns:w='urn:schemas-microsoft-com:office:word' 
          xmlns='http://www.w3.org/TR/REC-html40'>
          <head>
            <meta charset='utf-8'>
            <title>Laporan HACCP</title>
            <style>
              body { font-family: Arial, sans-serif; }
              table { border-collapse: collapse; width: 100%; margin-bottom: 16px; }
              th, td { border: 1px solid #000; padding: 4px 8px; vertical-align: top; }
              .bg-gray-100 { background-color: #f3f4f6; }
              .font-bold { font-weight: bold; }
              .text-center { text-align: center; }
              .page-break { page-break-before: always; }
            </style>
          </head><body>`;
    const footer = `</body></html>`;
    
    const sourceHTML = header + clone.innerHTML + footer;
    
    const source = 'data:application/vnd.ms-word;charset=utf-8,' + encodeURIComponent(sourceHTML);
    const fileDownload = document.createElement('a');
    document.body.appendChild(fileDownload);
    fileDownload.href = source;
    fileDownload.download = 'Laporan_HACCP.doc';
    fileDownload.click();
    document.body.removeChild(fileDownload);
  };

  return (
    <div className="min-h-screen bg-slate-100 py-8 print:py-0 print:bg-white text-gray-800 relative">
      <style>
        {`
          @page {
            size: ${paperSize === 'A4' ? (orientation === 'landscape' ? 'A4 landscape' : 'A4') : (orientation === 'landscape' ? '330mm 210mm' : '210mm 330mm')};
            margin: 1.5cm;
            @bottom-center {
              content: counter(page);
              font-family: sans-serif;
              font-size: 10pt;
            }
          }
          @media screen {
            .document-container {
              width: ${orientation === 'landscape' ? (paperSize === 'A4' ? '297mm' : '330mm') : '210mm'};
              min-height: ${orientation === 'landscape' ? '210mm' : (paperSize === 'A4' ? '297mm' : '330mm')};
              background: white;
              max-width: 100%;
              position: relative;
            }
            .document-container::after {
              content: '';
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              pointer-events: none;
              background-image: linear-gradient(to bottom, transparent calc(100% - 2px), rgba(59, 130, 246, 0.5) calc(100% - 2px), rgba(59, 130, 246, 0.5) 100%);
              background-size: 100% ${orientation === 'landscape' ? '210mm' : (paperSize === 'A4' ? '297mm' : '330mm')};
              z-index: 50;
            }
          }
        `}
      </style>

      <div className="max-w-[1200px] mx-auto mb-6 flex justify-between items-end no-print px-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Editor Laporan HACCP</h1>
          <p className="text-sm text-gray-500">Edit teks dan masukkan foto untuk laporan bulanan. Pastikan opsi 'Headers and footers' dicentang saat mencetak untuk memunculkan nomor halaman.</p>
        </div>
        <div className="flex items-center gap-4">
          
          <select
            value={orientation}
            onChange={(e) => setOrientation(e.target.value as 'portrait' | 'landscape')}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none bg-white shadow-sm"
          >
            <option value="portrait">Potret (Berdiri)</option>
            <option value="landscape">Lanskap (Mendatar)</option>
          </select>
          <select 

            onChange={(e) => setPaperSize(e.target.value as 'A4' | 'F4')}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none bg-white shadow-sm"
          >
            <option value="A4">Ukuran Kertas: A4</option>
            <option value="F4">Ukuran Kertas: F4 (Folio)</option>
          </select>
          
          
          <button
            onClick={() => {
              alert("Penting: Untuk mengunduh PDF, pastikan Anda memilih 'Save as PDF' (Simpan sebagai PDF) pada kolom Tujuan/Printer di jendela dialog berikutnya.");
              window.print();
            }}
            className="flex items-center gap-2 bg-rose-600 text-white px-4 py-2 rounded-md font-medium hover:bg-rose-700 transition-colors shadow-sm"
          >
            <Printer size={18} />
            <span>Unduh PDF</span>
          </button>
          <button
            onClick={() => {
              alert("Silakan pilih printer fisik Anda di jendela dialog berikutnya.");
              window.print();
            }}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Printer size={18} />
            <span>Cetak Langsung</span>
          </button>

        </div>
      </div>

      <div id="document-content" className="document-container mx-auto shadow-xl">
        <CoverPage coverData={coverData} setCoverData={setCoverData} />
        
        <div className="px-[1.5cm] print:px-0 pb-12 print:pb-0">
          <TableOfContents tocItems={tocItems} setTocItems={setTocItems} onRefresh={handleRefreshTOC} />
          
          {sections.map((section, idx) => (
            <PageWrapper 
              key={section.id}
              isFirst={idx === 0}
              isLast={idx === sections.length - 1}
              onMoveUp={() => moveSection(idx, 'up')}
              onMoveDown={() => moveSection(idx, 'down')}
              onRemove={() => removeSection(idx)}
            >
              {section.type === 'TeamStructure' && <TeamStructure team={team} setTeam={setTeam} />}
              {section.type === 'ProductCategorySection' && (
                (() => {
                  const category = productCategories.find(c => c.id === section.refId);
                  if (!category) return null;
                  return (
                    <ProductCategorySection 
                      category={category} 
                      categoryIndex={productCategories.findIndex(c => c.id === section.refId)}
                      updateCategory={updateCategory}
                      removeCategory={removeCategory}
                    />
                  );
                })()
              )}
              {section.type === 'Flowcharts' && <Flowcharts flowcharts={flowcharts} setFlowcharts={setFlowcharts} />}
              {section.type === 'HazardTable' && <HazardTable hazardTables={hazardTables} setHazardTables={setHazardTables} />}
              {section.type === 'CCPPlanTable' && <CCPPlanTable ccpPlanTables={ccpPlanTables} setCcpPlanTables={setCcpPlanTables} />}
              {section.type === 'MenuIdentification' && <MenuIdentification />}
              {section.type === 'FlowchartsMenu' && <Flowcharts flowcharts={menuFlowcharts} setFlowcharts={setMenuFlowcharts} />}
              {section.type === 'StaticTables' && <StaticTables />}
              {section.type === 'DecisionTree' && <DecisionTree />}
              {section.type === 'HazardAnalysisP1' && <HazardAnalysisP1 tables={p1Tables} setTables={setP1Tables} />}
              {section.type === 'CCPDeterminationP2' && <CCPDeterminationP2 tables={p2Tables} setTables={setP2Tables} />}
              {section.type === 'HACCPPlanWorksheet' && <HACCPPlanWorksheet tables={p3Tables} setTables={setP3Tables} />}
              {section.type === 'Documentation' && <Documentation documentationImages={documentationImages} setDocumentationImages={setDocumentationImages} />}
              {section.type === 'CustomPage' && (
                 <CustomPage 
                   data={customPages[section.id]} 
                   onChange={(data) => setCustomPages({ ...customPages, [section.id]: data })}
                 />
              )}
            </PageWrapper>
          ))}

        </div>
      </div>
    </div>
  );
}
