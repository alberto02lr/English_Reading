import React from 'react';
import { FlashcardComponent } from '../components/Flashcard';
import { CSVUploader } from '../components/CSVUploader';
import { Flashcard } from '../types/flashcard';

interface HomeProps {
  currentCard: Flashcard | null;
  reviewedCount: number;
  handleReview: (knewIt: boolean) => void;
  onDataLoaded: (data: Flashcard[]) => void;
  onError: (msg: string) => void;
}

export const Home: React.FC<HomeProps> = ({ 
  currentCard, 
  reviewedCount, 
  handleReview, 
  onDataLoaded, 
  onError 
}) => {
  return (
    <div className="w-full space-y-8">
      
      {/* Marcador de estado de la sesión */}
      <div className="text-center">
        <p className="text-xs tracking-widest text-neutral-400 uppercase font-black">Carta del Día</p>
        <p className="text-xs text-neutral-500 mt-1">
          Cartas repasadas hoy: <span className="font-bold text-neutral-900">{reviewedCount}</span>
        </p>
      </div>

      {/* Tarjeta de Memoria Activa */}
      {currentCard ? (
        <FlashcardComponent card={currentCard} onReview={handleReview} />
      ) : (
        <div className="text-center p-12 bg-white rounded-3xl border border-neutral-100 shadow-sm space-y-3">
          <p className="text-neutral-400 text-sm">No hay palabras cargadas en este momento.</p>
          <p className="text-xs text-neutral-300">Arrastra tu mazo de Excel o CSV para comenzar a aprender de inmediato.</p>
        </div>
      )}

      {/* Zona persistente para subir nuevos archivos */}
      <CSVUploader onDataLoaded={onDataLoaded} onError={onError} />

    </div>
  );
};