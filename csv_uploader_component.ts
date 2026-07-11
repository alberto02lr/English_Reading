import React, { useState } from 'react';
import { parseVocabularyData } from '../services/csv';
import { Flashcard } from '../types/flashcard';

interface CSVUploaderProps {
  onDataLoaded: (data: Flashcard[]) => void;
  onError: (message: string) => void;
}

export const CSVUploader: React.FC<CSVUploaderProps> = ({ onDataLoaded, onError }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    parseVocabularyData(file, onDataLoaded, onError);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div 
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) handleFile(file);
      }}
      className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
        isDragging ? 'border-neutral-900 bg-neutral-50' : 'border-neutral-200 hover:border-neutral-300'
      }`}
    >
      <div className="max-w-sm mx-auto flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center mb-3">
          <svg className="w-5 h-5 text-neutral-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
          </svg>
        </div>
        <h3 className="text-sm font-semibold text-neutral-800">Carga tu mazo de Excel o CSV</h3>
        <p className="text-xs text-neutral-400 mt-1 mb-4">
          Arrastra tu archivo <strong>highlights.csv</strong> o excel aquí para comenzar a practicar.
        </p>
        
        <label className="cursor-pointer bg-neutral-900 text-white hover:bg-neutral-800 text-xs font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all inline-flex items-center gap-1.5">
          Seleccionar Archivo
          <input
            type="file"
            accept=".csv, .xlsx, .xls"
            className="hidden"
            onChange={handleChange}
          />
        </label>
      </div>
    </div>
  );
};