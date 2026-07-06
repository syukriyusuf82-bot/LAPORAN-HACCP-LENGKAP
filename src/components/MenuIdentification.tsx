import React from 'react';
import { Section } from "./Section";
import { AutoResizingTextarea } from './AutoResizingTextarea';
import { ImageUpload } from './ImageUpload';
import { Plus, Trash2, Wand2, Loader2 } from 'lucide-react';

export function MenuIdentification() {
  const defaultData = {
    title: '"AYAM CRISPY"',
    name: 'Ayam Crispy',
    brand: '-',
    desc: 'Produk berupa masakan ayam yang dilapisi dengan tepung serbaguna dan disajikan dengan saus tomat sachet...',
    composition: '- Bahan:\n1. Daging ayam\n2. Garam\n3. Lada bubuk\n\n- Bahan pencelup:\n1. Tepung Serbaguna\n\n- Bahan pelapis:\n1. Tepung Serbaguna',
    characteristics: '- Warna: Kuning keemasan\n- Tekstur: Lembut, juicy, renyah di luar\n- Rasa: Gurih',
    packaging: 'Menggunakan wadah makanan (ompreng/lunch box) berbahan stainless steel',
    process: '1. Potong ayam fillet dada\n2. Marinasi\n3. Siapkan bahan pencelup\n4. Celupkan dan baluri\n5. Goreng',
    shelfLife: 'Batas konsumsi maksimal 4 jam',
    storage: 'Suhu ruang namun harus segera dikonsumsi',
    distribution: 'Menggunakan kendaraan tertutup (mobil box)',
    sales: 'Tidak diperjual belikan',
    target: 'Penerima manfaat (anak-anak sekolah)',
    usage: 'Makanan langsung siap dikonsumsi',
    images: ['', '']
  };

  const [identifications, setIdentifications] = React.useState([defaultData]);
  const [isGenerating, setIsGenerating] = React.useState<{ [key: number]: boolean }>({});

  const generateAI = async (index: number) => {
    const item = identifications[index];
    if (!item.name && item.images.every(img => !img)) {
      alert("Silakan isi Nama Produk / Menu atau unggah gambar terlebih dahulu.");
      return;
    }

    setIsGenerating(prev => ({ ...prev, [index]: true }));
    try {
      const res = await fetch('/api/generate-menu-product', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: item.name || item.title, images: item.images })
      });

      if (!res.ok) throw new Error("Failed to generate");
      const data = await res.json();
      
      const newData = [...identifications];
      newData[index] = {
        ...newData[index],
        brand: data.brand || '-',
        desc: data.desc || '-',
        composition: data.composition || '-',
        characteristics: data.characteristics || '-',
        packaging: data.packaging || '-',
        process: data.process || '-',
        shelfLife: data.shelfLife || '-',
        storage: data.storage || '-',
        distribution: data.distribution || '-',
        sales: data.sales || '-',
        target: data.target || '-',
        usage: data.usage || '-'
      };
      setIdentifications(newData);
    } catch (error) {
      console.error(error);
      alert("Gagal menghasilkan deskripsi produk.");
    } finally {
      setIsGenerating(prev => ({ ...prev, [index]: false }));
    }
  };

  const handleChange = (index: number, field: string, value: string | string[]) => {
    const newData = [...identifications];
    newData[index] = { ...newData[index], [field]: value };
    setIdentifications(newData);
  };

  const handleImageChange = (index: number, imgIndex: number, url: string | null) => {
    const newData = [...identifications];
    const newImages = [...newData[index].images];
    newImages[imgIndex] = url || '';
    newData[index].images = newImages;
    setIdentifications(newData);
  };

  const handleAddImage = (index: number) => {
    const newData = [...identifications];
    newData[index].images = [...newData[index].images, ''];
    setIdentifications(newData);
  };

  const handleRemoveImage = (index: number, imgIndex: number) => {
    const newData = [...identifications];
    const newImages = [...newData[index].images];
    newImages.splice(imgIndex, 1);
    newData[index].images = newImages;
    setIdentifications(newData);
  };

  const addIdentification = () => {
    setIdentifications([...identifications, { ...defaultData, title: `Menu ${identifications.length + 1}` }]);
  };

  const removeIdentification = (index: number) => {
    const newData = identifications.filter((_, i) => i !== index);
    setIdentifications(newData);
  };

  return (
    <>
      {identifications.map((item, index) => (
        <Section key={index}>
          <div className="flex justify-between items-center mb-6">
            <div className="flex-1 text-center toc-anchor" data-toc-title={"IDENTIFIKASI HACCP SALAH SATU MENU MAKANAN \"AYAM CRISPY\""}>
              <h2 className="text-xl font-bold">IDENTIFIKASI HACCP SALAH SATU MENU MAKANAN</h2>
              <div className="flex items-center justify-center gap-2 mt-2">
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => handleChange(index, 'title', e.target.value)}
                  className="text-lg font-semibold text-center border-b border-dashed border-gray-400 bg-transparent focus:outline-none flex-1 max-w-[50%]"
                  placeholder="Nama Produk / Menu"
                />
                <button 
                  onClick={() => generateAI(index)}
                  disabled={isGenerating[index]}
                  className="no-print flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-600 rounded hover:bg-indigo-100 transition-colors text-sm font-medium disabled:opacity-50"
                  title="Generate Deskripsi dengan AI"
                >
                  {isGenerating[index] ? <Loader2 size={16} className="animate-spin" /> : <Wand2 size={16} />}
                  <span className="hidden sm:inline">AI Generate</span>
                </button>
              </div>
            </div>
            {identifications.length > 1 && (
              <button
                onClick={() => removeIdentification(index)}
                className="text-red-500 hover:text-red-700 p-2 no-print ml-4"
                title="Hapus Menu Identifikasi"
              >
                <Trash2 size={24} />
              </button>
            )}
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
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">1.</td>
                <td className="border border-gray-400 px-4 py-2 align-top font-medium">Gambar produk</td>
                <td className="border border-gray-400 p-2 align-top">
                  <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
                    {item.images.map((imgUrl, imgIndex) => (
                      <div key={imgIndex} className="relative h-32 w-32 border border-gray-400 p-1 flex items-center justify-center">
                        <ImageUpload image={imgUrl} onChange={(url) => handleImageChange(index, imgIndex, url)} className="h-full max-h-full object-contain" />
                        <button 
                          onClick={() => handleRemoveImage(index, imgIndex)} 
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1.5 no-print hover:bg-red-600 transition-colors shadow-sm"
                          title="Hapus foto"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                    <button 
                      onClick={() => handleAddImage(index)} 
                      className="h-32 w-32 border-2 border-dashed border-gray-400 flex flex-col items-center justify-center hover:bg-gray-50 no-print text-gray-400 hover:text-gray-600 transition-colors"
                      title="Tambah foto"
                    >
                      <Plus size={24} className="mb-2" />
                      <span className="text-sm">Tambah Foto</span>
                    </button>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">2.</td>
                <td className="border border-gray-400 px-4 py-2 align-top font-medium">Nama produk</td>
                <td className="border border-gray-400 px-4 py-2 align-top"><AutoResizingTextarea value={item.name} onChange={e => handleChange(index, 'name', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">3.</td>
                <td className="border border-gray-400 px-4 py-2 align-top font-medium">Brand</td>
                <td className="border border-gray-400 px-4 py-2 align-top"><AutoResizingTextarea value={item.brand} onChange={e => handleChange(index, 'brand', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">4.</td>
                <td className="border border-gray-400 px-4 py-2 align-top font-medium">Deskripsi umum</td>
                <td className="border border-gray-400 px-4 py-2 align-top"><AutoResizingTextarea value={item.desc} onChange={e => handleChange(index, 'desc', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">5.</td>
                <td className="border border-gray-400 px-4 py-2 align-top font-medium">Komposisi bahan baku</td>
                <td className="border border-gray-400 px-4 py-2 align-top"><AutoResizingTextarea value={item.composition} onChange={e => handleChange(index, 'composition', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">6.</td>
                <td className="border border-gray-400 px-4 py-2 align-top font-medium">Karakteristik produk</td>
                <td className="border border-gray-400 px-4 py-2 align-top"><AutoResizingTextarea value={item.characteristics} onChange={e => handleChange(index, 'characteristics', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">7.</td>
                <td className="border border-gray-400 px-4 py-2 align-top font-medium">Metode pengemasan</td>
                <td className="border border-gray-400 px-4 py-2 align-top"><AutoResizingTextarea value={item.packaging} onChange={e => handleChange(index, 'packaging', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">8.</td>
                <td className="border border-gray-400 px-4 py-2 align-top font-medium">Proses pengolahan</td>
                <td className="border border-gray-400 px-4 py-2 align-top"><AutoResizingTextarea value={item.process} onChange={e => handleChange(index, 'process', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">9.</td>
                <td className="border border-gray-400 px-4 py-2 align-top font-medium">Umur simpan</td>
                <td className="border border-gray-400 px-4 py-2 align-top"><AutoResizingTextarea value={item.shelfLife} onChange={e => handleChange(index, 'shelfLife', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">10.</td>
                <td className="border border-gray-400 px-4 py-2 align-top font-medium">Kondisi penyimpanan</td>
                <td className="border border-gray-400 px-4 py-2 align-top"><AutoResizingTextarea value={item.storage} onChange={e => handleChange(index, 'storage', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">11.</td>
                <td className="border border-gray-400 px-4 py-2 align-top font-medium">Distribusi</td>
                <td className="border border-gray-400 px-4 py-2 align-top"><AutoResizingTextarea value={item.distribution} onChange={e => handleChange(index, 'distribution', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">12.</td>
                <td className="border border-gray-400 px-4 py-2 align-top font-medium">Penjualan</td>
                <td className="border border-gray-400 px-4 py-2 align-top"><AutoResizingTextarea value={item.sales} onChange={e => handleChange(index, 'sales', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">13.</td>
                <td className="border border-gray-400 px-4 py-2 align-top font-medium">Target konsumen</td>
                <td className="border border-gray-400 px-4 py-2 align-top"><AutoResizingTextarea value={item.target} onChange={e => handleChange(index, 'target', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-center align-top font-medium">14.</td>
                <td className="border border-gray-400 px-4 py-2 align-top font-medium">Cara penggunaan</td>
                <td className="border border-gray-400 px-4 py-2 align-top"><AutoResizingTextarea value={item.usage} onChange={e => handleChange(index, 'usage', e.target.value)} /></td>
              </tr>
            </tbody>
          </table>
        </Section>
      ))}

      <div className="flex justify-center mb-8 no-print">
        <button
          onClick={addIdentification}
          className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-md hover:bg-blue-200 transition-colors"
        >
          <Plus size={20} />
          <span>Tambah Identifikasi Produk Menu</span>
        </button>
      </div>
    </>
  );
}
