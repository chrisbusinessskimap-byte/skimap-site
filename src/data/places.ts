/* Le località con pagina propria (parte C): dentro un comprensorio, lo stesso slug in tutte le lingue.
   Il Sellaronda è un giro e vive sotto /giri/ (vedi routes.ts). Le coordinate sono quelle del paese principale. */
import type { Zone } from './areas';
import type { AreaId } from '../content/types';

export type PlaceId = 'plan-de-corones' | 'val-gardena' | 'alta-badia' | 'val-di-fassa' | 'madonna-di-campiglio';

export interface Village { it: string; de?: string }
export interface PlaceDef {
  id: PlaceId;
  slug: string;
  /* il comprensorio che la contiene, e la chiave della sua zona nella pagina del comprensorio (àncora #zona-<chiave>) */
  area: AreaId;
  zoneKey: string;
  name: Zone;
  region: 'southtyrol' | 'trentino';
  /* il paese principale, per i dati strutturati */
  town: { name: string; lat: number; lon: number };
  villages: Village[];
  /* la foto di testa solo dove ritrae il posto davvero (già nel repo, licenza libera) */
  photo?: 'seceda';
  /* le frasi dell'app che la pagina ripete, nell'ordine (F1 = 'pack') */
  says: ('pack' | 'return' | 'bus' | 'voice')[];
  links: ('sellaronda' | 'area')[];
}

export const PLACES: PlaceDef[] = [
  {
    id: 'plan-de-corones', slug: 'plan-de-corones', area: 'superski', zoneKey: 'plan-de-corones',
    name: { key: 'plan-de-corones', it: 'Plan de Corones', de: 'Kronplatz' }, region: 'southtyrol',
    town: { name: 'Brunico', lat: 46.796, lon: 11.936 },
    villages: [{ it: 'Brunico', de: 'Bruneck' }, { it: 'Riscone', de: 'Reischach' }, { it: 'Valdaora', de: 'Olang' }, { it: 'San Vigilio di Marebbe', de: 'St. Vigil in Enneberg' }],
    says: ['pack', 'return', 'voice'], links: ['area'],
  },
  {
    id: 'val-gardena', slug: 'val-gardena', area: 'superski', zoneKey: 'val-gardena',
    name: { key: 'val-gardena', it: 'Val Gardena · Alpe di Siusi', de: 'Gröden · Seiser Alm' }, region: 'southtyrol',
    town: { name: 'Ortisei', lat: 46.575, lon: 11.671 },
    villages: [{ it: 'Ortisei', de: 'St. Ulrich' }, { it: 'Santa Cristina', de: 'St. Christina' }, { it: 'Selva di Val Gardena', de: 'Wolkenstein' }, { it: 'Alpe di Siusi', de: 'Seiser Alm' }],
    photo: 'seceda', says: ['pack', 'return', 'bus', 'voice'], links: ['sellaronda', 'area'],
  },
  {
    id: 'alta-badia', slug: 'alta-badia', area: 'superski', zoneKey: 'alta-badia',
    name: { key: 'alta-badia', it: 'Alta Badia' }, region: 'southtyrol',
    town: { name: 'Corvara', lat: 46.551, lon: 11.877 },
    villages: [{ it: 'Corvara' }, { it: 'Colfosco', de: 'Kolfuschg' }, { it: 'La Villa', de: 'Stern' }, { it: 'San Cassiano', de: 'St. Kassian' }, { it: 'Badia', de: 'Abtei' }],
    says: ['pack', 'return', 'voice'], links: ['sellaronda', 'area'],
  },
  {
    id: 'val-di-fassa', slug: 'val-di-fassa', area: 'superski', zoneKey: 'val-di-fassa',
    name: { key: 'val-di-fassa', it: 'Val di Fassa · Carezza', de: 'Fassatal · Karersee' }, region: 'trentino',
    town: { name: 'Canazei', lat: 46.478, lon: 11.771 },
    villages: [{ it: 'Canazei' }, { it: 'Campitello' }, { it: 'Pozza di Fassa' }, { it: 'Moena' }, { it: 'Carezza', de: 'Karersee' }],
    says: ['pack', 'return', 'bus', 'voice'], links: ['sellaronda', 'area'],
  },
  {
    id: 'madonna-di-campiglio', slug: 'madonna-di-campiglio', area: 'skirama', zoneKey: 'madonna-di-campiglio',
    name: { key: 'madonna-di-campiglio', it: 'Madonna di Campiglio' }, region: 'trentino',
    town: { name: 'Madonna di Campiglio', lat: 46.229, lon: 10.826 },
    villages: [{ it: 'Madonna di Campiglio' }, { it: 'Pinzolo' }, { it: 'Folgarida' }, { it: 'Marilleva' }],
    says: ['pack', 'return', 'voice'], links: ['area'],
  },
];

export const placeBySlug = (area: AreaId, slug: string) => PLACES.find((p) => p.area === area && p.slug === slug);
export const placeByZone = (area: AreaId, zoneKey: string) => PLACES.find((p) => p.area === area && p.zoneKey === zoneKey);
