/* Ciò che delle pagine dei comprensori non cambia con la lingua: quali frasi approvate accompagnano le tre situazioni («Qui, con Ski Maps»,
   nell'ordine del prompt), quali comprensori hanno già l'immagine della mappa e il percorso del giro mostrato. */
import type { ImageMetadata } from 'astro';
import superski from '../assets/maps/superski.jpg';
import type { AreaId, Say } from '../content/types';

export const SITUATIONS: Record<AreaId, [Say, Say, Say]> = {
  superski: ['level', 'return', 'bus'],
  skirama: ['voice', 'level', 'return'],
  vialattea: ['return', 'level', 'offline'],
  monterosa: ['return', 'level', 'offline'],
  livigno: ['bus', 'level', 'return'],
  altosangro: ['voice', 'level', 'return'],
  campofelice: ['level', 'voice', 'return'],
  ovindoli: ['level', 'voice', 'return'],
};

export const TIMES = ['10:42', '15:40', '17:05'];

/* immagini prese dall'app: chi non ce l'ha ancora non mostra la sezione «La mappa» */
export const MAPS: Partial<Record<AreaId, ImageMetadata>> = { superski };
export const MAP_CREDIT = '© OpenMapTiles © OpenStreetMap contributors';

export const TOUR_ROUTES: Record<string, string> = {
  'tre-valli-sci-ai-piedi': 'Champoluc → Colle Bettaforca → Stafal → Passo dei Salati → Alagna',
};
