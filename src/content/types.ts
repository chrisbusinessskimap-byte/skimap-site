/* La forma del contenuto: una sola per tutte e cinque le lingue. Se una lingua manca di un campo, tsc/astro check lo dice
   (è la prima parte del controllo di parità; la seconda guarda le pagine costruite). I campi `html` possono contenere
   <span data-claim="id"> (una frase-promessa, voce in claims.json) e <a>; sono testi nostri, non di terzi. */
import type { Lang } from '../i18n/langs';
import type { Group } from '../data/areas';

export type Where = 'trentino' | 'piedmont-france' | 'aosta-piedmont' | 'lombardy' | 'abruzzo' | 'veneto-trentino-southtyrol';
export type Screen = 'esplora' | 'percorso' | 'guida';
export type PhotoKey = 'seceda' | 'skirama' | 'vialattea' | 'monterosa' | 'livigno' | 'altosangro' | 'campofelice' | 'ovindoli';
export type AreaId = 'superski' | 'skirama' | 'vialattea' | 'monterosa' | 'livigno' | 'altosangro' | 'campofelice' | 'ovindoli';

export interface Meta { title: string; description: string }

export interface Content {
  lang: Lang;
  /* gli stessi percorsi nelle altre lingue li dà src/i18n/routes.ts */
  ui: {
    skip: string; menu: string; close: string; language: string; homeAria: string; mainNav: string;
    download: string;
    nav: { how: string; areas: string; tours: string; territory: string; about: string; help: string };
    storeOn: string; tested: string; screenCaption: string;
    screenAlt: Record<Screen, string>; photoAlt: Record<PhotoKey, string>;
    wait: { label: string; ph: string; send: string; note: string; privacy: string; ok: string; invalid: string; fail: string };
    footer: { privacy: string; deleteAccount: string; sources: string; languages: string; copyright: string; operators: string };
    breadcrumbHome: string; seeAll: string; photoBy: string; photoCrop: string;
  };
  chooser: { title: string; description: string; h1: string; pick: string };
  home: {
    meta: Meta; eyebrowLead: string; eyebrow: string; h1: string[]; lede: string;
    moments: { eyebrow: string; h: string; lede: string; items: { time: string; title: string; text: string; screen: Screen }[] };
    areas: { eyebrow: string; h: string; lede: string; groups: Record<Group, string> };
    privacyEyebrow: string; closing: string[];
  };
  how: {
    meta: Meta; eyebrow: string; h1: string[]; lede: string; toc: string;
    chapters: { id: string; title: string; text: string; screen?: Screen }[];
    privacyList: string[]; privacyMore: string;
  };
  areas: {
    meta: Meta; eyebrow: string; h1: string[]; lede: string;
    groupLines: Record<Group, string>; card: Record<AreaId, string>;
    choose: { eyebrow: string; h: string; items: { h: string; p: string }[] };
    operators: { h: string; p: string; cta: string };
    where: Record<Where, string>; statZones: string;
  };
  area: {
    metaTitle: string; metaDescription: string; /* {name} {km} {lifts} */
    /* il titolo o la descrizione di un comprensorio che non seguono il modello (chiave = id del manifest) */
    metaOverrides: { vialattea: Partial<Meta>; superski: Partial<Meta> };
    km: string; lifts: string; top: string; zones: string;
    download: string; subnav: { zones: string; app: string; reach: string }; zonesTitle: string; zonesSingle: string;
    appTitle: string; appPackZones: string; appPackSingle: string; appReturn: string; appBus: string;
    reachTitle: string; reach: { car: [string, string]; train: [string, string]; plane: [string, string] };
    numbersNote: string; notAffiliated: string;
  };
  about: { meta: Meta; eyebrow: string; h1: string; paras: string[]; photoAlt: string; write: string };
  help: { meta: Meta; eyebrow: string; h1: string; lede: string; items: { q: string; a: string }[] };
  sources: {
    meta: Meta; eyebrow: string; h1: string; lede: string;
    osmTitle: string; osm: string;
    fontsTitle: string; fonts: string; photosTitle: string; photos: string; mapTitle: string; map: string; appTitle: string; app: string;
  };
  territory: {
    meta: Meta; eyebrow: string; h1: string; lede: string; cta: string;
    blocks: { h: string; p: string }[];
    form: {
      title: string; lede: string; name: string; org: string; mail: string; area: string; msg: string;
      send: string; note: string; turnstile: string; ok: string; invalid: string; fail: string;
    };
  };
  legal: { privacy: Meta; delete: Meta; other: string };
  download: {
    title: string; h1: string; lede: string; play: string; soon: string; ios: string; openApp: string; openAppNote: string;
    needApp: string; back: string; qr: string;
  };
  notFound: { title: string; h1: string; text: string; back: string };
}
