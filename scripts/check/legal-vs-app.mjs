/* Il testo legale del sito contro quello dell'app (18-12-2026).

   Che cosa prova:
   1. i 60 blocchi di `POLICY_BLOCKS` (app, `utils/privacyPolicy.ts`) sono, nella pagina `src/legal/privacy.<lingua>.html`, gli stessi, nello stesso
      ordine e con le stesse parole che l'app mostra in quella lingua (catalogo `i18n/catalogs/<lingua>.ts`, riempito come fa `PrivacyPolicySheet`:
      `{contact}`, `{controller}` da `config/legal.ts`, `{appName}` = «Ski Maps», il «• » iniziale degli elenchi tolto). Confronto di STRINGHE, esatto;
   2. la testata (titolo e riga «aggiornata il … · versione N») è `privacy.title` e `privacy.meta` dell'app;
   3. la versione dell'informativa dell'app (`CONSENT_VERSION`) è quella del sito (`LEGAL_VERSION`);
   4. le parti che l'app NON ha (le sezioni «Questo sito» e «Fonti dei dati e licenze» in fondo all'informativa, e la pagina «Elimina account»)
      NON si confrontano col testo: si confrontano con la pagina inglese per STRUTTURA (stessi tag, stesse ancore, stessi numeri, stessi indirizzi).
      È un controllo più debole e si stampa a parte, con un'altra etichetta.

   L'app si legge DA GIT (`git show <ref>:<file>`): non dipende dallo stato di nessun worktree dell'app e non lo tocca.
   Uso:  node scripts/check/legal-vs-app.mjs [--app=<cartella del repo dell'app>] [--ref=origin/main] [--lang=de,fr,es]
   Esce con 0 (nessuna differenza), 1 (differenze) o 2 (app non raggiungibile: dal controllo generale è un avviso).
   Con --lang=it,en mostra le differenze già note fra le pagine italiana e inglese e l'app (vedi DIARIO 18-12). */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const arg = (n, d) => (process.argv.find((a) => a.startsWith(`--${n}=`)) ?? `--${n}=${d}`).slice(n.length + 3);
const REF = arg('ref', 'origin/main');
const LANGS = arg('lang', 'de,fr,es').split(',');
const candidates = [arg('app', ''), process.env.SKIMAP_APP_REPO, resolve(ROOT, '../Skimap/mobile'), resolve(ROOT, '../skimap-mobile')].filter(Boolean);
const APP = candidates.find((c) => existsSync(join(c, '.git')));
if (!APP) { console.error("legal-vs-app: repo dell'app non trovato (--app=<cartella> o SKIMAP_APP_REPO)"); process.exit(2); }

const git = (file) => {
  try { return execFileSync('git', ['-C', APP, 'show', `${REF}:${file}`], { encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'pipe'] }); }
  catch (e) { console.error(`legal-vs-app: non riesco a leggere ${REF}:${file} in ${APP}: ${String(e.stderr || e.message).trim()}`); process.exit(2); }
};

/* i cataloghi sono oggetti letterali TypeScript: si tolgono gli import, il tipo e `as const`, poi si valutano */
const catalog = (lang) => {
  const s = git(`src/i18n/catalogs/${lang}.ts`).replace(/} as const;/, '};').replace(/^import .*$/gm, '').replace(/export const \w+\s*(?::\s*\w+)?\s*=/, 'return ');
  return new Function(s)();
};
const policySrc = git('src/utils/privacyPolicy.ts');
const provider = /EMAIL_PROVIDER = '([^']+)'/.exec(policySrc)[1];
const blocks = [...policySrc.matchAll(/\{ kind: '(\w+)', key: '([^']+)'(?:, lead: ([^}]+?))? \}/g)].map((m) => ({
  kind: m[1], key: m[2], lead: m[3] ? (m[3].trim() === 'EMAIL_PROVIDER' ? provider : m[3].trim().replace(/^'|'$/g, '')) : undefined,
}));
const legalTs = git('src/config/legal.ts');
const CONTACT = /CONTACT = '([^']+)'/.exec(legalTs)[1];
const CONTROLLER = /CONTROLLER = '([^']+)'/.exec(legalTs)[1];
const APP_VERSION = +/CONSENT_VERSION\s*=\s*(\d+)/.exec(git('src/utils/consentRecord.ts'))[1];

const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const plain = (h) => decode(h.replace(/<[^>]+>/g, ''));
const items = (html) => [...html.matchAll(/<(h2|h3|p|li)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => ({ tag: m[1], text: plain(m[2]) }));
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');

/* differenza a parole, per leggere cosa cambia senza cercare in 2000 caratteri */
const wordDiff = (a, b) => {
  const x = a.split(' '), y = b.split(' ');
  let i = 0; while (i < x.length && i < y.length && x[i] === y[i]) i++;
  let j = 0; while (j < x.length - i && j < y.length - i && x[x.length - 1 - j] === y[y.length - 1 - j]) j++;
  const cut = (w) => w.slice(Math.max(0, i - 3), w.length - j + 3).join(' ').slice(0, 300);
  return `    app   : …${cut(x)}…\n    pagina: …${cut(y)}…`;
};

let problems = 0;
const out = [];
const bad = (m) => { problems++; out.push(m); };

/* 3. la versione */
const siteVer = /version:\s*(\d+),\s*date:\s*'([\d-]+)'/.exec(read('src/i18n/langs.ts'));
if (+siteVer[1] !== APP_VERSION) bad(`versione: il sito dice ${siteVer[1]} (LEGAL_VERSION), l'app (${REF}) dice CONSENT_VERSION ${APP_VERSION}`);

const heads = JSON.parse(read('src/legal/heads.json'));
const summary = [];
for (const lang of LANGS) {
  const cat = catalog(lang);
  const fill = (k) => String(cat[k]).replace(/\{appName\}/g, 'Ski Maps').replace(/\{contact\}/g, CONTACT).replace(/\{controller\}/g, CONTROLLER).replace(/^• /, '');
  const expected = blocks.map((b) => ({ tag: b.kind, text: (b.lead ?? '') + fill(b.key), key: b.key }));
  const page = items(read(`src/legal/privacy.${lang}.html`));
  const mine = page.filter((p) => p.tag !== 'h3').slice(0, expected.length);
  let same = 0;
  expected.forEach((e, i) => {
    const p = mine[i];
    if (p && p.tag === e.tag && p.text === e.text) same++;
    else bad(`${lang}: blocco ${i + 1} «${e.key}»${p && p.tag !== e.tag ? ` (tag ${p.tag}, attesa ${e.tag})` : ''}\n${wordDiff(e.text, p ? p.text : '(manca)')}`);
  });
  /* 2. la testata */
  const h = heads[`privacy.${lang}`];
  const wantLede = String(cat['privacy.meta']).replace('{date}', cat['privacy.updated']).replace('{version}', String(APP_VERSION));
  if (h?.h1 !== cat['privacy.title']) bad(`${lang}: titolo «${h?.h1}» invece di «${cat['privacy.title']}» (privacy.title)`);
  if (h?.lede !== wantLede) bad(`${lang}: riga della versione «${h?.lede}» invece di «${wantLede}» (privacy.meta)`);
  summary.push(`${lang}: ${same}/${expected.length} blocchi identici all'app; testata e versione ${h?.h1 === cat['privacy.title'] && h?.lede === wantLede ? 'identiche' : 'DIVERSE'}`);

  /* 4. le parti senza testo nell'app: struttura contro l'inglese (per en e it non serve) */
  if (lang === 'en' || lang === 'it') continue;
  const struct = (file, onlySite) => {
    const html = read(`src/legal/${file}`);
    const rest = onlySite ? html.slice(html.indexOf('<span id="waiting-list">')) : html;
    return {
      tags: [...rest.matchAll(/<(h2|h3|p|ul|li|em|code)\b(?: id="([^"]+)")?[^>]*>/g)].map((m) => m[1] + (m[2] ? '#' + m[2] : '')).join(' '),
      ids: [...rest.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]).join(' '),
      numbers: (plain(rest).match(/\d+/g) ?? []).sort().join(' '),
      links: [...rest.matchAll(/href="([^"?]+)/g)].map((m) => m[1]).sort().join(' '),
      strong: [...rest.matchAll(/<strong>([^<]+)<\/strong>/g)].length,
    };
  };
  for (const [file, ref, onlySite] of [[`privacy.${lang}.html`, 'privacy.en.html', true], [`delete.${lang}.html`, 'delete.en.html', false]]) {
    const a = struct(ref, onlySite), b = struct(file, onlySite);
    for (const k of Object.keys(a)) if (String(a[k]) !== String(b[k])) bad(`${file}: struttura diversa da ${ref} (${k})\n    en    : ${String(a[k]).slice(0, 400)}\n    pagina: ${String(b[k]).slice(0, 400)}`);
  }
  summary.push(`${lang}: parti senza testo nell'app («Questo sito», «Fonti», pagina Elimina account): struttura uguale a en (confronto strutturale, NON di testo; traduzione non verificata)`);
}

console.log(`legal-vs-app: app ${APP} @ ${REF} · CONSENT_VERSION ${APP_VERSION} · sito LEGAL_VERSION ${siteVer[1]} · ${blocks.length} blocchi`);
console.log(summary.join('\n'));
if (problems) { console.error(`\n${out.join('\n')}\n\n${problems} differenze.`); process.exit(1); }
console.log('0 differenze.');
