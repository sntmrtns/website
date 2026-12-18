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

  // Full-quality HEVC originals, each with an H.264 copy for browsers that can't play
  // them. Files over 512 MB are stored without .mp4: Cloudflare tries to cache that
  // extension and sends the whole file when it is too big, which breaks seeking.
  const hosted = (title, level, credit = 'Edited', ext = '.mp4') => {
    const url = name => 'https://media.sntmrtns.com/' + encodeURIComponent(name + ext);
    return {
      title,
      credit,
      video: url(title),
      type: 'video/mp4; codecs="hvc1.1.6.L' + level + '.B0, mp4a.40.2"',
      fallback: url(title + ' (H.264)'),
      poster: 'videos/' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.jpg',
    };
  };

  const videos = [
    hosted('Roxie - LostFile', 153),
    hosted('NOT A HUMAN - 2025-12-17', 153, 'Shot, Edited', ''),
    hosted('sneak - THEY NEVER COMING BACK', 153, 'Shot, Edited'),
    hosted('sneak - OK BOOL', 150),
    hosted('sneak - OK WITH IT', 150, 'Edited, Coloured'),
    hosted('sneak - PUT DA CUP DOWN', 123),
    hosted('sneak - LET ME KNOW', 150),
    hosted('sneak - VOORHEES', 150),
    hosted('sneak - HEAVEN ABOVE ME', 150),
  ];

  const photos = [
    ['DSC03137.webp', 4 / 5], ['DSC03145.webp', 3 / 2], ['DSC03148.webp', 4 / 5],
    ['DSC03154.webp', 3 / 2], ['DSC03155.webp', 3 / 2], ['DSC03156.webp', 3 / 2],
    ['DSC03237.webp', 2 / 3], ['DSC03293.webp', 3 / 2], ['DSC03296.webp', 2 / 3],
    ['DSC03556.webp', 3 / 2], ['DSC03582-2.webp', 2 / 3], ['DSC03603.webp', 3 / 2],
    ['DSC03642.webp', 2 / 3], ['DSC03622.webp', 3 / 2], ['DSC03659.webp', 2 / 3],
    ['DSC04300.webp', 4 / 5], ['DSC03885.webp', 4 / 5], ['DSC04340-2.webp', 4 / 5],
  ];

  const design = [
    ['richie-souf/2026-09-15-2.webp', 1],
    ['roxie/2026-08-30.webp', 1],
    ['2-20-03/2026-02-20.webp', 1],
    ['sneak/2026-02-11.webp', 1],
    ['not-a-human/2026-01-16-2.webp', 1],
    ['not-a-human/2026-01-16-1.webp', 1],
    ['2-20-03/2025-12-12.webp', 1],
    ['not-a-human/2025-07-17.webp', 1],
    ['sneak/2025-03-25-2.webp', 1],
    ['sneak/2025-03-18.webp', 1],
    ['soufpaw/collar-closeup-tan.webp', 1],
    ['soufpaw/collar-dog-grey.webp', 1],
    ['soufpaw/collar-split-tan.webp', 1],
    ['soufpaw/leash-closeup-black.webp', 1],
    ['soufpaw/leash-dog-olive.webp', 1],
    ['soufpaw/leash-split-black.webp', 1],
    ['2-20-03/2024-02-22-2.webp', 1],
    ['2-20-03/2023-11-11.webp', 1],
    ['2-20-03/2023-11-02.webp', 1],
  ];

  const music = {
    personal: [
      { title: 'hamed, ARKMAN, legion, skai & yugen - fashion week', sc: '2-20-03/fashion-week' },
      { title: 'hamed, cargo, legion, Lucid & skai - october', sc: '2-20-03/october' },
      { title: 'hamed & Luca Malaspina - down', sc: '2-20-03/down' },
    ],
    production: [
      { title: 'one2nine3 - MIME', sc: 'onetwoninethree/mime' },
      { title: 'one2nine3 - fell in <3', sc: 'onetwoninethree/fell-in-love' },
      { title: 'TyFontaine - downer', sc: '1800tyfontaine/downer' },
      { title: 'Destroy Lonely - Not Ok', sc: 'cantmockit/destroy-lonely-okay' },
      { title: 'Vagex - Long Time', sc: 'vagexsm/long-time-prod-hamed-cargo' },
      { title: 'FaZe Clan - Introducing FaZe Kaysan', video: 'music/faze-kaysan-trailer.mp4', poster: 'music/faze-kaysan-trailer.webp' },
    ],
    mixing: [
      { title: "sneak - IT'S DIFFERENT NOW", sc: 'sneakties/its-different-now' },
      { title: 'sneak - DRIVE ME SANE', sc: 'sneakties/drive-me-sane' },
      { title: 'sneak - SHOOTS & LADDERS', sc: 'sneakties/shoots-ladders' },
      { title: 'sneak - CHUN-LI', sc: 'sneakties/chun-li' },
      { title: 'sneak - M(M)', sc: 'sneakties/m-m' },
      { title: 'sneak - TRAVEL DOCTOR', sc: 'sneakties/travel-doctor' },
      { title: 'sneak - BULLY', sc: 'sneakties/bully' },
      { title: 'sneak - HIBACHI', sc: 'sneakties/hibachi' },
      { title: 'sneak - TIRED', sc: 'sneakties/tired' },
      { title: 'sneak - BOOTED & SANE', sc: 'sneakties/booted-sane' },
      { title: 'sneak - ADD IT UP', sc: 'sneakties/add-it-up' },
      { title: 'sneak - COSMO', sc: 'sneakties/cosmo' },
      { title: 'sneak - WHITE STUFF', sc: 'sneakties/white-stuff' },
      { title: 'kels! - ALL ALONE', sc: 'gamerboii-kels/all-alone' },
      { title: 'sneak - FLORIDA BEACH', sc: 'sneakties/florida-beach' },
      { title: 'sneak - JUNYA ON ME', sc: 'sneakties/junya-on-me' },
      { title: 'sneak - THERE WILL BE BLOOD', sc: 'sneakties/there-will-be-blood' },
      { title: 'sneak - ARRANCAR', sc: 'sneakties/arrancar' },
      { title: 'sneak - BETTER LIES', sc: 'sneakties/better-lies' },
      { title: 'sneak - GRANDMASTER', sc: 'sneakties/grandmaster' },
      { title: 'sneak - CHEAP THRILLS', sc: 'sneakties/cheap-thrills' },
      { title: 'sneak - CASE CLOSED', sc: 'sneakties/case-closed' },
      { title: 'sneak - SCORPIO', sc: 'sneakties/scorpio' },
      { title: 'sneak - TYSON', sc: 'sneakties/tyson' },
      { title: 'sneak - SLADE', sc: 'sneakties/slade' },
      { title: 'sneak - ZEROEZ', sc: 'sneakties/zeroez' },
      { title: 'sneak - BEAUTY:BEAST', sc: 'sneakties/beauty-beast' },
      { title: 'sneak - WNBA', sc: 'sneakties/wnba' },
      { title: 'sneak - ALMIGHTY SNEAK', sc: 'sneakties/almighty-sneak' },
      { title: 'sneak - ED & RUMMY', sc: 'sneakties/ed-rummy' },
      { title: 'sneak - GOOD TIME', sc: 'sneakties/good-time' },
      { title: 'sneak - G NIKES', sc: 'sneakties/g-nikes' },
      { title: 'sneak - SHIT GET REAL', sc: 'sneakties/shit-get-real' },
      { title: 'sneak - PRAGUE', sc: 'sneakties/prague' },
      { title: 'sneak - THUMBS MISSING', sc: 'sneakties/thumbs-missing' },
      { title: 'sneak - CRY ABOUT IT', sc: 'sneakties/cry-about-it' },
      { title: 'sneak - NICKELODEON', sc: 'sneakties/nickelodeon' },
      { title: 'sneak - FREELOADING', sc: 'sneakties/freeloading' },
      { title: 'sneak - HIGH FIVE GHOST', sc: 'sneakties/high-five-ghost' },
      { title: 'sneak - HAVE IT YO WAY', sc: 'sneakties/have-it-yo-way' },
      { title: 'sneak - PUT DA CUP DOWN', sc: 'sneakties/put-da-cup-down' },
    ],
  };

  const SECTIONS = ['work', 'design', 'photos', 'videos', 'music'];
  const FADE_MS = 250;
  const EASE = 'cubic-bezier(0.16,1,0.3,1)';
  const READY_SETTLE = 120;
  const EMBED_SLOT_MS = 6000;
  const ROW_SIZE = 3;
  const LEAD_DELAY = 1500;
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

  const moving = () => !reducedMotion.matches && !document.hidden;

  // Fades each element in and lifts it 8px, one after another.
  function rise(els, step, delay = 0) {
    if (!moving()) return;
    els.forEach((el, i) => el.animate(
      [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
      { duration: 500, delay: delay + i * step, easing: EASE, fill: 'backwards' }
    ));
  }

  // What rises when a tab opens: only what fits on screen, since the page starts at the top.
  const RISE_ITEMS = {
    work: '#section-work > *',
    design: '.photos-row',
    photos: '.photos-row',
    videos: '#videobox > div:not([hidden])',
    music: 'h2, .gridbox > div:not([hidden])',
  };

  function riseSection(name, delay) {
    const el = document.getElementById('section-' + name);
    const items = Array.from(el.querySelectorAll(RISE_ITEMS[name])).filter(item =>
      item.offsetParent !== null && item.getBoundingClientRect().top + window.scrollY < window.innerHeight);
    rise(items, 50, delay);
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

  let playing = null;

  function pauseAll(keep) {
    playing = keep || null;
    document.querySelectorAll('video').forEach(v => { if (v !== keep) v.pause(); });
    document.querySelectorAll('iframe[src]').forEach(f => {
      if (f.contentWindow === keep) return;
      f.contentWindow.postMessage('{"method":"pause"}', '*');
    });
  }

  document.addEventListener('play', e => { if (e.target.tagName === 'VIDEO') pauseAll(e.target); }, true);

  const PLAYER_ORIGIN = 'https://w.soundcloud.com';

  window.addEventListener('message', e => {
    if (e.origin !== PLAYER_ORIGIN || !e.source) return;
    let data = e.data;
    if (typeof data === 'string') {
      try { data = JSON.parse(data); } catch { return; }
    }
    if (!data || typeof data !== 'object') return;
    if (data.method === 'ready') {
      const iframe = Array.from(document.querySelectorAll('iframe')).find(f => f.contentWindow === e.source);
      if (iframe && !iframe.dataset.ready) {
        iframe.dataset.ready = '1';
        iframe.dispatchEvent(new Event('ready'));
      }
      e.source.postMessage(JSON.stringify({ method: 'addEventListener', value: 'play' }), e.origin);
    } else if (data.method === 'play') {
      pauseAll(e.source);
    }
  });

  function afterSectionEnter(el, fn) {
    if (el.closest('.section-enter')) setTimeout(afterSectionEnter, 30, el, fn);
    else fn();
  }

  function revealEmbed(iframe, gate) {
    const fadeIn = () => afterSectionEnter(iframe, () => iframe.classList.add('loaded'));
    iframe.addEventListener('ready', () => {
      setTimeout(() => (gate ? gate(fadeIn) : fadeIn()), READY_SETTLE);
    }, { once: true });
  }

  // Browsers that can't play the main file's type use the fallback instead.
  function videoPlayer(item) {
    const video = document.createElement('video');
    video.className = 'fade';
    video.preload = 'none';
    video.controls = true;
    video.setAttribute('aria-label', item.title);
    [[item.video, item.type], [item.fallback]].forEach(([src, type]) => {
      if (!src) return;
      const source = document.createElement('source');
      source.src = src;
      source.type = type || 'video/mp4';
      video.appendChild(source);
    });
    return video;
  }

  function videoCaption(item) {
    const caption = document.createElement('p');
    caption.className = 'video-caption fade';
    const [artist, name] = item.title.split(' - ');
    [name, artist + ' · ' + item.credit].forEach(text => {
      const span = document.createElement('span');
      span.textContent = text;
      caption.appendChild(span);
    });
    return caption;
  }

  function mountVideo(video, item, done, gate) {
    const fadeIn = () => afterSectionEnter(video, () => video.classList.add('loaded'));
    const poster = new Image();
    onLoad(poster, () => {
      video.poster = item.poster;
      if (gate) gate(fadeIn);
      else fadeIn();
      done();
    });
    poster.src = item.poster;
  }

  const LANE_LIMIT = { image: 16, video: 4, embed: 4 };
  const BACKGROUND_LANES = touch ? [] : ['image'];
  const queue = [];
  const live = { image: 0, video: 0, embed: 0 };
  let current = 'work';
  let loading = false;

  const leads = [[], []];
  const warm = new Set();
  const loadTimes = {};
  const enteredAt = {};
  const heldSecond = {};

  // The first two embeds of Videos and Music load in the background. The first
  // shows as soon as it is ready. The second waits until halfway between the tab
  // finishing its fade and when the next, not yet loaded, embed is expected to
  // appear, judged by how long these first two took to load.
  function leadGate(section, rank) {
    const started = performance.now();
    return fadeIn => {
      (loadTimes[section] = loadTimes[section] || []).push(performance.now() - started);
      if (rank === 0) return fadeIn();
      heldSecond[section] = fadeIn;
      if (enteredAt[section] != null) releaseSecond(section);
    };
  }

  function releaseSecond(section) {
    const fadeIn = heldSecond[section];
    if (!fadeIn) return;
    delete heldSecond[section];
    const times = loadTimes[section];
    const expected = Math.max(FADE_MS, times.reduce((a, b) => a + b, 0) / times.length);
    const at = enteredAt[section] + (FADE_MS + expected) / 2;
    setTimeout(fadeIn, Math.max(0, at - performance.now()));
  }

  function warmSection(section) {
    warm.add(section);
    if (section !== current) document.getElementById('section-' + section).classList.add('section-warm');
  }

  function preloadLeads() {
    const lead = leads[0].shift() || leads[1].shift();
    if (lead) lead(() => setTimeout(preloadLeads));
  }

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
      el.classList.toggle('section-warm', !active && warm.has(s));
      el.inert = !active;
      if (!active) el.classList.remove('section-shown', 'section-enter');
    });
    const el = document.getElementById('section-' + current);
    if (el.classList.contains('section-shown')) return;
    if (entering) el.classList.add('section-enter');
    el.classList.add('section-shown');
    if (entering) play(el, [{ opacity: 0 }, { opacity: 1 }], () => el.classList.remove('section-enter'));
    if (entering) riseSection(current);
  }

  function zoomableImage(src, label) {
    const img = new Image();
    img.className = 'fade';
    img.alt = label;
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.dataset.src = src;
    return img;
  }

  function loadImage(img, done) {
    img.addEventListener('load', () => afterSectionEnter(img, () => img.classList.add('loaded')), { once: true });
    onLoad(img, done);
    img.src = img.dataset.src;
  }

  function buildRows(box, items, section, dir, label, reverse) {
    const rows = [];
    for (let i = 0; i < items.length; i += ROW_SIZE) rows.push(items.slice(i, i + ROW_SIZE));
    if (reverse) rows.reverse();
    let n = 0;
    rows.forEach(row => {
      const rowEl = document.createElement('div');
      rowEl.className = 'photos-row';
      // Rows, videos and music tracks take no room until they start loading, so the
      // page can't be scrolled into empty space below what has come in.
      rowEl.style.display = 'none';
      const ratios = row.map(([, ratio]) => ratio);
      const missing = (ROW_SIZE - row.length) * ratios.reduce((sum, r) => sum + r, 0) / row.length;
      rowEl.style.aspectRatio = ratios.reduce((sum, r) => sum + r, 0) + missing;
      row.forEach(([name, ratio]) => {
        const cell = document.createElement('div');
        cell.style.flex = ratio;
        const img = zoomableImage(dir + name, label + ' ' + ++n + ' of ' + items.length);
        cell.appendChild(img);
        rowEl.appendChild(cell);
        queueLoad(section, 'image', done => {
          rowEl.style.display = '';
          loadImage(img, done);
        });
      });
      if (missing) {
        const spacer = document.createElement('div');
        spacer.style.flex = missing;
        rowEl.appendChild(spacer);
      }
      box.appendChild(rowEl);
    });
  }

  buildRows(document.getElementById('designbox'), design, 'design', 'design/', 'Image');
  buildRows(document.getElementById('photobox'), photos, 'photos', 'pictures/', 'Photo', true);

  (() => {
    const box = document.getElementById('videobox');
    videos.forEach((v, i) => {
      const el = videoPlayer(v);
      const card = document.createElement('div');
      card.hidden = true;
      card.append(el, videoCaption(v));
      box.appendChild(card);
      let started = false;
      const mount = done => {
        if (started) return done();
        started = true;
        card.hidden = false;
        mountVideo(el, v, done, i < 2 && leadGate('videos', i));
      };
      queueLoad('videos', 'video', mount);
      if (i < 2) leads[i].push(next => {
        warmSection('videos');
        mount(once(next));
      });
    });
  })();

  (() => {
    const scSrc = path => 'https://w.soundcloud.com/player/?url=' + encodeURIComponent('https://soundcloud.com/' + path) +
      '&color=%23000000&auto_play=false&hide_related=true&show_comments=false&show_user=true' +
      '&show_reposts=false&show_teaser=false&visual=true&sharing=false';

    const scFrame = track => {
      const iframe = document.createElement('iframe');
      iframe.className = 'fade';
      iframe.title = track.title;
      iframe.allow = 'autoplay';
      return iframe;
    };

    const mount = (iframe, track, done, rank) => {
      revealEmbed(iframe, rank != null && leadGate('music', rank));
      iframe.addEventListener('ready', done, { once: true });
      setTimeout(done, EMBED_SLOT_MS);
      iframe.src = scSrc(track.sc);
    };

    // The last group takes no room until each of its tracks starts loading, so the
    // page can't be scrolled into empty space. The groups above keep their room so
    // the jump buttons still land on their headings.
    const groups = Object.entries(music);
    let leadCount = 0;
    groups.forEach(([group, tracks], g) => {
      const box = document.getElementById('gridbox-' + group);
      const grow = g === groups.length - 1;
      tracks.forEach(track => {
        const cell = document.createElement('div');
        cell.hidden = grow;
        box.appendChild(cell);
        const el = track.video ? videoPlayer(track) : scFrame(track);
        cell.appendChild(el);
        let started = false;
        const rank = !track.video && leadCount < 2 ? leadCount++ : null;
        const load = done => {
          if (started) return done();
          started = true;
          cell.hidden = false;
          if (track.video) mountVideo(el, track, done);
          else mount(el, track, done, rank);
        };
        queueLoad('music', 'embed', load);
        if (rank != null) {
          leads[rank].push(next => {
            warmSection('music');
            load(once(next));
          });
        }
      });
    });
  })();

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
      if (opening) {
        const top = li => li.getBoundingClientRect().top;
        const items = Array.from(duties.querySelectorAll('li'));
        rise(items.sort((a, b) => top(a) - top(b) || a.getBoundingClientRect().left - b.getBoundingClientRect().left), 40, 100);
      }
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
    const imgs = Array.from(trigger.closest('.design, .photos').querySelectorAll('img'));
    lbList = imgs.map(img => img.dataset.src);
    lbIndex = imgs.indexOf(trigger);
    pauseAll();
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
    pauseAll();
    document.querySelectorAll('[data-section]').forEach(btn => {
      if (btn.dataset.section === name) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    document.querySelectorAll('.sub-btns').forEach(sub => {
      sub.style.display = sub.id === 'sub-' + name ? '' : 'none';
    });
    current = name;
    if (enteredAt[name] == null) enteredAt[name] = performance.now();
    syncSections(true);
    placeMarker();
    releaseSecond(name);
    pump();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // A short line beside the current tab in the sidebar, which glides to the next one.
  const sideNav = document.querySelector('.nav');
  const marker = document.createElement('span');
  marker.className = 'nav-marker';
  marker.setAttribute('aria-hidden', 'true');
  sideNav.appendChild(marker);

  function placeMarker() {
    const btn = sideNav.querySelector('.btn[aria-current]');
    marker.style.transform = 'translateY(' + (btn.offsetTop + btn.offsetHeight / 2 - 1) + 'px)';
  }

  placeMarker();
  void marker.offsetHeight;
  marker.classList.add('glide');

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
    if (t.matches('.design img, .photos img')) {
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

  document.addEventListener('mousedown', e => { if (!e.target.closest('video')) e.preventDefault(); });

  document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.design img, .photos img')) {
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
    typeName();
    riseSection(current, 500);
    setTimeout(unlock, 800);
  }

  function start() {
    loading = true;
    pump();
    setTimeout(() => (window.requestIdleCallback || setTimeout)(preloadLeads), LEAD_DELAY);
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

  // The name types itself out, one letter at a time, as the page first appears.
  const nameEl = document.querySelector('.name');
  const fullName = nameEl.textContent;
  let typeName = () => {};
  if (moving()) {
    const typed = document.createElement('span');
    typed.setAttribute('aria-hidden', 'true');
    const spoken = document.createElement('span');
    spoken.className = 'visually-hidden';
    spoken.textContent = fullName;
    nameEl.replaceChildren(spoken, typed);
    nameEl.classList.add('typing');
    typeName = once(() => {
      let n = 0;
      const next = () => {
        typed.textContent = fullName.slice(0, ++n);
        if (n < fullName.length) setTimeout(next, 70);
        else setTimeout(() => nameEl.classList.remove('typing'), 700);
      };
      setTimeout(next, 600);
    });
    // If the page is shown by the fallback timer instead, the name still appears.
    setTimeout(typeName, 9000);
  }

  const critical = Array.from(document.querySelectorAll('.mobile-bar-logo, .logo, .entry-logo'));
  Promise.all(critical.map(img => img.complete || new Promise(resolve => onLoad(img, resolve)))).then(start);
})();
