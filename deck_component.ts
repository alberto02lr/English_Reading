import React from 'react';
import { Flashcard } from '../types/flashcard';

interface DeckProps {
  cards: Flashcard[];
  onReset: () => void;
  onClear: () => void;
}

export const Deck: React.FC<DeckProps> = ({ cards, onReset, onClear }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-neutral-900">Mazo de Vocabulario Cargado ({cards.length})</h2>
          <p className="text-xs text-neutral-400">Todos los datos se guardan de manera segura en tu navegador local.</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={onReset}
            className="text-xs font-semibold text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            Restaurar datos iniciales
          </button>
          <span className="text-neutral-200">|</span>
          <button
            onClick={onClear}
            className="text-xs font-semibold text-rose-500 hover:text-rose-700 transition-colors"
          >
            Borrar mazo
          </button>
        </div>
      </div>

      <div className="grid gap-3 max-h-[60vh] overflow-y-auto pr-1">
        {cards.length === 0 ? (
          <div className="text-center p-8 bg-white rounded-2xl border border-neutral-100 text-neutral-400 text-sm">
            No hay tarjetas que mostrar. Sube un archivo Excel o CSV para rellenar tu mazo.
          </div>
        ) : (
          cards.map((card) => (
            <div key={card.id} className="bg-white p-5 rounded-2xl border border-neutral-100 shadow-sm flex justify-between items-center hover:border-neutral-200 transition-all">
              <div className="space-y-1 pr-4">
                <h3 className="font-bold text-neutral-900 flex items-center gap-2 flex-wrap">
                  {card.vocabulary}
                  <span className="text-[9px] font-bold px-1.5 py-0.5 bg-neutral-100 rounded text-neutral-500 uppercase tracking-wider">{card.type}</span>
                </h3>
                <p className="text-xs text-neutral-500 italic">
                  {card.book} <span className="text-neutral-300">•</span> {card.author}
                </p>
                {card.reviewCount > 0 && (
                  <p className="text-[10px] text-neutral-400">
                    Repasos: <span className="font-semibold text-neutral-600">{card.reviewCount}</span> 
                    {card.lastReviewed && ` • Visto por última vez: ${new Date(card.lastReviewed).toLocaleDateString()}`}
                  </p>
                )}
              </div>
              <div className="flex-shrink-0 flex items-center gap-3">
                <span className={`text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full uppercase ${
                  card.learned ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
                }`}>
                  {card.learned ? 'Aprendido' : 'Estudiando'}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};