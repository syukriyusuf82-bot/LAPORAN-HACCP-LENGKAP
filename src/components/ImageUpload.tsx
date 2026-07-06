import React, { useRef, useState } from 'react';
import { ImagePlus, Camera, Trash2 } from 'lucide-react';
import { CropModal } from './CropModal';
import { CameraModal } from './CameraModal';

interface Props {
  image: string | null;
  onChange: (image: string | null) => void;
  className?: string;
  aspectRatio?: 'square' | 'video' | 'auto';
}

export function ImageUpload({ image, onChange, className = '', aspectRatio = 'auto' }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [tempImage, setTempImage] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setTempImage(url);
    }
    // reset input so the same file can be uploaded again if needed
    if (e.target) {
      e.target.value = '';
    }
  };

  const aspectClass = 
    aspectRatio === 'square' ? 'aspect-square' : 
    aspectRatio === 'video' ? 'aspect-video' : '';

  return (
    <>
      {tempImage && (
        <CropModal 
          imageUrl={tempImage} 
          onComplete={(croppedUrl) => {
            onChange(croppedUrl);
            setTempImage(null);
          }} 
          onCancel={() => setTempImage(null)} 
        />
      )}

      {showCamera && (
        <CameraModal
          onCapture={(img) => {
            setTempImage(img);
            setShowCamera(false);
          }}
          onClose={() => setShowCamera(false)}
        />
      )}
      
      {image ? (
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
      ) : (
        <div className={`border-2 border-dashed border-gray-300 rounded hover:bg-gray-50 transition-colors flex flex-col items-center justify-center p-4 text-gray-500 no-print ${aspectClass} ${className}`}>
          <div className="flex gap-4">
            <button
              onClick={() => inputRef.current?.click()}
              className="flex flex-col items-center p-2 hover:text-blue-600 transition-colors"
              title="Upload dari Galeri"
            >
              <ImagePlus size={24} className="mb-2" />
              <span className="text-xs text-center font-medium">Galeri</span>
            </button>
            <button
              onClick={() => setShowCamera(true)}
              className="flex flex-col items-center p-2 hover:text-blue-600 transition-colors"
              title="Ambil Foto"
            >
              <Camera size={24} className="mb-2" />
              <span className="text-xs text-center font-medium">Kamera</span>
            </button>
          </div>
          
          <input
            type="file"
            ref={inputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
        </div>
      )}
    </>
  );
}
