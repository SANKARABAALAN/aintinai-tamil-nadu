/* =====================================================================
   Aintinai: One State, Five Worlds — Main Application Logic
   Pure Vanilla JavaScript · No frameworks or external libraries
   ===================================================================== */

(() => {
  'use strict';

  // ---------- Safe localStorage helpers ----------
  const storage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, val) {
      try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* ignore */ }
    }
  };

  // ---------- Global UI State ----------
  const state = {
    lang: storage.get('aintinai_lang', 'en'),
    theme: storage.get('aintinai_theme', 'dark'),
    stamps: storage.get('aintinai_stamps', []),
    travelerName: storage.get('aintinai_name', 'Aintinai Explorer'),
    customVlogs: storage.get('aintinai_vlogs', {}),
    activeFilter: 'all',
    searchQuery: '',
    lightboxList: [],
    lightboxIndex: 0
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---------- 1. Hero Slideshow & Day-to-Night Slider ----------
  function initHero() {
    const slidesWrap = $('#hero-slides');
    const heroPhotos = [
      'images/ooty-1.jpg',
      'images/mudumalai-3.jpg',
      'images/thanjavur-1.jpg',
      'images/mahabalipuram-1.jpg',
      'images/kanyakumari-1.jpg',
      'images/dhanushkodi-2.jpg'
    ];
    heroPhotos.forEach((src, i) => {
      const div = document.createElement('div');
      div.className = 'hero-slide' + (i === 0 ? ' active' : '');
      div.style.backgroundImage = `url('${src}')`;
      slidesWrap.appendChild(div);
    });

    let current = 0;
    const slides = $$('.hero-slide', slidesWrap);
    setInterval(() => {
      if (slides.length < 2) return;
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 6200);

    // Day-to-night slider
    const slider = $('#daynight-slider');
    const overlay = $('#hero-night-overlay');
    const label = $('#daynight-label');
    const updateSky = (val) => {
      const t = val / 100;
      const topA = (0.12 + t * 0.72).toFixed(2);
      const botA = (0.35 + t * 0.56).toFixed(2);
      const tint = t < 0.35 ? '255, 195, 110' : t < 0.68 ? '120, 65, 120' : '8, 10, 32';
      overlay.style.background = `linear-gradient(180deg, rgba(${tint}, ${topA}), rgba(8, 10, 26, ${botA}))`;
      label.textContent = t < 0.25 ? 'Bright Morning' : t < 0.5 ? 'Golden Dusk' : t < 0.78 ? 'Twilight' : 'Starlit Night';
    };
    slider?.addEventListener('input', (e) => updateSky(Number(e.target.value)));
    updateSky(Number(slider?.value || 35));
  }

  // ---------- 3. Theme & Language Toggles ----------
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const btn = $('#theme-toggle');
    if (btn) btn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }

  function applyLang() {
    const isTa = state.lang === 'ta';
    $$('[data-en][data-ta]').forEach((el) => {
      el.textContent = isTa ? el.dataset.ta : el.dataset.en;
    });
    const btn = $('#lang-toggle');
    if (btn) btn.textContent = isTa ? 'EN' : 'தமிழ்';
  }

  function initHeaderControls() {
    applyTheme();
    applyLang();

    $('#theme-toggle')?.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      storage.set('aintinai_theme', state.theme);
      applyTheme();
    });

    $('#lang-toggle')?.addEventListener('click', () => {
      state.lang = state.lang === 'en' ? 'ta' : 'en';
      storage.set('aintinai_lang', state.lang);
      applyLang();
      renderChapters();
    });

    // Mobile hamburger menu
    const toggle = $('#nav-toggle');
    const menu = $('#nav-menu');
    toggle?.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    $$('.nav-link', menu).forEach((link) => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle?.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- 4. Scroll Effects, Sky Palette Shift & Bus Route ----------
  function initScrollMagic() {
    const progressBar = $('#scroll-progress');
    const backBtn = $('#back-to-top');
    const bus = $('#route-bus');
    const routePath = $('#bus-route-path');
    const routeProg = $('#bus-route-progress');
    const activeLabel = $('#active-thinai-name');

    const totalLen = routePath ? routePath.getTotalLength() : 0;
    if (routeProg && totalLen) {
      routeProg.style.strokeDasharray = `${totalLen}`;
      routeProg.style.strokeDashoffset = `${totalLen}`;
    }

    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
      if (progressBar) progressBar.style.width = `${(pct * 100).toFixed(1)}%`;
      if (backBtn) backBtn.hidden = window.scrollY < 420;

      // Move bus along curved SVG path based on chapters section scroll
      const chapEl = $('#chapters');
      if (chapEl && routePath && bus && totalLen) {
        const rect = chapEl.getBoundingClientRect();
        const span = Math.max(1, chapEl.offsetHeight - window.innerHeight * 0.6);
        const t = Math.min(1, Math.max(0, (-rect.top + window.innerHeight * 0.25) / span));
        const pt = routePath.getPointAtLength(t * totalLen);
        bus.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
        routeProg.style.strokeDashoffset = `${(totalLen * (1 - t)).toFixed(1)}`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    backBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Reveal observer
    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in-view');
          revObs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    $$('.reveal').forEach((el) => revObs.observe(el));

    // Smoothly change ambient sky palette when each Thinai chapter is in view
    window.__thinaiObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const tid = en.target.dataset.thinai;
        const th = THINAI_DATA.find((x) => x.id === tid);
        if (!th) return;
        const root = document.documentElement.style;
        root.setProperty('--sky-top', th.palette.skyTop);
        root.setProperty('--sky-bottom', th.palette.skyBottom);
        root.setProperty('--accent', th.palette.accent);
        root.setProperty('--accent-2', th.palette.accent2);
        root.setProperty('--glow', th.palette.glow);
        if (activeLabel) activeLabel.textContent = `${th.nameEn} · ${th.nameTa}`;
      });
    }, { threshold: 0.35 });

    // Animated counters
    const cObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = Number(el.dataset.target || 0);
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 24));
        const timer = setInterval(() => {
          cur = Math.min(target, cur + step);
          el.textContent = String(cur);
          if (cur >= target) clearInterval(timer);
        }, 45);
        cObs.unobserve(el);
      });
    }, { threshold: 0.5 });
    $$('.counter').forEach((c) => cObs.observe(c));
  }

  // ---------- 5. Render Five Thinai Chapters & Cards ----------
  function buildFxHtml(effect) {
    if (effect === 'fireflies') {
      return Array.from({ length: 12 }, (_, i) =>
        `<span class="firefly" style="left:${8 + (i * 8) % 85}%;top:${15 + (i * 17) % 72}%;animation-delay:-${i * 0.6}s"></span>`
      ).join('');
    }
    if (effect === 'sand') {
      return Array.from({ length: 7 }, (_, i) =>
        `<span class="sand-streak" style="width:${90 + i * 25}px;top:${18 + i * 11}%;animation-delay:-${i * 0.9}s"></span>`
      ).join('');
    }
    if (effect === 'waves') return '<div class="coast-shimmer"></div>';
    return '';
  }

  function renderChapters() {
    const host = $('#thinai-chapters');
    const empty = $('#no-search-results');
    if (!host) return;
    host.innerHTML = '';

    const q = state.searchQuery.trim().toLowerCase();
    let totalShown = 0;

    THINAI_DATA.forEach((th) => {
      if (state.activeFilter !== 'all' && state.activeFilter !== th.id) return;

      const dests = DESTINATIONS.filter((d) => {
        if (d.thinai !== th.id) return false;
        if (!q) return true;
        const hay = `${d.nameEn} ${d.nameTa} ${d.region} ${d.summaryEn} ${d.culture} ${d.heritage} ${d.localFood} ${th.nameEn}`.toLowerCase();
        return hay.includes(q);
      });
      if (!dests.length) return;
      totalShown += dests.length;

      const sec = document.createElement('article');
      sec.className = 'thinai-chapter';
      sec.dataset.thinai = th.id;
      sec.style.setProperty('--ch-top', th.palette.skyTop + 'cc');
      sec.style.setProperty('--ch-bot', th.palette.skyBottom + '99');
      sec.style.setProperty('--ch-accent', th.palette.accent);

      const title = state.lang === 'ta' ? th.nameTa : th.nameEn;
      const sub = state.lang === 'ta' ? th.subtitleTa : th.subtitleEn;

      sec.innerHTML = `
        <div class="chapter-fx" aria-hidden="true">${buildFxHtml(th.effect)}</div>
        <div class="chapter-head">
          <div>
            <span class="ta-sub">${sub}</span>
            <h3>${title} <small style="font-size:0.55em;opacity:0.8">· ${th.nameTa}</small></h3>
          </div>
          <div class="chapter-meta">Flower: <strong>${th.flower}</strong> · Best: <strong>${th.season}</strong></div>
        </div>
        <div class="dest-grid"></div>
      `;

      const grid = $('.dest-grid', sec);
      dests.forEach((d) => {
        const stamped = state.stamps.includes(d.id);
        const card = document.createElement('div');
        card.className = 'dest-card glass-panel tilt-card';
        card.innerHTML = `
          <div class="arch-frame" data-open-lb="${d.id}" data-lb-idx="0">
            <img src="${d.photos[0].src}" alt="${d.photos[0].alt}" loading="lazy">
            ${stamped ? '<span class="stamp-ribbon">✓ Stamped</span>' : ''}
          </div>
          <div class="dest-body">
            <span class="dest-region">${d.region} · ${d.elevation}</span>
            <h4>${state.lang === 'ta' ? d.nameTa : d.nameEn}</h4>
            <p class="muted" style="margin:0;font-size:0.93rem">${state.lang === 'ta' ? d.summaryTa : d.summaryEn}</p>
            <div class="dest-thumbs">
              ${d.photos.map((p, idx) => `<img src="${p.src}" alt="${p.alt}" data-open-lb="${d.id}" data-lb-idx="${idx}" loading="lazy">`).join('')}
            </div>
            <div class="dest-actions">
              <button class="pill-btn accent-btn small-btn" type="button" data-open-modal="${d.id}">Read Diary →</button>
              <button class="pill-btn ghost-btn small-btn" type="button" data-collect-stamp="${d.id}">${stamped ? '✓ Collected' : 'Stamp Passport'}</button>
            </div>
          </div>
        `;
        grid.appendChild(card);
      });

      host.appendChild(sec);
      window.__thinaiObserver?.observe(sec);
    });

    if (empty) empty.hidden = totalShown > 0;
    bindTiltCards();
  }

  function initFiltersAndSearch() {
    $$('#thinai-filters .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('#thinai-filters .filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeFilter = btn.dataset.filter;
        renderChapters();
      });
    });

    $('#dest-search')?.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderChapters();
    });

    // Delegated click handlers for cards, modal, lightbox, stamps
    document.addEventListener('click', (e) => {
      const modalBtn = e.target.closest('[data-open-modal]');
      if (modalBtn) openDetailModal(modalBtn.dataset.openModal);

      const stampBtn = e.target.closest('[data-collect-stamp]');
      if (stampBtn) collectStamp(stampBtn.dataset.collectStamp);

      const lbEl = e.target.closest('[data-open-lb]');
      if (lbEl) openLightbox(lbEl.dataset.openLb, Number(lbEl.dataset.lbIdx || 0));
    });
  }

  // ---------- 6. Detail Modal ----------
  function openDetailModal(destId) {
    const d = DESTINATIONS.find((x) => x.id === destId);
    if (!d) return;
    const th = THINAI_DATA.find((x) => x.id === d.thinai);
    const stamped = state.stamps.includes(d.id);

    $('#modal-body').innerHTML = `
      <span class="eyebrow">${th.nameEn} · ${th.nameTa} · ${d.region}</span>
      <h2 id="modal-title" style="font-family:var(--font-display);font-size:2.4rem;margin:0.2rem 0 0.5rem">${d.nameEn} (${d.nameTa})</h2>
      <p style="font-style:italic;border-left:3px solid var(--accent);padding-left:0.9rem;margin:0.8rem 0">“${d.diary}”</p>
      <div class="modal-gallery">
        ${d.photos.map((p, idx) => `<img src="${p.src}" alt="${p.alt}" data-open-lb="${d.id}" data-lb-idx="${idx}">`).join('')}
      </div>
      <div class="modal-info-grid">
        <div class="info-tile"><strong>Culture</strong><p class="muted" style="margin:0.25rem 0 0;font-size:0.88rem">${d.culture}</p></div>
        <div class="info-tile"><strong>Heritage</strong><p class="muted" style="margin:0.25rem 0 0;font-size:0.88rem">${d.heritage}</p></div>
        <div class="info-tile"><strong>Local Food</strong><p class="muted" style="margin:0.25rem 0 0;font-size:0.88rem">${d.localFood}</p></div>
        <div class="info-tile"><strong>Best Season</strong><p class="muted" style="margin:0.25rem 0 0;font-size:0.88rem">${d.bestSeason}</p></div>
      </div>
      <div class="info-tile" style="margin-bottom:1rem"><strong>Travel Tip</strong><p class="muted" style="margin:0.25rem 0 0;font-size:0.9rem">${d.travelTip}</p></div>
      <button class="pill-btn accent-btn" type="button" data-collect-stamp="${d.id}">${stamped ? '✓ Stamp Already Collected' : 'Collect Passport Stamp ✦'}</button>
    `;
    $('#detail-modal').hidden = false;
  }

  function closeModal() { $('#detail-modal').hidden = true; }

  // ---------- 7. Lightbox ----------
  function openLightbox(destId, idx) {
    const d = DESTINATIONS.find((x) => x.id === destId);
    if (!d) return;
    state.lightboxList = d.photos.map((p) => ({ ...p, place: d.nameEn }));
    state.lightboxIndex = idx;
    updateLightbox();
    $('#lightbox').hidden = false;
  }

  function updateLightbox() {
    const item = state.lightboxList[state.lightboxIndex];
    if (!item) return;
    $('#lb-img').src = item.src;
    $('#lb-img').alt = item.alt;
    $('#lb-caption').textContent = `${item.place} — ${item.alt} (${state.lightboxIndex + 1}/${state.lightboxList.length})`;
  }

  function initModalsAndKeys() {
    $$('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));
    $('#lb-close')?.addEventListener('click', () => { $('#lightbox').hidden = true; });
    $('#lb-prev')?.addEventListener('click', () => {
      state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxList.length) % state.lightboxList.length;
      updateLightbox();
    });
    $('#lb-next')?.addEventListener('click', () => {
      state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxList.length;
      updateLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        $('#lightbox').hidden = true;
      } else if (!$('#lightbox').hidden && e.key === 'ArrowRight') {
        $('#lb-next')?.click();
      } else if (!$('#lightbox').hidden && e.key === 'ArrowLeft') {
        $('#lb-prev')?.click();
      }
    });
  }

  // ---------- 8. Interactive SVG Map ----------
  function initMap() {
    const pinsG = $('#map-pins');
    const preview = $('#map-preview');
    if (!pinsG || !preview) return;

    const showPreview = (d) => {
      const th = THINAI_DATA.find((x) => x.id === d.thinai);
      const stamped = state.stamps.includes(d.id);
      preview.innerHTML = `
        <img src="${d.photos[0].src}" alt="${d.photos[0].alt}">
        <span class="eyebrow">${th.nameEn} · ${th.nameTa}</span>
        <h3 style="font-family:var(--font-display);font-size:2rem;margin:0.15rem 0 0.4rem">${d.nameEn}</h3>
        <p class="muted" style="margin:0 0 0.9rem">${d.summaryEn}</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
          <button class="pill-btn accent-btn small-btn" type="button" data-open-modal="${d.id}">Open Diary</button>
          <button class="pill-btn ghost-btn small-btn" type="button" data-collect-stamp="${d.id}">${stamped ? '✓ Stamped' : 'Collect Stamp'}</button>
        </div>
      `;
    };

    DESTINATIONS.forEach((d) => {
      const th = THINAI_DATA.find((x) => x.id === d.thinai);
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'map-pin');
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', `${d.nameEn} (${th.nameEn})`);
      g.innerHTML = `
        <circle class="map-pin-pulse" cx="${d.mapX}" cy="${d.mapY}" r="8" fill="${th.palette.accent}"/>
        <circle class="pin-core" cx="${d.mapX}" cy="${d.mapY}" r="7" fill="${th.palette.accent}" stroke="#0b0d19" stroke-width="2"/>
        <text x="${d.mapX + 11}" y="${d.mapY + 4}" fill="#f8fafc" font-size="11" font-weight="600">${d.nameEn}</text>
      `;
      g.addEventListener('click', () => showPreview(d));
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showPreview(d); } });
      pinsG.appendChild(g);
    });

    showPreview(DESTINATIONS[0]);
  }

  // ---------- 9. Banana-Leaf Food Explorer ----------
  function initFoodExplorer() {
    const grid = $('#food-grid');
    const detail = $('#food-detail');
    if (!grid || !detail) return;

    const showDish = (f) => {
      $$('.food-dish', grid).forEach((el) => el.classList.toggle('active', el.dataset.foodId === f.id));
      detail.innerHTML = `
        <img src="${f.img}" alt="${f.nameEn}">
        <div>
          <span class="eyebrow">${f.type} · ${f.origin}</span>
          <h3 style="font-family:var(--font-display);font-size:2rem;margin:0.15rem 0">${f.nameEn} <small style="font-size:0.6em;color:var(--accent)">${f.nameTa}</small></h3>
          <p class="muted" style="margin:0.35rem 0">${f.note}</p>
          <p style="margin:0.5rem 0 0;font-size:0.9rem"><strong>Profile:</strong> ${f.flavor} &nbsp;·&nbsp; <strong>Approx. Price:</strong> ${f.approxPrice}</p>
        </div>
      `;
    };

    FOODS.forEach((f) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'food-dish';
      btn.dataset.foodId = f.id;
      btn.innerHTML = `<img src="${f.img}" alt="${f.nameEn}" loading="lazy"><strong>${f.nameEn}</strong><small>${f.nameTa}</small>`;
      btn.addEventListener('click', () => showDish(f));
      grid.appendChild(btn);
    });

    showDish(FOODS[0]);
  }

  // ---------- 10. Trip Planner ----------
  function initTripPlanner() {
    const form = $('#planner-form');
    const daysInput = $('#trip-days');
    const daysVal = $('#trip-days-val');
    const output = $('#planner-output');
    if (!form || !output) return;

    daysInput?.addEventListener('input', () => { daysVal.textContent = daysInput.value; });

    const buildPlan = () => {
      const days = Number(daysInput.value);
      const mult = Number($('#trip-style').value);
      const travelers = Math.max(1, Number($('#trip-travelers').value) || 1);
      const chosen = $$('#planner-thinais input:checked').map((i) => i.value);
      const pool = DESTINATIONS.filter((d) => chosen.includes(d.thinai));
      if (!pool.length) {
        output.innerHTML = '<p class="muted">Please select at least one Thinai landscape to generate an itinerary.</p>';
        return;
      }

      let estTotal = 0;
      const dayCards = [];
      for (let i = 0; i < days; i++) {
        const stop = pool[i % pool.length];
        const perPerson = Math.round(stop.approxDailyBudget * mult / 100) * 100;
        estTotal += perPerson * travelers;
        const qBase = encodeURIComponent(`${stop.nameEn}, Tamil Nadu`);
        dayCards.push(`
          <div class="day-card">
            <strong>Day ${i + 1}: ${stop.nameEn} (${stop.region})</strong>
            <p class="muted" style="margin:0.2rem 0 0;font-size:0.88rem">Try: ${stop.localFood} · Tip: ${stop.travelTip.split('.')[0]}.</p>
            <div class="nearby-actions">
              <a class="nearby-btn" href="https://www.google.com/maps/search/?api=1&query=stays+homestays+in+${qBase}" target="_blank" rel="noopener noreferrer">🏡 Stays</a>
              <a class="nearby-btn" href="https://www.google.com/maps/search/?api=1&query=hotels+in+${qBase}" target="_blank" rel="noopener noreferrer">🏨 Hotels</a>
              <a class="nearby-btn" href="https://www.google.com/maps/search/?api=1&query=tour+guide+in+${qBase}" target="_blank" rel="noopener noreferrer">🧭 Guides</a>
              <a class="nearby-btn" href="https://www.google.com/maps/search/?api=1&query=travels+cab+rental+in+${qBase}" target="_blank" rel="noopener noreferrer">🚕 Travels</a>
            </div>
          </div>
        `);
      }

      output.innerHTML = `
        <div class="budget-banner">
          <span class="eyebrow">Approximate Estimate</span>
          <h3 style="font-family:var(--font-display);font-size:2rem;margin:0.15rem 0">~₹${estTotal.toLocaleString('en-IN')} <small style="font-size:0.5em">for ${travelers} traveler(s) · ${days} day(s)</small></h3>
          <p class="tiny-note" style="margin:0">Rough student planning estimate covering local stay, food & transport (excludes long-distance flights/trains).</p>
        </div>
        ${dayCards.join('')}
      `;
    };

    form.addEventListener('submit', (e) => { e.preventDefault(); buildPlan(); });
    buildPlan();
  }

  // ---------- 11. 5-Question Quiz ----------
  function initQuiz() {
    const box = $('#quiz-box');
    if (!box) return;
    let step = 0;
    const scores = { kurinji: 0, mullai: 0, marutham: 0, neithal: 0, palai: 0 };

    const render = () => {
      if (step >= QUIZ_QUESTIONS.length) {
        const winnerId = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
        const th = THINAI_DATA.find((x) => x.id === winnerId);
        const dest = DESTINATIONS.find((d) => d.thinai === winnerId);
        box.innerHTML = `
          <div style="text-align:center">
            <span class="eyebrow">Your Sangam Twin</span>
            <h3 style="font-family:var(--font-display);font-size:2.6rem;margin:0.3rem 0;color:${th.palette.accent}">${th.nameEn} · ${th.nameTa}</h3>
            <p style="font-size:1.05rem">${th.taglineEn}</p>
            <img src="${dest.photos[0].src}" alt="${dest.photos[0].alt}" style="width:100%;max-height:260px;object-fit:cover;border-radius:18px;margin:1rem 0">
            <p class="muted">Recommended first stop: <strong>${dest.nameEn}</strong> · Mood: ${th.mood}</p>
            <div style="display:flex;justify-content:center;gap:0.6rem;flex-wrap:wrap;margin-top:1rem">
              <button class="pill-btn accent-btn" type="button" data-open-modal="${dest.id}">Explore ${dest.nameEn}</button>
              <button class="pill-btn ghost-btn" type="button" id="quiz-retry">Retake Quiz</button>
            </div>
          </div>
        `;
        $('#quiz-retry')?.addEventListener('click', () => {
          step = 0;
          Object.keys(scores).forEach((k) => { scores[k] = 0; });
          render();
        });
        return;
      }

      const item = QUIZ_QUESTIONS[step];
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.6rem">
          <span class="eyebrow">Question ${step + 1} of ${QUIZ_QUESTIONS.length}</span>
          <span class="muted" style="font-size:0.85rem">${Math.round((step / QUIZ_QUESTIONS.length) * 100)}%</span>
        </div>
        <h3 style="font-family:var(--font-display);font-size:1.85rem;margin:0">${item.q}</h3>
        <div class="quiz-options">
          ${item.options.map((o) => `<button type="button" class="quiz-opt" data-thinai="${o.thinai}">${o.text}</button>`).join('')}
        </div>
      `;
      $$('.quiz-opt', box).forEach((b) => {
        b.addEventListener('click', () => {
          scores[b.dataset.thinai] += 1;
          step += 1;
          render();
        });
      });
    };

    render();
  }

  // ---------- 12. Postcard Maker (Canvas) ----------
  function initPostcardMaker() {
    const sel = $('#pc-photo');
    const titleEl = $('#pc-title');
    const msgEl = $('#pc-message');
    const fromEl = $('#pc-from');
    const canvas = $('#postcard-canvas');
    const dlBtn = $('#pc-download');
    if (!canvas || !sel) return;

    const ctx = canvas.getContext('2d');
    const options = DESTINATIONS.map((d) => ({ label: `${d.nameEn} (${d.region})`, src: d.photos[0].src }));
    options.forEach((o) => {
      const opt = document.createElement('option');
      opt.value = o.src;
      opt.textContent = o.label;
      sel.appendChild(opt);
    });

    const wrapText = (text, x, y, maxW, lineH) => {
      const words = text.split(' ');
      let line = '';
      let cy = y;
      words.forEach((w, idx) => {
        const test = line + w + ' ';
        if (ctx.measureText(test).width > maxW && idx > 0) {
          ctx.fillText(line.trim(), x, cy);
          line = w + ' ';
          cy += lineH;
        } else {
          line = test;
        }
      });
      ctx.fillText(line.trim(), x, cy);
    };

    const drawCard = () => {
      const img = new Image();
      img.onload = () => renderCanvas(img);
      img.onerror = () => renderCanvas(null);
      img.src = sel.value;
    };

    const renderCanvas = (img) => {
      const w = canvas.width;
      const h = canvas.height;
      // Frame background
      ctx.fillStyle = '#fbf7f0';
      ctx.fillRect(0, 0, w, h);

      // Left photo panel
      ctx.save();
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(28, 28, 520, h - 56);
      if (img) {
        const ratio = Math.max(520 / img.width, (h - 56) / img.height);
        const nw = img.width * ratio;
        const nh = img.height * ratio;
        ctx.beginPath();
        ctx.rect(28, 28, 520, h - 56);
        ctx.clip();
        ctx.drawImage(img, 28 + (520 - nw) / 2, 28 + (h - 56 - nh) / 2, nw, nh);
      }
      ctx.restore();

      // Right message panel
      ctx.strokeStyle = '#d4c8b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(576, 48);
      ctx.lineTo(576, h - 48);
      ctx.stroke();

      // Stamp badge
      ctx.strokeStyle = '#8c5a2b';
      ctx.lineWidth = 3;
      ctx.strokeRect(w - 118, 42, 78, 92);
      ctx.fillStyle = '#8c5a2b';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('TAMIL', w - 102, 78);
      ctx.fillText('NADU', w - 100, 98);
      ctx.font = '11px sans-serif';
      ctx.fillText('AIRMAIL', w - 104, 120);

      // Title, message, signature
      ctx.fillStyle = '#231f1a';
      ctx.font = 'bold 26px Georgia, serif';
      wrapText(titleEl.value || 'Greetings!', 600, 195, 260, 32);

      ctx.fillStyle = '#5c5349';
      ctx.font = '18px sans-serif';
      wrapText(msgEl.value || '', 600, 290, 260, 28);

      ctx.fillStyle = '#8c5a2b';
      ctx.font = 'italic 20px Georgia, serif';
      ctx.fillText(`— ${fromEl.value || 'Traveler'}`, 600, h - 68);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '12px sans-serif';
      ctx.fillText('AINTINAI · ONE STATE, FIVE WORLDS', 600, h - 40);
    };

    [sel, titleEl, msgEl, fromEl].forEach((el) => el.addEventListener('input', drawCard));
    drawCard();

    dlBtn?.addEventListener('click', () => {
      try {
        const a = document.createElement('a');
        a.download = 'aintinai-postcard.png';
        a.href = canvas.toDataURL('image/png');
        a.click();
      } catch {
        alert('Browser blocked image export on file:// mode. Please open via GitHub Pages or a local server (e.g. VS Code Live Server) to download the PNG.');
      }
    });
  }

  // ---------- 13. Vlog Video Section (Editable YouTube IDs) ----------
  function renderVlogs() {
    const grid = $('#vlog-grid');
    if (!grid) return;
    grid.innerHTML = '';

    DEFAULT_VLOGS.forEach((v) => {
      const ytId = state.customVlogs[v.id] || v.youtubeId;
      const card = document.createElement('article');
      card.className = 'vlog-card glass-panel';
      card.innerHTML = `
        <div class="vlog-frame">
          <iframe src="https://www.youtube.com/embed/${encodeURIComponent(ytId)}" title="${v.title}" loading="lazy" allowfullscreen></iframe>
        </div>
        <div class="vlog-body">
          <span class="eyebrow">${v.thinai.toUpperCase()} · ${v.duration}</span>
          <h3>${v.title}</h3>
          <p class="muted" style="margin:0;font-size:0.9rem">${v.desc}</p>
          <div style="margin-top:0.65rem">
            <a class="nearby-btn" href="https://www.youtube.com/watch?v=${encodeURIComponent(ytId)}" target="_blank" rel="noopener noreferrer">▶ Watch on YouTube ↗</a>
          </div>
          <div class="vlog-edit">
            <input type="text" value="${ytId}" aria-label="YouTube Video ID for ${v.title}" placeholder="YouTube Video ID">
            <button type="button" class="pill-btn ghost-btn small-btn" data-save-vlog="${v.id}">Update</button>
          </div>
        </div>
      `;
      const btn = $('[data-save-vlog]', card);
      const input = $('input', card);
      btn.addEventListener('click', () => {
        const val = input.value.trim();
        if (!val) return;
        state.customVlogs[v.id] = val;
        storage.set('aintinai_vlogs', state.customVlogs);
        renderVlogs();
      });
      grid.appendChild(card);
    });
  }

  // ---------- 14. Travel Passport & Canvas Certificate ----------
  function collectStamp(destId) {
    if (!state.stamps.includes(destId)) {
      state.stamps.push(destId);
      storage.set('aintinai_stamps', state.stamps);
    }
    renderPassport();
    renderChapters();
  }

  function renderPassport() {
    const count = state.stamps.length;
    const total = DESTINATIONS.length;
    $('#passport-count').textContent = String(count);
    const navBadge = $('#nav-stamp-count');
    if (navBadge) navBadge.textContent = `${count}/${total}`;
    $('#passport-bar').style.width = `${(count / total) * 100}%`;

    const grid = $('#stamp-grid');
    grid.innerHTML = '';
    DESTINATIONS.forEach((d) => {
      const got = state.stamps.includes(d.id);
      const slot = document.createElement('div');
      slot.className = 'stamp-slot' + (got ? ' collected' : '');
      slot.innerHTML = `<span class="stamp-seal">${got ? '🪷' : '○'}</span><strong>${d.nameEn}</strong><div class="muted" style="font-size:0.75rem">${got ? 'Collected' : 'Unvisited'}</div>`;
      grid.appendChild(slot);
    });

    const dlBtn = $('#cert-download');
    const unlocked = count >= total;
    dlBtn.disabled = !unlocked;
    dlBtn.textContent = unlocked
      ? 'Download Explorer Certificate (PNG)'
      : `Download Certificate (${total - count} stamp(s) left)`;

    drawCertificate(unlocked);
  }

  function drawCertificate(unlocked) {
    const canvas = $('#cert-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#181410');
    grad.addColorStop(1, '#3b2c1e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = unlocked ? '#d4a359' : 'rgba(244,239,230,0.28)';
    ctx.lineWidth = 6;
    ctx.strokeRect(24, 24, w - 48, h - 48);
    ctx.lineWidth = 2;
    ctx.strokeRect(38, 38, w - 76, h - 76);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#e8cfa0';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('AINTINAI · TAMIL NADU TRAVEL PASSPORT', w / 2, 105);

    ctx.fillStyle = '#f8f4ed';
    ctx.font = 'bold 46px Georgia, serif';
    ctx.fillText(unlocked ? 'Certificate of Exploration' : 'Explorer Certificate (Locked)', w / 2, 175);

    ctx.fillStyle = '#cbc1b2';
    ctx.font = '20px sans-serif';
    ctx.fillText('Awarded to', w / 2, 238);

    ctx.fillStyle = '#d4a359';
    ctx.font = 'italic bold 42px Georgia, serif';
    ctx.fillText(state.travelerName, w / 2, 298);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '19px sans-serif';
    ctx.fillText(
      unlocked
        ? 'For completing all 7 destinations across the Five Sangam Landscapes.'
        : `Collect all 7 destination stamps (${state.stamps.length}/7 collected) to unlock.`,
      w / 2,
      362
    );

    ctx.fillStyle = '#94a3b8';
    ctx.font = '16px sans-serif';
    ctx.fillText(`Issued: ${new Date().toLocaleDateString('en-IN')}`, w / 2, 435);
  }

  function initPassportControls() {
    $('#cert-name-btn')?.addEventListener('click', () => {
      const n = prompt('Enter your name for the Explorer Certificate:', state.travelerName);
      if (n && n.trim()) {
        state.travelerName = n.trim().slice(0, 40);
        storage.set('aintinai_name', state.travelerName);
        renderPassport();
      }
    });
    $('#stamp-all-demo')?.addEventListener('click', () => {
      state.stamps = DESTINATIONS.map((d) => d.id);
      storage.set('aintinai_stamps', state.stamps);
      renderPassport();
      renderChapters();
    });
    $('#reset-passport')?.addEventListener('click', () => {
      state.stamps = [];
      storage.set('aintinai_stamps', []);
      renderPassport();
      renderChapters();
    });
    $('#cert-download')?.addEventListener('click', () => {
      const a = document.createElement('a');
      a.download = 'aintinai-certificate.png';
      a.href = $('#cert-canvas').toDataURL('image/png');
      a.click();
    });
    renderPassport();
  }

  // ---------- 16. Contact Form Validation ----------
  function initContactForm() {
    const form = $('#contact-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#c-name').value.trim();
      const email = $('#c-email').value.trim();
      const msg = $('#c-msg').value.trim();

      let ok = true;
      $('#err-name').textContent = name.length >= 2 ? '' : (ok = false, 'Please enter your name (at least 2 characters).');
      $('#err-email').textContent = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : (ok = false, 'Please enter a valid email address.');
      $('#err-msg').textContent = msg.length >= 15 ? '' : (ok = false, 'Message must be at least 15 characters.');

      const success = $('#contact-success');
      if (ok) {
        success.hidden = false;
        success.textContent = `Vanakkam ${name}! Your demo note about ${$('#c-thinai').value} passed validation (nothing was sent externally).`;
        form.reset();
      } else {
        success.hidden = true;
      }
    });
  }

  // ---------- 17. Micro-Interactions (Ripple, Magnetic, 3D Tilt) ----------
  function initMicroInteractions() {
    // Ripple click on pill buttons
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.pill-btn');
      if (!btn) return;
      const r = document.createElement('span');
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      r.className = 'ripple';
      r.style.width = r.style.height = `${size}px`;
      r.style.left = `${e.clientX - rect.left - size / 2}px`;
      r.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(r);
      setTimeout(() => r.remove(), 600);
    });

    // Subtle magnetic hover on desktop
    if (window.matchMedia('(pointer: fine)').matches) {
      $$('.magnetic').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.12;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
          btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
      });
    }
  }

  function bindTiltCards() {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    $$('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(700px) rotateY(${(x * 7).toFixed(1)}deg) rotateX(${(-y * 7).toFixed(1)}deg)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  // ---------- Boot ----------
  document.addEventListener('DOMContentLoaded', () => {
    initHero();
    initHeaderControls();
    initScrollMagic();
    initFiltersAndSearch();
    renderChapters();
    initModalsAndKeys();
    initMap();
    initFoodExplorer();
    initTripPlanner();
    initQuiz();
    initPostcardMaker();
    renderVlogs();
    initPassportControls();
    initContactForm();
    initMicroInteractions();
  });
})();
