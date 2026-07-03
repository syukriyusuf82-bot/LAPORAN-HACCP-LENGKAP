import React from 'react';
import { AutoResizingTextarea } from './AutoResizingTextarea';
import { ImageUpload } from './ImageUpload';

export function MenuIdentification() {
  const [data, setData] = React.useState({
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
    usage: 'Makanan langsung siap dikonsumsi'
  });

  const [images, setImages] = React.useState<string[]>(['', '']);

  const handleChange = (field: string, value: string) => {
    setData({ ...data, [field]: value });
  };

  return (
    <div className="mt-12 page-break">
      <h2 className="text-xl font-bold text-center mb-6">IDENTIFIKASI HACCP SALAH SATU MENU MAKANAN</h2>
      
      <table className="w-full border-collapse border border-gray-300 text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th colSpan={3} className="border border-gray-300 p-2 text-center text-lg font-bold">DESKRIPSI PRODUK</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 p-2 font-bold w-12 text-center">No.</td>
            <td className="border border-gray-300 p-2 font-bold w-48">Parameter Deskripsi</td>
            <td className="border border-gray-300 p-2 font-bold text-center">Deskripsi</td>
          </tr>
          <tr>
            <td colSpan={2} className="border border-gray-300 p-2"></td>
            <td className="border border-gray-300 p-2">
              <div className="flex gap-4">
                <div className="h-40 w-1/2 border border-gray-300 p-1">
                  <ImageUpload image={images[0]} onChange={(url) => setImages([url || '', images[1]])} className="h-full" />
                </div>
                <div className="h-40 w-1/2 border border-gray-300 p-1">
                  <ImageUpload image={images[1]} onChange={(url) => setImages([images[0], url || ''])} className="h-full" />
                </div>
              </div>
            </td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 text-center">1.</td>
            <td className="border border-gray-300 p-2">Nama produk</td>
            <td className="border border-gray-300 p-2"><AutoResizingTextarea value={data.name} onChange={e => handleChange('name', e.target.value)} /></td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 text-center">2.</td>
            <td className="border border-gray-300 p-2">Brand</td>
            <td className="border border-gray-300 p-2"><AutoResizingTextarea value={data.brand} onChange={e => handleChange('brand', e.target.value)} /></td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 text-center">3.</td>
            <td className="border border-gray-300 p-2">Deskripsi umum</td>
            <td className="border border-gray-300 p-2"><AutoResizingTextarea value={data.desc} onChange={e => handleChange('desc', e.target.value)} /></td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 text-center">4.</td>
            <td className="border border-gray-300 p-2">Komposisi bahan baku</td>
            <td className="border border-gray-300 p-2"><AutoResizingTextarea value={data.composition} onChange={e => handleChange('composition', e.target.value)} /></td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 text-center">5.</td>
            <td className="border border-gray-300 p-2">Karakteristik produk</td>
            <td className="border border-gray-300 p-2"><AutoResizingTextarea value={data.characteristics} onChange={e => handleChange('characteristics', e.target.value)} /></td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 text-center">6.</td>
            <td className="border border-gray-300 p-2">Metode pengemasan</td>
            <td className="border border-gray-300 p-2"><AutoResizingTextarea value={data.packaging} onChange={e => handleChange('packaging', e.target.value)} /></td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 text-center">7.</td>
            <td className="border border-gray-300 p-2">Proses pengolahan</td>
            <td className="border border-gray-300 p-2"><AutoResizingTextarea value={data.process} onChange={e => handleChange('process', e.target.value)} /></td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 text-center">8.</td>
            <td className="border border-gray-300 p-2">Umur simpan</td>
            <td className="border border-gray-300 p-2"><AutoResizingTextarea value={data.shelfLife} onChange={e => handleChange('shelfLife', e.target.value)} /></td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 text-center">9.</td>
            <td className="border border-gray-300 p-2">Kondisi penyimpanan</td>
            <td className="border border-gray-300 p-2"><AutoResizingTextarea value={data.storage} onChange={e => handleChange('storage', e.target.value)} /></td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 text-center">10.</td>
            <td className="border border-gray-300 p-2">Distribusi</td>
            <td className="border border-gray-300 p-2"><AutoResizingTextarea value={data.distribution} onChange={e => handleChange('distribution', e.target.value)} /></td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 text-center">11.</td>
            <td className="border border-gray-300 p-2">Penjualan</td>
            <td className="border border-gray-300 p-2"><AutoResizingTextarea value={data.sales} onChange={e => handleChange('sales', e.target.value)} /></td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 text-center">12.</td>
            <td className="border border-gray-300 p-2">Target konsumen</td>
            <td className="border border-gray-300 p-2"><AutoResizingTextarea value={data.target} onChange={e => handleChange('target', e.target.value)} /></td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 text-center">13.</td>
            <td className="border border-gray-300 p-2">Cara penggunaan</td>
            <td className="border border-gray-300 p-2"><AutoResizingTextarea value={data.usage} onChange={e => handleChange('usage', e.target.value)} /></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
