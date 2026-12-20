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

/* il paese principale di ogni comprensorio e la regione, per i dati strutturati (SkiResort) */
export const MAIN_TOWN: Record<AreaId, { name: string; lat: number; lon: number; region: string }> = {
  superski: { name: 'Corvara', lat: 46.551, lon: 11.877, region: 'Alto Adige / Südtirol' },
  skirama: { name: 'Madonna di Campiglio', lat: 46.229, lon: 10.826, region: 'Trentino' },
  vialattea: { name: 'Sestriere', lat: 44.958, lon: 6.879, region: 'Piemonte' },
  monterosa: { name: 'Champoluc', lat: 45.832, lon: 7.732, region: 'Valle d’Aosta' },
  livigno: { name: 'Livigno', lat: 46.538, lon: 10.136, region: 'Lombardia' },
  altosangro: { name: 'Roccaraso', lat: 41.846, lon: 14.083, region: 'Abruzzo' },
  campofelice: { name: 'Rocca di Cambio', lat: 42.217, lon: 13.483, region: 'Abruzzo' },
  ovindoli: { name: 'Ovindoli', lat: 42.136, lon: 13.512, region: 'Abruzzo' },
};
