/* La forma del contenuto: una sola per tutte e cinque le lingue. Se una lingua manca di un campo, tsc/astro check lo dice
   (è la prima parte del controllo di parità; la seconda guarda le pagine costruite). I campi `html` possono contenere
   <span data-claim="id"> (una frase-promessa, voce in claims.json) e <a>; sono testi nostri, non di terzi. */
import type { Lang } from '../i18n/langs';
import type { Group } from '../data/areas';
import type { PlaceId } from '../data/places';

export type Where = 'trentino' | 'piedmont-france' | 'aosta-piedmont' | 'lombardy' | 'abruzzo' | 'veneto-trentino-southtyrol';
export type Screen = 'esplora' | 'percorso' | 'guida';
export type PhotoKey = 'seceda' | 'skirama' | 'vialattea' | 'monterosa' | 'livigno' | 'altosangro' | 'campofelice' | 'ovindoli';
export type AreaId = 'superski' | 'skirama' | 'vialattea' | 'monterosa' | 'livigno' | 'altosangro' | 'campofelice' | 'ovindoli';

/* le cinque frasi approvate (F2–F6) che le pagine dei comprensori ripetono */
export type Say = 'return' | 'bus' | 'voice' | 'level' | 'offline';
export interface AreaGuide { hero: string; headline?: string; place: string[]; moments: string[]; car?: string; train?: string; plane?: string }

export interface Meta { title: string; description: string }

export interface Content {
  lang: Lang;
  /* gli stessi percorsi nelle altre lingue li dà src/i18n/routes.ts */
  ui: {
    skip: string; menu: string; close: string; language: string; homeAria: string; mainNav: string;
    download: string;
    nav: { how: string; areas: string; tours: string; territory: string; about: string; help: string };
    storeOn: string; storeSoon: string; playSoonAlt: string; tested: string; screenCaption: string;
    screenAlt: Record<Screen, string>; photoAlt: Record<PhotoKey, string>;
    wait: { label: string; ph: string; send: string; note: string; privacy: string; ok: string; invalid: string; fail: string };
    footer: {
      product: string; areas: string; app: string; legal: string;
      privacy: string; deleteAccount: string; sources: string; languages: string;
      notAffiliated: string; credits: string; reliefCredit: string; copyright: string; legalNote: string;
    };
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
    downloadMap: string; zonesTitle: string; zonesH: string; zoneMore: string; zonesAll: string;
    zoneLines: Record<string, string>;
    map: { eyebrow: string; h: string; text: string; single: string; note: string; open: string; alt: string };
    placeEyebrow: string; dayEyebrow: string; dayH: string;
    say: Record<Say, string>;
    /* la fascia «Sellaronda» in fondo alle situazioni del Superski (Figma 3:2) */
    sellaBand: { line: string; cta: string };
    tour: { status: string; estimated: string; level: string };
    sticky: { title: string; note: string; cta: string };
    reachTitle: string; reachH: string; by: { car: string; train: string; plane: string };
    guide: Record<AreaId, AreaGuide>;
    numbersNote: string; notAffiliated: string;
  };
  places: {
    regions: { southtyrol: string; trentino: string };
    villagesTitle: string; appTitle: string;
    /* F1 adattata al complemento: «di questa zona» (località) e «delle zone del giro» (Sellaronda) */
    pack: string; packTour: string;
    items: Record<PlaceId, { title: string; description: string; h1: string; intro: string; car: string; train: string }>;
  };
  tours: {
    meta: Meta; h1: string;
    /* le etichette «In arrivo» (con la frase-promessa marcata), «Altri giri» */
    soon: string; seeTour: string; moreEyebrow: string; moreH: string;
    cards: {
      sellaronda: string; treValli: string;
      grandeGuerra: { name: string; line: string }; super8: { name: string; line: string }; cime: { name: string; line: string };
    };
    sellaronda: {
      meta: Meta; eyebrow: string; h1: string; hero: string;
      passEyebrow: string; passH: string; intro: string;
      /* Gardena, Campolongo, Pordoi, Sella: l'ordine del Figma */
      passes: string[];
      valleysTitle: string; villages: { gardena: string; fassa: string; arabba: string; badia: string };
      sensesEyebrow: string; sensesH: string;
      clockwise: { title: string; text: string }; counter: { title: string; text: string };
      /* 09:30, 13:00, 15:40: nel secondo e nel terzo il testo è una delle frasi approvate (chiave di area.say) */
      moments: { title: string; text: string }[];
    };
    /* «Tre valli sci ai piedi» (Figma 26:521, 26:652); il nome resta in italiano in tutte le lingue */
    treValli: {
      meta: Meta; eyebrow: string; hero: string;
      stagesEyebrow: string; stagesH: string; stages: { name: string; line: string }[];
      whoEyebrow: string; whoH: string; who: { title: string; text: string }[];
      /* 09:00, 13:00, 15:40: nel secondo e nel terzo il testo è una delle frasi approvate (chiave di area.say) */
      moments: { title: string; text: string }[];
      /* la riga della card «Sellaronda» in «Altri giri» */
      sellaCard: string;
    };
  };
  /* «Chi siamo» dal Figma 30:1433 / 30:1564 (testi di Christian, 21-12): testata con la foto, «Come la costruiamo», «Chi c'è dietro» */
  about: {
    meta: Meta; eyebrow: string; h1: [string, string]; lede: string; write: string;
    methodEyebrow: string; methodH: string; method: { title: string; text: string }[];
    whoEyebrow: string; whoH: string; who: string[]; whoStrong: string;
    name: string; role: string; note: string; btn: string; photoAlt: string;
  };
  help: { meta: Meta; eyebrow: string; h1: string; lede: string; items: { q: string; a: string }[] };
  sources: {
    meta: Meta; eyebrow: string; h1: string; lede: string;
    osmTitle: string; osm: string; reliefTitle: string; relief: string;
    fontsTitle: string; fonts: string; photosTitle: string; photos: string; mapTitle: string; map: string; appTitle: string; app: string; todo: string;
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
    title: string; h1: string; lede: string; android: string; openApp: string; openAppNote: string;
    needApp: string; back: string; qr: string;
  };
  notFound: { title: string; h1: string; text: string; back: string };
}
