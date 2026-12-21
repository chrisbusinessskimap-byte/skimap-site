#!/usr/bin/env node
/* Le foto del sito: gli originali di Wikimedia Commons (quelli dei comprensori; per il Dolomiti Superski la pista del Seceda),
   ridotte a 2400 px di larghezza senza dati nascosti in src/assets/photos/; autore e licenza, letti dalla pagina di ogni
   file, in src/data/photos.json. Dalle foto ridotte la build fa AVIF e WebP a più larghezze.
     node scripts/photos.mjs
   Si ferma se una licenza non è di quelle libere elencate qui sotto. */
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const UA = { headers: { 'User-Agent': 'skimap-site-build/2.0' } };
const FILES = {
  seceda: 'Groomed skirun from Seceda Val Gardena.jpg',

  skirama: 'Vista su Madonna di Campiglio.jpg',
  vialattea: 'Sestriere MonteMotta.jpg',
  monterosa: 'Above The Clouds 1 (Unsplash).jpg',
  livigno: 'Livigno Snow Park - 01.jpg',
  altosangro: 'Roccaraso innevato.jpg',
  campofelice: 'Rocca di Cambio in 2022.17.jpg',
  ovindoli: 'Pista Panoramica.jpg',
};
/* il nome dell'autore come si scrive nel credito, dove il campo di Commons è lungo o ha collegamenti */
const AUTHORS = { seceda: 'Wolfgang Moroder', skirama: 'Manuel Righi', vialattea: 'ChiaVB', monterosa: 'Roberta Doyle', livigno: 'Dispe', altosangro: 'Pattiolivieri', campofelice: 'CAPTAIN RAJU', ovindoli: 'Cles93' };
const FREE = /^(CC0|CC BY(-SA)? [234]\.0|Public domain)$/;

mkdirSync(join(root, 'src/assets/photos'), { recursive: true });
const out = {};
for (const [key, name] of Object.entries(FILES)) {
  const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=2560&titles=${encodeURIComponent('File:' + name)}`;
  const page = Object.values((await (await fetch(api, UA)).json()).query.pages)[0];
  const info = page.imageinfo?.[0];
  if (!info) throw new Error(`${key}: «${name}» non c'è su Commons`);
  const meta = info.extmetadata;
  const license = meta.LicenseShortName.value;
  if (!FREE.test(license)) throw new Error(`${key}: licenza non ammessa: ${license}`);
  const res = await fetch(info.thumburl || info.url, UA);
  if (!res.ok) throw new Error(`${key}: ${res.status}`);
  const jpg = await sharp(Buffer.from(await res.arrayBuffer())).rotate().resize({ width: 2400, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toBuffer({ resolveWithObject: true });
  writeFileSync(join(root, `src/assets/photos/${key}.jpg`), jpg.data);
  const artist = String(meta.Artist?.value ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  out[key] = {
    author: AUTHORS[key],
    license,
    licenseUrl: meta.LicenseUrl?.value || 'https://creativecommons.org/publicdomain/zero/1.0/',
    sourceUrl: info.descriptionurl,
  };
  console.log(`${key}: ${jpg.info.width}x${jpg.info.height}, ${Math.round(jpg.data.length / 1024)} KB, ${license}, autore su Commons: ${artist.slice(0, 80)}`);
}
writeFileSync(join(root, 'src/data/photos.json'), JSON.stringify(out, null, 2) + '\n');
