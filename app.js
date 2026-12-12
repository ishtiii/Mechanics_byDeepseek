/* ==========================================================
   PHY 0533 1203D — Application controller
   ========================================================== */
(function () {
  'use strict';
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const ORDER = ['ch0', 'ch1', 'ch2', 'ch3', 'ch4'];
  const STORAGE_KEY = 'phy0533.state.v1';

  const state = (() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  })();
  state.studied    = state.studied    || {};
  state.theme      = state.theme      || 'ivory';
  state.revision   = state.revision   || false;
  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

  /* ---------- Chapter injection ---------- */
  function renderChapters() {
    const main = $('#book-main');
    const chapters = window.BOOK_CHAPTERS || {};
    let html = '';
    ORDER.forEach(id => {
      const c = chapters[id];
      if (c && c.html) html += c.html;
    });
    main.innerHTML = html;
    // Inject study checkbox after each section
    $$('.chapter section.card[id]').forEach(sec => {
      const row = document.createElement('div');
      row.className = 'study-row';
      const checked = state.studied[sec.id] ? 'checked' : '';
      row.innerHTML = `<label><input type="checkbox" data-study-id="${sec.id}" ${checked}> Mark as studied</label>`;
      sec.appendChild(row);
    });
  }

  /* ---------- Table of contents ---------- */
  function buildTOC() {
    const toc = $('#toc');
    const chapters = window.BOOK_CHAPTERS || {};
    let html = '';
    ORDER.forEach(id => {
      const c = chapters[id];
      if (!c) return;
      if (c.part) html += `<div class="toc-unit">${c.part}</div>`;
      const href = c.anchor || `#${id}`;
      html += `<a href="${href}" class="toc-chapter" data-toc-id="${id}"><span class="num">${c.num || ''}</span><span>${c.title}</span></a>`;
      if (Array.isArray(c.sections) && c.sections.length) {
        html += `<div class="toc-sections">`;
        c.sections.forEach(s => {
          html += `<a href="#${s.id}" data-section-id="${s.id}"><span class="num">${s.num}</span><span>${s.title}</span></a>`;
        });
        html += `</div>`;
      }
    });
    toc.innerHTML = html;
  }

  /* ---------- KaTeX ---------- */
  function renderMath() {
    if (typeof renderMathInElement !== 'function') return;
    renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '\\[', right: '\\]', display: true },
        { left: '$',  right: '$',  display: false },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false,
      errorColor: '#cc0000',
      ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
    });
  }

  /* ---------- Theme ---------- */
  function initTheme() {
    const btn = $('#themeBtn');
    const setTheme = t => {
      document.documentElement.setAttribute('data-theme', t);
      state.theme = t; save();
    };
    setTheme(state.theme);
    const cycle = ['ivory', 'sepia', 'dark'];
    btn.addEventListener('click', () => {
      const next = cycle[(cycle.indexOf(state.theme) + 1) % 3];
      setTheme(next);
    });
  }

  /* ---------- Revision mode ---------- */
  function initRevision() {
    const btn = $('#revBtn');
    const set = v => {
      document.body.classList.toggle('rev', v);
      btn.setAttribute('aria-pressed', v ? 'true' : 'false');
      state.revision = v; save();
    };
    set(state.revision);
    btn.addEventListener('click', () => set(!state.revision));
  }

  /* ---------- Search ---------- */
  function initSearch() {
    const input = $('#searchInput');
    const results = $('#searchResults');
    const tocLinks = $$('#toc a');

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        results.hidden = true; results.innerHTML = '';
        tocLinks.forEach(a => (a.style.display = ''));
        return;
      }
      // Filter TOC
      tocLinks.forEach(a => {
        const t = a.textContent.toLowerCase();
        a.style.display = t.includes(q) ? '' : 'none';
      });
      // Search body
      const hits = [];
      $$('.chapter h1, .chapter h2, .chapter h3, .chapter p, .chapter .key, .chapter .env, .chapter .must').forEach(el => {
        const txt = el.textContent;
        if (txt.toLowerCase().includes(q)) {
          let target = el;
          while (target && !target.id && target !== document.body) target = target.parentElement;
          if (target && target.id) {
            const ctx = txt.slice(Math.max(0, txt.toLowerCase().indexOf(q) - 30), txt.toLowerCase().indexOf(q) + q.length + 30);
            hits.push({ id: target.id, title: (el.querySelector('h2,h3') || el).textContent.slice(0, 90), ctx });
          }
        }
      });
      const uniq = [];
      const seen = new Set();
      hits.forEach(h => { if (!seen.has(h.id)) { seen.add(h.id); uniq.push(h); } });
      if (!uniq.length) {
        results.innerHTML = '<div class="search-empty">No matches found.</div>';
      } else {
        results.innerHTML = uniq.slice(0, 12).map(h =>
          `<a href="#${h.id}"><span>${escapeHtml(h.title)}</span><span class="rs-ctx">…${escapeHtml(h.ctx)}…</span></a>`
        ).join('');
      }
      results.hidden = false;
    });
    input.addEventListener('blur', () => setTimeout(() => (results.hidden = true), 200));
    input.addEventListener('focus', () => { if (input.value.trim()) results.hidden = false; });
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ---------- Study progress ---------- */
  function initStudyProgress() {
    const total = $$('.chapter section.card[id]').length;
    const update = () => {
      const done = Object.keys(state.studied).filter(k => state.studied[k]).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      $('#progressPct').textContent = pct + '%';
      $('#progressFill').style.width = pct + '%';
    };
    document.addEventListener('change', e => {
      if (e.target.matches('[data-study-id]')) {
        state.studied[e.target.dataset.studyId] = e.target.checked;
        save(); update();
      }
    });
    update();
  }

  /* ---------- Expand / collapse all ---------- */
  function initExpand() {
    const btn = $('#expandBtn');
    let allOpen = false;
    btn.addEventListener('click', () => {
      allOpen = !allOpen;
      $$('details').forEach(d => (d.open = allOpen));
    });
  }

  /* ---------- Copy LaTeX ---------- */
  function initCopyLatex() {
    $$('.katex-display').forEach(el => {
      const tex = el.querySelector('annotation')?.textContent || '';
      if (!tex) return;
      const wrap = document.createElement('div');
      wrap.className = 'latex-wrap';
      el.parentNode.insertBefore(wrap, el);
      wrap.appendChild(el);
      const btn = document.createElement('button');
      btn.className = 'copy-tex';
      btn.type = 'button';
      btn.textContent = 'Copy LaTeX';
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(tex);
          btn.textContent = '✓ Copied';
          setTimeout(() => (btn.textContent = 'Copy LaTeX'), 1200);
        } catch {
          btn.textContent = 'Copy failed';
        }
      });
      wrap.appendChild(btn);
    });
  }

  /* ---------- Sidebar (mobile) ---------- */
  function initSidebar() {
    const menuBtn = $('#menuBtn');
    const backdrop = $('#backdrop');
    menuBtn.addEventListener('click', () => document.body.classList.toggle('side-open'));
    backdrop.addEventListener('click', () => document.body.classList.remove('side-open'));
    $('#toc').addEventListener('click', e => {
      if (e.target.closest('a') && window.innerWidth <= 1024) {
        document.body.classList.remove('side-open');
      }
    });
  }

  /* ---------- Scroll spy + back-to-top ---------- */
  function initScrollSpy() {
    const btn = $('#backToTop');
    const sectionEls = $$('[id^="s"], .chapter[id]');
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const id = en.target.id;
          $$('#toc a').forEach(a => {
            const match = a.getAttribute('href') === '#' + id;
            a.setAttribute('aria-current', match ? 'true' : 'false');
          });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sectionEls.forEach(el => io.observe(el));

    window.addEventListener('scroll', () => {
      btn.hidden = window.scrollY < 600;
    }, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- Quiz grader ---------- */
  function initQuizzes() {
    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-quiz-check]');
      if (!btn) return;
      const group = btn.closest('.quiz');
      if (!group) return;
      const qs = $$('.quiz-q', group);
      let score = 0;
      qs.forEach(q => {
        const picked = q.querySelector('input:checked');
        const correct = q.dataset.answer;
        const fb = q.querySelector('.fb');
        if (!fb) return;
        if (picked && picked.value === correct) {
          q.classList.add('ok'); q.classList.remove('bad');
          fb.textContent = '✓ Correct'; fb.style.color = 'var(--green)';
          score++;
        } else {
          q.classList.add('bad'); q.classList.remove('ok');
          fb.textContent = '✗ Correct answer: ' + correct;
          fb.style.color = 'var(--warn-border)';
        }
      });
      const out = group.querySelector('.score');
      if (out) out.textContent = `Score: ${score} / ${qs.length}`;
    });
  }

  /* ---------- Simulations ---------- */
  function initProjectileSim() {
    const root = document.getElementById('sim-projectile');
    if (!root) return;
    const canvas = root.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const v0 = root.querySelector('[data-p=v0]');
    const th = root.querySelector('[data-p=theta]');
    const v0Out = root.querySelector('[data-out=v0]');
    const thOut = root.querySelector('[data-out=theta]');
    const rOut = root.querySelector('[data-out=range]');
    const hOut = root.querySelector('[data-out=height]');
    const tOut = root.querySelector('[data-out=time]');
    const g = 9.81;
    const W = canvas.width = 620, H = canvas.height = 300;
    const padL = 40, padR = 20, padB = 30, padT = 20;

    function draw() {
      const V = +v0.value, T = (+th.value) * Math.PI / 180;
      const vx = V * Math.cos(T), vy = V * Math.sin(T);
      const Tf = 2 * vy / g, R = vx * Tf, Hm = (vy * vy) / (2 * g);
      v0Out.textContent = V.toFixed(1) + ' m/s';
      thOut.textContent = th.value + '°';
      rOut.textContent = R.toFixed(2) + ' m';
      hOut.textContent = Hm.toFixed(2) + ' m';
      tOut.textContent = Tf.toFixed(2) + ' s';

      const maxX = Math.max(R, 1), maxY = Math.max(Hm, 1);
      const sx = (W - padL - padR) / maxX;
      const sy = (H - padT - padB) / maxY;
      const s = Math.min(sx, sy);
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = '#a89f8b'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(padL, H - padB); ctx.lineTo(W - padR, H - padB);
      ctx.moveTo(padL, padT); ctx.lineTo(padL, H - padB); ctx.stroke();
      ctx.fillStyle = '#6b6b6b'; ctx.font = '11px sans-serif';
      ctx.fillText('x (m)', W - padR - 30, H - padB + 16);
      ctx.fillText('y (m)', padL - 28, padT + 10);

      ctx.strokeStyle = '#7a1f1f'; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 200; i++) {
        const t = (i / 200) * Tf;
        const x = padL + vx * t * s;
        const y = H - padB - (vy * t - 0.5 * g * t * t) * s;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    [v0, th].forEach(el => el.addEventListener('input', draw));
    draw();
  }

  function initDampedSim() {
    const root = document.getElementById('sim-damped');
    if (!root) return;
    const canvas = root.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const gIn = root.querySelector('[data-p=gamma]');
    const wIn = root.querySelector('[data-p=omega]');
    const gOut = root.querySelector('[data-out=gamma]');
    const wOut = root.querySelector('[data-out=omega]');
    const W = canvas.width = 620, H = canvas.height = 220;
    const w0 = 1.0;

    function draw() {
      const gamma = +gIn.value, omega = +wIn.value;
      gOut.textContent = gamma.toFixed(2);
      wOut.textContent = omega.toFixed(2);
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = '#d8d2c4';
      ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke();
      // Response curve: amplitude vs. omega/omega0
      const A = w => 1 / Math.sqrt((w0 * w0 - w * w) ** 2 + 4 * gamma * gamma * w * w);
      ctx.strokeStyle = '#7a1f1f'; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let px = 0; px < W; px++) {
        const w = (px / W) * 3;
        const y = H / 2 - A(w) * (H - 40);
        px === 0 ? ctx.moveTo(px, y) : ctx.lineTo(px, y);
      }
      ctx.stroke();
      // Marker at current omega
      const w = omega;
      const y = H / 2 - A(w) * (H - 40);
      const px = (w / 3) * W;
      ctx.fillStyle = '#1e3a5f';
      ctx.beginPath(); ctx.arc(px, y, 5, 0, Math.PI * 2); ctx.fill();
    }
    [gIn, wIn].forEach(el => el.addEventListener('input', draw));
    draw();
  }

  function initFourierSim() {
    const root = document.getElementById('sim-fourier');
    if (!root) return;
    const canvas = root.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width = 620, H = canvas.height = 220;
    const waveformSel = root.querySelector('[data-p=wave]');
    const nRange = root.querySelector('[data-p=n]');
    const nOut = root.querySelector('[data-out=n]');

    function draw() {
      const n = +nRange.value;
      nOut.textContent = n;
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = '#d8d2c4';
      ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke();
      const type = waveformSel.value;
      ctx.strokeStyle = '#7a1f1f'; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let px = 0; px < W; px++) {
        const t = (px / W) * 2 * Math.PI;
        let y = 0;
        if (type === 'square') {
          for (let k = 1; k <= n; k += 2) y += (4 / Math.PI) * Math.sin(k * t) / k;
        } else if (type === 'saw') {
          for (let k = 1; k <= n; k++) y += (2 / Math.PI) * Math.sin(k * t) / k * (k % 2 ? 1 : -1);
        } else {
          for (let k = 1; k <= n; k += 2) y += (8 / (Math.PI * Math.PI)) * Math.cos(k * t) / (k * k);
        }
        const py = H / 2 - y * (H / 4);
        px === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    waveformSel.addEventListener('change', draw);
    nRange.addEventListener('input', draw);
    draw();
  }

  function initCarnotSim() {
    const root = document.getElementById('sim-carnot');
    if (!root) return;
    const canvas = root.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const t1 = root.querySelector('[data-p=t1]');
    const t2 = root.querySelector('[data-p=t2]');
    const t1Out = root.querySelector('[data-out=t1]');
    const t2Out = root.querySelector('[data-out=t2]');
    const effOut = root.querySelector('[data-out=eff]');
    const W = canvas.width = 620, H = canvas.height = 260;

    function draw() {
      const T1 = +t1.value, T2 = +t2.value;
      t1Out.textContent = T1 + ' K';
      t2Out.textContent = T2 + ' K';
      const eff = Math.max(0, 1 - T2 / T1);
      effOut.textContent = (eff * 100).toFixed(1) + '%';
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = '#a89f8b';
      ctx.beginPath(); ctx.moveTo(40, H - 30); ctx.lineTo(W - 20, H - 30);
      ctx.moveTo(40, 20); ctx.lineTo(40, H - 30); ctx.stroke();
      // Two isotherms + two adiabats
      const p1 = 4, v1 = 1, v2 = 2, v3 = 3, v4 = 1.7;
      const scale = 40;
      ctx.strokeStyle = '#7a1f1f'; ctx.lineWidth = 2;
      // Isotherm T1: p = p1*v1/v
      ctx.beginPath();
      for (let v = v1; v <= v2; v += 0.02) { const p = p1 * v1 / v; const x = 40 + v * scale * 1.6; const y = H - 30 - p * scale * 1.6; v === v1 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke();
      // Isotherm T2 (lower pressure)
      ctx.beginPath();
      const pC = (p1 * v1 / v2) * (T2 / T1);
      for (let v = v4; v <= v3; v += 0.02) { const p = pC * v4 / v; const x = 40 + v * scale * 1.6; const y = H - 30 - p * scale * 1.6; v === v4 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke();
      // Adiabats (sketch)
      ctx.strokeStyle = '#1e3a5f';
      ctx.beginPath();
      for (let v = v2; v <= v3; v += 0.02) { const p = (p1 * v1 / v2) * Math.pow(v2 / v, 1.4); const x = 40 + v * scale * 1.6; const y = H - 30 - p * scale * 1.6; v === v2 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke();
      ctx.beginPath();
      for (let v = v4; v <= v1; v += 0.02) { const p = pC * v4 / v * Math.pow(v4 / v, 0.4); const x = 40 + v * scale * 1.6; const y = H - 30 - p * scale * 1.6; v === v4 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke();
    }
    [t1, t2].forEach(el => el.addEventListener('input', () => {
      // enforce t1 > t2
      if (+t1.value <= +t2.value) t1.value = +t2.value + 50;
      draw();
    }));
    draw();
  }

  function initBlackbodySim() {
    const root = document.getElementById('sim-blackbody');
    if (!root) return;
    const canvas = root.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const tIn = root.querySelector('[data-p=temperature]');
    const tOut = root.querySelector('[data-out=temperature]');
    const peakOut = root.querySelector('[data-out=peak]');
    const W = canvas.width = 620, H = canvas.height = 260;
    const h = 6.626e-34, c = 3e8, kB = 1.381e-23;

    function planck(lam, T) {
      return (8 * Math.PI * h * c) / Math.pow(lam, 5) / (Math.exp(h * c / (lam * kB * T)) - 1);
    }
    function draw() {
      const T = +tIn.value;
      tOut.textContent = T + ' K';
      const peakNm = (2.898e-3 / T) * 1e9;
      peakOut.textContent = peakNm.toFixed(0) + ' nm';
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = '#a89f8b';
      ctx.beginPath(); ctx.moveTo(40, H - 30); ctx.lineTo(W - 20, H - 30);
      ctx.moveTo(40, 20); ctx.lineTo(40, H - 30); ctx.stroke();
      // Planck curve across wavelengths 100 - 3000 nm
      const lamMin = 100e-9, lamMax = 3000e-9;
      let maxY = 0;
      const pts = [];
      for (let i = 0; i <= 200; i++) {
        const lam = lamMin + (lamMax - lamMin) * (i / 200);
        const y = planck(lam, T);
        pts.push([lam, y]);
        if (y > maxY) maxY = y;
      }
      ctx.strokeStyle = '#7a1f1f'; ctx.lineWidth = 2;
      ctx.beginPath();
      pts.forEach(([lam, y], i) => {
        const px = 40 + (lam - lamMin) / (lamMax - lamMin) * (W - 60);
        const py = H - 30 - (y / maxY) * (H - 70);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      });
      ctx.stroke();
      // Peak marker
      const peakLam = 2.898e-3 / T;
      if (peakLam >= lamMin && peakLam <= lamMax) {
        const px = 40 + (peakLam - lamMin) / (lamMax - lamMin) * (W - 60);
        ctx.strokeStyle = '#1e3a5f'; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(px, 20); ctx.lineTo(px, H - 30); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#1e3a5f';
        ctx.fillText('λ_m', px + 4, 30);
      }
      // Rayleigh-Jeans (divergent) faint curve
      ctx.strokeStyle = 'rgba(168,67,47,.35)'; ctx.setLineDash([3, 3]);
      ctx.beginPath();
      const rjMax = 3 * planck(lamMax, T);
      for (let i = 0; i <= 200; i++) {
        const lam = lamMin + (lamMax - lamMin) * (i / 200);
        const y = (8 * Math.PI * kB * T) / Math.pow(lam, 4);
        const px = 40 + (lam - lamMin) / (lamMax - lamMin) * (W - 60);
        const py = H - 30 - Math.min(1, y / (rjMax + 1)) * (H - 70);
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke(); ctx.setLineDash([]);
    }
    tIn.addEventListener('input', draw);
    draw();
  }

  /* ---------- Boot ---------- */
  function boot() {
    renderChapters();
    buildTOC();
    renderMath();
    initTheme();
    initRevision();
    initSearch();
    initStudyProgress();
    initExpand();
    initCopyLatex();
    initSidebar();
    initScrollSpy();
    initQuizzes();
    initProjectileSim();
    initDampedSim();
    initFourierSim();
    initCarnotSim();
    initBlackbodySim();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
