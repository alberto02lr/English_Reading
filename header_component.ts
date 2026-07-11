import React from 'react';

interface HeaderProps {
  viewMode: 'study' | 'deck';
  setViewMode: (mode: 'study' | 'deck') => void;
  cardsCount: number;
}

export const Header: React.FC<HeaderProps> = ({ viewMode, setViewMode, cardsCount }) => {
  return (
    <header className="border-b border-neutral-100 bg-white/90 backdrop-blur-md sticky top-0 z-40 py-4 px-6">
      <div className="max-w-3xl mx-auto flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-900 flex items-center gap-2">
            <span className="p-1 bg-neutral-900 text-white rounded-md text-xs">📖</span>
            English Reading
          </h1>
          <p className="text-xs text-neutral-400 font-medium">Memorizador de Vocabulario (v0.1)</p>
        </div>
        <div className="flex bg-neutral-100 p-1 rounded-lg text-xs font-medium">
          <button 
            onClick={() => setViewMode('study')}
            className={`px-3 py-1.5 rounded-md transition-all ${viewMode === 'study' ? 'bg-white text-neutral-950 shadow-sm' : 'text-neutral-500 hover:text-neutral-950'}`}
          >
            Estudiar
          </button>
          <button 
            onClick={() => setViewMode('deck')}
            className={`px-3 py-1.5 rounded-md transition-all ${viewMode === 'deck' ? 'bg-white text-neutral-950 shadow-sm' : 'text-neutral-500 hover:text-neutral-950'}`}
          >
            Mazo ({cardsCount})
          </button>
        </div>
      </div>
    </header>
  );
};