import React, { useRef, useState, useEffect, useCallback } from 'react';
import { X, Camera as CameraIcon, RefreshCcw } from 'lucide-react';

interface Props {
  onCapture: (imageSrc: string) => void;
  onClose: () => void;
}

export function CameraModal({ onCapture, onClose }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string>('');
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');

  const startCamera = useCallback(async () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode }
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err: any) {
      if (err?.name === 'NotAllowedError' || err?.message?.includes('Permission denied')) {
        setError('Akses kamera ditolak. Pastikan browser Anda memiliki izin akses kamera, atau buka aplikasi ini di tab baru (open in new tab).');
      } else {
        setError(`Tidak dapat mengakses kamera: ${err?.message || 'Error tidak diketahui'}`);
      }
      console.error(err);
    }
  }, [facingMode]);

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [startCamera]);

  const toggleCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  const capture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageSrc = canvas.toDataURL('image/jpeg', 0.95);
        onCapture(imageSrc);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-[110] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full flex flex-col overflow-hidden">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h3 className="font-bold text-lg">Ambil Foto</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>
        
        <div className="relative bg-black flex-1 min-h-[50vh] flex items-center justify-center">
          {error ? (
            <div className="text-white p-4 text-center">{error}</div>
          ) : (
            <>
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="max-h-[60vh] max-w-full object-contain"
              />
              <canvas ref={canvasRef} className="hidden" />
            </>
          )}
        </div>
        
        <div className="p-4 border-t flex justify-center gap-4 bg-gray-50">
          <button 
            onClick={toggleCamera}
            className="p-3 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-colors"
            title="Tukar Kamera Depan/Belakang"
          >
            <RefreshCcw size={24} />
          </button>
          <button 
            onClick={capture}
            disabled={!!error}
            className="p-4 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Ambil Foto"
          >
            <CameraIcon size={32} />
          </button>
        </div>
      </div>
    </div>
  );
}
