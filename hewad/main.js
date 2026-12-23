(() => {
  'use strict';

  if (location.pathname.endsWith('/') && location.pathname !== '/') {
    const base = document.createElement('base');
    base.href = location.href;
    document.head.appendChild(base);
    history.replaceState(null, '', location.pathname.slice(0, -1) + location.search + location.hash);
  }

  // Right-click stays off, except on the email link, so the address can be copied
  // by anyone whose computer has no mail app set up.
  document.addEventListener('contextmenu', e => {
    if (!e.target.closest('a[href^="mailto:"]')) e.preventDefault();
  });

  // Nothing on the page can be reached with the Tab key. Whatever this file creates
  // that could be (images, Details buttons) sets its own tabIndex to -1.
  document.querySelectorAll('a, button').forEach(el => { el.tabIndex = -1; });

  // Artists in the order they show, then their eras, newest first. Each id matches a menu link in index.html.
  const design = [
    ['design-playboi-carti', 'Playboi Carti', [
      ['Antagonist 2.0 Tour', [
        'opium/merch-antagonist-2-0-tour-playboi-carti.webp',
      ]],
    ]],
    ['design-ken-carson', 'Ken Carson', [
      ['xperiment', [
        'ken-carson/merch-xperiment-funko-pop-3-pack.webp',
        'ken-carson/roblox-xperiment-merch.webp',
        'ken-carson/merch-xperiment-album.webp',
        'ken-carson/merch-xperiment-wwe.webp',
        'ken-carson/merch-xperiment-tour-individual-ed-hardy-reaper-long-sleeve-t-shirt.webp',
        'ken-carson/merch-xperiment-cartunez.webp',
        'ken-carson/giveaways-xperiment-5-days-of-xmas-promo.webp',
      ]],
      ['Antagonist 2.0 Tour', [
        'opium/merch-antagonist-2-0-tour-ken-carson.webp',
      ]],
      ['More Chaos', [
        'ken-carson/merch-more-chaos-pre-order.webp',
        'ken-carson/merch-more-chaos-pre-order-individual-box-sets-38-barrel.webp',
        'ken-carson/giveaways-more-chaos-wtf-scavenger-hunt.webp',
        'ken-carson/giveaways-more-chaos-5-days-of-xmas-promo.webp',
        'ken-carson/merch-more-chaos-complexcon-complex.webp',
      ]],
      ['A Great Chaos', [
        'ken-carson/merch-a-great-chaos-tour-leg-1.webp',
        'ken-carson/merch-a-great-chaos-ed-hardy-black-friday.webp',
        'ken-carson/merch-a-great-chaos-album.webp',
        'ken-carson/playlists-rapcaviar.webp',
      ]],
      ['X', [
        'ken-carson/merch-x-album.webp',
      ]],
      ['Project X', [
        'ken-carson/merch-project-x-5-year-anniversary.webp',
      ]],
    ]],
    ['design-destroy-lonely', 'Destroy Lonely', [
      ['Drop Dead Gorgeous', [
        'destroy-lonely/merch-drop-dead-gorgeous-grey-day-tour.webp',
      ]],
      ['Antagonist 2.0 Tour', [
        'opium/merch-antagonist-2-0-tour-destroy-lonely.webp',
      ]],
      ['</3³', [
        'destroy-lonely/merch-3.webp',
      ]],
      ['LOVE LASTS FOREVER', [
        'destroy-lonely/love-lasts-forever-release-party.webp',
        'destroy-lonely/giveaways-love-lasts-forever-tour-tickets-care-package.webp',
        'destroy-lonely/merch-love-lasts-forever-album.webp',
      ]],
      ['If Looks Could Kill', [
        'destroy-lonely/merch-if-looks-could-kill-look-killa-box-set.webp',
        'destroy-lonely/giveaways-if-looks-could-kill-gift-box-promo.webp',
        'destroy-lonely/roblox-if-looks-could-kill-virtual-concert.webp',
        'destroy-lonely/merch-if-looks-could-kill-pop-up-look-killa-juice.webp',
      ]],
      ['NO STYLIST', [
        'destroy-lonely/merch-no-stylist-4-year-anniversary-white.webp',
      ]],
    ]],
    ['design-hxg', 'HXG', [
      ['MADNESS', [
        'hxg/madness-rage-room-listening-event.webp',
      ]],
      ['Antagonist 2.0 Tour', [
        'opium/merch-antagonist-2-0-tour-hxg.webp',
      ]],
      ['Homixide Lifestyle 2', [
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-55-flames-zippo.webp',
        'hxg/giveaways-homixide-lifestyle-2-signed-cd.webp',
        'hxg/merch-homixide-lifestyle-2-scratch-to-reveal-accessories.webp',
      ]],
      ['i5u5we5', [
        'hxg/giveaways-i5u5we5-tour-tickets-promo.webp',
        'hxg/merch-i5u5we5-album.webp',
      ]],
      ['Homixide Lifestyle', [
        'hxg/merch-homixide-lifestyle-anniversary-vinyls.webp',
      ]],
    ]],
    ['design-pierre-bourne', "Pi'erre Bourne", [
      ['Made In Paris', [
        'pierre-bourne/merch-made-in-paris-vinyls.webp',
      ]],
      ['Grails', [
        'pierre-bourne/giveaways-grails-show-tickets-promo.webp',
      ]],
      ['Good Movie', [
        'pierre-bourne/merch-good-movie-i-love-pb-t-shirts.webp',
      ]],
      ['Yo!88', [
        'pierre-bourne/merch-yo-88-tracklist-t-shirts.webp',
      ]],
      ["The Life Of Pi'erre 4", [
        'pierre-bourne/merch-the-life-of-pierre-4-vinyl.webp',
      ]],
    ]],
    ['design-rema', 'Rema', [
      ['TEA', [
        'rema/merch-tea.webp',
      ]],
      ['Rave & Roses', [
        'rema/merch-singles-day.webp',
      ]],
    ]],
    ['design-apollored1', 'ApolloRed1', [
      ['Antagonist 2.0 Tour', [
        'opium/merch-antagonist-2-0-tour-apollored1.webp',
      ]],
      ['PLEASURES', [
        'apollored1/pleasures.webp',
      ]],
    ]],
  ];

  const SECTIONS = ['work', 'design'];
  const FADE_MS = 250;
  const EASE = 'cubic-bezier(0.16,1,0.3,1)';
  const SCROLL_KEYS = [' ', 'PageUp', 'PageDown', 'End', 'Home', 'ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'];

  const touch = matchMedia('(pointer: coarse)').matches;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function once(fn) {
    let done = false;
    return () => {
      if (done) return;
      done = true;
      fn();
    };
  }

  function onLoad(el, fn, timeout) {
    const run = once(fn);
    el.addEventListener('load', run, { once: true });
    el.addEventListener('error', run, { once: true });
    if (timeout) setTimeout(run, timeout);
  }

  function afterTransition(el, fn) {
    const handler = e => { if (e.target === el) run(); };
    const run = once(() => {
      el.removeEventListener('transitionend', handler);
      fn();
    });
    el.addEventListener('transitionend', handler);
    setTimeout(run, FADE_MS);
  }

  function play(el, keyframes, done) {
    el.getAnimations().forEach(a => {
      a.onfinish = a.oncancel = null;
      a.cancel();
    });
    if (reducedMotion.matches || document.hidden) {
      done();
      return;
    }
    const anim = el.animate(keyframes, { duration: FADE_MS, easing: EASE });
    const finish = once(done);
    anim.onfinish = anim.oncancel = finish;
    setTimeout(() => {
      anim.cancel();
      finish();
    }, FADE_MS + 500);
  }

  function afterSectionEnter(el, fn) {
    if (el.closest('.section-enter')) setTimeout(afterSectionEnter, 30, el, fn);
    else fn();
  }

  const LANE_LIMIT = { image: 16 };
  const BACKGROUND_LANES = touch ? [] : ['image'];
  const queue = [];
  const live = { image: 0 };
  let current = 'work';
  let loading = false;

  function queueLoad(section, lane, start) {
    queue.push({ section, lane, start });
  }

  function pump() {
    if (!loading) return;
    for (const lane in LANE_LIMIT) {
      while (live[lane] < LANE_LIMIT[lane]) {
        let i = queue.findIndex(t => t.lane === lane && t.section === current);
        if (i < 0 && BACKGROUND_LANES.includes(lane)) i = queue.findIndex(t => t.lane === lane);
        if (i < 0) break;
        const task = queue.splice(i, 1)[0];
        live[lane]++;
        task.start(once(() => {
          live[lane]--;
          pump();
        }));
      }
    }
  }

  function syncSections(entering) {
    SECTIONS.forEach(s => {
      const el = document.getElementById('section-' + s);
      const active = s === current;
      el.style.display = active ? '' : 'none';
      el.inert = !active;
      if (!active) el.classList.remove('section-shown', 'section-enter');
    });
    const el = document.getElementById('section-' + current);
    if (el.classList.contains('section-shown')) return;
    if (entering) el.classList.add('section-enter');
    el.classList.add('section-shown');
    if (entering) play(el, [{ opacity: 0 }, { opacity: 1 }], () => el.classList.remove('section-enter'));
  }

  function zoomableImage(src, label) {
    const img = new Image();
    img.className = 'fade';
    img.alt = label;
    img.tabIndex = -1;
    img.setAttribute('role', 'button');
    img.dataset.src = src;
    return img;
  }

  function loadImage(img, done) {
    img.addEventListener('load', () => afterSectionEnter(img, () => img.classList.add('loaded')), { once: true });
    onLoad(img, done);
    img.src = img.dataset.src;
  }

  const designBox = document.getElementById('designbox');
  design.forEach(([id, artist, eras]) => {
    const group = document.createElement('div');
    group.id = id;
    group.className = 'design-group href-section';
    const heading = document.createElement('h3');
    heading.className = 'exp-group';
    heading.textContent = artist;
    const erasEl = document.createElement('div');
    erasEl.className = 'design-eras';
    group.append(heading, erasEl);
    designBox.appendChild(group);

    // Artists and eras take no room until they start loading, so the
    // page can't be scrolled into empty space below what has come in.
    group.style.display = 'none';
    eras.forEach(([name, files]) => {
      const era = document.createElement('div');
      era.className = 'design-era';
      era.style.display = 'none';
      // An era is as wide as its images, up to a full row: three across, or two on phones.
      era.style.setProperty('--wide', Math.min(files.length, 3));
      era.style.setProperty('--narrow', Math.min(files.length, 2));
      const title = document.createElement('h4');
      title.className = 'era-name';
      title.textContent = name;
      const grid = document.createElement('div');
      grid.className = 'design-grid';
      era.append(title, grid);
      erasEl.appendChild(era);
      files.forEach((file, i) => {
        const img = zoomableImage('design/' + file, artist + ', ' + name + ', ' + (i + 1) + ' of ' + files.length);
        grid.appendChild(img);
        queueLoad('design', 'image', done => {
          group.style.display = era.style.display = '';
          loadImage(img, done);
        });
      });
    });
  });

  document.querySelectorAll('.work').forEach(entry => {
    const duties = entry.querySelector('.duties');
    if (!duties) return;
    duties.id = entry.id + '-duties';
    const wrap = document.createElement('div');
    wrap.className = 'duties-wrap';
    duties.replaceWith(wrap);
    wrap.appendChild(duties);
    entry.classList.add('collapsed');

    const btn = document.createElement('button');
    btn.tabIndex = -1;
    btn.type = 'button';
    btn.className = 'duty-toggle';
    btn.textContent = 'Details';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', duties.id);
    entry.querySelector('.work-info').appendChild(btn);

    let busy = false;
    btn.addEventListener('click', () => {
      if (busy) return;
      busy = true;
      const opening = entry.classList.contains('collapsed');
      btn.setAttribute('aria-expanded', String(opening));
      btn.textContent = opening ? 'Hide' : 'Details';
      entry.classList.remove('collapsed');
      const open = { height: wrap.offsetHeight + 'px', opacity: 1, overflow: 'hidden' };
      const closed = { height: '0px', opacity: 0, overflow: 'hidden' };
      play(wrap, opening ? [closed, open] : [open, closed], () => {
        busy = false;
        if (!opening) entry.classList.add('collapsed');
      });
    });
  });

  syncSections();

  const lightbox = document.getElementById('lightbox');
  const lbImg = new Image();
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  lbImg.alt = '';
  lightbox.insertBefore(lbImg, lbNext);
  let lbList = [], lbIndex = 0, lbBusy = false, lbToken = 0;
  let touchX = null, touchY = null, swiped = false;

  const lbIsOpen = () => lightbox.classList.contains('lb-visible');
  const lbClose = document.getElementById('lb-close');
  const backdrop = [document.querySelector('.mobile-bar'), document.querySelector('.site-root')];
  let lbReturnFocus = null, usingKeyboard = false;

  document.addEventListener('keydown', () => { usingKeyboard = true; }, true);
  document.addEventListener('pointerdown', () => { usingKeyboard = false; }, true);

  function setBackdropInert(on, ...extra) {
    backdrop.concat(extra).forEach(el => { el.inert = on; });
  }

  function keyboardFocus(el) {
    if (usingKeyboard && el) el.focus({ preventScroll: true });
  }
  const lbWrap = i => (i + lbList.length) % lbList.length;

  function lbShow(then) {
    const token = ++lbToken;
    const src = lbList[lbIndex];
    const pre = new Image();
    onLoad(pre, () => {
      if (token !== lbToken) return;
      lbImg.src = src;
      lbImg.alt = 'Image ' + (lbIndex + 1) + ' of ' + lbList.length;
      if (then) then();
    }, 8000);
    pre.src = src;
    [-1, 1].forEach(d => { new Image().src = lbList[lbWrap(lbIndex + d)]; });
  }

  function lbNav(dir) {
    if (lbList.length <= 1) return;
    lbIndex = lbWrap(lbIndex + dir);
    lbShow();
  }

  function openLightbox(trigger) {
    if (lbBusy) return;
    const imgs = Array.from(trigger.closest('.design').querySelectorAll('img'));
    lbList = imgs.map(img => img.dataset.src);
    lbIndex = imgs.indexOf(trigger);
    const visibility = lbList.length === 1 ? 'hidden' : '';
    [lbPrev, lbNext].forEach(el => { el.style.visibility = visibility; });
    lbBusy = true;
    lbReturnFocus = trigger;
    lbShow(() => {
      lightbox.classList.add('lb-visible');
      setBackdropInert(true, nav);
      keyboardFocus(lbClose);
      void lightbox.offsetHeight;
      lightbox.classList.add('lb-open');
      afterTransition(lightbox, () => { lbBusy = false; });
    });
  }

  function closeLightbox() {
    if (lbBusy) return;
    lbBusy = true;
    lightbox.classList.remove('lb-open');
    afterTransition(lightbox, () => {
      lightbox.classList.remove('lb-visible');
      setBackdropInert(false, nav);
      keyboardFocus(lbReturnFocus);
      lbBusy = false;
    });
  }

  lightbox.addEventListener('touchstart', e => {
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
    swiped = false;
  }, { passive: true });

  lightbox.addEventListener('touchcancel', () => { touchX = null; }, { passive: true });

  lightbox.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    touchX = null;
    if (Math.abs(dy) > Math.abs(dx) && dy > 80) {
      swiped = true;
      closeLightbox();
    } else if (Math.abs(dx) >= 40) {
      swiped = true;
      lbNav(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  const main = document.querySelector('.main');
  let padHeight = 0, padLockUntil = 0;

  function dropScrollPad() {
    if (!padHeight) return;
    main.style.paddingBottom = '';
    padHeight = 0;
  }

  window.addEventListener('scroll', () => {
    if (!padHeight || performance.now() < padLockUntil) return;
    const natural = document.documentElement.scrollHeight - padHeight - window.innerHeight;
    if (window.scrollY <= Math.max(0, natural)) dropScrollPad();
  }, { passive: true });

  window.addEventListener('resize', dropScrollPad);

  function scrollToId(id) {
    const el = document.getElementById(id);
    // Anything still waiting to load takes no room, which would put the target in the wrong place.
    document.querySelectorAll('.design-group,.design-era').forEach(box => { box.style.display = ''; });
    const anchor = el.closest('[id^="section-"]').querySelector('.href-section');
    const top = el.getBoundingClientRect().top - anchor.getBoundingClientRect().top;
    const reach = document.documentElement.scrollHeight - padHeight - window.innerHeight;
    if (top > reach) {
      padHeight = Math.max(padHeight, top - reach);
      main.style.paddingBottom = padHeight + 'px';
      padLockUntil = performance.now() + 1500;
    }
    window.scrollTo({ top, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }

  function showSection(name) {
    if (name === current) return;
    document.querySelectorAll('[data-section]').forEach(btn => {
      if (btn.dataset.section === name) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    document.querySelectorAll('.sub-btns').forEach(sub => {
      sub.style.display = sub.id === 'sub-' + name ? '' : 'none';
    });
    current = name;
    syncSections(true);
    pump();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  const nav = document.getElementById('mobile-nav');
  const menuBtn = document.getElementById('mobile-bar-btn');
  let navOpen = false, navBusy = false, navToken = 0;

  function setMenuState(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  function openNav() {
    if (navBusy) return;
    navOpen = navBusy = true;
    setMenuState(true);
    nav.classList.add('visible');
    setBackdropInert(true);
    keyboardFocus(document.getElementById('mobile-nav-close'));
    void nav.offsetHeight;
    nav.classList.add('open');
    const token = ++navToken;
    afterTransition(nav, () => { if (token === navToken) navBusy = false; });
  }

  function closeNav(section) {
    if (navBusy) return;
    navOpen = false;
    navBusy = true;
    setMenuState(false);
    if (section) showSection(section);
    nav.classList.remove('open');
    const token = ++navToken;
    afterTransition(nav, () => {
      if (token !== navToken) return;
      nav.classList.remove('visible');
      setBackdropInert(false);
      if (!section) keyboardFocus(menuBtn);
      navBusy = false;
    });
  }

  matchMedia('(max-width:1575px)').addEventListener('change', e => {
    if (e.matches || !navOpen) return;
    navBusy = false;
    closeNav();
  });

  document.addEventListener('click', e => {
    const t = e.target;
    if (lbIsOpen()) {
      if (swiped) swiped = false;
      else if (t === lbPrev) lbNav(-1);
      else if (t === lbNext) lbNav(1);
      else closeLightbox();
      return;
    }
    if (t.matches('.design img')) {
      openLightbox(t);
      return;
    }
    const sectionBtn = t.closest('[data-section]');
    if (sectionBtn) {
      if (navOpen) closeNav(sectionBtn.dataset.section);
      else showSection(sectionBtn.dataset.section);
      return;
    }
    const scrollBtn = t.closest('[data-scroll]');
    if (scrollBtn) scrollToId(scrollBtn.dataset.scroll);
    else if (t.closest('#mobile-bar-btn')) openNav();
    else if (t === nav || t.closest('#mobile-nav-close')) closeNav();
  });

  document.addEventListener('mousedown', e => e.preventDefault());

  document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.design img')) {
      e.preventDefault();
      openLightbox(e.target);
    } else if (lbIsOpen()) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') lbNav(-1);
      else if (e.key === 'ArrowRight') lbNav(1);
    } else if (navOpen && e.key === 'Escape') {
      closeNav();
    }
  });

  const blockScroll = e => e.preventDefault();
  const blockKeys = e => { if (e.key === 'Tab' || SCROLL_KEYS.includes(e.key)) e.preventDefault(); };
  document.addEventListener('wheel', blockScroll, { passive: false });
  document.addEventListener('keydown', blockKeys);

  function unlock() {
    document.getElementById('site-lock').remove();
    document.removeEventListener('wheel', blockScroll);
    document.removeEventListener('keydown', blockKeys);
    document.body.style.opacity = '1';
  }

  function reveal() {
    if (parseFloat(getComputedStyle(document.body).opacity) < 1) document.body.classList.add('fade-in');
    setTimeout(unlock, 800);
  }

  function start() {
    loading = true;
    pump();
    if (!document.hidden) {
      reveal();
      return;
    }
    document.addEventListener('visibilitychange', function onVisible() {
      if (document.hidden) return;
      document.removeEventListener('visibilitychange', onVisible);
      reveal();
    });
  }

  const critical = Array.from(document.querySelectorAll('.mobile-bar-logo, .logo, .entry-logo'));
  Promise.all(critical.map(img => img.complete || new Promise(resolve => onLoad(img, resolve)))).then(start);
})();
