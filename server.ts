import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import * as dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

app.post('/api/generate-product', async (req, res) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const { productName, imageBase64 } = req.body;
    
    let parts = [];
    if (imageBase64) {
       const base64Data = imageBase64.split(',')[1] || imageBase64;
       parts.push({
         inlineData: {
           data: base64Data,
           mimeType: 'image/jpeg' // or derive from input
         }
       });
    }
    
    parts.push({
      text: `Based on the product name "${productName}" ${imageBase64 ? 'and the provided image' : ''}, please generate the following product details for a HACCP report context in Indonesian. Return ONLY a raw JSON object (without markdown blocks) with these exact keys:
- unit: string (e.g. 'Kg (50 kg)', 'Liter', 'Kemasan 1 kg', dll)
- brand: string (e.g. 'Bebas Tapis', 'Indofood', atau '-' jika tidak ada)
- generalDesc: string (deskripsi singkat tentang produk ini)
- composition: string (komposisi, misalnya 'Beras 100%')
- characteristics: string (a. Fisik, b. Kimia, c. Biologi jika relevan, gunakan bullet points/newlines)
- packagingMethod: string (contoh: 'Menggunakan karung plastik food grade yang tertutup rapat')
- labeling: string (contoh: 'a. Berat bersih : 50 kg')
- shelfLife: string (contoh: '6-12 bulan setelah tanggal produksi')
- storageCondition: string (contoh: 'Disimpan di gudang kering, terlindung dari paparan sinar matahari langsung')
- targetConsumer: string (contoh: 'Umum')
- usageInstructions: string (contoh: 'a. Dicuci bersih sebelum dimasak\\nb. Dimasak dengan air hingga matang')

Return raw JSON.`
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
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
    console.error('Error generating product details:', error);
    res.status(500).json({ error: 'Failed to generate product details' });
  }
});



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
      text: `Berdasarkan nama produk/menu "${name}" ${images && images.length > 0 ? 'dan gambar yang diberikan' : ''}, buatlah detail identifikasi HACCP menu makanan dalam bahasa Indonesia.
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
Return raw JSON.`
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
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


app.post('/api/generate-hazard-group', async (req, res) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const { step, material, categories } = req.body;
    
    if (!step && !material) {
      return res.status(400).json({ error: 'Step or material is required' });
    }

    const inputDesc = [step ? `Tahap Proses "${step}"` : '', material ? `Bahan yang diidentifikasi "${material}"` : ''].filter(Boolean).join(' dan ');
    
    const prompt = `Berdasarkan ${inputDesc}, buatlah analisis bahaya dan CCP (Critical Control Point) untuk keperluan HACCP.
PENTING: Lakukan analisis untuk setiap kategori berikut: ${categories.join(', ')}. Jika tidak ada bahaya yang teridentifikasi atau data tidak relevan untuk suatu kategori, harap isi dengan tanda "-" (minus) pada semua field terkait bahaya untuk kategori tersebut.
Berikan respons dalam bentuk JSON Array (tanpa format markdown), di mana setiap elemen adalah object dengan key berikut:
- step: string (Tahap Proses yang relevan, disimpulkan atau disalin dari input)
- category: string (sesuai dengan kategori yang dianalisis, yaitu salah satu dari: ${categories.join(', ')})
- hazard: string (Identifikasi bahaya, contoh: 'Bakteri patogen, kerikil, pestisida')
- cause: string (Analisa Penyebab / Sumber bahaya)
- probability: string (L/M/H - Low/Medium/High)
- severity: string (L/M/H - Low/Medium/High)
- significance: string (Signifikansi bahaya, contoh: 'Signifikan' atau 'Bukan Signifikan')
- p1: string (Y/T - Ya/Tidak)
- p2: string (Y/T - Ya/Tidak)
- p3: string (Y/T atau '-' - Ya/Tidak)
- p4: string (Y/T atau '-' - Ya/Tidak)
- result: string (CCP / Bukan CCP)
- action: string (Tindakan pengendalian)

Contoh format JSON yang diharapkan:
[
  { "step": "...", "category": "Biologi", "hazard": "...", ... },
  { "step": "...", "category": "Kimia", "hazard": "...", ... }
]
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) {
      return res.status(500).json({ error: 'Failed to generate content' });
    }
    
    const result = JSON.parse(text);
    // Ensure it's an array
    if (!Array.isArray(result)) {
       return res.json([result]);
    }
    res.json(result);
  } catch (error) {
    console.error('Error generating hazard group:', error);
    res.status(500).json({ error: 'Failed to generate hazard group' });
  }
});

app.post('/api/generate-hazard', async (req, res) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const { step, material, category } = req.body;
    
    if (!step && !material) {
      return res.status(400).json({ error: 'Step or material is required' });
    }

    let inputDesc = [step ? `Tahap Proses "${step}"` : '', material ? `Bahan yang diidentifikasi "${material}"` : ''].filter(Boolean).join(' dan ');
    if (category) {
      inputDesc += ` dengan fokus pada kategori bahaya "${category}"`;
    }

    const prompt = `Berdasarkan ${inputDesc}, buatlah analisis bahaya dan CCP (Critical Control Point) untuk keperluan HACCP.
PENTING: Jika tidak ada bahaya yang teridentifikasi atau data tidak relevan untuk kategori tersebut, harap isi dengan tanda "-" (minus) pada semua field terkait bahaya.
Berikan respons dalam bentuk JSON (tanpa format markdown) dengan key berikut:
- step: string (Tahap Proses yang relevan, disimpulkan atau disalin dari input)
- category: string (pastikan sesuai dengan ${category || 'yang relevan'})
- hazard: string (Identifikasi bahaya, contoh: 'Bakteri patogen, kerikil, pestisida')
- cause: string (Analisa Penyebab / Sumber bahaya)
- probability: string (L/M/H - Low/Medium/High)
- severity: string (L/M/H - Low/Medium/High)
- significance: string (Signifikansi bahaya, contoh: 'Signifikan' atau 'Bukan Signifikan')
- p1: string (Y/T - Ya/Tidak)
- p2: string (Y/T - Ya/Tidak)
- p3: string (Y/T atau '-' - Ya/Tidak)
- p4: string (Y/T atau '-' - Ya/Tidak)
- result: string (CCP / Bukan CCP)
- action: string (Tindakan pengendalian)`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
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
    console.error('Error generating hazard analysis:', error);
    res.status(500).json({ error: 'Failed to generate hazard analysis' });
  }
});


app.post('/api/generate-ccp-plan', async (req, res) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const { step, hazard } = req.body;
    
    if (!step && !hazard) {
      return res.status(400).json({ error: 'Step or hazard is required' });
    }

    const prompt = `Berdasarkan tahapan proses "${step}" dan potensi bahaya "${hazard}", buatlah rencana HACCP (CCP Plan).
Berikan respons dalam bentuk JSON (tanpa format markdown) dengan key berikut:
- control: string (Tindakan Pengendalian)
- criticalLimit: string (Batas Kritis / Critical Limit)
- monitoring: string (Prosedur Pemantauan: What, How, Where, Who, When)
- correction: string (Tindakan Koreksi)
- verification: string (Prosedur Verifikasi)
- documentation: string (Dokumentasi & Record)`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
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
    console.error('Error generating CCP plan:', error);
    res.status(500).json({ error: 'Failed to generate CCP plan' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
