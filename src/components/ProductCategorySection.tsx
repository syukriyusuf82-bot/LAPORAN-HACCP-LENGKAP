import React, { useState } from 'react';
import { Section } from "./Section";
import { Plus, Trash2 } from 'lucide-react';
import { ProductCategory, ProductItem } from '../types';
import { AutoResizingTextarea } from './AutoResizingTextarea';
import { ImageUpload } from './ImageUpload';

interface Props {
  key?: React.Key;
  category: ProductCategory;
  categoryIndex: number;
  updateCategory: (id: string, updatedCategory: ProductCategory) => void;
  removeCategory: (id: string) => void;
}

export function ProductCategorySection({ category, categoryIndex, updateCategory, removeCategory }: Props) {
  const [isGenerating, setIsGenerating] = useState<Record<string, boolean>>({});

  const generateDetails = async (product: ProductItem) => {
    if (!product.name) {
      alert('Silakan isi nama produk terlebih dahulu');
      return;
    }
    setIsGenerating(prev => ({ ...prev, [product.id]: true }));
    try {
      const res = await fetch('/api/generate-product', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productName: product.name, imageBase64: product.image })
      });
      if (!res.ok) throw new Error('Gagal generate');
      const data = await res.json();
      const newProducts = category.products.map(p => p.id === product.id ? { ...p, ...data } : p);
      updateCategory(category.id, { ...category, products: newProducts });
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan saat generate otomatis');
    } finally {
      setIsGenerating(prev => ({ ...prev, [product.id]: false }));
    }
  };

  const addProduct = () => {
    const newProduct: ProductItem = {
      id: Date.now().toString(),
      image: null,
      name: '',
      unit: '',
      brand: '',
      generalDesc: '',
      composition: '',
      characteristics: '',
      packagingMethod: '',
      labeling: '',
      shelfLife: '',
      storageCondition: '',
      targetConsumer: '',
      usageInstructions: ''
    };
    updateCategory(category.id, { ...category, products: [...category.products, newProduct] });
  };

  const updateProduct = (productId: string, field: keyof ProductItem, value: any) => {
    const newProducts = category.products.map(p => p.id === productId ? { ...p, [field]: value } : p);
    updateCategory(category.id, { ...category, products: newProducts });
  };

  const removeProduct = (productId: string) => {
    const newProducts = category.products.filter(p => p.id !== productId);
    updateCategory(category.id, { ...category, products: newProducts });
  };

  const updateCategoryTitle = (title: string) => {
    updateCategory(category.id, { ...category, title });
  };

  const getAlphabetLetter = (index: number) => {
    return String.fromCharCode(65 + index);
  };

  return (
    <Section className="mt-8">
      <div className="flex justify-between items-center mb-6 no-print group">
        <div className="flex-1 mr-4">
           <AutoResizingTextarea 
             value={category.title}
             onChange={e => updateCategoryTitle(e.target.value)}
             className="text-xl font-bold text-gray-900 uppercase w-full"
             placeholder="NAMA KATEGORI (Misal: DESKRIPSI PRODUK BAHAN POKOK)"
           />
        </div>
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={addProduct} className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 text-sm font-medium">
            <Plus size={16} /> Tambah Produk
          </button>
          <button onClick={() => removeCategory(category.id)} className="flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 rounded hover:bg-red-100 text-sm font-medium">
            <Trash2 size={16} /> Hapus Kategori
          </button>
        </div>
      </div>

      <div className="print:block hidden mb-6">
        <h2 className="text-xl font-bold uppercase section-title">{category.title}</h2>
      </div>

      <div className="space-y-12">
        {category.products.map((product, pIndex) => (
          <div key={product.id} className="relative group">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-lg flex items-start gap-4 toc-anchor" data-toc-title={`${getAlphabetLetter(pIndex)}. ${product.name || "NAMA PRODUK"}`}>
                <span className="w-6 shrink-0">{getAlphabetLetter(pIndex)}.</span>
                <span>{product.name || 'NAMA PRODUK'}</span>
              </h3>
              <button
                onClick={() => generateDetails(product)}
                disabled={isGenerating[product.id]}
                className="opacity-0 group-hover:opacity-100 px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 bg-white border border-blue-200 rounded transition-all no-print disabled:opacity-50"
                title="Isi otomatis dengan AI"
              >
                {isGenerating[product.id] ? 'Generating...' : '✨ Auto-Fill'}
              </button>
              <button 
                className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-all no-print"
                title="Hapus Produk"
              >
                <Trash2 size={16} />
              </button>
            </div>
            
            <table className="w-full border-collapse border border-gray-400 text-sm table-fixed break-words">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-400 px-4 py-2 w-12 text-center">No.</th>
                  <th className="border border-gray-400 px-4 py-2 w-48 text-left">Parameter Deskripsi</th>
                  <th className="border border-gray-400 px-4 py-2 text-center">Deskripsi</th>
                </tr>
              </thead>
              <tbody>
                {/* 1. Gambar */}
                <tr>
                  <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">1.</td>
                  <td className="border border-gray-400 px-4 py-2 align-top font-medium">Gambar produk</td>
                  <td className="border border-gray-400 p-2 align-top">
                    <div className="h-32 w-32">
                      <ImageUpload 
                        image={product.image} 
                        onChange={url => updateProduct(product.id, 'image', url)}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </td>
                </tr>
                {/* 2. Nama Produk */}
                <tr>
                  <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">2.</td>
                  <td className="border border-gray-400 px-4 py-2 align-top font-medium">Nama Produk</td>
                  <td className="border border-gray-400 px-4 py-2 align-top">
                    <AutoResizingTextarea value={product.name} onChange={e => updateProduct(product.id, 'name', e.target.value)} />
                  </td>
                </tr>
                {/* 3. Satuan */}
                <tr>
                  <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">3.</td>
                  <td className="border border-gray-400 px-4 py-2 align-top font-medium">Satuan</td>
                  <td className="border border-gray-400 px-4 py-2 align-top">
                    <AutoResizingTextarea value={product.unit} onChange={e => updateProduct(product.id, 'unit', e.target.value)} />
                  </td>
                </tr>
                {/* 4. Brand */}
                <tr>
                  <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">4.</td>
                  <td className="border border-gray-400 px-4 py-2 align-top font-medium">Brand</td>
                  <td className="border border-gray-400 px-4 py-2 align-top">
                    <AutoResizingTextarea value={product.brand} onChange={e => updateProduct(product.id, 'brand', e.target.value)} />
                  </td>
                </tr>
                {/* 5. Deskripsi umum */}
                <tr>
                  <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">5.</td>
                  <td className="border border-gray-400 px-4 py-2 align-top font-medium">Deskripsi umum</td>
                  <td className="border border-gray-400 px-4 py-2 align-top">
                    <AutoResizingTextarea value={product.generalDesc} onChange={e => updateProduct(product.id, 'generalDesc', e.target.value)} />
                  </td>
                </tr>
                {/* 6. Komposisi */}
                <tr>
                  <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">6.</td>
                  <td className="border border-gray-400 px-4 py-2 align-top font-medium">Komposisi</td>
                  <td className="border border-gray-400 px-4 py-2 align-top">
                    <AutoResizingTextarea value={product.composition} onChange={e => updateProduct(product.id, 'composition', e.target.value)} />
                  </td>
                </tr>
                {/* 7. Karakteristik */}
                <tr>
                  <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">7.</td>
                  <td className="border border-gray-400 px-4 py-2 align-top font-medium">Karakteristik produk</td>
                  <td className="border border-gray-400 px-4 py-2 align-top">
                    <AutoResizingTextarea value={product.characteristics} onChange={e => updateProduct(product.id, 'characteristics', e.target.value)} className="min-h-[100px]" />
                  </td>
                </tr>
                {/* 8. Metode pengemasan */}
                <tr>
                  <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">8.</td>
                  <td className="border border-gray-400 px-4 py-2 align-top font-medium">Metode pengemasan</td>
                  <td className="border border-gray-400 px-4 py-2 align-top">
                    <AutoResizingTextarea value={product.packagingMethod} onChange={e => updateProduct(product.id, 'packagingMethod', e.target.value)} />
                  </td>
                </tr>
                {/* 9. Pelabelan */}
                <tr>
                  <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">9.</td>
                  <td className="border border-gray-400 px-4 py-2 align-top font-medium">Pelabelan</td>
                  <td className="border border-gray-400 px-4 py-2 align-top">
                    <AutoResizingTextarea value={product.labeling} onChange={e => updateProduct(product.id, 'labeling', e.target.value)} />
                  </td>
                </tr>
                {/* 10. Umur simpan */}
                <tr>
                  <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">10.</td>
                  <td className="border border-gray-400 px-4 py-2 align-top font-medium">Umur simpan</td>
                  <td className="border border-gray-400 px-4 py-2 align-top">
                    <AutoResizingTextarea value={product.shelfLife} onChange={e => updateProduct(product.id, 'shelfLife', e.target.value)} />
                  </td>
                </tr>
                {/* 11. Kondisi penyimpanan */}
                <tr>
                  <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">11.</td>
                  <td className="border border-gray-400 px-4 py-2 align-top font-medium">Kondisi penyimpanan</td>
                  <td className="border border-gray-400 px-4 py-2 align-top">
                    <AutoResizingTextarea value={product.storageCondition} onChange={e => updateProduct(product.id, 'storageCondition', e.target.value)} />
                  </td>
                </tr>
                {/* 12. Target konsumen */}
                <tr>
                  <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">12.</td>
                  <td className="border border-gray-400 px-4 py-2 align-top font-medium">Target konsumen</td>
                  <td className="border border-gray-400 px-4 py-2 align-top">
                    <AutoResizingTextarea value={product.targetConsumer} onChange={e => updateProduct(product.id, 'targetConsumer', e.target.value)} />
                  </td>
                </tr>
                {/* 13. Cara penggunaan */}
                <tr>
                  <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">13.</td>
                  <td className="border border-gray-400 px-4 py-2 align-top font-medium">Cara penggunaan/penyajian</td>
                  <td className="border border-gray-400 px-4 py-2 align-top">
                    <AutoResizingTextarea value={product.usageInstructions} onChange={e => updateProduct(product.id, 'usageInstructions', e.target.value)} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ))}
        {category.products.length === 0 && (
          <div className="text-center italic text-gray-500 py-8 no-print">Belum ada produk di kategori ini. Klik "Tambah Produk".</div>
        )}
      </div>
    </Section>
  );
}
