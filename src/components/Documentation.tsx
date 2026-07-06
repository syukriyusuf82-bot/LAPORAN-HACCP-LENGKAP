import React from 'react';
import { Section } from "./Section";
import { ImageUpload } from './ImageUpload';
import { AutoResizingTextarea } from './AutoResizingTextarea';

interface Props {
  documentationImages: string[];
  setDocumentationImages: React.Dispatch<React.SetStateAction<string[]>>;
}

export function Documentation({ documentationImages, setDocumentationImages }: Props) {
  const updateImage = (index: number, url: string | null) => {
    const newImages = [...documentationImages];
    newImages[index] = url || '';
    setDocumentationImages(newImages);
  };

  const removeImageBox = (index: number) => {
    const newImages = documentationImages.filter((_, i) => i !== index);
    setDocumentationImages(newImages);
  };

  const addImage = () => {
    setDocumentationImages([...documentationImages, '']);
  };

  return (
    <Section>
      <h2 className="text-xl font-bold text-center mb-12 toc-anchor" data-toc-title="DOKUMENTASI">DOKUMENTASI</h2>
      
      <div className="grid grid-cols-2 gap-8 max-w-4xl mx-auto">
        {documentationImages.map((img, i) => (
          <div key={i} className={`flex flex-col relative group ${!img ? 'print:hidden' : ''}`}>
            <div className={`h-64 p-2 relative ${img ? 'border-none' : 'border border-gray-300'}`}>
              <ImageUpload
                image={img || null}
                onChange={(url) => updateImage(i, url)}
                className="w-full h-full object-cover"
                aspectRatio="video"
              />
              <button
                onClick={() => removeImageBox(i)}
                className="absolute -top-3 -right-3 bg-red-100 text-red-600 rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity no-print hover:bg-red-200 shadow-sm"
                title="Hapus kotak foto"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
              </button>
            </div>
            <div className="mt-2 text-center text-sm font-medium">
               Foto {i + 1}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center no-print">
        <button 
          onClick={addImage}
          className="px-4 py-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors"
        >
          + Tambah Kotak Foto
        </button>
      </div>
    </Section>
  );
}
