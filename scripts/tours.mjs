#!/usr/bin/env node
/* Copia in src/data/tours.json il giro che il sito mostra, coi numeri calcolati dall'app (skimap-data/data/content/<regione>_tours.json,
   campo `checked`): nome, livello, lunghezza e tempo non si scrivono a mano. Si lancia quando quei file cambiano: `npm run tours`. */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const DATA = resolve(process.env.SKIMAP_DATA ?? '../skimap-data', 'data/content');
const WANT = [{ region: 'monterosa', id: 'tre-valli-sci-ai-piedi' }];

const out = WANT.map(({ region, id }) => {
  const tour = JSON.parse(readFileSync(resolve(DATA, `${region}_tours.json`), 'utf8')).tours.find((t) => t.id === id);
  if (!tour?.checked) throw new Error(`${region}: il giro ${id} non c'è o non è stato controllato`);
  return { id, region, name: { it: tour.name, ...tour.name_i18n }, skill: tour.skill, lengthM: tour.checked.length_m, timeMin: tour.checked.time_min, checkedAt: tour.checked.at };
});
writeFileSync('src/data/tours.json', JSON.stringify(out, null, 2) + '\n');
console.log(out.map((t) => `${t.id}: ${t.lengthM} m, ${t.timeMin} min, controllato il ${t.checkedAt}`).join('\n'));
