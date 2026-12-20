import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STORES, playUrl, appStoreUrl } from '../src/config.ts';

test('gli store restano chiusi finché non lo si dice qui', () => {
  assert.equal(STORES.live, false);
  assert.equal(STORES.appStoreId, '');
});

test('il collegamento a Play porta utm_source=sito e la pagina di partenza', () => {
  const u = new URL(playUrl('home'));
  assert.equal(u.searchParams.get('id'), 'com.skimap');
  const ref = new URLSearchParams(u.searchParams.get('referrer'));
  assert.equal(ref.get('utm_source'), 'sito');
  assert.equal(ref.get('utm_campaign'), 'home');
});

test('il collegamento ad App Store porta ct=sito', () => {
  const u = new URL(appStoreUrl('123456789'));
  assert.equal(u.pathname, '/app/id123456789');
  assert.equal(u.searchParams.get('ct'), 'sito');
});

test('senza id non esiste un collegamento ad App Store', () => {
  assert.equal(appStoreUrl(''), null);
});
