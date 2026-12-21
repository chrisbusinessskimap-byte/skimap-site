/* Ciò che delle pagine dei comprensori non cambia con la lingua: quali frasi approvate accompagnano le tre situazioni («Qui, con Ski Maps»,
   nell'ordine del prompt), quali comprensori hanno già l'immagine della mappa e il percorso del giro mostrato. */
import type { ImageMetadata } from 'astro';
import superski from '../assets/maps/superski.jpg';
import skirama from '../assets/maps/skirama.jpg';
import vialattea from '../assets/maps/vialattea.jpg';
import monterosa from '../assets/maps/monterosa.jpg';
import monterosaTreValli from '../assets/maps/monterosa-trevalli.jpg';
import livigno from '../assets/maps/livigno.jpg';
import altosangro from '../assets/maps/altosangro.jpg';
import campofelice from '../assets/maps/campofelice.jpg';
import ovindoli from '../assets/maps/ovindoli.jpg';
import type { AreaId, Say } from '../content/types';

export const SITUATIONS: Record<AreaId, [Say, Say, Say]> = {
  superski: ['level', 'return', 'bus'],
  skirama: ['voice', 'level', 'return'],
  vialattea: ['return', 'level', 'offline'],
  monterosa: ['return', 'level', 'offline'],
  livigno: ['bus', 'level', 'return'],
  altosangro: ['voice', 'level', 'return'],
  campofelice: ['level', 'voice', 'return'],
  ovindoli: ['level', 'voice', 'return'],
};

export const TIMES = ['10:42', '15:40', '17:05'];

/* immagini prese dall'app (A70, 21-12; solo mappa, senza interfaccia né posizione, ritagliate 2:1): chi non ce l'ha non mostra la sezione «La mappa» */
export const MAPS: Partial<Record<AreaId, ImageMetadata>> = { superski, skirama, vialattea, monterosa, livigno, altosangro, campofelice, ovindoli };
/* la traccia che si disegna sull'anteprima (RouteLine): nelle coordinate dell'immagine (920×460), ricavata dal giro «Sellaronda in senso antiorario»
   mostrato dall'app nello stesso scatto (la riga azzurra, 21-12). Va rifatta per ogni immagine nuova. */
export const MAP_ROUTES: Partial<Record<AreaId, string>> = {
  superski: 'M641,104C639,102 635,101 632,101C629,100 625,101 622,101C619,100 615,100 612,99C609,99 605,98 602,98C599,97 596,96 592,95C589,95 586,95 582,95C579,95 576,94 572,95C569,96 566,97 563,98C560,99 557,102 554,103C551,104 548,103 544,103C541,103 538,103 534,103C531,103 528,103 524,103C521,103 517,103 514,102C511,101 509,98 506,96C503,94 501,92 498,90C495,88 492,86 490,84C487,83 484,80 482,78C479,77 476,74 474,73C471,72 467,72 464,73C462,74 460,78 457,80C455,82 451,83 448,83C445,83 442,80 439,80C436,79 433,81 430,83C426,84 424,86 420,87C417,87 414,86 410,86C407,86 404,87 400,87C397,87 394,87 390,87C387,87 384,87 380,87C377,86 374,85 371,84C368,83 365,81 362,79C359,78 357,75 354,74C351,72 348,70 345,70C341,69 337,69 335,70C333,72 332,76 331,79C329,82 328,85 326,88C325,91 324,94 323,98C322,101 320,104 319,107C318,110 317,113 316,116C314,119 313,122 312,126C311,129 309,132 308,135C307,138 305,141 305,144C305,148 306,151 307,154C308,157 309,160 311,163C313,166 316,168 318,170C321,172 323,175 324,178C325,181 325,185 325,188C325,191 323,195 322,198C321,200 319,203 317,206C315,209 313,211 311,214C309,217 307,219 305,222C304,225 301,228 301,231C301,234 303,238 303,241C303,244 302,248 301,251C301,254 301,258 300,261C298,264 297,267 294,269C292,271 288,272 286,274C284,276 282,278 282,280C283,282 287,285 290,286C293,288 295,291 298,292C301,293 305,294 308,295C311,296 315,296 318,297C320,299 322,302 325,304C328,306 330,308 333,310C335,312 338,314 341,316C344,317 347,319 350,321C352,323 355,325 358,327C360,329 363,331 366,332C369,334 372,336 375,337C378,338 382,338 385,339C388,340 391,342 394,343C397,345 400,346 403,348C406,349 409,351 412,353C414,354 417,356 420,358C423,359 426,361 429,362C432,364 435,366 437,368C440,371 441,374 444,376C446,378 450,379 452,381C455,382 458,384 461,385C464,387 467,390 470,390C473,390 477,389 480,388C483,387 486,384 488,382C490,380 493,378 495,375C497,372 499,369 501,367C504,365 507,363 510,362C513,362 517,362 520,362C523,362 527,363 530,363C533,363 537,364 540,363C543,363 546,360 548,358C551,357 554,355 557,354C560,353 564,353 567,352C570,352 573,350 576,348C579,347 582,345 585,344C588,342 591,340 594,339C597,338 600,337 604,336C607,335 610,333 613,332C616,331 619,330 622,329C626,329 629,328 632,327C635,327 640,326 642,325C644,323 646,319 645,317C644,315 639,313 636,312C634,310 630,310 627,309C624,307 621,306 618,304C615,302 613,300 612,297C611,294 611,290 611,287C611,283 611,280 611,277C611,273 612,270 613,267C613,264 614,260 616,258C618,255 622,253 624,252C627,250 630,249 632,246C635,244 636,241 638,238C639,235 641,232 642,229C642,226 643,222 643,219C643,216 640,213 639,210C637,207 635,204 634,201C634,198 634,194 635,191C636,188 638,185 638,182C638,178 638,175 638,172C637,168 636,165 636,162C636,158 636,155 637,152C638,148 639,145 640,142C641,139 642,136 642,132C643,129 645,126 645,123C645,119 645,116 644,113C644,110 643,105 641,104Z',
};
/* «Tre valli sci ai piedi»: lo stesso scatto dell'app (A70, 21-12), inquadrato sul giro e senza la traccia dell'app; la traccia è ricavata dalla riga azzurra
   che l'app disegna sul giro nello stesso scatto (da Champoluc ad Alagna), nelle coordinate dell'immagine (920×460). */
export const TOUR_MAPS: Record<string, { image: ImageMetadata; route: string }> = {
  'tre-valli': { image: monterosaTreValli, route: 'M203,318L203,242L229,235L244,236L277,224L283,209L307,197L317,184L347,177L360,179L383,200L393,214L408,225L413,223L421,227L430,228L448,225L463,232L468,230L532,236L550,242L564,236L576,227L584,203L617,158L635,144L694,168L747,197L754,205L760,205L795,226L811,231L835,249L845,251' },
};
export const MAP_CREDIT = '© OpenMapTiles © OpenStreetMap contributors';

export const TOUR_ROUTES: Record<string, string> = {
  'tre-valli-sci-ai-piedi': 'Champoluc → Colle Bettaforca → Stafal → Passo dei Salati → Alagna',
};

/* il paese principale di ogni comprensorio e la regione, per i dati strutturati (SkiResort) */
export const MAIN_TOWN: Record<AreaId, { name: string; lat: number; lon: number; region: string }> = {
  superski: { name: 'Corvara', lat: 46.551, lon: 11.877, region: 'Alto Adige / Südtirol' },
  skirama: { name: 'Madonna di Campiglio', lat: 46.229, lon: 10.826, region: 'Trentino' },
  vialattea: { name: 'Sestriere', lat: 44.958, lon: 6.879, region: 'Piemonte' },
  monterosa: { name: 'Champoluc', lat: 45.832, lon: 7.732, region: 'Valle d’Aosta' },
  livigno: { name: 'Livigno', lat: 46.538, lon: 10.136, region: 'Lombardia' },
  altosangro: { name: 'Roccaraso', lat: 41.846, lon: 14.083, region: 'Abruzzo' },
  campofelice: { name: 'Rocca di Cambio', lat: 42.217, lon: 13.483, region: 'Abruzzo' },
  ovindoli: { name: 'Ovindoli', lat: 42.136, lon: 13.512, region: 'Abruzzo' },
};
