/* Gli store. Si cambia qui, non con una variabile d'ambiente: così il diff dice che cosa si pubblica.
   `live: false` = al posto dei badge resta la lista d'attesa (Waitlist) e il flusso di /scarica di oggi.
   Gli id li dà Christian. I collegamenti portano la provenienza «sito» (`utm_source=sito`, `ct=sito`):
   sul sito non c'è nessuno strumento di analisi, la leggono le console degli store. */
export const STORES = {
  live: false,
  appStoreId: '',
  playId: 'com.skimap',
};

export const playUrl = (campaign: string): string =>
  `https://play.google.com/store/apps/details?id=${STORES.playId}&referrer=${encodeURIComponent(`utm_source=sito&utm_medium=site&utm_campaign=${campaign}`)}`;

export const appStoreUrl = (id: string): string | null => (id ? `https://apps.apple.com/app/id${id}?ct=sito&mt=8` : null);
