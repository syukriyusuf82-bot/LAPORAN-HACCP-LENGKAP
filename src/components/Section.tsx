import React, { useState } from 'react';
import { Smartphone, Monitor } from 'lucide-react';

interface Props {
  key?: React.Key;
  children: React.ReactNode;
  defaultLandscape?: boolean;
  className?: string;
}

export function Section({ children, defaultLandscape = false, className = '' }: Props) {
  const [isLandscape, setIsLandscape] = useState(defaultLandscape);

  return (
    <div className={`page-break ${isLandscape ? 'print-landscape' : ''} ${className}`}>
      <div className="absolute top-[-14px] left-1/2 -translate-x-1/2 bg-white px-2 flex items-center gap-2 text-xs font-bold text-slate-500 border border-dashed border-slate-400 rounded no-print z-10">
        <span>✂ --- BATAS HALAMAN --- ✂</span>
        <div className="w-px h-4 bg-slate-300 mx-1"></div>
        <button 
          onClick={() => setIsLandscape(!isLandscape)}
          className="flex items-center gap-1 hover:text-blue-600 transition-colors py-1"
          title="Ubah Orientasi Kertas saat Dicetak"
        >
          {isLandscape ? <Monitor size={14} /> : <Smartphone size={14} />}
          {isLandscape ? 'Landscape' : 'Portrait'}
        </button>
      </div>
      
      {/* Content wrapper */}
      <div className={isLandscape ? 'screen-landscape' : 'w-full'}>
        {children}
      </div>
    </div>
  );
}
