(() => {
  const root = document.documentElement;
  root.classList.add('js');

  // ----- Textos según idioma -----
  const EN = (root.lang || 'es').startsWith('en');
  const T = EN
    ? { toLight: 'Switch to light theme', toDark: 'Switch to dark theme', copied: 'Email copied', locale: 'en-US' }
    : { toLight: 'Cambiar a tema claro', toDark: 'Cambiar a tema oscuro', copied: 'Correo copiado', locale: 'es-CL' };

  // ----- Tema claro / oscuro -----
  const themeBtn = document.querySelector('.theme-btn');
  const currentTheme = () =>
    root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const syncThemeLabel = () => {
    if (!themeBtn) return;
    const dark = currentTheme() === 'dark';
    themeBtn.setAttribute('aria-label', dark ? T.toLight : T.toDark);
    themeBtn.setAttribute('aria-pressed', String(dark));
  };
  if (themeBtn) {
    if (!root.dataset.theme) root.dataset.theme = currentTheme();
    syncThemeLabel();
    themeBtn.addEventListener('click', () => {
      root.dataset.theme = currentTheme() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('k2d-theme', root.dataset.theme); } catch (e) {}
      syncThemeLabel();
    });
  }

  // ----- Menú móvil -----
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav');
  const closeMenu = () => { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  }

  // ----- Página actual en el menú -----
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
  });

  // ----- Sección activa al hacer scroll (portada) -----
  const anchorLinks = [...document.querySelectorAll('.nav a[href^="#"]:not(.nav-cta)')];
  if (anchorLinks.length && 'IntersectionObserver' in window) {
    const map = new Map(anchorLinks.map(a => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          anchorLinks.forEach(a => a.classList.remove('active'));
          map.get(en.target.id)?.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }

  // ----- Header, progreso de lectura y volver arriba -----
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.progress');
  const toTop = document.querySelector('.to-top');
  const onScroll = () => {
    const y = scrollY;
    header?.classList.toggle('scrolled', y > 8);
    toTop?.classList.toggle('show', y > 900);
    if (y < 240) anchorLinks.forEach(l => l.classList.remove('active'));
    if (progress) {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop?.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  // ----- Aparición suave al hacer scroll -----
  const reveal = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    reveal.forEach((el, i) => {
      el.style.transitionDelay = `${(Number(el.dataset.reveal) || 0) * 70}ms`;
      io.observe(el);
    });
  } else {
    reveal.forEach(el => el.classList.add('in'));
  }

  // ----- Copiar correo -----
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const label = btn.querySelector('span');
      const original = label.textContent;
      try { await navigator.clipboard.writeText(btn.dataset.copy); label.textContent = T.copied; }
      catch (e) { label.textContent = btn.dataset.copy; }
      setTimeout(() => { label.textContent = original; }, 2000);
    });
  });

  // ----- Filtro de la tabla de los 16 problemas -----
  const filters = document.querySelector('[data-filter-for]');
  if (filters) {
    const rows = document.querySelectorAll(`#${filters.dataset.filterFor} tbody tr`);
    filters.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      filters.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.f;
      rows.forEach(r => { r.hidden = f !== 'all' && r.dataset.group !== f; });
    });
  }
  // =========================================================
  // Efectos de mouse y scroll
  // =========================================================
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ----- Números que cuentan al aparecer -----
  const counters = document.querySelectorAll('[data-count]');
  const fmt = new Intl.NumberFormat(T.locale);
  const runCount = el => {
    const target = Number(el.dataset.count);
    if (reduced || !target) { el.textContent = fmt.format(target); return; }
    const t0 = performance.now(), dur = 1200;
    const step = now => {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = fmt.format(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  };

  // ----- Elementos que se "dibujan" al entrar en pantalla -----
  const drawables = document.querySelectorAll('.process, .bars');
  if ('IntersectionObserver' in window) {
    const once = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        if (el.matches('[data-count]')) runCount(el); else el.classList.add('drawn');
        once.unobserve(el);
      });
    }, { threshold: 0.35 });
    counters.forEach(el => once.observe(el));
    drawables.forEach(el => once.observe(el));
  } else {
    drawables.forEach(el => el.classList.add('drawn'));
  }

  // ----- Simulador de umbrales de magnitud de efecto -----
  const thr = document.querySelector('.thr-demo');
  if (thr) {
    const D = JSON.parse(thr.dataset.thr);
    const $ = s => thr.querySelector(s);
    const zones = $('.thr-zones'), ci = $('.thr-ci'), range = $('input[type=range]'), out = $('.thr-out');
    const mag = $('.thr-mag'), ciLbl = $('.thr-ci-lbl'), ciTxt = $('.thr-ci-txt'), judg = $('.thr-judg'), legend = $('.thr-legend');
    const outTabs = [...thr.querySelectorAll('.thr-outs .thr-tab')];
    const precTabs = [...thr.querySelectorAll('.thr-prec .thr-tab')];
    const pct = v => `${Math.min(Math.max(v / D.max, 0), 1) * 100}%`;
    const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
    let cur = 0, k = D.k[1];
    const drawZones = () => {
      const t = D.outcomes[cur];
      const edges = [0, ...t, Infinity];
      zones.innerHTML = D.cats.map((c, i) => {
        const a = Math.min(edges[i], D.max), b = Math.min(edges[i + 1], D.max);
        const w = (b - a) / D.max * 100;
        return `<div class="thr-zone z${i}" style="left:${a / D.max * 100}%;width:${w}%">${w > 15 ? c : ''}</div>`;
      }).join('');
      legend.textContent = D.cats.map((c, i) =>
        i === 0 ? `${c} < ${t[0]}` : i < 3 ? `${c} ${t[i - 1]}–${t[i] - 1}` : `${c} ≥ ${t[2]}`).join(' · ');
    };
    // Valores negativos = el intervalo incluye daño (más eventos); para la categoría cuentan como trivial
    const cat = v => { const t = D.outcomes[cur]; return v < t[0] ? 0 : v < t[1] ? 1 : v < t[2] ? 2 : 3; };
    const update = () => {
      const e = Number(range.value);
      // El ancho del intervalo depende de la cantidad de evidencia, no del tamaño del efecto
      const lo = Math.round(e - 16 * k), hi = Math.round(e + 15 * k);
      out.textContent = e;
      ci.style.left = pct(lo);
      ci.style.width = `calc(${pct(hi)} - ${pct(lo)})`;
      const vlo = Math.max(lo, 0), vhi = Math.min(hi, D.max);
      ci.querySelector('.thr-est').style.setProperty('--e', `${(e - vlo) / Math.max(vhi - vlo, 1) * 100}%`);
      const c = cat(e), cl = cat(lo), ch = cat(hi);
      mag.textContent = D.cats[c];
      mag.className = `thr-chip thr-mag z${c}`;
      ciLbl.textContent = lo < 0 ? fill(D.r_ci_neg, { lo: -lo, hi }) : fill(D.r_ci, { lo, hi });
      const low = lo < 0 ? D.harm : D.cats[cl].toLowerCase();
      const crosses = cl !== ch || lo < 0;
      ciTxt.textContent = crosses ? fill(D.r_from_to, { a: low, b: D.cats[ch].toLowerCase() }) : fill(D.r_one, { a: D.cats[cl] });
      judg.textContent = crosses ? D.j_cross : D.j_ok;
      judg.classList.toggle('warn', crosses);
    };
    const pick = (tabs, b) => tabs.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    outTabs.forEach(b => b.addEventListener('click', () => { cur = Number(b.dataset.i); pick(outTabs, b); drawZones(); update(); }));
    precTabs.forEach(b => b.addEventListener('click', () => { k = D.k[Number(b.dataset.k)]; pick(precTabs, b); update(); }));
    range.addEventListener('input', update);
    drawZones(); update();
  }

  // ----- Portafolio: línea vertical que se llena y paso activo (uno o más flujos por página) -----
  const pipelines = [...document.querySelectorAll('.pipeline')].map(el => ({ el, steps: [...el.querySelectorAll('.pl-step')] }));
  if (pipelines.length) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const mid = innerHeight * 0.55;
      pipelines.forEach(({ el, steps }) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--p', Math.min(Math.max((mid - r.top) / r.height, 0), 1).toFixed(4));
        let active = -1;
        steps.forEach((s, i) => { if (s.getBoundingClientRect().top < mid) active = i; });
        if (r.bottom < mid) active = steps.length; // flujo ya recorrido: todos los pasos quedan hechos
        steps.forEach((s, i) => {
          s.classList.toggle('active', i === active);
          s.classList.toggle('done', i < active);
        });
      });
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    update();
  }

  // ----- Video de YouTube: se carga solo al apretar «play» (más rápido y sin cookies antes de tiempo) -----
  document.querySelectorAll('a.video-embed[data-yt]').forEach(link => {
    link.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      const box = document.createElement('div');
      box.className = 'video-embed';
      const frame = document.createElement('iframe');
      frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.yt}?autoplay=1&rel=0`;
      frame.title = link.dataset.title || 'Video';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.allowFullscreen = true;
      box.appendChild(frame);
      link.replaceWith(box);
      frame.focus();
    });
  });

  if (reduced) return;

  // ----- Foco de luz que sigue al cursor en las tarjetas -----
  if (finePointer) {
    document.querySelectorAll('.problem-card, .fact, .card, .rule, .contact-card, .pager a')
      .forEach(el => {
        el.classList.add('spot');
        el.addEventListener('pointermove', e => {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--mx', `${e.clientX - r.left}px`);
          el.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
        el.addEventListener('pointerleave', () => {
          el.style.removeProperty('--mx');
          el.style.removeProperty('--my');
        });
      });

    // ----- Botones magnéticos -----
    document.querySelectorAll('.btn-primary, .btn-light').forEach(btn => {
      btn.classList.add('magnetic');
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  // ----- Portada: el diagrama se inclina levemente siguiendo al mouse -----
  const hero = document.querySelector('.home-hero');
  const art = document.querySelector('.hero-visual svg');
  if (hero && art && finePointer) {
    let tiltX = 0, tiltY = 0, raf = 0;
    const paint = () => { raf = 0; art.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`; };
    const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      tiltY = ((e.clientX - r.left) / r.width - 0.5) * 6;
      tiltX = -((e.clientY - r.top) / r.height - 0.5) * 5;
      queue();
    });
    hero.addEventListener('pointerleave', () => { tiltX = tiltY = 0; queue(); });
  }

})();
