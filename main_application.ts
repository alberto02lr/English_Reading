import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { Deck } from './components/Deck';
import { Home } from './pages/Home';
import { Flashcard } from './types/flashcard';
import { shuffleArray } from './utils/random';
import { BASE_FALLBACK_COLLECTION } from './data/mockData';

export default function App() {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentCard, setCurrentCard] = useState<Flashcard | null>(null);
  
  // Cola de IDs barajados para evitar repetición de palabras hasta vaciar el mazo
  const [shuffleQueue, setShuffleQueue] = useState<string[]>([]);
  
  const [reviewedCount, setReviewedCount] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'study' | 'deck'>('study');
  const [feedback, setFeedback] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  // 📥 Carga inicial de datos desde LocalStorage o colección por defecto
  useEffect(() => {
    const savedCards = localStorage.getItem('vocab-cards-collection');
    if (savedCards) {
      try {
        const parsed = JSON.parse(savedCards);
        if (parsed && parsed.length > 0) {
          setCards(parsed);
          return;
        }
      } catch (e) {
        console.error("Error al leer el almacenamiento local", e);
      }
    }
    setCards(BASE_FALLBACK_COLLECTION);
  }, []);

  // 🔀 Selector de cartas sin repeticiones a través de la cola de IDs
  const getNextCardFromQueue = useCallback((activeCardsList: Flashcard[], currentQueue: string[]) => {
    if (activeCardsList.length === 0) {
      setCurrentCard(null);
      return;
    }

    let updatedQueue = [...currentQueue];

    // Si la cola se agota, volvemos a mezclar todos los IDs del mazo activo
    if (updatedQueue.length === 0) {
      const allIds = activeCardsList.map(c => c.id);
      updatedQueue = shuffleArray(allIds);
    }

    const nextId = updatedQueue.shift();
    const nextCard = activeCardsList.find(c => c.id === nextId);

    if (nextCard) {
      setCurrentCard(nextCard);
      setShuffleQueue(updatedQueue);
    } else {
      // Plan de respaldo robusto si hay desajustes en la cola
      const freshIds = activeCardsList.map(c => c.id);
      const reshuffled = shuffleArray(freshIds);
      const fallbackId = reshuffled.shift();
      setCurrentCard(activeCardsList.find(c => c.id === fallbackId) || null);
      setShuffleQueue(reshuffled);
    }
  }, []);

  // Sincroniza la primera carta cuando los datos base están listos
  useEffect(() => {
    if (cards.length > 0 && !currentCard) {
      getNextCardFromQueue(cards, shuffleQueue);
    }
  }, [cards, currentCard, shuffleQueue, getNextCardFromQueue]);

  // Procesa la evaluación de conocimiento del usuario
  const handleReview = (knewIt: boolean) => {
    if (!currentCard) return;

    const updatedCards = cards.map(card => {
      if (card.id === currentCard.id) {
        return {
          ...card,
          learned: knewIt,
          reviewCount: card.reviewCount + 1,
          lastReviewed: new Date().toISOString()
        };
      }
      return card;
    });

    setCards(updatedCards);
    localStorage.setItem('vocab-cards-collection', JSON.stringify(updatedCards));
    setReviewedCount(prev => prev + 1);

    getNextCardFromQueue(updatedCards, shuffleQueue);
  };

  const handleDataLoaded = (newCards: Flashcard[]) => {
    setCards(newCards);
    localStorage.setItem('vocab-cards-collection', JSON.stringify(newCards));
    
    // Limpiamos colas y estados previos
    setShuffleQueue([]);
    setCurrentCard(null);

    setFeedback({ msg: `¡Se importaron correctamente ${newCards.length} palabras del documento!`, type: 'success' });
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleClear = () => {
    setCards([]);
    setCurrentCard(null);
    setShuffleQueue([]);
    localStorage.removeItem('vocab-cards-collection');
    setFeedback({ msg: "Todas las tarjetas del mazo actual han sido eliminadas.", type: 'success' });
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleResetToMock = () => {
    setCards(BASE_FALLBACK_COLLECTION);
    localStorage.setItem('vocab-cards-collection', JSON.stringify(BASE_FALLBACK_COLLECTION));
    setShuffleQueue([]);
    setCurrentCard(null);
    setFeedback({ msg: "Base de datos restaurada al mazo inicial de pruebas.", type: 'success' });
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-neutral-800 flex flex-col justify-between font-sans selection:bg-neutral-900 selection:text-white">
      
      {feedback && (
        <div className={`text-white text-xs py-3 px-4 text-center sticky top-0 z-50 transition-all font-medium ${
          feedback.type === 'error' ? 'bg-rose-600' : 'bg-neutral-900'
        }`}>
          {feedback.msg}
        </div>
      )}

      <Header viewMode={viewMode} setViewMode={setViewMode} cardsCount={cards.length} />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 py-8 flex flex-col justify-center">
        {viewMode === 'study' ? (
          <Home 
            currentCard={currentCard}
            reviewedCount={reviewedCount}
            handleReview={handleReview}
            onDataLoaded={handleDataLoaded}
            onError={(msg) => setFeedback({ msg, type: 'error' })}
          />
        ) : (
          <Deck 
            cards={cards}
            onReset={handleResetToMock}
            onClear={handleClear}
          />
        )}
      </main>

      <footer className="py-6 border-t border-neutral-100 text-center text-[11px] text-neutral-400 font-medium">
        Infraestructura de Aprendizaje • Persistencia por LocalStorage y estructurada para Repetición Espaciada.
      </footer>
    </div>
  );
}