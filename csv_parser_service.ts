import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { Flashcard } from '../types/flashcard';
import { generateUniqueId } from '../utils/random';

/**
 * Servicio encargado de procesar archivos CSV locales y hojas Excel xlsx de manera estándar y tipada
 */
export const parseVocabularyData = (
  file: File, 
  onSuccess: (data: Flashcard[]) => void, 
  onError: (error: string) => void
) => {
  const fileExtension = file.name.split('.').pop()?.toLowerCase();
  const reader = new FileReader();

  if (fileExtension === 'xlsx' || fileExtension === 'xls') {
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        
        // Conversión de las filas de Excel a un formato estructurado JSON
        const rawRows = XLSX.utils.sheet_to_json(worksheet);
        const mappedCards = mapRawRowsToFlashcards(rawRows);
        
        if (mappedCards.length === 0) {
          onError("No se encontraron tarjetas válidas. Comprueba las columnas del archivo.");
        } else {
          onSuccess(mappedCards);
        }
      } catch (err) {
        onError(`Error al analizar ${file.name}. Asegúrate de que coincida con la estructura del mazo.`);
      }
    };
    reader.readAsArrayBuffer(file);
  } else {
    reader.onload = (e) => {
      const csvText = e.target?.result as string;
      Papa.parse(csvText, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          if (results.errors.length > 0 && results.data.length === 0) {
            onError("Se encontraron errores de formato al analizar el archivo CSV.");
          } else {
            const mappedCards = mapRawRowsToFlashcards(results.data);
            if (mappedCards.length === 0) {
              onError("No se pudo identificar la columna 'Vocabulary' o 'Word' en el archivo CSV.");
            } else {
              onSuccess(mappedCards);
            }
          }
        },
        error: (err) => {
          onError(`No se pudo leer el archivo de vocabulario: ${err.message}`);
        }
      });
    };
    reader.readAsText(file);
  }
};

/**
 * Normaliza las cabeceras del archivo de origen para mapearlas a la estructura unificada de la aplicación
 */
const mapRawRowsToFlashcards = (rows: any[]): Flashcard[] => {
  return rows
    .map((row) => {
      const keys = Object.keys(row);
      const getVal = (possibleNames: string[]) => {
        const match = keys.find(k => possibleNames.includes(k.toLowerCase().trim()));
        return match ? String(row[match]).trim() : '';
      };

      const vocabulary = getVal(['vocabulary', 'word', 'term', 'vocabulario']);
      if (!vocabulary) return null; // Ignoramos registros vacíos o sin palabra clave

      return {
        id: generateUniqueId(),
        vocabulary,
        book: getVal(['book', 'source book', 'libro', 'título', 'titulo']) || 'Libro Desconocido',
        author: getVal(['author', 'writer', 'autor']) || 'Autor Desconocido',
        type: getVal(['type', 'part of speech', 'categoria', 'tipo']) || 'Palabra',
        quote: getVal(['quote', 'context', 'cita']) || 'No se ha provisto una cita de contexto.',
        notes: getVal(['notes', 'review note', 'nota', 'comentario', 'notas']),
        page: getVal(['page', 'pagina', 'p.', 'página']),
        source: getVal(['source', 'origen', 'fuente']),
        grammar: getVal(['grammar', 'gramatica', 'gramática']),
        difficulty: getVal(['difficulty', 'dificultad']),
        learned: getVal(['learned', 'aprendida', 'aprendido']).toLowerCase() === 'true',
        
        // Atributos listos para la v1.0
        reviewCount: parseInt(getVal(['reviewcount', 'reviews', 'repasos'])) || 0,
        lastReviewed: getVal(['lastreviewed', 'fecha', 'ultimo_repaso']) || undefined
      };
    })
    .filter(Boolean) as Flashcard[];
};