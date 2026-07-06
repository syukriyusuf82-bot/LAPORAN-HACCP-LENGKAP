import React, { useState } from 'react';
import { Section } from "./Section";
import { AutoResizingTextarea } from './AutoResizingTextarea';

export function StaticTables() {
  const [matrix, setMatrix] = useState([
    ['H', 'H', 'H'],
    ['M', 'M', 'H'],
    ['L', 'M', 'H']
  ]);

  const updateMatrix = (rowIndex: number, colIndex: number, val: string) => {
    const newMatrix = [...matrix];
    newMatrix[rowIndex][colIndex] = val;
    setMatrix(newMatrix);
  };

  const [categories, setCategories] = useState([
    {
      group: 'Produk-produk kategori I (Risiko Tinggi) (= NILAI 3)\nTingkat peluang : Sering terjadi',
      items: [
        { id: 'I', desc: 'Produk yang mengandung ikan, telur, sayur, serealia dan/atau mengandung susu yang perlu direfrigerasi' },
        { id: 'II', desc: 'Daging segar, ikan mentah dan produk-produk olahan susu' },
        { id: 'III', desc: 'Produk-produk dengan nilai pH 4,6 atau lebih yang disterilisasi dalam wadah yang ditutup secara hermetis' }
      ]
    },
    {
      group: 'Produk-produk kategori II (Risiko Sedang) (= NILAI 2)\nTingkat peluang : Jarang terjadi',
      items: [
        { id: 'I', desc: 'Produk-produk kering atau beku yang mengandung ikan, daging, telur, sayuran atau serealia atau berkomposisi/penggantinya dan produk lain yang tidak termasuk dalam regulasi higiene pangan.' },
        { id: 'II', desc: 'Sandwich dan kue pie daging untuk konsumsi segar' },
        { id: 'III', desc: 'Produk-produk berbasis lemak misalnya coklat, margarin, spreads, mayones dan dressing.' }
      ]
    },
    {
      group: 'Produk-produk kategori III (Risiko Rendah) (= NILAI 1)\nTingkat peluang : hampir tidak pernah terjadi',
      items: [
        { id: 'I', desc: 'Produk asam (nilai pH < 4,6) seperti acar, buah-buahan, konsentrat buah, sari buah dan minuman asam' },
        { id: 'II', desc: 'Sayuran mentah yang tidak diolah dan tidak dikemas.' },
        { id: 'III', desc: 'Selai, marinade, dan conserves.' },
        { id: 'IV', desc: 'Produk-produk konfeksionari berbasis gula' },
        { id: 'V', desc: 'Minyak dan lemak makan.' }
      ]
    }
  ]);

  const updateCategoryGroup = (groupIndex: number, val: string) => {
    const newCategories = [...categories];
    newCategories[groupIndex].group = val;
    setCategories(newCategories);
  };

  const updateCategoryItem = (groupIndex: number, itemIndex: number, field: 'id' | 'desc', val: string) => {
    const newCategories = [...categories];
    newCategories[groupIndex].items[itemIndex][field] = val;
    setCategories(newCategories);
  };

  const [pathogens, setPathogens] = useState({
    high: "Salmonella enteriditis\nEschericia coli\nSalmonella typhi\nTrichinella spiralis\nBrucella melitensis\nVibrio cholerae 01\nVibrio vulnificus\nTaenia solium\nClostridium botulinum\nShigella dysentriae\nStaphylococcus aureus",
    medium: "Listeria monocytogenes\nSalmonella spp\nShigella spp\nCamplobacter jejuni\nStreptococcus pyogenes\nRotavirus\nNorwalk virus\nYersinia enterocolitica",
    low: "Bacillus cereus\nTaenia saginata\nClostridium perfringens"
  });

  const getCellClass = (val: string) => {
    if (val.trim().toUpperCase() === 'H') {
      return "border border-gray-300 p-2 bg-red-500 text-white font-bold";
    }
    return "border border-gray-300 p-2";
  };

  return (
    <Section>
      <h2 className="text-xl font-bold text-center mb-6 toc-anchor" data-toc-title="DAFTAR KATEGORI RISIKO PRODUK PANGAN">DAFTAR KATEGORI RISIKO PRODUK PANGAN</h2>
      <table className="w-full border-collapse border border-gray-300 text-sm mb-12 table-fixed break-words">
        <tbody>
          {categories.map((cat, gIndex) => (
            <React.Fragment key={gIndex}>
              <tr className="bg-gray-100 font-bold">
                <td colSpan={2} className="border border-gray-300 p-2">
                  <AutoResizingTextarea value={cat.group} onChange={(e) => updateCategoryGroup(gIndex, e.target.value)} />
                </td>
              </tr>
              {cat.items.map((item, iIndex) => (
                <tr key={iIndex}>
                  <td className="border border-gray-300 p-2 w-16 text-center align-top">
                    <AutoResizingTextarea value={item.id} onChange={(e) => updateCategoryItem(gIndex, iIndex, 'id', e.target.value)} className="text-center" />
                  </td>
                  <td className="border border-gray-300 p-2 align-top">
                    <AutoResizingTextarea value={item.desc} onChange={(e) => updateCategoryItem(gIndex, iIndex, 'desc', e.target.value)} />
                  </td>
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>

      <h2 className="text-xl font-bold text-center mb-6 toc-anchor" data-toc-title="DAFTAR BAKTERI PATOGEN YANG DAPAT MENIMBULKAN KERACUNAN ATAU WABAH PENYAKIT BERDASARKAN TINGKAT SEVERITY">DAFTAR BAKTERI PATOGEN</h2>
      <div className="flex border border-gray-300 text-sm mb-12">
        <div className="flex-1 border-r border-gray-300 p-4">
          <h3 className="font-bold text-center mb-4">HIGH SEVERITY</h3>
          <AutoResizingTextarea 
            value={pathogens.high} 
            onChange={(e) => setPathogens({...pathogens, high: e.target.value})}
            className="min-h-[200px]"
          />
        </div>
        <div className="flex-1 border-r border-gray-300 p-4">
          <h3 className="font-bold text-center mb-4">MEDIUM SEVERITY</h3>
          <AutoResizingTextarea 
            value={pathogens.medium} 
            onChange={(e) => setPathogens({...pathogens, medium: e.target.value})}
            className="min-h-[200px]"
          />
        </div>
        <div className="flex-1 p-4">
          <h3 className="font-bold text-center mb-4">LOW SEVERITY</h3>
          <AutoResizingTextarea 
            value={pathogens.low} 
            onChange={(e) => setPathogens({...pathogens, low: e.target.value})}
            className="min-h-[200px]"
          />
        </div>
      </div>

      <h2 className="text-xl font-bold text-center mb-6 toc-anchor" data-toc-title="MATRIKS ANALISIS BAHAYA">MATRIKS ANALISIS BAHAYA</h2>
      <table className="w-full max-w-2xl mx-auto border-collapse border border-gray-300 text-sm mb-12 text-center table-fixed break-words">
        <thead>
          <tr>
            <th className="border border-gray-300 p-2" rowSpan={2}>Probability (Peluang)</th>
            <th className="border border-gray-300 p-2" colSpan={3}>Severity (Keparahan)</th>
          </tr>
          <tr className="bg-gray-50">
            <th className="border border-gray-300 p-2">Low</th>
            <th className="border border-gray-300 p-2">Medium</th>
            <th className="border border-gray-300 p-2">High</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 p-2 font-bold">High</td>
            <td className={getCellClass(matrix[0][0])}><input type="text" className="w-full bg-transparent text-center font-bold outline-none uppercase" value={matrix[0][0]} onChange={(e) => updateMatrix(0, 0, e.target.value)} /></td>
            <td className={getCellClass(matrix[0][1])}><input type="text" className="w-full bg-transparent text-center font-bold outline-none uppercase" value={matrix[0][1]} onChange={(e) => updateMatrix(0, 1, e.target.value)} /></td>
            <td className={getCellClass(matrix[0][2])}><input type="text" className="w-full bg-transparent text-center font-bold outline-none uppercase" value={matrix[0][2]} onChange={(e) => updateMatrix(0, 2, e.target.value)} /></td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 font-bold">Medium</td>
            <td className={getCellClass(matrix[1][0])}><input type="text" className="w-full bg-transparent text-center font-bold outline-none uppercase" value={matrix[1][0]} onChange={(e) => updateMatrix(1, 0, e.target.value)} /></td>
            <td className={getCellClass(matrix[1][1])}><input type="text" className="w-full bg-transparent text-center font-bold outline-none uppercase" value={matrix[1][1]} onChange={(e) => updateMatrix(1, 1, e.target.value)} /></td>
            <td className={getCellClass(matrix[1][2])}><input type="text" className="w-full bg-transparent text-center font-bold outline-none uppercase" value={matrix[1][2]} onChange={(e) => updateMatrix(1, 2, e.target.value)} /></td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 font-bold">Low</td>
            <td className={getCellClass(matrix[2][0])}><input type="text" className="w-full bg-transparent text-center font-bold outline-none uppercase" value={matrix[2][0]} onChange={(e) => updateMatrix(2, 0, e.target.value)} /></td>
            <td className={getCellClass(matrix[2][1])}><input type="text" className="w-full bg-transparent text-center font-bold outline-none uppercase" value={matrix[2][1]} onChange={(e) => updateMatrix(2, 1, e.target.value)} /></td>
            <td className={getCellClass(matrix[2][2])}><input type="text" className="w-full bg-transparent text-center font-bold outline-none uppercase" value={matrix[2][2]} onChange={(e) => updateMatrix(2, 2, e.target.value)} /></td>
          </tr>
        </tbody>
      </table>
      <p className="text-center text-sm font-medium">Blok merah : Bahaya Signifikan</p>
    </Section>
  );
}
