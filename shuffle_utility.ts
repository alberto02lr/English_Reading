/**
 * Algoritmo de mezcla Fisher-Yates para barajar el mazo de cartas sin repeticiones inmediatas
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Generador de identificadores únicos seguros utilizando la API estándar del navegador
 */
export function generateUniqueId(): string {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.randomUUID) {
    return window.crypto.randomUUID();
  }
  return `card-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}