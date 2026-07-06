const fs = require('fs');
let content = fs.readFileSync('src/components/MenuIdentification.tsx', 'utf-8');

const oldTable = content.substring(
    content.indexOf('<table className="w-full border-collapse border border-gray-300'),
    content.indexOf('</Section>')
);

const newTable = `<table className="w-full border-collapse border border-gray-400 text-sm table-fixed break-words">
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
          </table>\n        `;

content = content.replace(oldTable, newTable);
fs.writeFileSync('src/components/MenuIdentification.tsx', content);
