/* Numeri dei giri come si scrivono in pagina: «23,3 km», «2 h 4 min». Mai la tilde (regola 8): «stimato» lo dice il testo accanto. */
export function fmtKm(m: number, lang: string): string {
  const km = (m / 1000).toFixed(1);
  return `${lang === 'en' ? km : km.replace('.', ',')} km`;
}

export function fmtDuration(min: number): string {
  const t = Math.round(min);
  const h = Math.floor(t / 60);
  const rest = t % 60;
  if (!h) return `${rest} min`;
  return rest ? `${h} h ${rest} min` : `${h} h`;
}
