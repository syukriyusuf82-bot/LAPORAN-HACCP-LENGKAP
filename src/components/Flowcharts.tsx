import React from 'react';
import { ImageUpload } from './ImageUpload';

interface Props {
  flowcharts: { id: string; title: string; image: string | null }[];
  setFlowcharts: React.Dispatch<React.SetStateAction<any[]>>;
}

export function Flowcharts({ flowcharts, setFlowcharts }: Props) {
  const updateImage = (id: string, url: string | null) => {
    setFlowcharts(flowcharts.map(f => f.id === id ? { ...f, image: url } : f));
  };

  return (
    <div className="mt-12 page-break">
      <h2 className="text-xl font-bold text-center mb-8 uppercase">Diagram Alir Proses Produksi</h2>
      
      <div className="space-y-16">
        {flowcharts.map((chart) => (
          <div key={chart.id} className="flex flex-col items-center">
            <h3 className="text-lg font-bold mb-4 uppercase">{chart.title}</h3>
            <div className="w-full max-w-2xl border border-gray-300 p-2 min-h-[400px]">
              <ImageUpload
                image={chart.image}
                onChange={(url) => updateImage(chart.id, url)}
                className="w-full min-h-[400px]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
