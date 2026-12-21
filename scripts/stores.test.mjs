import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STORES, appStoreUrl } from '../src/config.ts';

const LANGS = ['it', 'en', 'de', 'fr', 'es'];

test('l’id dell’App Store è quello dell’app', () => {
  assert.equal(STORES.appStoreId, '6843389101');
});

test('c’è un collegamento App Store per ogni lingua, nello store del suo paese (inglese: us)', () => {
  const store = { it: 'it', en: 'us', de: 'de', fr: 'fr', es: 'es' };
  for (const l of LANGS) assert.equal(appStoreUrl(l), `https://apps.apple.com/${store[l]}/app/id6843389101`);
});

test('i collegamenti sono puliti: niente ct né altri parametri (il provider id non è configurato)', () => {
  for (const l of LANGS) assert.equal(new URL(appStoreUrl(l)).search, '');
});

test('non esiste alcun collegamento a Google Play', () => {
  assert.equal(JSON.stringify(STORES).includes('play.google'), false);
  assert.equal('playId' in STORES, false);
});
