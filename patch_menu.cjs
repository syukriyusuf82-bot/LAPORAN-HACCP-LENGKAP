const fs = require('fs');
let content = fs.readFileSync('src/components/MenuIdentification.tsx', 'utf-8');

const oldTable = `            <tbody>
              <tr>
                <td className="border border-gray-300 p-2 font-bold w-10 text-center align-middle">No.</td>
                <td className="border border-gray-300 p-2 font-bold w-48">Parameter Deskripsi</td>
                <td className="border border-gray-300 p-2 font-bold text-center">Deskripsi</td>
              </tr>
              <tr>
                <td colSpan={2} className="border border-gray-300 p-2"></td>
                <td className="border border-gray-300 p-2">
                  <div className="flex justify-center gap-4">
                    <div className="h-40 w-1/2 max-w-[250px] border border-gray-300 p-1 flex items-center justify-center">
                      <ImageUpload image={item.images[0]} onChange={(url) => handleImageChange(index, 0, url)} className="h-full max-h-full object-contain" />
                    </div>
                    <div className="h-40 w-1/2 max-w-[250px] border border-gray-300 p-1 flex items-center justify-center">
                      <ImageUpload image={item.images[1]} onChange={(url) => handleImageChange(index, 1, url)} className="h-full max-h-full object-contain" />
                    </div>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">1.</td>
                <td className="border border-gray-300 p-2">Nama produk</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.name} onChange={e => handleChange(index, 'name', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">2.</td>
                <td className="border border-gray-300 p-2">Brand</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.brand} onChange={e => handleChange(index, 'brand', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">3.</td>
                <td className="border border-gray-300 p-2">Deskripsi umum</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.desc} onChange={e => handleChange(index, 'desc', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">4.</td>
                <td className="border border-gray-300 p-2">Komposisi bahan baku</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.composition} onChange={e => handleChange(index, 'composition', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">5.</td>
                <td className="border border-gray-300 p-2">Karakteristik produk</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.characteristics} onChange={e => handleChange(index, 'characteristics', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">6.</td>
                <td className="border border-gray-300 p-2">Metode pengemasan</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.packaging} onChange={e => handleChange(index, 'packaging', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">7.</td>
                <td className="border border-gray-300 p-2">Proses pengolahan</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.process} onChange={e => handleChange(index, 'process', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">8.</td>
                <td className="border border-gray-300 p-2">Umur simpan</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.shelfLife} onChange={e => handleChange(index, 'shelfLife', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">9.</td>
                <td className="border border-gray-300 p-2">Kondisi penyimpanan</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.storage} onChange={e => handleChange(index, 'storage', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">10.</td>
                <td className="border border-gray-300 p-2">Distribusi</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.distribution} onChange={e => handleChange(index, 'distribution', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">11.</td>
                <td className="border border-gray-300 p-2">Penjualan</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.sales} onChange={e => handleChange(index, 'sales', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">12.</td>
                <td className="border border-gray-300 p-2">Target konsumen</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.target} onChange={e => handleChange(index, 'target', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">13.</td>
                <td className="border border-gray-300 p-2">Cara penggunaan</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.usage} onChange={e => handleChange(index, 'usage', e.target.value)} /></td>
              </tr>
            </tbody>`;

const newTable = `            <tbody>
              <tr>
                <td className="border border-gray-300 p-2 font-bold w-10 text-center align-middle">No.</td>
                <td className="border border-gray-300 p-2 font-bold w-48">Parameter Deskripsi</td>
                <td className="border border-gray-300 p-2 font-bold text-center">Deskripsi</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-top font-medium">1.</td>
                <td className="border border-gray-300 p-2 align-top font-medium">Gambar produk</td>
                <td className="border border-gray-300 p-2">
                  <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
                    {item.images.map((imgUrl, imgIndex) => (
                      <div key={imgIndex} className="relative h-40 w-40 border border-gray-300 p-1 flex items-center justify-center">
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
                      className="h-40 w-40 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center hover:bg-gray-50 no-print text-gray-400 hover:text-gray-600 transition-colors"
                      title="Tambah foto"
                    >
                      <Plus size={24} className="mb-2" />
                      <span className="text-sm">Tambah Foto</span>
                    </button>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">2.</td>
                <td className="border border-gray-300 p-2">Nama produk</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.name} onChange={e => handleChange(index, 'name', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">3.</td>
                <td className="border border-gray-300 p-2">Brand</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.brand} onChange={e => handleChange(index, 'brand', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">4.</td>
                <td className="border border-gray-300 p-2">Deskripsi umum</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.desc} onChange={e => handleChange(index, 'desc', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">5.</td>
                <td className="border border-gray-300 p-2">Komposisi bahan baku</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.composition} onChange={e => handleChange(index, 'composition', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">6.</td>
                <td className="border border-gray-300 p-2">Karakteristik produk</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.characteristics} onChange={e => handleChange(index, 'characteristics', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">7.</td>
                <td className="border border-gray-300 p-2">Metode pengemasan</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.packaging} onChange={e => handleChange(index, 'packaging', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">8.</td>
                <td className="border border-gray-300 p-2">Proses pengolahan</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.process} onChange={e => handleChange(index, 'process', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">9.</td>
                <td className="border border-gray-300 p-2">Umur simpan</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.shelfLife} onChange={e => handleChange(index, 'shelfLife', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">10.</td>
                <td className="border border-gray-300 p-2">Kondisi penyimpanan</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.storage} onChange={e => handleChange(index, 'storage', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">11.</td>
                <td className="border border-gray-300 p-2">Distribusi</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.distribution} onChange={e => handleChange(index, 'distribution', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">12.</td>
                <td className="border border-gray-300 p-2">Penjualan</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.sales} onChange={e => handleChange(index, 'sales', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">13.</td>
                <td className="border border-gray-300 p-2">Target konsumen</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.target} onChange={e => handleChange(index, 'target', e.target.value)} /></td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 text-center align-middle font-medium">14.</td>
                <td className="border border-gray-300 p-2">Cara penggunaan</td>
                <td className="border border-gray-300 p-2"><AutoResizingTextarea value={item.usage} onChange={e => handleChange(index, 'usage', e.target.value)} /></td>
              </tr>
            </tbody>`;

const oldHandleImageChange = `  const handleImageChange = (index: number, imgIndex: number, url: string | null) => {
    const newData = [...identifications];
    const newImages = [...newData[index].images];
    newImages[imgIndex] = url || '';
    newData[index].images = newImages;
    setIdentifications(newData);
  };`;

const newHandleImageChange = `  const handleImageChange = (index: number, imgIndex: number, url: string | null) => {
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
  };`;

content = content.replace(oldTable, newTable);
content = content.replace(oldHandleImageChange, newHandleImageChange);
fs.writeFileSync('src/components/MenuIdentification.tsx', content);
