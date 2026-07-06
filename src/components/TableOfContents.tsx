import React from 'react';
import { Section } from "./Section";
import { RefreshCw, Trash2, Plus } from 'lucide-react';
import { TOCItem } from '../types';

interface Props {
  tocItems: TOCItem[];
  setTocItems: React.Dispatch<React.SetStateAction<TOCItem[]>>;
  onRefresh: () => void;
}

export function TableOfContents({ tocItems, setTocItems, onRefresh }: Props) {
  const updateItem = (id: string, field: keyof TOCItem, value: string) => {
    setTocItems(tocItems.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const addItem = () => {
    setTocItems([...tocItems, { id: Date.now().toString(), title: 'BAB BARU', page: '' }]);
  };

  const removeItem = (id: string) => {
    setTocItems(tocItems.filter(item => item.id !== id));
  };

  return (
    <Section>
      <div className="flex justify-between items-center mb-8 no-print">
        <h2 className="text-2xl font-bold uppercase">Daftar Isi</h2>
        <div className="flex gap-2">
          <button onClick={addItem} className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded text-sm font-medium hover:bg-blue-100 transition-colors">
            <Plus size={16} /> Tambah Baris
          </button>
          <button onClick={onRefresh} className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-600 rounded text-sm font-medium hover:bg-green-100 transition-colors" title="Perbarui daftar otomatis dari judul-judul dokumen">
            <RefreshCw size={16} /> Perbarui Otomatis
          </button>
        </div>
      </div>
      <p className="text-sm text-gray-500 mb-6 no-print italic">Tip: Gunakan tombol "Perbarui Otomatis" untuk menarik judul bab baru. Anda dapat menyesuaikan nomor halaman secara manual sebelum mencetak.</p>

      <div className="print:block hidden mb-8">
        <h2 className="text-2xl font-bold text-center uppercase section-title">DAFTAR ISI</h2>
      </div>

      <div className="max-w-3xl mx-auto space-y-2 text-sm leading-relaxed">
        {tocItems.map((item) => (
          <div key={item.id} className="flex items-center gap-2 group">
            <input 
              type="text" 
              value={item.title} 
              onChange={e => updateItem(item.id, 'title', e.target.value)}
              className="flex-1 font-medium bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-400 outline-none print:border-none uppercase py-1"
            />
            <div className="flex-1 border-b-[1.5px] border-dotted border-gray-400 mx-2 relative top-[-6px] h-0"></div>
            <input 
              type="text" 
              value={item.page} 
              onChange={e => updateItem(item.id, 'page', e.target.value)}
              className="w-12 text-right font-medium bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-400 outline-none print:border-none py-1"
              placeholder="Hal"
            />
            <button onClick={() => removeItem(item.id)} className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 no-print transition-opacity w-6 h-6 flex items-center justify-center">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        {tocItems.length === 0 && (
          <div className="text-center text-gray-400 italic py-8">
            Daftar isi kosong. Klik "Perbarui Otomatis" atau tambah baris.
          </div>
        )}
      </div>
    </Section>
  );
}
