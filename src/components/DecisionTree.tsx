import React from 'react';
import { Section } from "./Section";
import { ImageUpload } from './ImageUpload';

export function DecisionTree() {
  const [image, setImage] = React.useState<string | null>(null);

  return (
    <Section>
      <h2 className="text-xl font-bold text-center mb-8 uppercase toc-anchor" data-toc-title="DECISION TREE TO INDENTIFY CCPs (CAC)">Decision Tree To Identify CCPs (CAC)</h2>
      
      <div className="flex flex-col items-center">
        <div className="w-full max-w-3xl border border-gray-300 p-2 min-h-[600px] flex items-center justify-center">
          <ImageUpload
            image={image}
            onChange={(url) => setImage(url)}
            className="w-full h-full"
          />
        </div>
        <p className="mt-4 text-sm text-gray-500 italic text-center no-print">Upload gambar Decision Tree di sini</p>
      </div>
    </Section>
  );
}
