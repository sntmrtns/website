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
  // that could be (images, videos, players, Details buttons) sets its own tabIndex to -1.
  document.querySelectorAll('a, button').forEach(el => { el.tabIndex = -1; });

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

  // One ad in several colours shares a square, starting with the first colour.
  const soufpaw = (ad, ...colours) => colours.map(colour => 'soufpaw/' + ad + '-' + colour + '.webp?v=6');

  const design = [
    [['richie-souf/2026-09-15-2.webp?v=5', 'richie-souf/2026-09-15-1.webp?v=5'], 1],
    ['roxie/2026-08-30.webp?v=4', 1],
    ['2-20-03/2026-02-20.jpg', 1],
    ['sneak/2026-02-11.jpg', 1],
    ['not-a-human/2026-01-16-2.png', 1],
    ['not-a-human/2026-01-16-1.png', 1],
    [['2-20-03/2025-12-12.png?v=5', '2-20-03/2025-12-12-photo.webp?v=5', '2-20-03/2025-12-12-negative.png?v=5'], 1],
    ['not-a-human/2025-07-17.png', 1],
    [['sneak/2025-03-25-1.jpg?v=2', 'sneak/2025-03-25-2.jpg?v=2'], 1],
    ['sneak/2025-03-18.jpg?v=2', 1],
    [soufpaw('collar-closeup', 'tan', 'olive', 'black', 'grey'), 1],
    [soufpaw('collar-dog', 'grey', 'olive', 'tan', 'black'), 1],
    [soufpaw('collar-split', 'tan', 'olive', 'black', 'grey'), 1],
    [soufpaw('leash-closeup', 'black', 'olive', 'tan', 'grey'), 1],
    [soufpaw('leash-dog', 'olive', 'tan', 'black', 'grey'), 1],
    [soufpaw('leash-split', 'black', 'olive', 'tan', 'grey'), 1],
    [['2-20-03/2024-02-22-2.png?v=5', '2-20-03/2024-02-22-1.png?v=5', '2-20-03/2024-07-01.png?v=5', '2-20-03/2024-07-31.png?v=5'], 1],
    [['2-20-03/2023-11-11.png?v=5', '2-20-03/2023-11-10.png?v=5'], 1],
    ['2-20-03/2023-11-02.webp?v=5', 1],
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
    video.tabIndex = -1;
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

  // Safari often draws a big image soft when it shrinks it to fit the page. There, each
  // image is drawn from its full file at the exact pixels it fills on screen, which stays
  // sharp. Gives back the file itself in other browsers, or when there is nothing to shrink.
  const softens = CSS.supports('font', '-apple-system-body');
  function sharpen(src, box, cover, timeout) {
    return new Promise(resolve => {
      const full = new Image();
      onLoad(full, async () => {
        try {
          const [w, h] = [full.naturalWidth, full.naturalHeight];
          const [boxW, boxH] = [box.width, box.height].map(size => Math.ceil(size * devicePixelRatio - 0.01));
          const scale = (cover ? Math.max : Math.min)(boxW / w, boxH / h);
          if (!softens || !w || !boxW || !boxH || scale >= 1) return resolve(src);
          await full.decode();
          const [drawW, drawH] = [w, h].map(size => Math.max(1, (cover ? Math.ceil : Math.round)(size * scale - 0.01)));
          const canvas = document.createElement('canvas');
          canvas.width = cover ? boxW : drawW;
          canvas.height = cover ? boxH : drawH;
          // Drawn in software, which shrinks smoothly. The graphics chip leaves jagged edges.
          const pen = canvas.getContext('2d', { willReadFrequently: true });
          pen.imageSmoothingQuality = 'high';
          pen.drawImage(full, Math.round((canvas.width - drawW) / 2), Math.round((canvas.height - drawH) / 2), drawW, drawH);
          const blob = await new Promise(done => canvas.toBlob(done));
          const url = URL.createObjectURL(blob);
          const ready = new Image();
          ready.src = url;
          await ready.decode();
          resolve(url);
        } catch {
          resolve(src);
        }
      }, timeout);
      full.src = src;
    });
  }

  // A drawn copy is shown pixel for pixel, so it isn't scaled again.
  function putImage(img, url) {
    const old = img.drawnUrl;
    const copy = url.startsWith('blob:');
    img.drawnUrl = copy ? url : '';
    img.style.objectFit = copy ? 'none' : '';
    if (copy) {
      img.srcset = url + ' ' + devicePixelRatio + 'x';
    } else {
      img.removeAttribute('srcset');
      img.src = url;
    }
    if (old && old !== url) URL.revokeObjectURL(old);
  }

  // The whole pixels an image covers on the page.
  function pixelBox(img) {
    const { left, right, top, bottom } = img.getBoundingClientRect();
    const snap = edge => Math.round(edge * devicePixelRatio) / devicePixelRatio;
    return { width: snap(right) - snap(left), height: snap(bottom + scrollY) - snap(top + scrollY) };
  }

  const drawn = new Map();
  const drawKey = (img, box) => [img.dataset.src, box.width, box.height, devicePixelRatio].join(' ');

  // Gets an image ready out of sight, then shows it, unless its square has moved on by then.
  function showImage(img) {
    const box = pixelBox(img);
    const key = drawKey(img, box);
    drawn.set(img, key);
    sharpen(img.dataset.src, box, true).then(url => {
      if (drawn.get(img) === key) putImage(img, url);
      else if (url.startsWith('blob:')) URL.revokeObjectURL(url);
    });
  }

  // Draws images again when they change size on the page.
  let redrawTimer;
  function redraw() {
    clearTimeout(redrawTimer);
    // Until then, the old copies stretch to fit.
    drawn.forEach((key, img) => {
      const box = pixelBox(img);
      if (box.width && img.drawnUrl) img.style.objectFit = drawKey(img, box) === key ? 'none' : '';
    });
    redrawTimer = setTimeout(() => {
      drawn.forEach((key, img) => {
        const box = pixelBox(img);
        if (!box.width || !box.height) return;
        if (drawKey(img, box) !== key) showImage(img);
        else if (img.drawnUrl) img.style.objectFit = 'none';
      });
      if (lbIsOpen()) lbShow();
    }, 200);
  }
  const sizeWatch = softens && new ResizeObserver(redraw);
  if (softens) window.addEventListener('resize', redraw);

  function loadImage(img, done) {
    img.addEventListener('load', () => afterSectionEnter(img, () => img.classList.add('loaded')), { once: true });
    onLoad(img, done);
    // Safari can leave a big image blank if it's still decoding as it fades in.
    if (softens) img.decoding = 'sync';
    showImage(img);
    if (sizeWatch) sizeWatch.observe(img);
  }

  let lastSet = null;

  // A set shows one image at a time, with its place in the set underneath,
  // between the same arrows the full-screen view uses.
  function makeSet(cell, img, files, label) {
    img.setFiles = files;
    const caption = document.createElement('div');
    caption.className = 'set-caption';
    const count = document.createElement('span');
    let at = 0;
    const step = by => (at + by + files.length) % files.length;
    const show = () => {
      count.textContent = (at + 1) + ' / ' + files.length;
      img.alt = label + ', design ' + (at + 1) + ' of ' + files.length;
    };
    show();
    const [back, next] = [['lb-prev', 'Previous', -1], ['lb-next', 'Next', 1]].map(([arrow, spoken, by]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.tabIndex = -1;
      btn.className = 'set-btn';
      btn.innerHTML = document.getElementById(arrow).innerHTML;
      btn.setAttribute('aria-label', spoken + ' design in this set');
      const warmUp = () => { new Image().src = files[step(by)]; };
      btn.addEventListener('pointerenter', warmUp);
      btn.addEventListener('click', () => {
        at = step(by);
        lastSet = cell;
        img.dataset.src = files[at];
        show();
        showImage(img);
        warmUp();
      });
      return btn;
    });
    caption.append(back, count, next);
    cell.appendChild(caption);

    // Swiping sideways steps the set, as in the full-screen view. Up and down still scrolls the page.
    cell.classList.add('set');
    let from = null;
    cell.addEventListener('touchstart', e => {
      const zoomed = window.visualViewport && visualViewport.scale > 1.01;
      from = e.touches.length === 1 && !zoomed ? e.touches[0] : null;
    }, { passive: true });
    cell.addEventListener('touchcancel', () => { from = null; }, { passive: true });
    cell.addEventListener('touchend', e => {
      if (!from) return;
      const dx = e.changedTouches[0].clientX - from.clientX;
      const dy = e.changedTouches[0].clientY - from.clientY;
      from = null;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : back).click();
    }, { passive: true });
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
        const files = [].concat(name).map(file => dir + file);
        const alt = label + ' ' + ++n + ' of ' + items.length;
        const img = zoomableImage(files[0], alt);
        cell.appendChild(img);
        if (files.length > 1) {
          makeSet(cell, img, files, alt);
          rowEl.classList.add('has-set');
        }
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
      iframe.tabIndex = -1;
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
      const open = { height: wrap.getBoundingClientRect().height + 'px', opacity: 1, overflow: 'hidden' };
      // Closed entries have 3px more under them (see .work.collapsed), so nothing below jumps at either end.
      const closed = { height: '3px', opacity: 0, overflow: 'hidden' };
      play(wrap, opening ? [closed, open] : [open, closed], () => {
        busy = false;
        if (!opening) entry.classList.add('collapsed');
      });
    });
  });

  syncSections();

  const lightbox = document.getElementById('lightbox');
  const lbImg = new Image();
  if (softens) lbImg.decoding = 'sync';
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
    // The same room the image is given in the stylesheet.
    const room = { width: innerWidth * 0.8, height: innerHeight * 0.9 };
    sharpen(src, room, false, 8000).then(url => {
      if (token !== lbToken) return url.startsWith('blob:') && URL.revokeObjectURL(url);
      putImage(lbImg, url);
      lbImg.alt = 'Image ' + (lbIndex + 1) + ' of ' + lbList.length;
      if (then) then();
    });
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
    lbList = imgs.flatMap(img => img.setFiles || img.dataset.src);
    lbIndex = lbList.indexOf(trigger.dataset.src);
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
    releaseSecond(name);
    pump();
    window.scrollTo({ top: 0, behavior: 'instant' });
    fitSidebar();
  }

  // Fades the sidebar's edges wherever there's more to scroll to.
  const scrollers = document.querySelectorAll('.header-top, .sub-btns');
  function fadeSidebar() {
    scrollers.forEach(el => {
      const below = el.scrollHeight - el.clientHeight - el.scrollTop;
      const scrolls = getComputedStyle(el).overflowY === 'auto';
      el.style.setProperty('--above', (scrolls ? Math.min(32, Math.max(0, el.scrollTop)) : 0) + 'px');
      el.style.setProperty('--below', (scrolls ? Math.min(32, Math.max(0, below)) : 0) + 'px');
    });
  }
  scrollers.forEach(el => el.addEventListener('scroll', fadeSidebar, { passive: true }));

  // When a list is too long for the window, it stops partway through a name, so it's clear there's more.
  function fitSidebar() {
    scrollers.forEach(el => {
      const at = el.scrollTop;
      el.style.maxHeight = '';
      const room = el.clientHeight;
      if (getComputedStyle(el).overflowY === 'auto' && el.scrollHeight - room > 1) {
        const top = el.getBoundingClientRect().top - el.scrollTop;
        let stop = 0;
        el.querySelectorAll('.btn').forEach(btn => {
          const box = btn.getBoundingClientRect();
          const line = parseFloat(getComputedStyle(btn).lineHeight);
          // Capitals are 15px tall, in the middle of each line.
          for (let y = box.top - top + (line - 15) / 2 + 13; y < box.bottom - top; y += line) {
            if (y <= room) stop = Math.max(stop, y);
          }
        });
        if (stop) el.style.maxHeight = stop + 'px';
      }
      el.scrollTop = at;
    });
    fadeSidebar();
  }
  window.addEventListener('resize', fitSidebar);
  document.fonts.ready.then(fitSidebar);
  fitSidebar();

  // Scrolling over the sidebar never moves the page, even when the list is at its end or fits whole.
  document.querySelector('.header').addEventListener('wheel', e => {
    if (e.ctrlKey) return; // pinch to zoom
    const canMove = [...scrollers].some(el => el.contains(e.target)
      && getComputedStyle(el).overflowY === 'auto'
      && (e.deltaY < 0 ? el.scrollTop > 0 : el.scrollHeight - el.clientHeight - el.scrollTop > 1));
    if (!canMove && e.cancelable) e.preventDefault();
  }, { passive: false });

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
      else if (lbPrev.contains(t)) lbNav(-1);
      else if (lbNext.contains(t)) lbNav(1);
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

  // The set the arrow keys step through: the one under the mouse, or else the last one
  // used if it's still on screen, or else the first one on screen.
  function setForKeys() {
    if (current !== 'design') return null;
    const hovered = document.querySelector('.design .photos-row > :hover');
    if (hovered) return hovered.matches('.set') ? hovered : null;
    const onScreen = set => {
      const { top, height } = set.firstChild.getBoundingClientRect();
      return height > 0 && top + height / 2 > 0 && top + height / 2 < innerHeight;
    };
    if (lastSet && onScreen(lastSet)) return lastSet;
    return [...document.querySelectorAll('.design .set')].find(onScreen);
  }

  document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.design img, .photos img')) {
      e.preventDefault();
      openLightbox(e.target);
    } else if (lbIsOpen()) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') lbNav(-1);
      else if (e.key === 'ArrowRight') lbNav(1);
    } else if (navOpen) {
      if (e.key === 'Escape') closeNav();
    } else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !lbBusy && !(e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)) {
      const set = setForKeys();
      if (!set) return;
      e.preventDefault();
      set.querySelectorAll('.set-btn')[e.key === 'ArrowLeft' ? 0 : 1].click();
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

  const critical = Array.from(document.querySelectorAll('.mobile-bar-logo, .logo, .entry-logo'));
  Promise.all(critical.map(img => img.complete || new Promise(resolve => onLoad(img, resolve)))).then(start);
})();
