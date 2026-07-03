import React from 'react';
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

  const addImage = () => {
    setDocumentationImages([...documentationImages, '']);
  };

  return (
    <div className="mt-12 page-break">
      <h2 className="text-xl font-bold text-center mb-12">DOKUMENTASI</h2>
      
      <div className="grid grid-cols-2 gap-8 max-w-4xl mx-auto">
        {documentationImages.map((img, i) => (
          <div key={i} className="flex flex-col">
            <div className="h-64 border border-gray-300 p-2">
              <ImageUpload
                image={img || null}
                onChange={(url) => updateImage(i, url)}
                className="w-full h-full object-cover"
                aspectRatio="video"
              />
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
    </div>
  );
}
