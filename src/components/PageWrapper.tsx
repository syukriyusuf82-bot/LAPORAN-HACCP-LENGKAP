import React from 'react';
import { ArrowUp, ArrowDown, Trash2 } from 'lucide-react';

interface Props {
  children: React.ReactNode;
  key?: React.Key;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onRemove?: () => void;
  isFirst?: boolean;
  isLast?: boolean;
}

export function PageWrapper({ children, onMoveUp, onMoveDown, onRemove, isFirst, isLast }: Props) {
  return (
    <div className="relative group">
      <div className="absolute -right-4 -top-4 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity no-print z-50 bg-white shadow-md rounded border border-gray-200 p-1">
        {onMoveUp && (
          <button 
            onClick={onMoveUp}
            disabled={isFirst}
            className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded disabled:opacity-30"
            title="Pindah ke Atas"
          >
            <ArrowUp size={16} />
          </button>
        )}
        {onMoveDown && (
          <button 
            onClick={onMoveDown}
            disabled={isLast}
            className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded disabled:opacity-30"
            title="Pindah ke Bawah"
          >
            <ArrowDown size={16} />
          </button>
        )}
        {onRemove && (
          <button 
            onClick={onRemove}
            className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded"
            title="Hapus Halaman"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>
      {children}
    </div>
  );
}
