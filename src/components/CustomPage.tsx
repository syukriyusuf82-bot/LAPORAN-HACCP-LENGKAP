import React from 'react';
import { Section } from './Section';
import { AutoResizingTextarea } from './AutoResizingTextarea';

interface Props {
  data: { title: string; content: string };
  onChange: (data: { title: string; content: string }) => void;
}

export function CustomPage({ data, onChange }: Props) {
  return (
    <Section>
      <div className="mb-4">
        <input 
          type="text" 
          value={data?.title || ''}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
          className="w-full text-center font-bold text-lg p-2 border-b-2 border-transparent hover:border-gray-200 focus:border-blue-500 focus:outline-none bg-transparent transition-colors toc-anchor"
          placeholder="JUDUL HALAMAN"
          data-toc-title={data?.title || "HALAMAN KUSTOM"}
        />
      </div>
      
      <AutoResizingTextarea 
        value={data?.content || ''}
        onChange={(e) => onChange({ ...data, content: e.target.value })}
        className="w-full min-h-[300px] border border-gray-200 hover:border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 p-4 rounded text-sm print:border-none print:p-0"
        placeholder="Ketik isi halaman di sini..."
      />
    </Section>
  );
}
