import type { Content } from './types';

/* Italiano: la lingua di partenza. I testi della home, di «Come funziona» e dei comprensori seguono il Figma (pagina «Sito»);
   «Chi siamo» e le domande vengono da `main` (A5). Le frasi-promessa hanno un id (data-claim) e una voce in claims.json:
   dove il Figma promette più di quanto il contratto permette, qui c'è la forma pubblicabile. */
const it: Content = {
  lang: 'it',
  ui: {
    skip: 'Vai al contenuto', menu: 'Menu', close: 'Chiudi', language: 'Lingua', homeAria: 'Ski Maps, pagina iniziale', mainNav: 'Sezioni del sito',
    download: 'Scarica l’app',
    nav: { how: 'Come funziona', areas: 'Comprensori', tours: 'Giri', territory: 'Per il territorio', about: 'Chi siamo', help: 'Aiuto' },
    storeOn: 'Scarica su',
    tested: '<span data-claim="provata-maestri">Provata dai maestri di sci</span>',
    screenCaption: 'Esempio dichiarato · Schermata d’esempio: orari e tempi non sono dati dal vivo.',
    screenAlt: { esplora: 'Esempio: la mappa di Esplora con piste e impianti del Dolomiti Superski', percorso: 'Esempio: un percorso con i tempi per livello e l’avviso sull’ultima salita', guida: 'Esempio: la guida in pista, con la prossima svolta e l’ora di arrivo' },
    photoAlt: { seceda: 'Pista battuta al Seceda, in Val Gardena, con il Sassolungo sullo sfondo', skirama: 'Madonna di Campiglio sotto la neve, con le montagne sullo sfondo', vialattea: 'Nuvole basse sulla valle vista dalle piste di Sestriere', monterosa: 'Cime innevate sopra un mare di nuvole', livigno: 'Livigno all’imbrunire, con le piste sopra il paese', altosangro: 'Roccaraso innevata sotto il cielo sereno', campofelice: 'Piste e sciatori nella conca di Campo Felice', ovindoli: 'Sciatori su una pista di Ovindoli, sotto una cresta di roccia' },
    wait: { label: 'La tua email', ph: 'la-tua@email.it', send: 'Avvisami', note: '<span data-claim="avvisami-una-volta">Ti scriviamo una sola volta, quando esce su Google Play. Niente newsletter.</span> L’iPhone arriva dopo.', privacy: 'Informativa privacy', ok: 'Fatto. Ti scriviamo quando Ski Maps esce su Google Play.', invalid: 'Serve un indirizzo email valido.', fail: 'Non siamo riusciti a registrare l’iscrizione. Scrivici a' },
    footer: {
      privacy: 'Privacy', deleteAccount: 'Elimina account', sources: 'Fonti e licenze', languages: 'Lingue', copyright: '© 2026 Ski Maps',
      operators: 'Impianti, consorzi, scuole sci, rifugi e noleggi: lasciaci i tuoi riferimenti',
    },
    breadcrumbHome: 'Ski Maps', seeAll: 'Tutti i comprensori', photoBy: 'Foto', photoCrop: 'ritagliata',
  },
  chooser: { title: 'Ski Maps · Italiano · English · Deutsch · Français · Español', description: 'Ski Maps, il navigatore per sciatori. Scegli la lingua.', h1: 'Ski Maps', pick: 'Scegli la lingua' },
  home: {
    meta: { title: 'Ski Maps · Mappa piste offline e navigatore per lo sci', description: 'Mappa delle piste da scaricare e usare senza rete: navighi pista dopo pista e Ski Maps ti avvisa se riesci a rientrare in tempo. Otto comprensori tra Dolomiti, Alpi e Appennino.' },
    eyebrowLead: 'Dolomiti · Alpi · Appennino — ',
    eyebrow: 'Inverno 2026/27',
    h1: ['Scegli dove.', 'Sai già quando.'],
    lede: 'Ski Maps ti porta <span data-claim="percorso-pista-per-pista">pista dopo pista</span> e <span data-claim="rientro-in-tempo">ti avvisa se riesci a rientrare in tempo</span>. <span data-claim="offline-percorso">Il percorso attivo resta sul telefono e funziona anche senza rete.</span>',
    moments: {
      eyebrow: 'Come funziona', h: 'Una giornata, tre momenti.',
      lede: 'Prima di partire scegli il giro per il tuo livello. In pista ti guida a voce. Nel pomeriggio ti dice quando tornare.',
      items: [
        { time: '10:42', title: 'Prima di partire', text: '<span data-claim="livello-tuo">Tre percorsi per lo stesso posto: principiante, intermedio, esperto.</span> Ognuno con il suo tempo, <span data-claim="tempi-stimati">stimato e sempre più preciso con l’uso</span>.', screen: 'percorso' },
        { time: '11:04', title: 'In pista', text: '<span data-claim="voce-a-voce">Indicazioni a voce, svolta per svolta.</span> <span data-claim="offline-percorso">Il percorso attivo resta sul telefono e funziona anche senza rete.</span>', screen: 'guida' },
        { time: '15:40', title: 'Il rientro', text: '<span data-claim="rientro-in-tempo">Ti avvisa se l’ultimo impianto chiude prima del tuo arrivo in valle,</span> dove l’orario è annunciato.', screen: 'percorso' },
      ],
    },
    areas: {
      eyebrow: 'Comprensori', h: 'Otto comprensori, uno alla volta.',
      lede: '<span data-claim="pacchetto-comprensorio">Scegli dove vai: scarichi le mappe di quel comprensorio una volta, a casa.</span>',
      groups: { dolomiti: 'Dolomiti', 'western-alps': 'Alpi occidentali', lombardy: 'Lombardia', apennines: 'Appennino' },
    },
    privacyEyebrow: 'Privacy',
    closing: ['La montagna', 'all’ora giusta.'],
  },
  how: {
    meta: { title: 'Come funziona · Ski Maps', description: 'Cinque capitoli, in ordine di giornata: il quando, la guida in pista, il tuo livello, il rientro e la privacy.' },
    eyebrow: 'Come funziona', h1: ['Sapere dove andare', 'è metà del lavoro.', 'L’altra metà è sapere quando.'],
    lede: 'Cinque capitoli, in ordine di giornata. Ogni schermata è l’app vera, con dati d’esempio.',
    toc: 'I capitoli',
    chapters: [
      { id: 'il-quando', title: 'Il quando', text: 'Il tempo di un percorso dipende dall’ora in cui parti: <span data-claim="tempi-stimati">le attese agli impianti cambiano nella giornata, e i tempi sono stimati e sempre più precisi con l’uso.</span>', screen: 'percorso' },
      { id: 'in-pista', title: 'In pista', text: '<span data-claim="voce-a-voce">Indicazioni a voce, svolta per svolta.</span> <span data-claim="offline-percorso">Il percorso attivo resta sul telefono e funziona anche senza rete.</span> <span data-claim="tasca-android">Su Android la guida continua con il telefono in tasca.</span>', screen: 'guida' },
      { id: 'livello', title: 'Per il tuo livello', text: '<span data-claim="livello-tuo">Principiante, intermedio, esperto: tre giri diversi, non lo stesso giro colorato in tre modi.</span> Mai una pista sopra il tuo livello.', screen: 'percorso' },
      { id: 'rientro', title: 'Il rientro', text: '<span data-claim="rientro-in-tempo">Se un impianto chiude prima del tuo arrivo, lo sai in tempo per cambiare strada,</span> dove l’orario è annunciato.', screen: 'percorso' },
      { id: 'privacy', title: 'Privacy', text: 'Cosa resta sul telefono, cosa arriva a noi e perché.' },
    ],
    privacyList: [
      '<span data-claim="posizione-sul-telefono">La posizione resta sul telefono, se non scegli tu di inviare le tracce.</span>',
      '<span data-claim="diagnostica-consenso">La diagnostica parte solo con il tuo consenso.</span>',
      '<span data-claim="account-facoltativo">Funziona senza registrarti: l’account è facoltativo.</span>',
      '<span data-claim="cancellare-dati">I tuoi dati si cancellano dal telefono con un tocco, dal server su richiesta o alla scadenza.</span>',
      '<span data-claim="no-cookie-sito">Questo sito non usa cookie e non carica niente da altri siti.</span>',
    ],
    privacyMore: 'Leggi l’informativa completa',
  },
  areas: {
    meta: { title: 'Mappe delle piste di 8 comprensori · Ski Maps', description: 'Mappe delle piste offline di otto comprensori: Dolomiti Superski, Vialattea, Skirama, Monterosa Ski, Livigno, Alto Sangro, Campo Felice e Ovindoli.' },
    eyebrow: 'Comprensori', h1: ['Dove si scia', 'con Ski Maps'],
    lede: 'Otto comprensori, dalle Dolomiti all’Appennino. <span data-claim="pacchetto-comprensorio">Per ognuno scarichi la mappa una volta, a casa, e in pista l’app ti porta dove vuoi andare.</span>',
    groupLines: { dolomiti: 'Le montagne patrimonio UNESCO, con i giri tra le valli più famosi delle Alpi.', 'western-alps': 'Grandi domini al confine con la Francia e ai piedi del Monte Rosa.', lombardy: 'Un paese in quota con due versanti di piste uno di fronte all’altro.', apennines: 'La neve a due ore da Roma e Napoli.' },
    card: { superski: 'Dodici valli, un solo skipass.', skirama: 'Dal Brenta all’Adamello, valle per valle.', vialattea: 'Le piste delle Olimpiadi di Torino 2006.', monterosa: 'Tre valli ai piedi del Monte Rosa.', livigno: 'Un paese a 1.800 metri, due versanti di piste.', altosangro: 'Roccaraso e la grande neve dell’Appennino.', campofelice: 'La neve più vicina a Roma.', ovindoli: 'Il Monte Magnola, nel parco Sirente-Velino.' },
    choose: {
      eyebrow: 'Come scegliere', h: 'Non sai dove andare?',
      items: [
        { h: 'Giri lunghi tra le valli', p: 'Dolomiti Superski, Vialattea, Monterosa Ski.' },
        { h: 'Un solo paese, tutto vicino', p: 'Livigno.' },
        { h: 'Un weekend da Roma o dal Sud', p: 'Campo Felice, Ovindoli, Alto Sangro.' },
      ],
    },
    operators: { h: 'Gestisci un comprensorio?', p: 'Impianti, consorzi, scuole sci, rifugi e noleggi: lasciaci i tuoi riferimenti e ti ricontattiamo noi.', cta: 'Per il territorio' },
    where: { trentino: 'Trentino', 'piedmont-france': 'Piemonte · Francia', 'aosta-piedmont': 'Valle d’Aosta · Piemonte', lombardy: 'Lombardia', abruzzo: 'Abruzzo', 'veneto-trentino-southtyrol': 'Alto Adige · Trentino · Veneto' },
    statZones: 'zone',
  },
  area: {
    metaTitle: 'Mappa piste {name} offline e navigatore · Ski Maps', metaDescription: 'Mappa piste {name} da usare offline: {km} km di piste e {lifts} impianti in mappa. Navighi pista dopo pista e sai se fai in tempo a rientrare.',
    metaOverrides: {
      vialattea: { title: 'Mappa piste Vialattea (Via Lattea) offline · Ski Maps' },
      superski: { description: 'Mappa piste Dolomiti Superski offline: {km} km e {lifts} impianti, da Cortina alla Val Gardena e all’Alta Badia. Navighi pista dopo pista e sai se fai in tempo a rientrare.' },
    },
    km: 'di piste in mappa', lifts: 'impianti', top: 'quota massima', zones: 'zone',
    downloadMap: 'Scarica la mappa di {name}',
    zonesTitle: 'Le {n} zone', zonesH: 'Scegli da dove parti.', zoneMore: 'Vedi la zona', zonesAll: 'Tutte le {n} zone',
    zoneLines: {
      cortina: 'Le Tofane, il Faloria e le Cinque Torri.',
      'plan-de-corones': 'Una montagna, piste su tutti i versanti.',
      'alta-badia': 'Corvara, Colfosco, La Villa, San Cassiano.',
      'val-gardena': 'Ortisei, Santa Cristina, Selva e l’Alpe.',
      'val-di-fassa': 'Canazei, Campitello, Moena, Carezza.',
      arabba: 'Il Passo Pordoi e il ghiacciaio della Marmolada.',
      'tre-cime': 'Sesto, San Candido e le Tre Cime.',
      'val-di-fiemme': 'Cavalese, Pampeago, Obereggen.',
      'san-martino': 'Sotto le Pale di San Martino.',
      'valle-isarco': 'La Plose, sopra Bressanone.',
      'alpe-lusia': 'Tra Moena e il Passo San Pellegrino.',
      civetta: 'Alleghe, Zoldo e la parete del Civetta.',
    },
    map: {
      eyebrow: 'La mappa', h: 'Guarda dove vai, prima di partire.',
      text: 'Piste, impianti e collegamenti tra le {n} zone, disegnati sui dati di Ski Maps.',
      single: 'Piste, impianti e collegamenti, disegnati sui dati di Ski Maps.',
      note: '<span data-claim="voce-a-voce">La mappa completa, con il percorso a voce, è nell’app.</span>',
      open: 'Apri la mappa nell’app', alt: 'Mappa delle piste di {name} nell’app Ski Maps',
    },
    placeEyebrow: 'Il posto', dayEyebrow: 'Qui, con Ski Maps', dayH: 'Una giornata qui, ora per ora.',
    say: {
      return: '<span data-claim="rientro-in-tempo">Ti avvisa se riesci a rientrare, sugli orari degli impianti, dove sono annunciati.</span>',
      bus: '<span data-claim="bus-treni">Bus e treni fra le valli, nello stesso percorso, dove sono scritti.</span>',
      voice: '<span data-claim="voce-a-voce">Indicazioni a voce, svolta per svolta.</span>',
      level: '<span data-claim="livello-tuo">Tre percorsi per lo stesso posto: principiante, intermedio, esperto.</span>',
      offline: '<span data-claim="offline-percorso">Il percorso attivo resta sul telefono e funziona anche senza rete.</span>',
    },
    tour: { status: 'Già nell’app', estimated: 'tempo stimato', level: 'intermedio' },
    sticky: { title: 'Mappa di {name}', note: 'Su iPhone e Android', cta: 'Scarica' },
    reachTitle: 'Come arrivare', reachH: 'Dalla strada alla prima pista.',
    by: { car: 'In auto', train: 'In treno', plane: 'In aereo' },
    guide: {
      superski: {
        hero: 'Dodici valli, un solo skipass. E il giro da chiudere prima che chiudano gli impianti.',
        headline: 'Passare da una valle all’altra, sugli sci.',
        place: [
          'Le Dolomiti sono patrimonio dell’umanità UNESCO, e Dolomiti Superski le attraversa da Cortina alla Val di Fiemme, tra Alto Adige, Trentino e Veneto. Il fascino è passare da una valle all’altra sugli sci: da Corvara ad Arabba, dalla Val Gardena alla Val di Fassa, attorno al Sella.',
          'È anche il posto dove è più facile ritrovarsi dalla parte sbagliata del passo a fine giornata. Le distanze sono grandi e ogni valle ha i suoi orari.',
        ],
        moments: [
          'Il giro tra le valli',
          'Il rientro dall’altra parte del passo',
          'Tornare in hotel senza sci',
        ],
        car: 'A22 del Brennero, uscite Bolzano Nord, Chiusa o Bressanone a seconda della zona.',
        train: 'Linea del Brennero fino a Bolzano o Bressanone, poi autobus di linea per le valli.',
        plane: 'Aeroporti più vicini: Bolzano, Innsbruck, Verona, Venezia.',
      },
      skirama: {
        hero: 'Dal Brenta all’Adamello, una rete di piste da scoprire valle per valle.',
        place: [
          'Skirama riunisce le aree del Trentino occidentale, ai piedi delle Dolomiti di Brenta e dell’Adamello. Il cuore è Madonna di Campiglio, collegata sugli sci a Pinzolo e a Folgarida-Marilleva. Più a nord c’è il Passo del Tonale, con il ghiacciaio Presena.',
          'Aree diverse fra loro: dal centro elegante di Campiglio alle piste larghe della Val di Sole, fino ai panorami sul Brenta dalla Paganella.',
        ],
        moments: [
          'Campiglio–Pinzolo–Folgarida in una giornata',
          'Le piste giuste per chi è con te',
          'L’ultimo collegamento verso il paese di partenza',
        ],
        car: 'A22 uscita Trento o San Michele all’Adige.',
        train: 'Treno fino a Trento, poi autobus di linea.',
      },
      vialattea: {
        hero: 'Le piste delle Olimpiadi di Torino 2006, tra Italia e Francia.',
        place: [
          'La Vialattea collega Sestriere, Sauze d’Oulx, Sansicario, Cesana, Claviere e, oltre confine, Montgenèvre. Nel 2006 qui si sono corse le gare olimpiche di sci alpino. È un dominio grande e con molti paesi, dove si scia da una valle all’altra e si può passare in Francia per pranzo.',
        ],
        moments: [
          'Andata in Francia, ritorno in Italia',
          'Un percorso per ogni livello nello stesso gruppo',
          'Nessun segnale in quota',
        ],
        car: 'A32 Torino–Bardonecchia, uscita Oulx.',
        train: 'Treno fino a Oulx, poi autobus di linea.',
      },
      monterosa: {
        hero: 'Tre valli ai piedi del Monte Rosa, collegate sugli sci.',
        place: [
          'Monterosa Ski unisce la Val d’Ayas (Champoluc), la valle di Gressoney e la Valsesia (Alagna), tra Valle d’Aosta e Piemonte. Si scia sotto i 4.000 del Monte Rosa, nei paesi della cultura walser. Alagna è conosciuta in tutta Europa per il fuoripista.',
        ],
        moments: [
          'Da una valle all’altra e ritorno',
          'Le piste per il tuo livello',
          'Quando il cellulare non prende',
        ],
        car: 'A5 Torino–Aosta, uscita Verrès per Champoluc e Pont-Saint-Martin per Gressoney; per Alagna, A26 uscita Romagnano Sesia.',
      },
      livigno: {
        hero: 'Un paese a 1.800 metri, due versanti di piste e la neve delle Olimpiadi 2026.',
        place: [
          'Livigno sta in una valle alta dell’Alta Valtellina, al confine con la Svizzera, ed è zona extradoganale. Le piste stanno sui due versanti, uno di fronte all’altro, con il paese in mezzo. Alle Olimpiadi di Milano Cortina 2026 ha ospitato snowboard e freestyle.',
        ],
        moments: [
          'Da un versante all’altro senza perdersi in paese',
          'Il percorso giusto per chi è con te',
          'Tornare al lato del paese dove alloggi',
        ],
        car: 'SS38 della Valtellina fino a Bormio, poi Passo del Foscagno. Dalla Svizzera, tunnel Munt la Schera (Zernez).',
        train: 'Fino a Tirano, poi autobus.',
      },
      altosangro: {
        hero: 'Roccaraso e l’Alto Sangro: la grande neve dell’Appennino.',
        place: [
          'Tra Roccaraso, Rivisondoli e Pescocostanzo, l’Alto Sangro è uno dei comprensori più estesi dell’Appennino. Si raggiunge in giornata da Roma, Napoli e dalla costa adriatica. Grandi altipiani, boschi di faggi e paesi di pietra a pochi minuti dalle piste.',
        ],
        moments: [
          'Collegamenti tra le aree',
          'Un percorso per ogni livello',
          'L’ultima risalita verso l’auto',
        ],
        car: 'A25 uscita Sulmona, poi SS17; da Napoli A1 uscita Caianello o San Vittore e statale per Castel di Sangro.',
        train: 'Fino a Sulmona o Castel di Sangro, poi autobus.',
      },
      campofelice: {
        hero: 'La neve più vicina a Roma.',
        place: [
          'Campo Felice è un grande altopiano sopra Rocca di Cambio, a meno di un’ora e mezza da Roma e a mezz’ora dall’Aquila. Le piste scendono dai monti tutto intorno alla conca, e dalla base vedi quasi tutto il comprensorio. È il posto della giornata sugli sci partendo la mattina da Roma.',
        ],
        moments: [
          'Scegliere il giro prima di salire',
          'Giornata corta, nessun tempo perso',
          'Tornare in tempo verso Roma',
        ],
        car: 'A24 Roma–L’Aquila, uscita Tornimparte, poi Rocca di Cambio. Oppure dall’Aquila, SS5bis.',
      },
      ovindoli: {
        hero: 'Il Monte Magnola, dentro il parco Sirente-Velino.',
        place: [
          'Ovindoli scia sul Monte Magnola, nel Parco regionale Sirente-Velino, con vista sulla Marsica. È vicino a Roma e piace a famiglie e scuole sci, con piste di ogni livello.',
        ],
        moments: [
          'Il percorso per chi impara',
          'Indicazioni a voce',
          'L’ultimo impianto',
        ],
        car: 'A24/A25 Roma–Pescara, uscita Celano, poi Ovindoli.',
      },
    },
    numbersNote: '<span data-claim="numeri-calcolati">Numeri calcolati sulla mappa di Ski Maps, possono differire da quelli ufficiali.</span> Dati della mappa © OpenStreetMap contributors (ODbL).',
    notAffiliated: 'Sito indipendente, non affiliato ai gestori. Il nome del comprensorio appartiene al suo titolare.',
  },
  about: {
    meta: { title: 'Chi siamo · Ski Maps', description: 'Chi c’è dietro Ski Maps: Christian, 22 anni, di Roma. Ingegneria energetica alle spalle, oggi la laurea magistrale in Strategic Management alla LUISS Guido Carli.' },
    eyebrow: 'Chi siamo', h1: 'Dietro Ski Maps.',
    paras: [
      'Ski Maps è il progetto di <strong>Christian</strong>, 22 anni, di Roma.',
      'Viene dall’ingegneria energetica e oggi frequenta la laurea magistrale in Strategic Management alla LUISS Guido Carli: competenze tecniche e visione di prodotto, messe al servizio di chi scia.',
      'Lo sviluppa con un obiettivo chiaro: dare a chi scia un navigatore che lo porti dove vuole arrivare, pista dopo pista e impianto dopo impianto, ovunque si trovi.',
      'Si parte dagli otto comprensori del lancio. Il traguardo sono le piste di tutto il mondo.',
    ],
    photoAlt: 'Foto di Christian, che sviluppa Ski Maps', write: 'Vuoi scrivergli?',
  },
  help: {
    meta: { title: 'Aiuto · Ski Maps', description: 'Domande frequenti su Ski Maps: quando esce, iPhone, uso senza rete, guida vocale, impianti chiusi, livelli, lingue e posizione.' },
    eyebrow: 'Aiuto', h1: 'Domande e risposte.', lede: 'Le risposte più frequenti. Se manca la tua, scrivici.',
    items: [
      { q: 'Quando esce?', a: '<span data-claim="store-in-arrivo">È in arrivo su Google Play.</span> Il pulsante «Scarica l’app» ti porta alla scheda appena è online.' },
      { q: 'C’è anche per iPhone?', a: '<span data-claim="store-in-arrivo">La versione per iPhone arriverà in seguito.</span>' },
      { q: 'Dove funziona?', a: '<span data-claim="otto-comprensori">Al lancio in otto comprensori: Dolomiti Superski, Vialattea, Skirama, Monterosa Ski, Livigno, Alto Sangro, Campo Felice e Ovindoli.</span>' },
      { q: 'Funziona senza rete?', a: '<span data-claim="offline-percorso">Il percorso attivo resta sul telefono e funziona anche senza rete.</span>' },
      { q: 'Devo guardare il telefono mentre scio?', a: '<span data-claim="voce-a-voce">No: le indicazioni arrivano a voce.</span> <span data-claim="tasca-android">Su Android la navigazione continua con il telefono in tasca.</span>' },
      { q: 'E se un impianto chiude?', a: '<span data-claim="rientro-in-tempo">Ski Maps ti avvisa se riesci a tornare in tempo, usando gli orari degli impianti dove sono annunciati.</span> Fuori stagione tace.' },
      { q: 'Va bene anche per chi inizia?', a: '<span data-claim="livello-tuo">Sì. Scegli il livello principiante e il percorso segue quello: mai una pista sopra il tuo livello.</span>' },
      { q: 'In che lingue è?', a: '<span data-claim="lingue-cinque">Italiano, inglese, tedesco, francese e spagnolo.</span>' },
      { q: 'Dove finisce la mia posizione?', a: '<span data-claim="posizione-sul-telefono">La posizione resta sul telefono, se non scegli tu di inviare le tracce.</span> <span data-claim="diagnostica-consenso">La diagnostica parte solo con il tuo consenso.</span> Dettagli nell’<a href="{privacy}">informativa privacy</a>.' },
      { q: 'Serve un account?', a: '<span data-claim="account-facoltativo">Funziona senza registrarti: l’account è facoltativo.</span>' },
      { q: 'Come cancello i miei dati?', a: '<span data-claim="cancellare-dati">Dal telefono con un tocco; dal server su richiesta o alla scadenza.</span> Per l’account c’è la pagina <a href="{delete}">Elimina account</a>.' },
    ],
  },
  sources: {
    meta: { title: 'Fonti e licenze · Ski Maps', description: 'Da dove vengono le mappe, le foto e i caratteri usati da questo sito.' },
    eyebrow: 'Fonti e licenze', h1: 'Da dove vengono le cose che vedi qui.',
    lede: 'Questa pagina elenca i crediti del sito. L’elenco completo delle fonti dei dati dell’app è nell’app (Impostazioni → Fonti e licenze) e nell’<a href="{privacy}">informativa</a>.',
    osmTitle: 'Mappe e numeri', osm: 'Piste e impianti vengono da OpenStreetMap (© OpenStreetMap contributors, licenza ODbL 1.0). Chilometri, impianti e quote dei comprensori sono calcolati sulla mappa di Ski Maps e possono differire da quelli ufficiali.',
    fontsTitle: 'Caratteri', fonts: 'Bricolage Grotesque e Hanken Grotesk, entrambi con licenza SIL Open Font License 1.1. I file sono sottoinsiemi latini serviti da questo sito; le licenze sono accanto ai file.',
    photosTitle: 'Foto dei comprensori', photos: 'Le foto sono di Wikimedia Commons: autore e licenza stanno sotto ogni foto, con il collegamento alla fonte. Le foto sono ritagliate.',
    mapTitle: 'La carta dell’app', map: '<span data-claim="carta-app-crediti">Nell’app la carta di base (strade, boschi, acque, nomi dei luoghi) è costruita da Ski Maps da OpenStreetMap sullo schema OpenMapTiles: © OpenMapTiles © OpenStreetMap contributors. L’ombreggiatura del rilievo e le isoipse vengono, in Italia, da TINITALY dell’INGV (CC BY 4.0; Tarquini et al. 2023, <a href="https://doi.org/10.13127/tinitaly/1.1">doi:10.13127/tinitaly/1.1</a>) e, fuori dall’Italia, da Copernicus WorldDEM-30 («produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved»; dati modificati). Le organizzazioni del programma Copernicus non sono responsabili dell’uso di questi dati e non approvano l’app. Da vicino, la foto del satellite è di MapTiler.</span>',
    appTitle: 'Altre fonti', app: 'I dati di quota, i confini e gli orari usati dall’app sono elencati nell’app e nell’informativa.',
  },
  territory: {
    meta: { title: 'Per il territorio · Ski Maps', description: 'Porta Ski Maps nel tuo comprensorio: un pilota per impianti, consorzi, scuole sci, rifugi e noleggi.' },
    eyebrow: 'Per il territorio', h1: 'Porta Ski Maps nel tuo comprensorio.',
    lede: 'Per impianti, consorzi, scuole sci, rifugi e noleggi. Questa stagione apriamo un pilota con pochi territori.',
    cta: 'Scrivici',
    blocks: [
      { h: 'Cosa ottiene il territorio', p: '<span data-claim="territorio-benefici">Gli ospiti sanno quando rientrare e se arrivano all’ultimo impianto, dove gli orari di chiusura sono annunciati.</span>' },
      { h: 'Cosa chiediamo', p: 'Orari degli impianti aggiornati e un referente. Per partire non servono integrazioni pesanti.' },
      { h: 'Come funziona il pilota', p: 'Un incontro, una stagione di prova e un rapporto alla fine. Le condizioni sono nell’offerta pilota.' },
    ],
    form: { title: 'Parliamone.', lede: 'Lasciaci i tuoi riferimenti e ti ricontattiamo noi.', name: 'Nome e cognome', org: 'Organizzazione', mail: 'Email di lavoro', area: 'Comprensorio', msg: 'Messaggio', send: 'Invia', note: '<span data-claim="territorio-dati-risposta">Non inserire dati personali di altre persone. <a href="{privacy}">Informativa privacy</a></span>', turnstile: 'Invio protetto da Cloudflare Turnstile.', ok: 'Grazie. Ti rispondiamo noi, all’indirizzo che hai scritto.', invalid: 'Controlla i campi: servono nome, ente, un’email valida e un messaggio.', fail: 'Non siamo riusciti a inviare il messaggio. Scrivici a' },
  },
  legal: {
    privacy: { title: 'Informativa privacy · Ski Maps', description: 'Informativa sulla privacy di Ski Maps: cosa resta sul telefono, cosa arriva ai nostri server e perché.' },
    delete: { title: 'Elimina account · Ski Maps', description: 'Come eliminare il tuo account Ski Maps, dall’app o senza l’app.' },
    other: '',
  },
  download: {
    title: 'Scarica Ski Maps', h1: 'Scarica Ski Maps', lede: 'L’app per sciare pista dopo pista.',
    play: 'Scarica su Google Play', soon: 'In arrivo su Google Play', ios: 'Per iPhone: in arrivo',
    openApp: 'Apri nell’app', openAppNote: 'Apre l’app e fa partire il download di {name}. Usa i tuoi dati: meglio con il Wi-Fi.',
    needApp: 'Se non si apre, serve l’app aggiornata: installala o aggiornala da Google Play e riprova.', back: 'Torna al sito', qr: 'Dal computer: inquadra il codice con il telefono.',
  },
  notFound: { title: 'Pagina non trovata · Ski Maps', h1: 'Questa pagina non c’è.', text: 'Forse l’indirizzo è cambiato. Torna alla pagina iniziale o scegli un comprensorio.', back: 'Pagina iniziale' },
};

export default it;
