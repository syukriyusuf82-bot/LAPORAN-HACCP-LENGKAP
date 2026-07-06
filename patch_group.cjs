const fs = require('fs');
let content = fs.readFileSync('src/components/HazardTable.tsx', 'utf-8');

const oldGen = `  const generateGroupHazardAnalysis = async (tableId: string, groupRows: any[], step: string, material: string) => {
    if ((!step || step.trim() === '') && (!material || material.trim() === '')) {
      alert('Silakan isi "Tahap Proses" atau "Bahan yang diidentifikasi" terlebih dahulu.');
      return;
    }
    
    // Set generating for all rows in the group
    const newGeneratingState = { ...isGenerating };
    groupRows.forEach(r => newGeneratingState[r.id] = true);
    setIsGenerating(newGeneratingState);
    
    try {
      const successfulUpdates = new Map();
      
      for (const row of groupRows) {
        try {
          const res = await fetch('/api/generate-hazard', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ step, material, category: row.category })
          });
          
          if (!res.ok) {
            const errorData = await res.json().catch(() => ({}));
            if (res.status === 429) {
              console.warn('Rate limit exceeded. Waiting before continuing...');
              await new Promise(resolve => setTimeout(resolve, 3000));
              throw new Error('Rate limit exceeded');
            }
            throw new Error('Failed to generate for ' + row.category);
          }
          
          const data = await res.json();
          successfulUpdates.set(row.id, data);
          
          // Delay between requests to avoid hitting rate limits
          await new Promise(resolve => setTimeout(resolve, 2000));
        } catch (err) {
          console.error(err);
        }
      }
      
      setHazardTables(hazardTables.map(t => {
        if (t.id === tableId) {
          return {
            ...t,
            rows: t.rows.map(r => {
              if (successfulUpdates.has(r.id)) {
                const data = successfulUpdates.get(r.id);
                return {
                  ...r,
                  step: r.step,
                  material: r.material,
                  category: r.category,
                  hazard: data.hazard || '-',
                  cause: data.cause || '-',
                  probability: data.probability || '-',
                  severity: data.severity || '-',
                  significance: data.significance || '-',
                  p1: data.p1 || '-',
                  p2: data.p2 || '-',
                  p3: data.p3 || '-',
                  p4: data.p4 || '-',
                  result: data.result || '-',
                  action: data.action || '-'
                };
              }
              return r;
            })
          };
        }
        return t;
      }));
    } finally {
      // Clear generating state
      const clearedState = { ...isGenerating };
      groupRows.forEach(r => clearedState[r.id] = false);
      setIsGenerating(clearedState);
    }
  };`;

const newGen = `  const generateGroupHazardAnalysis = async (tableId: string, groupRows: any[], step: string, material: string) => {
    if ((!step || step.trim() === '') && (!material || material.trim() === '')) {
      alert('Silakan isi "Tahap Proses" atau "Bahan yang diidentifikasi" terlebih dahulu.');
      return;
    }
    
    // Set generating for all rows in the group
    const newGeneratingState = { ...isGenerating };
    groupRows.forEach(r => newGeneratingState[r.id] = true);
    setIsGenerating(newGeneratingState);
    
    try {
      const categories = groupRows.map(r => r.category).filter(Boolean);
      
      const res = await fetch('/api/generate-hazard-group', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ step, material, categories })
      });
      
      if (!res.ok) {
        throw new Error('Failed to generate for group');
      }
      
      const responseData = await res.json();
      const resultsArray = Array.isArray(responseData) ? responseData : [responseData];
      
      const successfulUpdates = new Map();
      
      // Match results to rows by category
      for (const row of groupRows) {
        const rowCategory = row.category?.toLowerCase() || '';
        const matchingResult = resultsArray.find((r: any) => 
          r.category && r.category.toLowerCase() === rowCategory
        );
        
        if (matchingResult) {
          successfulUpdates.set(row.id, matchingResult);
        }
      }
      
      setHazardTables(hazardTables.map(t => {
        if (t.id === tableId) {
          return {
            ...t,
            rows: t.rows.map(r => {
              if (successfulUpdates.has(r.id)) {
                const data = successfulUpdates.get(r.id);
                return {
                  ...r,
                  step: r.step,
                  material: r.material,
                  category: r.category,
                  hazard: data.hazard || '-',
                  cause: data.cause || '-',
                  probability: data.probability || '-',
                  severity: data.severity || '-',
                  significance: data.significance || '-',
                  p1: data.p1 || '-',
                  p2: data.p2 || '-',
                  p3: data.p3 || '-',
                  p4: data.p4 || '-',
                  result: data.result || '-',
                  action: data.action || '-'
                };
              }
              return r;
            })
          };
        }
        return t;
      }));
    } catch (error) {
      console.error(error);
      alert("Gagal melakukan generate analisa bahaya grup. Mohon tunggu beberapa saat jika limit tercapai.");
    } finally {
      // Clear generating state
      const clearedState = { ...isGenerating };
      groupRows.forEach(r => clearedState[r.id] = false);
      setIsGenerating(clearedState);
    }
  };`;

content = content.replace(oldGen, newGen);
fs.writeFileSync('src/components/HazardTable.tsx', content);
