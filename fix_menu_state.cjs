const fs = require('fs');
let content = fs.readFileSync('src/components/MenuIdentification.tsx', 'utf-8');

const targetStr = `  const [identifications, setIdentifications] = React.useState([defaultData]);`;

const replacement = `  const [identifications, setIdentifications] = React.useState([defaultData]);
  const [isGenerating, setIsGenerating] = React.useState<{ [key: number]: boolean }>({});

  const generateAI = async (index: number) => {
    const item = identifications[index];
    if (!item.name && (!item.images[0] && !item.images[1])) {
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
  };`;

content = content.replace(targetStr, replacement);
fs.writeFileSync('src/components/MenuIdentification.tsx', content);
