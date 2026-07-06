const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');

const newEndpoint = `
app.post('/api/generate-hazard-group', async (req, res) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const { step, material, categories } = req.body;
    
    if (!step && !material) {
      return res.status(400).json({ error: 'Step or material is required' });
    }

    const inputDesc = [step ? \`Tahap Proses "\${step}"\` : '', material ? \`Bahan yang diidentifikasi "\${material}"\` : ''].filter(Boolean).join(' dan ');
    
    const prompt = \`Berdasarkan \${inputDesc}, buatlah analisis bahaya dan CCP (Critical Control Point) untuk keperluan HACCP.
PENTING: Lakukan analisis untuk setiap kategori berikut: \${categories.join(', ')}. Jika tidak ada bahaya yang teridentifikasi atau data tidak relevan untuk suatu kategori, harap isi dengan tanda "-" (minus) pada semua field terkait bahaya untuk kategori tersebut.
Berikan respons dalam bentuk JSON Array (tanpa format markdown), di mana setiap elemen adalah object dengan key berikut:
- step: string (Tahap Proses yang relevan, disimpulkan atau disalin dari input)
- category: string (sesuai dengan kategori yang dianalisis, yaitu salah satu dari: \${categories.join(', ')})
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
\`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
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
`;

content = content.replace("app.post('/api/generate-hazard'", newEndpoint + "\napp.post('/api/generate-hazard'");
fs.writeFileSync('server.ts', content);
