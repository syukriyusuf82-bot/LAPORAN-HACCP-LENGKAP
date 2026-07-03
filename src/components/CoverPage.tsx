import React from 'react';
import { ImageUpload } from './ImageUpload';
import { AutoResizingTextarea } from './AutoResizingTextarea';

interface Props {
  coverData: {
    title: string;
    subtitle: string;
    logo: string | null;
    institution: string;
    department: string;
    region: string;
    period: string;
  };
  setCoverData: (data: any) => void;
}

export function CoverPage({ coverData, setCoverData }: Props) {
  const handleChange = (field: string, value: string) => {
    setCoverData({ ...coverData, [field]: value });
  };

  return (
    <div className="min-h-[297mm] flex flex-col items-center justify-center text-center p-12 bg-white relative">
      <div className="absolute top-12 right-12 no-print">
        <input 
          type="month" 
          value={coverData.period}
          onChange={(e) => handleChange('period', e.target.value)}
          className="border border-gray-300 rounded px-3 py-1.5 text-sm"
        />
      </div>

      <div className="w-full max-w-2xl space-y-16 flex flex-col items-center">
        <div className="space-y-4 w-full">
          <AutoResizingTextarea
            value={coverData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            className="text-3xl font-bold text-center uppercase tracking-wider"
          />
          <AutoResizingTextarea
            value={coverData.subtitle}
            onChange={(e) => handleChange('subtitle', e.target.value)}
            className="text-xl font-medium text-center italic"
          />
        </div>

        <div className="w-48 h-48 print:w-40 print:h-40">
          <ImageUpload
            image={coverData.logo}
            onChange={(url) => handleChange('logo', url)}
            aspectRatio="square"
            className="rounded-full shadow-sm"
          />
        </div>

        <div className="space-y-2 w-full mt-24">
          <AutoResizingTextarea
            value={coverData.institution}
            onChange={(e) => handleChange('institution', e.target.value)}
            className="text-xl font-bold text-center uppercase"
          />
          <AutoResizingTextarea
            value={coverData.department}
            onChange={(e) => handleChange('department', e.target.value)}
            className="text-lg font-bold text-center uppercase"
          />
          <AutoResizingTextarea
            value={coverData.region}
            onChange={(e) => handleChange('region', e.target.value)}
            className="text-lg font-bold text-center uppercase"
          />
        </div>
      </div>
      
      {coverData.period && (
        <div className="absolute bottom-16 print:block hidden text-sm font-medium text-gray-500">
          Periode: {new Date(coverData.period).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
        </div>
      )}
    </div>
  );
}
