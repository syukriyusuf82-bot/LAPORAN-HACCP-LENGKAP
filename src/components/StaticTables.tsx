import React from 'react';

export function StaticTables() {
  return (
    <div className="mt-12 page-break">
      <h2 className="text-xl font-bold text-center mb-6">DAFTAR KATEGORI RISIKO PRODUK PANGAN</h2>
      <table className="w-full border-collapse border border-gray-300 text-sm mb-12">
        <tbody>
          <tr className="bg-gray-100 font-bold"><td colSpan={2} className="border border-gray-300 p-2">Produk-produk kategori I (Risiko Tinggi) (= NILAI 3)<br/>Tingkat peluang : Sering terjadi</td></tr>
          <tr><td className="border border-gray-300 p-2 w-10 text-center">I</td><td className="border border-gray-300 p-2">Produk yang mengandung ikan, telur, sayur, serealia dan/atau mengandung susu yang perlu direfrigerasi</td></tr>
          <tr><td className="border border-gray-300 p-2 text-center">II</td><td className="border border-gray-300 p-2">Daging segar, ikan mentah dan produk-produk olahan susu</td></tr>
          <tr><td className="border border-gray-300 p-2 text-center">III</td><td className="border border-gray-300 p-2">Produk-produk dengan nilai pH 4,6 atau lebih yang disterilisasi dalam wadah yang ditutup secara hermetis</td></tr>
          
          <tr className="bg-gray-100 font-bold"><td colSpan={2} className="border border-gray-300 p-2">Produk-produk kategori II (Risiko Sedang) (= NILAI 2)<br/>Tingkat peluang : Jarang terjadi</td></tr>
          <tr><td className="border border-gray-300 p-2 text-center">I</td><td className="border border-gray-300 p-2">Produk-produk kering atau beku yang mengandung ikan, daging, telur, sayuran atau serealia atau berkomposisi/penggantinya dan produk lain yang tidak termasuk dalam regulasi higiene pangan.</td></tr>
          <tr><td className="border border-gray-300 p-2 text-center">II</td><td className="border border-gray-300 p-2">Sandwich dan kue pie daging untuk konsumsi segar</td></tr>
          <tr><td className="border border-gray-300 p-2 text-center">III</td><td className="border border-gray-300 p-2">Produk-produk berbasis lemak misalnya coklat, margarin, spreads, mayones dan dressing.</td></tr>

          <tr className="bg-gray-100 font-bold"><td colSpan={2} className="border border-gray-300 p-2">Produk-produk kategori III (Risiko Rendah) (= NILAI 1)<br/>Tingkat peluang : hampir tidak pernah terjadi</td></tr>
          <tr><td className="border border-gray-300 p-2 text-center">I</td><td className="border border-gray-300 p-2">Produk asam (nilai pH &lt; 4,6) seperti acar, buah-buahan, konsentrat buah, sari buah dan minuman asam</td></tr>
          <tr><td className="border border-gray-300 p-2 text-center">II</td><td className="border border-gray-300 p-2">Sayuran mentah yang tidak diolah dan tidak dikemas.</td></tr>
          <tr><td className="border border-gray-300 p-2 text-center">III</td><td className="border border-gray-300 p-2">Selai, marinade, dan conserves.</td></tr>
          <tr><td className="border border-gray-300 p-2 text-center">IV</td><td className="border border-gray-300 p-2">Produk-produk konfeksionari berbasis gula</td></tr>
          <tr><td className="border border-gray-300 p-2 text-center">V</td><td className="border border-gray-300 p-2">Minyak dan lemak makan.</td></tr>
        </tbody>
      </table>

      <h2 className="text-xl font-bold text-center mb-6">DAFTAR BAKTERI PATOGEN</h2>
      <div className="flex border border-gray-300 text-sm mb-12">
        <div className="flex-1 border-r border-gray-300 p-4">
          <h3 className="font-bold text-center mb-4">HIGH SEVERITY</h3>
          <ol className="list-decimal list-inside space-y-1">
            <li>Salmonella enteriditis</li>
            <li>Eschericia coli</li>
            <li>Salmonella typhi</li>
            <li>Trichinella spiralis</li>
            <li>Brucella melitensis</li>
            <li>Vibrio cholerae 01</li>
            <li>Vibrio vulnificus</li>
            <li>Taenia solium</li>
            <li>Clostridium botulinum</li>
            <li>Shigella dysentriae</li>
            <li>Staphylococcus aureus</li>
          </ol>
        </div>
        <div className="flex-1 border-r border-gray-300 p-4">
          <h3 className="font-bold text-center mb-4">MEDIUM SEVERITY</h3>
          <ol className="list-decimal list-inside space-y-1">
            <li>Listeria monocytogenes</li>
            <li>Salmonella spp</li>
            <li>Shigella spp</li>
            <li>Camplobacter jejuni</li>
            <li>Streptococcus pyogenes</li>
            <li>Rotavirus</li>
            <li>Norwalk virus</li>
            <li>Yersinia enterocolitica</li>
          </ol>
        </div>
        <div className="flex-1 p-4">
          <h3 className="font-bold text-center mb-4">LOW SEVERITY</h3>
          <ol className="list-decimal list-inside space-y-1">
            <li>Bacillus cereus</li>
            <li>Taenia saginata</li>
            <li>Clostridium perfringens</li>
          </ol>
        </div>
      </div>

      <h2 className="text-xl font-bold text-center mb-6">MATRIKS ANALISIS BAHAYA</h2>
      <table className="w-full max-w-2xl mx-auto border-collapse border border-gray-300 text-sm mb-12 text-center">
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
            <td className="border border-gray-300 p-2 bg-red-500 text-white font-bold">H</td>
            <td className="border border-gray-300 p-2 bg-red-500 text-white font-bold">H</td>
            <td className="border border-gray-300 p-2 bg-red-500 text-white font-bold">H</td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 font-bold">Medium</td>
            <td className="border border-gray-300 p-2">M</td>
            <td className="border border-gray-300 p-2">M</td>
            <td className="border border-gray-300 p-2 bg-red-500 text-white font-bold">H</td>
          </tr>
          <tr>
            <td className="border border-gray-300 p-2 font-bold">Low</td>
            <td className="border border-gray-300 p-2">L</td>
            <td className="border border-gray-300 p-2">M</td>
            <td className="border border-gray-300 p-2 bg-red-500 text-white font-bold">H</td>
          </tr>
        </tbody>
      </table>
      <p className="text-center text-sm font-medium">Blok merah : Bahaya Signifikan</p>
    </div>
  );
}
