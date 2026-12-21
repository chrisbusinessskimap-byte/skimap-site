/* Il formato dei nomi delle zone nelle cinque lingue (parte B): italiano com'è; tedesco prima del nome italiano;
   inglese, francese e spagnolo italiano prima e tedesco fra parentesi. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { localName } from '../src/data/names.ts';

test('in italiano il nome resta quello di oggi', () => {
  assert.equal(localName('it', 'Plan de Corones', 'Kronplatz'), 'Plan de Corones');
});

test('in tedesco prima il tedesco, poi l’italiano dopo il punto medio', () => {
  assert.equal(localName('de', 'Plan de Corones', 'Kronplatz'), 'Kronplatz · Plan de Corones');
});

test('in inglese, francese e spagnolo il tedesco va fra parentesi', () => {
  for (const lang of ['en', 'fr', 'es']) assert.equal(localName(lang, 'Valle Isarco', 'Eisacktal'), 'Valle Isarco (Eisacktal)');
});

test('con due nomi uniti, in tedesco l’italiano va fra parentesi', () => {
  assert.equal(localName('de', 'Val Gardena · Alpe di Siusi', 'Gröden · Seiser Alm'), 'Gröden · Seiser Alm (Val Gardena · Alpe di Siusi)');
  assert.equal(localName('en', 'Val Gardena · Alpe di Siusi', 'Gröden · Seiser Alm'), 'Val Gardena · Alpe di Siusi (Gröden · Seiser Alm)');
});

test('senza nome tedesco non cambia niente in nessuna lingua', () => {
  for (const lang of ['it', 'en', 'de', 'fr', 'es']) assert.equal(localName(lang, 'Arabba · Marmolada'), 'Arabba · Marmolada');
});
