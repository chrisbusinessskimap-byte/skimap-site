/* I nomi locali doppi (parte B): in italiano il nome resta com'è; in tedesco prima il tedesco; nelle altre lingue il tedesco fra
   parentesi. Con due nomi uniti da « · », anche il tedesco mette l'italiano fra parentesi, così i punti medi non si sommano. */
import type { Lang } from '../i18n/langs';

export function localName(lang: Lang, it: string, de?: string): string {
  if (!de || lang === 'it') return it;
  if (lang !== 'de') return `${it} (${de})`;
  return it.includes(' · ') ? `${de} (${it})` : `${de} · ${it}`;
}
