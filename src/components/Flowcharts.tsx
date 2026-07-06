import React from 'react';
import { Section } from "./Section";
import { ImageUpload } from './ImageUpload';
import { FlowchartItem } from '../types';
import { AutoResizingTextarea } from './AutoResizingTextarea';
import { Plus, Trash2 } from 'lucide-react';

interface Props {
  flowcharts: FlowchartItem[];
  setFlowcharts: React.Dispatch<React.SetStateAction<FlowchartItem[]>>;
}

export function Flowcharts({ flowcharts, setFlowcharts }: Props) {
  const updateTitle = (id: string, title: string) => {
    setFlowcharts(flowcharts.map(f => f.id === id ? { ...f, title } : f));
  };

  const updateImage = (flowchartId: string, imageIndex: number, url: string | null) => {
    setFlowcharts(flowcharts.map(f => {
      if (f.id === flowchartId) {
        const newImages = [...f.images];
        newImages[imageIndex] = url;
        return { ...f, images: newImages };
      }
      return f;
    }));
  };

  const addImageToFlowchart = (id: string) => {
    setFlowcharts(flowcharts.map(f => f.id === id ? { ...f, images: [...f.images, null] } : f));
  };

  const removeImageFromFlowchart = (flowchartId: string, imageIndex: number) => {
    setFlowcharts(flowcharts.map(f => {
      if (f.id === flowchartId) {
        const newImages = [...f.images];
        newImages.splice(imageIndex, 1);
        return { ...f, images: newImages };
      }
      return f;
    }));
  };

  const addFlowchart = () => {
    setFlowcharts([...flowcharts, { id: Date.now().toString(), title: 'DIAGRAM ALIR BARU', images: [null] }]);
  };

  const removeFlowchart = (id: string) => {
    setFlowcharts(flowcharts.filter(f => f.id !== id));
  };

  const getAlphabetLetter = (index: number) => {
    return String.fromCharCode(65 + index);
  };

  return (
    <Section>
      <div className="flex justify-between items-center mb-8 no-print">
        <h2 className="text-xl font-bold uppercase section-title">Diagram Alir Proses Produksi</h2>
        <button onClick={addFlowchart} className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded text-sm font-medium hover:bg-indigo-100 transition-colors">
          <Plus size={16} /> Tambah Diagram
        </button>
      </div>

      <div className="print:block hidden mb-8">
        <h2 className="text-xl font-bold text-center uppercase section-title">Diagram Alir Proses Produksi</h2>
      </div>
      
      <div className="space-y-16">
        {flowcharts.map((chart, cIndex) => (
          <div key={chart.id} className="flex flex-col group relative">
            <div className="flex justify-between items-start mb-4">
              <div className="flex flex-1 items-start gap-4 text-lg font-bold toc-anchor" data-toc-title={`${getAlphabetLetter(cIndex)}. ${chart.title || "NAMA DIAGRAM"}`}>
                <span className="w-6 shrink-0">{getAlphabetLetter(cIndex)}.</span>
                <AutoResizingTextarea
                  value={chart.title}
                  onChange={(e) => updateTitle(chart.id, e.target.value)}
                  className="font-bold uppercase flex-1 outline-none border-b border-transparent hover:border-gray-300 focus:border-blue-400 print:border-none"
                  placeholder="NAMA DIAGRAM"
                />
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity no-print">
                <button onClick={() => addImageToFlowchart(chart.id)} className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100" title="Tambah Gambar Lanjutan">
                  <Plus size={16} />
                </button>
                <button onClick={() => removeFlowchart(chart.id)} className="p-1.5 bg-red-50 text-red-600 rounded hover:bg-red-100" title="Hapus Diagram Ini">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              {chart.images.map((imgUrl, imgIndex) => (
                <div key={imgIndex} className="relative w-full flex flex-col items-center group/img">
                  <div className="w-full max-w-3xl border border-gray-300 p-2 min-h-[400px]">
                    <ImageUpload
                      image={imgUrl}
                      onChange={(url) => updateImage(chart.id, imgIndex, url)}
                      className="w-full min-h-[400px] object-contain"
                    />
                  </div>
                  {chart.images.length > 1 && (
                    <button 
                      onClick={() => removeImageFromFlowchart(chart.id, imgIndex)}
                      className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover/img:opacity-100 transition-opacity shadow-md no-print"
                      title="Hapus gambar ini"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
        {flowcharts.length === 0 && (
          <div className="text-center italic text-gray-500 py-8 no-print">Tidak ada diagram alir. Tambahkan melalui tombol di atas.</div>
        )}
      </div>
    </Section>
  );
}
