import type { Lang } from './i18n/langs';

/* Gli store. Si cambia qui, non con una variabile d'ambiente: così il diff dice che cosa si pubblica.
   Oggi l'app è sull'App Store; su Android è ancora in test chiuso, quindi Google Play non ha alcun collegamento:
   il suo badge «Presto su» non è cliccabile (StoreBadges) e chi è su Android lascia l'email (/scarica).
   Un collegamento per lingua, nello store del paese della lingua (l'inglese va su `us`).
   Collegamenti puliti: il codice campagna `ct=` richiede il provider id (`pt=`) dell'account App Store Connect, che non è configurato. */
export const STORES = {
  appStoreId: '6843389101',
  appStoreUrl: {
    it: 'https://apps.apple.com/it/app/id6843389101',
    en: 'https://apps.apple.com/us/app/id6843389101',
    de: 'https://apps.apple.com/de/app/id6843389101',
    fr: 'https://apps.apple.com/fr/app/id6843389101',
    es: 'https://apps.apple.com/es/app/id6843389101',
  } satisfies Record<Lang, string>,
};

export const appStoreUrl = (lang: Lang): string => STORES.appStoreUrl[lang];
