import React, { useState, useEffect } from 'react';
import { Flashcard } from '../types/flashcard';

interface FlashcardProps {
  card: Flashcard;
  onReview: (knewIt: boolean) => void;
}

export const FlashcardComponent: React.FC<FlashcardProps> = ({ card, onReview }) => {
  const [showQuote, setShowQuote] = useState(false);

  // Reinicia la visibilidad del contexto cuando se carga una nueva tarjeta
  useEffect(() => {
    setShowQuote(false);
  }, [card.id]);

  return (
    <div className="bg-white border border-neutral-100 rounded-3xl shadow-xl p-8 md:p-12 transition-all hover:border-neutral-200">
      
      {/* Etiquetas e información */}
      <div className="flex justify-between items-center mb-8">
        <span className="text-xs font-bold tracking-wider uppercase px-2.5 py-1 bg-neutral-50 text-neutral-500 rounded-lg border border-neutral-100">
          {card.type}
        </span>
        <div className="flex items-center gap-2 text-xs text-neutral-400 font-medium">
          {card.difficulty && <span>{card.difficulty}</span>}
          {card.difficulty && card.page && <span>•</span>}
          {card.page && <span>Página {card.page}</span>}
        </div>
      </div>

      {/* Palabra principal */}
      <div className="text-center space-y-3 mb-10">
        <h2 className="text-4xl md:text-5xl font-black text-neutral-900 tracking-tight">
          {card.vocabulary}
        </h2>
        <p className="text-sm text-neutral-500">
          del libro <span className="italic font-semibold text-neutral-700">{card.book}</span> por <span className="font-semibold text-neutral-700">{card.author}</span>
        </p>
      </div>

      {/* Zona de Revelación de Contexto */}
      {!showQuote ? (
        <div className="flex justify-center pt-4">
          <button
            onClick={() => setShowQuote(true)}
            className="px-6 py-3 bg-neutral-900 text-white hover:bg-neutral-800 font-semibold rounded-xl text-sm transition-all active:scale-95 shadow-md"
          >
            Mostrar Cita (Contexto)
          </button>
        </div>
      ) : (
        <div className="space-y-6 border-t border-neutral-100 pt-6">
          <div className="bg-neutral-50 border-l-4 border-neutral-300 p-4 rounded-r-xl">
            <p className="text-[10px] tracking-wider text-neutral-400 uppercase font-bold mb-1.5">Contexto original</p>
            <blockquote className="text-neutral-700 italic text-base leading-relaxed">
              "{card.quote}"
            </blockquote>
          </div>

          {card.notes && (
            <div className="text-xs text-neutral-500 bg-amber-50/50 border border-amber-100/50 p-3 rounded-lg">
              <span className="font-semibold text-amber-800">Nota de repaso:</span> {card.notes}
            </div>
          )}

          {card.grammar && (
            <div className="text-xs text-neutral-400 font-medium">
              Gramática: <span className="text-neutral-600">{card.grammar}</span>
            </div>
          )}

          {/* Botones de calificación de aprendizaje */}
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-neutral-50">
            <button
              onClick={() => onReview(false)}
              className="px-5 py-3 border border-rose-200 bg-rose-50/20 text-rose-700 hover:bg-rose-50 font-bold rounded-xl text-sm transition-all active:scale-95 flex items-center justify-center gap-1.5"
            >
              ❌ No la sabía
            </button>
            <button
              onClick={() => onReview(true)}
              className="px-5 py-3 border border-emerald-200 bg-emerald-50/20 text-emerald-700 hover:bg-emerald-50 font-bold rounded-xl text-sm transition-all active:scale-95 flex items-center justify-center gap-1.5"
            >
              ✅ Sí, la sabía
            </button>
          </div>
        </div>
      )}
    </div>
  );
};