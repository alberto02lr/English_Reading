export interface Flashcard {
  id: string;
  vocabulary: string;
  book: string;
  author: string;
  type: string;
  quote: string;
  notes?: string;
  page?: string;
  source?: string;
  grammar?: string;
  difficulty?: string;
  learned: boolean;
  
  // Campos de preparación para la futura integración de Repetición Espaciada (v1.0)
  reviewCount: number;
  lastReviewed?: string; // Formato ISO String
}