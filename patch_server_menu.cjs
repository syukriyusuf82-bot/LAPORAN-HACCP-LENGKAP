const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');

const newEndpoint = `
app.post('/api/generate-menu-product', async (req, res) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const { name, images } = req.body;
    
    let parts = [];
    if (images && images.length > 0) {
      images.forEach(img => {
        if (img) {
          const base64Data = img.split(',')[1] || img;
          parts.push({
            inlineData: {
              data: base64Data,
              mimeType: 'image/jpeg'
            }
          });
        }
      });
    }
    
    parts.push({
      text: \`Berdasarkan nama produk/menu "\${name}" \${images && images.length > 0 ? 'dan gambar yang diberikan' : ''}, buatlah detail identifikasi HACCP menu makanan dalam bahasa Indonesia.
Jika nama produk kosong, gunakan gambar (jika ada) untuk mengidentifikasi menu makanan.
Berikan respons HANYA berupa raw JSON object (tanpa markdown block) dengan key berikut:
- brand: string (e.g. '-' jika tidak ada brand khusus)
- desc: string (Deskripsi umum produk masakan)
- composition: string (Komposisi bahan baku utama dan bahan tambahan)
- characteristics: string (Karakteristik produk: Fisik, Kimia, Biologi)
- packaging: string (Metode pengemasan/penyajian, misal: 'Disajikan dalam piring tertutup')
- process: string (Proses pengolahan singkat, misal: 'Pencucian, pemotongan, penggorengan')
- shelfLife: string (Umur simpan, misal: '1 hari pada suhu ruang')
- storage: string (Kondisi penyimpanan, misal: 'Suhu ruang atau pendingin')
- distribution: string (Distribusi, misal: 'Langsung disajikan ke konsumen')
- sales: string (Penjualan, misal: 'Dine-in / Take away')
- target: string (Target konsumen, misal: 'Masyarakat umum')
- usage: string (Cara penggunaan / Saran penyajian, misal: 'Langsung dikonsumsi selagi hangat')
Return raw JSON.\`
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: [
        {
          role: 'user',
          parts
        }
      ],
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) {
      return res.status(500).json({ error: 'Failed to generate content' });
    }
    
    res.json(JSON.parse(text));
  } catch (error) {
    console.error('Error generating menu product details:', error);
    res.status(500).json({ error: 'Failed to generate menu product details' });
  }
});
`;

content = content.replace("app.post('/api/generate-hazard'", newEndpoint + "\napp.post('/api/generate-hazard'");
fs.writeFileSync('server.ts', content);
