/* I comprensori del sito. Una tabella sola per i tre nomi della stessa cosa (A12):
     id del manifest (`superski`, anche `<id>` in /download/<id>) · nome della pagina (`dolomiti-superski`) · nome mostrato.
   I numeri vengono dal manifest (src/data/manifest.snapshot.json, copia di R2 aggiornata da `npm run manifest`),
   con UNA regola: i chilometri si arrotondano per difetto all'intero, la quota massima per difetto alle centinaia e si
   scrive «3.100+ m» (il modello del terreno smussa le cime: così resta vera). */
import snapshot from './manifest.snapshot.json';
import type { Lang } from '../i18n/langs';
import type { AreaId } from '../content/types';

export type Group = 'dolomiti' | 'western-alps' | 'lombardy' | 'apennines';

export interface AreaDef {
  id: AreaId;
  slug: string;
  name: string;
  group: Group;
  /* 'region' = chiave della riga «dove» nel contenuto */
  where: 'trentino' | 'piedmont-france' | 'aosta-piedmont' | 'lombardy' | 'abruzzo' | 'veneto-trentino-southtyrol';
  /* le zone di un comprensorio ufficiale (solo dove il sito le elenca) */
  zones?: Zone[];
}

/* `key` non cambia mai (àncore, pagine località); `de` solo dove il nome tedesco è diverso (names.ts) */
export interface Zone { key: string; it: string; de?: string }

export const AREAS: AreaDef[] = [
  {
    id: 'superski', slug: 'dolomiti-superski', name: 'Dolomiti Superski', group: 'dolomiti', where: 'veneto-trentino-southtyrol',
    zones: [
      { key: 'cortina', it: 'Cortina d’Ampezzo' },
      { key: 'plan-de-corones', it: 'Plan de Corones', de: 'Kronplatz' },
      { key: 'alta-badia', it: 'Alta Badia' },
      { key: 'val-gardena', it: 'Val Gardena · Alpe di Siusi', de: 'Gröden · Seiser Alm' },
      { key: 'val-di-fassa', it: 'Val di Fassa · Carezza', de: 'Fassatal · Karersee' },
      { key: 'arabba', it: 'Arabba · Marmolada' },
      { key: 'tre-cime', it: 'Tre Cime Dolomiti', de: 'Drei Zinnen Dolomiten' },
      { key: 'val-di-fiemme', it: 'Val di Fiemme · Obereggen', de: 'Fleimstal · Obereggen' },
      { key: 'san-martino', it: 'San Martino · Passo Rolle', de: 'San Martino di Castrozza · Rollepass' },
      { key: 'valle-isarco', it: 'Valle Isarco', de: 'Eisacktal' },
      { key: 'alpe-lusia', it: 'Alpe Lusia · San Pellegrino' },
      { key: 'civetta', it: 'Civetta' },
    ],
  },
  { id: 'vialattea', slug: 'vialattea', name: 'Vialattea', group: 'western-alps', where: 'piedmont-france' },
  { id: 'skirama', slug: 'skirama-dolomiti', name: 'Skirama Dolomiti', group: 'dolomiti', where: 'trentino' },
  { id: 'monterosa', slug: 'monterosa-ski', name: 'Monterosa Ski', group: 'western-alps', where: 'aosta-piedmont' },
  { id: 'livigno', slug: 'livigno', name: 'Livigno', group: 'lombardy', where: 'lombardy' },
  { id: 'altosangro', slug: 'alto-sangro', name: 'Alto Sangro', group: 'apennines', where: 'abruzzo' },
  { id: 'campofelice', slug: 'campo-felice', name: 'Campo Felice', group: 'apennines', where: 'abruzzo' },
  { id: 'ovindoli', slug: 'ovindoli', name: 'Ovindoli', group: 'apennines', where: 'abruzzo' },
];

export const GROUPS: Group[] = ['dolomiti', 'western-alps', 'lombardy', 'apennines'];

interface Resort {
  id: string; name: string; pistesKm: number | null; lifts: number | null; summitM: number | null; zones: string[];
}
const resorts = (snapshot as { resorts: Record<string, Resort> }).resorts;

export const MANIFEST_DATE = (snapshot as { generatedAt: string }).generatedAt.slice(0, 10);

export interface AreaView extends AreaDef {
  km: number; lifts: number; topM: number; zoneCount: number;
  /* le zone da mostrare: la lista del sito dove c'è (Superski), altrimenti i nomi del manifest */
  zoneList: Zone[];
}

const zoneKey = (name: string) => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function areaView(a: AreaDef): AreaView {
  const r = resorts[a.id];
  if (!r || r.pistesKm == null || r.lifts == null || r.summitM == null) throw new Error(`manifest incompleto per ${a.id}`);
  return {
    ...a,
    km: Math.floor(r.pistesKm),
    lifts: r.lifts,
    topM: Math.floor(r.summitM / 100) * 100,
    zoneCount: a.zones ? a.zones.length : r.zones.length,
    zoneList: a.zones ?? r.zones.map((name) => ({ key: zoneKey(name), it: name })),
  };
}

export const AREA_VIEWS: AreaView[] = AREAS.map(areaView);
export const bySlug = (slug: string) => AREA_VIEWS.find((a) => a.slug === slug);
export const byId = (id: string) => AREA_VIEWS.find((a) => a.id === id);

/* 3.100+ m: il separatore delle migliaia cambia con la lingua */
export function fmtTop(m: number, lang: Lang): string {
  /* it e de il punto, en la virgola, fr lo spazio stretto; es scrive i numeri di quattro cifre attaccati (RAE) */
  const sep = lang === 'en' ? ',' : lang === 'fr' ? ' ' : lang === 'es' ? '' : '.';
  const s = String(m).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  return `${s}+ m`;
}
