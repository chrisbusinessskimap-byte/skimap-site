/* Le foto del sito: i file stanno in src/assets/photos (scaricati da `npm run photos`), autore e licenza in photos.json. */
import type { ImageMetadata } from 'astro';
import seceda from '../assets/photos/seceda.jpg';
import skirama from '../assets/photos/skirama.jpg';
import vialattea from '../assets/photos/vialattea.jpg';
import monterosa from '../assets/photos/monterosa.jpg';
import livigno from '../assets/photos/livigno.jpg';
import altosangro from '../assets/photos/altosangro.jpg';
import campofelice from '../assets/photos/campofelice.jpg';
import ovindoli from '../assets/photos/ovindoli.jpg';
import credits from './photos.json';
import type { AreaId, PhotoKey } from '../content/types';

export interface Photo { img: ImageMetadata; author: string; license: string; licenseUrl: string; sourceUrl: string }

const IMG: Record<PhotoKey, ImageMetadata> = { seceda, skirama, vialattea, monterosa, livigno, altosangro, campofelice, ovindoli };

export const PHOTOS = Object.fromEntries((Object.keys(IMG) as PhotoKey[]).map((k) => [k, { img: IMG[k], ...credits[k] }])) as Record<PhotoKey, Photo>;

/* la foto di ogni comprensorio: il Superski usa la Seceda, gli altri la foto che porta il loro nome */
export const AREA_PHOTO: Record<AreaId, PhotoKey> = {
  superski: 'seceda', skirama: 'skirama', vialattea: 'vialattea', monterosa: 'monterosa',
  livigno: 'livigno', altosangro: 'altosangro', campofelice: 'campofelice', ovindoli: 'ovindoli',
};
