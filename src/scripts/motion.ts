/* Animazioni leggere (CSS + questo script, nessuna libreria). Tutto spento con `prefers-reduced-motion: reduce`: lo script esce subito
   e le pagine restano come sono. Senza JavaScript le pagine sono già complete: gli stati «nascosti» li mette solo lo script, e solo
   per ciò che sta sotto la piega (nessuna animazione sulla foto di testa: l'LCP non cambia, e niente sposta il layout: solo opacity e transform). */

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce) {
  document.documentElement.classList.add('js-motion');
  reveal();
  routes();
  counts();
  parallax();
  stickyBar();
}

/* 3. titoli e card salgono di 12 px con dissolvenza, una volta sola; nelle griglie sfalsate di 60 ms */
function reveal() {
  const sections = document.querySelectorAll<HTMLElement>('main > section:not(.hero):not(.closing)');
  const items: HTMLElement[] = [];
  const grids = '.grid, .grid4, .moments, .four, .ways, .says, .chips, .senses, .choices, .list';
  sections.forEach((s) => {
    s.querySelectorAll<HTMLElement>('.sec-head').forEach((e) => items.push(e));
    s.querySelectorAll<HTMLElement>(grids).forEach((g) => {
      [...g.children].forEach((c, i) => { (c as HTMLElement).style.setProperty('--i', String(Math.min(i, 8))); items.push(c as HTMLElement); });
    });
  });
  const below = items.filter((e) => e.getBoundingClientRect().top > innerHeight * 0.92);
  if (!below.length) return;
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      const el = en.target as HTMLElement;
      io.unobserve(el);
      el.classList.add('is-in');
      /* finita la comparsa si toglie l'attributo: la card torna a comandare le sue transizioni (hover, ecc.) */
      setTimeout(() => { el.removeAttribute('data-rv'); el.classList.remove('is-in'); }, 500 + Number(el.style.getPropertyValue('--i') || 0) * 60 + 100);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  below.forEach((e) => { e.setAttribute('data-rv', ''); io.observe(e); });
}

/* 1. la linea del percorso si disegna (1,6 s), poi un puntino la percorre una volta e si ferma all'arrivo */
function routes() {
  const svgs = document.querySelectorAll<SVGSVGElement>('[data-route]');
  if (!svgs.length) return;
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      const svg = en.target as SVGSVGElement;
      io.unobserve(svg);
      svg.classList.add('is-drawn');
      setTimeout(() => runDot(svg), 1600);
    }
  }, { threshold: 0.45 });
  svgs.forEach((s) => io.observe(s));
}

function runDot(svg: SVGSVGElement) {
  const path = svg.querySelector<SVGPathElement>('path.line');
  const dot = svg.querySelector<SVGCircleElement>('.dot');
  if (!path || !dot) return;
  const len = path.getTotalLength();
  const dur = 2200;
  const t0 = performance.now();
  const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / dur);
    const p = path.getPointAtLength(len * ease(t));
    dot.setAttribute('cx', String(p.x));
    dot.setAttribute('cy', String(p.y));
    if (t < 1) requestAnimationFrame(step);
  };
  dot.classList.add('is-on');
  requestAnimationFrame(step);
}

/* 4. l'ora conta in avanti dai 25 minuti prima (~600 ms) quando la card entra in vista */
function counts() {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  if (!els.length) return;
  const fmt = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      const el = en.target as HTMLElement;
      io.unobserve(el);
      const m = /^(\d{1,2}):(\d{2})$/.exec(el.dataset.count || '');
      if (!m) continue;
      const end = +m[1] * 60 + +m[2];
      const start = end - 25;
      const t0 = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / 600);
        el.textContent = fmt(Math.round(start + (end - start) * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = el.dataset.count!;
      };
      requestAnimationFrame(step);
    }
  }, { threshold: 0.6 });
  els.forEach((e) => io.observe(e));
}

/* 2. parallasse molto lieve dei telefoni in testata (al massimo 12 px), solo da computer */
function parallax() {
  const box = document.querySelector<HTMLElement>('[data-parallax]');
  if (!box || !matchMedia('(min-width: 1024px) and (hover: hover)').matches) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const y = Math.min(scrollY, 900);
    box.style.setProperty('--pb', `${Math.min(6, y * 0.012).toFixed(2)}px`);
    box.style.setProperty('--pf', `${Math.min(12, y * 0.024).toFixed(2)}px`);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
}

/* 6. la barra di download su telefono compare scorrendo in giù dopo la testata e si nasconde scorrendo in su */
function stickyBar() {
  const bar = document.querySelector<HTMLElement>('[data-sticky]');
  if (!bar) return;
  const head = document.querySelector<HTMLElement>('main > .hero, main > .page-top');
  let last = scrollY;
  let ticking = false;
  const update = () => {
    ticking = false;
    const y = scrollY;
    const after = head ? y > head.offsetTop + head.offsetHeight : y > innerHeight;
    const dy = y - last;
    if (!after) bar.classList.remove('is-shown');
    else if (dy > 4) bar.classList.add('is-shown');
    else if (dy < -4) bar.classList.remove('is-shown');
    if (Math.abs(dy) > 4) last = y;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
}
