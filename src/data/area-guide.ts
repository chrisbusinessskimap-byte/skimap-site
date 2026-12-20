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
/* la traccia che si disegna sull'anteprima (RouteLine): nelle coordinate dell'immagine; segue la pista azzurra già disegnata nell'immagine,
   è un esempio e non la geometria di un giro. Va rifatta per ogni immagine nuova. */
export const MAP_ROUTES: Partial<Record<AreaId, string>> = {
  superski: 'M425,195 C500,215 560,190 640,198 S740,200 765,235 S800,330 840,375 S930,408 1010,414 S1120,430 1160,420 S1200,440 1192,462',
};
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
