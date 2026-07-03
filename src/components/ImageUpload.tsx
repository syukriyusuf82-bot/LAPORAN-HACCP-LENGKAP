import React, { useRef } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';

interface Props {
  image: string | null;
  onChange: (image: string | null) => void;
  className?: string;
  aspectRatio?: 'square' | 'video' | 'auto';
}

export function ImageUpload({ image, onChange, className = '', aspectRatio = 'auto' }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onChange(url);
    }
  };

  const aspectClass = 
    aspectRatio === 'square' ? 'aspect-square' : 
    aspectRatio === 'video' ? 'aspect-video' : '';

  if (image) {
    return (
      <div className={`relative group border border-gray-200 rounded flex items-center justify-center bg-gray-50 overflow-hidden ${aspectClass} ${className}`}>
        <img src={image} alt="Uploaded preview" className="max-w-full max-h-full object-contain" />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center no-print">
          <button
            onClick={() => onChange(null)}
            className="p-2 bg-white rounded-full text-red-600 hover:bg-red-50 shadow-sm"
            title="Hapus foto"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`border-2 border-dashed border-gray-300 rounded hover:bg-gray-50 hover:border-blue-400 transition-colors cursor-pointer flex flex-col items-center justify-center p-4 text-gray-500 no-print ${aspectClass} ${className}`}
      onClick={() => inputRef.current?.click()}
    >
      <ImagePlus size={24} className="mb-2 text-gray-400" />
      <span className="text-xs text-center font-medium">Klik untuk upload foto</span>
      <input
        type="file"
        ref={inputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
    </div>
  );
}
