import React, { useState, useRef } from 'react';
import ReactCrop, { type Crop, type PixelCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import { X, Check } from 'lucide-react';

interface Props {
  imageUrl: string;
  onComplete: (croppedImageUrl: string) => void;
  onCancel: () => void;
}

export function CropModal({ imageUrl, onComplete, onCancel }: Props) {
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const imgRef = useRef<HTMLImageElement>(null);

  const handleSave = () => {
    if (!completedCrop || !imgRef.current) {
      onComplete(imageUrl);
      return;
    }

    const image = imgRef.current;
    const canvas = document.createElement('canvas');
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    
    canvas.width = completedCrop.width;
    canvas.height = completedCrop.height;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(
      image,
      completedCrop.x * scaleX,
      completedCrop.y * scaleY,
      completedCrop.width * scaleX,
      completedCrop.height * scaleY,
      0,
      0,
      completedCrop.width,
      completedCrop.height
    );

    const base64Image = canvas.toDataURL('image/jpeg', 0.95);
    onComplete(base64Image);
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] flex flex-col">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="font-bold text-lg">Sesuaikan Posisi / Potong Gambar</h3>
          <button onClick={onCancel} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-4 overflow-auto flex-1 flex justify-center items-center bg-gray-50">
          <ReactCrop
            crop={crop}
            onChange={(_, percentCrop) => setCrop(percentCrop)}
            onComplete={(c) => setCompletedCrop(c)}
          >
            <img 
              ref={imgRef}
              src={imageUrl} 
              alt="Crop" 
              className="max-h-[60vh] object-contain"
            />
          </ReactCrop>
        </div>
        
        <div className="p-4 border-t flex justify-end gap-2 bg-gray-50">
          <button 
            onClick={onCancel}
            className="px-4 py-2 text-gray-600 font-medium rounded hover:bg-gray-200"
          >
            Batal
          </button>
          <button 
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 flex items-center gap-2"
          >
            <Check size={18} /> Simpan Potongan
          </button>
        </div>
      </div>
    </div>
  );
}
