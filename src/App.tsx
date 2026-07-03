/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Printer } from 'lucide-react';
import { CoverPage } from './components/CoverPage';
import { TableOfContents } from './components/TableOfContents';
import { TeamStructure } from './components/TeamStructure';
import { ProductCategorySection } from './components/ProductCategorySection';
import { Flowcharts } from './components/Flowcharts';
import { HazardTable } from './components/HazardTable';
import { CCPPlanTable } from './components/CCPPlanTable';
import { StaticTables } from './components/StaticTables';
import { HazardIdentificationTable } from './components/HazardIdentificationTable';
import { DecisionTree } from './components/DecisionTree';
import { CCPDeterminationTable } from './components/CCPDeterminationTable';
import { MenuIdentification } from './components/MenuIdentification';
import { Documentation } from './components/Documentation';
import { HazardItem, TeamMember, CCPPlanItem, HazardIdItem, CCPDetItem, TOCItem, ProductCategory } from './types';

export default function App() {
  const [paperSize, setPaperSize] = useState<'A4' | 'F4'>('A4');
  
  const [coverData, setCoverData] = useState({
    title: 'LAPORAN HACCP\n(Hazard Analysis Critical Control Point)',
    subtitle: '',
    logo: null as string | null,
    institution: 'SPPG MUNA BARAT SAWERIGADI ONDOKE',
    department: 'YAYASAN LAWOROKU',
    region: 'KABUPATEN MUNA BARAT',
    period: new Date().toISOString().slice(0, 7),
  });

  const [tocItems, setTocItems] = useState<TOCItem[]>([
    { id: 't1', title: 'LAPORAN HACCP', page: '1' },
    { id: 't2', title: 'DAFTAR ISI', page: '2' },
    { id: 't3', title: 'STRUKTUR TIM HACCP', page: '5' },
    { id: 't4', title: 'DESKRIPSI PRODUK BAHAN POKOK', page: '6' },
    { id: 't5', title: 'DESKRIPSI PRODUK BUMBU KEMASAN', page: '12' },
    { id: 't6', title: 'DESKRIPSI PRODUK MINUMAN KEMASAN', page: '28' },
    { id: 't7', title: 'DESKRIPSI PRODUK LAUK HEWANI', page: '34' },
    { id: 't8', title: 'DESKRIPSI PRODUK LAUK NABATI', page: '42' },
    { id: 't9', title: 'DESKRIPSI PRODUK SAYUR', page: '44' },
    { id: 't10', title: 'DESKRIPSI PRODUK BUAH', page: '49' },
    { id: 't11', title: 'DESKRIPSI PRODUK MAKANAN MATANG', page: '53' },
    { id: 't12', title: 'DIAGRAM ALIR PROSES PRODUKSI', page: '69' },
    { id: 't13', title: 'LEMBAR ANALISIS BAHAYA DAN CCP', page: '75' },
    { id: 't14', title: 'LEMBAR CCP PLAN', page: '145' },
    { id: 't15', title: 'IDENTIFIKASI HACCP SALAH SATU MENU MAKANAN', page: '155' },
    { id: 't16', title: 'DAFTAR KATEGORI RISIKO PRODUK PANGAN', page: '158' },
    { id: 't17', title: 'MATRIKS ANALISIS BAHAYA', page: '160' },
    { id: 't18', title: 'IDENTIFIKASI DAN ANALISIS BAHAYA (P1)', page: '161' },
    { id: 't19', title: 'DECISION TREE TO IDENTIFY CCPs (CAC)', page: '167' },
    { id: 't20', title: 'PENETAPAN CCP (P2)', page: '168' },
    { id: 't21', title: 'HACCP PLAN WORKSHEET (P3 – P7)', page: '170' },
    { id: 't22', title: 'DOKUMENTASI', page: '174' },
  ]);

  const [team, setTeam] = useState<TeamMember[]>([
    { id: 'leader', role: 'KETUA HACCP', name: 'JABARNUR SALIM, S. H.' },
    { id: 'produksi', role: 'PRODUKSI', name: 'Nur Hani Ntarawe' },
    { id: 'quality', role: 'QUALITY', name: 'A. Hamsih Saban R.' },
    { id: 'gizi', role: 'GIZI', name: 'LM. Sukri Y, S.Tr.Gz' },
    { id: 'logistik', role: 'LOGISTIK', name: 'Nisa Sa\'ban,S. Ak' },
    { id: 'distribusi', role: 'DISTRIBUSI', name: 'La Ode Mulyadi' },
    { id: 'k3', role: 'K3', name: 'Hapsa Siifu' },
  ]);

  const [productCategories, setProductCategories] = useState<ProductCategory[]>([
    {
      id: 'cat-1',
      title: 'DESKRIPSI PRODUK BAHAN POKOK',
      products: [
        {
          id: 'p-1',
          image: null,
          name: 'Beras Super',
          unit: 'Kg (50 kg)',
          brand: 'Bebas Tapis Cap AS',
          generalDesc: 'Produk berupa makanan pokok',
          composition: 'Beras 100%',
          characteristics: 'a. Fisik\n- Bentuk butir utuh, berwarna putih bersih, dengan aroma khas beras yang normal.\n- Tidak mengandung kontaminan fisik seperti pecahan logam, serpihan kayu, kerikil, kaca, atau benda asing lain dalam ukuran apa pun pada produk akhir.\n- Tekstur butir kering dan tidak menggumpal.\n\nb. Kimia\n- Bebas dari residu pestisida yang melebihi batas aman yang ditetapkan.\n- Tidak mengandung bahan kimia berbahaya lain yang dapat mengganggu kualitas atau keamanan pangan.\n\nc. Biologi\n- Bebas dari pertumbuhan jamur atau tanda-tanda kontaminasi mikrobiologis.\n- Tidak terdapat kutu, larva, atau serangga hidup maupun bekas aktivitasnya.',
          packagingMethod: 'Menggunakan karung plastik food grade yang tertutup rapat dan kedap udara',
          labeling: 'a. Berat bersih : 50 kg',
          shelfLife: '6-12 bulan setelah tanggal produksi',
          storageCondition: 'Beras disimpan di gudang kering, terlindung dari paparan sinar matahari langsung, serta dijauhkan dari bahan kimia atau zat beraroma tajam yang dapat memengaruhi kualitasnya.',
          targetConsumer: 'Umum',
          usageInstructions: 'a. Dicuci bersih sebelum dimasak\nb. Dimasak dengan air hingga matang menggunakan steamer'
        }
      ]
    }
  ]);

  const [flowcharts, setFlowcharts] = useState([
    { id: '1', title: 'A. DIAGRAM ALIR PEMASAKAN NASI', image: null },
    { id: '2', title: 'B. DIAGRAM ALIR WIP BUMBU HALUS', image: null },
    { id: '3', title: 'C. DIAGRAM ALIR PEMASAKAN LAUK HEWANI DAN NABATI', image: null },
  ]);

  const [hazards, setHazards] = useState<HazardItem[]>([
    {
      id: '1',
      process: 'Penerimaan Bahan Baku (Beras)',
      hazard: 'Biologi: Bacillus cereus\nKimia: Timbal (Pb) > 0.25 mg/kg',
      cause: 'Bahan Baku',
      significance: 'Signifikan',
      action: '1. Pemeriksaan kesesuaian bahan baku sesuai standar (CoA).\n2. Evaluasi supplier.',
    }
  ]);

  const [ccpPlans, setCCPPlans] = useState<CCPPlanItem[]>([
    {
      id: '1',
      step: 'Penanakan Beras menjadi Nasi',
      hazard: 'Cemaran Biologi : Staphylococcus aureus',
      control: 'Melakukan penanakan nasi menggunakan mesin steam',
      criticalLimit: 'Suhu akhir proses mencapai 100°C dan Waktu penanakan nasi min 30 menit',
      monitoring: 'Suhu akhir proses dan waktu',
      correction: 'Untuk semua produk yang diproduksi pada batch tersebut...',
      verification: 'Pemeriksaan laporan masak setiap hari',
      documentation: 'Form Pengawasan Proses Pemasakan Nasi'
    }
  ]);

  const [hazardIds, setHazardIds] = useState<HazardIdItem[]>([
    {
      id: '1',
      material: 'Daging ayam fillet',
      category: 'F',
      hazard: 'Tulang, bulu, darah',
      source: 'Lingkungan pemotongan yang kurang dalam menerapkan higiene',
      probability: 'L',
      severity: 'L',
      significance: 'Bukan bahaya signifikan',
      control: 'Proses penerimaan bahan dari supplier harus sesuai dengan spesifikasi'
    }
  ]);

  const [ccpDets, setCCPDets] = useState<CCPDetItem[]>([
    {
      id: '1',
      step: 'Daging ayam fillet',
      hazard: 'F Tulang, bulu, darah',
      q1: 'Ya',
      q2: 'Tidak',
      q3: 'Tidak',
      q4: '-',
      result: 'Bukan CCP'
    }
  ]);

  const [documentationImages, setDocumentationImages] = useState<string[]>(['', '', '', '']);

  const handleRefreshTOC = () => {
    const headers = Array.from(document.querySelectorAll('h2, .section-title'));
    const pxMM = 3.78; 
    const pageHeight = paperSize === 'A4' ? 297 * pxMM : 330 * pxMM;
    
    const newToc: TOCItem[] = [];
    newToc.push({ id: 'cover', title: 'LAPORAN HACCP', page: '1' });
    newToc.push({ id: 'toc', title: 'DAFTAR ISI', page: '2' });
    
    headers.forEach((h, i) => {
      const title = h.textContent?.trim();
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

  const handleAddCategory = () => {
    setProductCategories([
      ...productCategories,
      {
        id: Date.now().toString(),
        title: 'KATEGORI BARU',
        products: []
      }
    ]);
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

  return (
    <div className="min-h-screen bg-slate-100 py-8 print:py-0 print:bg-white text-gray-800 relative">
      <style>
        {`
          @page {
            size: ${paperSize === 'A4' ? 'A4' : '210mm 330mm'};
            margin: 1.5cm;
            @bottom-center {
              content: counter(page);
              font-family: sans-serif;
              font-size: 10pt;
            }
          }
          @media screen {
            .document-container {
              width: 210mm;
              min-height: ${paperSize === 'A4' ? '297mm' : '330mm'};
              background: white;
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
            value={paperSize}
            onChange={(e) => setPaperSize(e.target.value as 'A4' | 'F4')}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none bg-white shadow-sm"
          >
            <option value="A4">Ukuran Kertas: A4</option>
            <option value="F4">Ukuran Kertas: F4 (Folio)</option>
          </select>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Printer size={18} />
            <span>Cetak Laporan</span>
          </button>
        </div>
      </div>

      <div className="document-container mx-auto shadow-xl">
        <CoverPage coverData={coverData} setCoverData={setCoverData} />
        
        <div className="px-[1.5cm] print:px-0 pb-12 print:pb-0">
          <TableOfContents tocItems={tocItems} setTocItems={setTocItems} onRefresh={handleRefreshTOC} />
          <TeamStructure team={team} setTeam={setTeam} />
          
          {productCategories.map((category, idx) => (
            <ProductCategorySection 
              key={category.id} 
              category={category} 
              categoryIndex={idx}
              updateCategory={updateCategory}
              removeCategory={removeCategory}
            />
          ))}
          <div className="flex justify-center mt-6 no-print">
            <button 
              onClick={handleAddCategory}
              className="px-6 py-2.5 bg-indigo-600 text-white font-medium rounded shadow-sm hover:bg-indigo-700 transition-colors"
            >
              + Tambah Kategori Produk Baru
            </button>
          </div>

          <MenuIdentification />
          <Flowcharts flowcharts={flowcharts} setFlowcharts={setFlowcharts} />
          <HazardTable hazards={hazards} setHazards={setHazards} />
          <CCPPlanTable ccpPlans={ccpPlans} setCCPPlans={setCCPPlans} />
          <StaticTables />
          <HazardIdentificationTable hazardIds={hazardIds} setHazardIds={setHazardIds} />
          <DecisionTree />
          <CCPDeterminationTable ccpDets={ccpDets} setCCPDets={setCCPDets} />
          <Documentation documentationImages={documentationImages} setDocumentationImages={setDocumentationImages} />
        </div>
      </div>
    </div>
  );
}
