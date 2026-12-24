(() => {
  const normalize = (value) => String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const isEnglish = () => (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const availabilityCopy = (count) => {
    if (isEnglish()) return `${count} ${count === 1 ? 'video available' : 'videos available'}`;
    return `${count} ${count === 1 ? 'vídeo disponible' : 'vídeos disponibles'}`;
  };

  const parseTimestamp = (value) => {
    if (value === null || value === undefined) return null;
    const text = String(value).trim();
    if (/^\d+(?:\.\d{1,3})?$/.test(text)) {
      const seconds = Number(text);
      return Number.isFinite(seconds) ? seconds : null;
    }
    if (!/^\d{1,2}:\d{2}(?::\d{2})?$/.test(text)) return null;
    const parts = text.split(':').map((item) => Number.parseInt(item, 10));
    if (parts.slice(1).some((part) => part >= 60)) return null;
    if (parts.length === 2) return (parts[0] * 60) + parts[1];
    return (parts[0] * 3600) + (parts[1] * 60) + parts[2];
  };

  const initializeFollowPlayer = (container, player) => {
    if (!container || !player || container.dataset.s5FollowReady === 'true') return;
    container.dataset.s5FollowReady = 'true';

    let placeholder = null;
    let sentinel = null;
    let tools = null;
    let back = null;
    let close = null;
    let floatingSurface = null;
    let interacted = false;
    let suppressed = false;
    let floating = false;
    let normalHeight = 0;
    let raf = 0;

    const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ensureScaffold = () => {
      if (placeholder) return;
      placeholder = document.createElement('div');
      placeholder.className = 's5-follow-placeholder';
      placeholder.setAttribute('aria-hidden', 'true');
      sentinel = document.createElement('div');
      sentinel.className = 's5-follow-sentinel';
      sentinel.setAttribute('aria-hidden', 'true');
      container.before(placeholder);
      container.after(sentinel);

      tools = document.createElement('div');
      tools.className = 's5-follow-tools';
      tools.hidden = true;

      back = document.createElement('button');
      back.type = 'button';
      back.className = 's5-follow-back';
      back.textContent = isEnglish() ? 'Back to video' : 'Volver al vídeo';

      close = document.createElement('button');
      close.type = 'button';
      close.className = 's5-follow-close';
      close.setAttribute('aria-label', isEnglish() ? 'Close mini player' : 'Cerrar mini reproductor');
      close.textContent = '×';

      tools.append(back, close);
      container.appendChild(tools);
      floatingSurface = window.S5FloatingVideo?.attach(container) || null;

      back.addEventListener('click', () => {
        placeholder.scrollIntoView({
          block: 'center',
          behavior: reducedMotion() ? 'auto' : 'smooth',
        });
        requestAnimationFrame(schedule);
      });

      close.addEventListener('click', () => {
        player.pause();
        suppressed = true;
        setFloating(false);
      });
    };

    const captureHeight = () => {
      if (floating) return;
      const height = container.getBoundingClientRect().height;
      if (height > 0) normalHeight = Math.max(normalHeight, height);
    };

    const setFloating = (value) => {
      if (floating === value) return;
      if (value) {
        ensureScaffold();
        captureHeight();
        placeholder.style.height = Math.max(1, normalHeight) + 'px';
        floating = true;
        container.classList.add('is-following');
        floatingSurface?.activate();
      } else {
        floatingSurface?.deactivate();
        container.classList.remove('is-following');
        floating = false;
        if (placeholder) placeholder.style.height = '0px';
      }
      if (tools) tools.hidden = !value;
    };

    const evaluate = () => {
      raf = 0;
      if (!interacted || !sentinel) return;
      captureHeight();
      const originBottom = sentinel.getBoundingClientRect().top;
      const shouldFollow = !suppressed && !player.ended && !player.paused && originBottom < 72;
      if (shouldFollow) {
        setFloating(true);
      } else if (floating && originBottom >= 72) {
        setFloating(false);
      }
    };

    function schedule() {
      if (!raf) raf = requestAnimationFrame(evaluate);
    }

    player.addEventListener('play', () => {
      ensureScaffold();
      interacted = true;
      suppressed = false;
      captureHeight();
      schedule();
    });

    player.addEventListener('ended', () => {
      interacted = false;
      suppressed = false;
      setFloating(false);
    });

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && floating) {
        player.pause();
        suppressed = true;
        setFloating(false);
      }
    });
  };

  const searchScore = (card, query, tokens) => {
    const title = normalize(card.querySelector('h2')?.textContent);
    const haystack = normalize(card.dataset.search || card.textContent);
    if (!tokens.every((token) => haystack.includes(token))) return null;
    if (title === query) return 0;
    if (title.startsWith(query)) return 1;
    if (title.includes(query)) return 2;
    if (tokens.every((token) => title.includes(token))) return 3;
    if (haystack.includes(query)) return 4;
    return 5;
  };

  const initializeLibrary = (root) => {
    if (root.dataset.s5VideoLibraryReady === 'true') return;
    root.dataset.s5VideoLibraryReady = 'true';

    const search = root.querySelector('[data-s5-video-search]');
    const filters = [...root.querySelectorAll('[data-s5-video-filter]')];
    const filterStrip = root.querySelector('.s5-video-library__filters');
    const cards = [...root.querySelectorAll('[data-s5-video-card]')];
    const grid = root.querySelector('[data-s5-video-grid]');
    const status = root.querySelector('[data-s5-video-status]');
    const empty = root.querySelector('[data-s5-video-empty]');
    if (!search || filters.length === 0 || cards.length === 0) return;

    const originalOrder = new Map(cards.map((card, index) => [card, index]));
    let activeTopic = 'all';

    const syncFilterStrip = () => {
      if (!filterStrip) return;
      const maxScroll = Math.max(0, filterStrip.scrollWidth - filterStrip.clientWidth);
      const scrolled = filterStrip.scrollLeft > 2;
      const atEnd = maxScroll > 2 && filterStrip.scrollLeft >= maxScroll - 2;
      filterStrip.classList.toggle('is-scrolled', scrolled);
      filterStrip.classList.toggle('is-at-end', atEnd);

      if (!window.matchMedia('(max-width: 800px)').matches || maxScroll <= 2) {
        filterStrip.style.maskImage = '';
        filterStrip.style.webkitMaskImage = '';
        return;
      }

      const right = 'linear-gradient(to right, #000 0, #000 calc(100% - 24px), transparent 100%)';
      const both = 'linear-gradient(to right, transparent 0, #000 24px, #000 calc(100% - 24px), transparent 100%)';
      const left = 'linear-gradient(to right, transparent 0, #000 24px, #000 100%)';
      const mask = atEnd ? left : (scrolled ? both : right);
      filterStrip.style.maskImage = mask;
      filterStrip.style.webkitMaskImage = mask;
    };

    const apply = () => {
      const query = normalize(search.value);
      const tokens = query ? query.split(' ') : [];
      let visible = 0;

      for (const card of cards) {
        const topicMatches = activeTopic === 'all' || card.dataset.topic === activeTopic;
        const score = query ? searchScore(card, query, tokens) : 0;
        const textMatches = !query || score !== null;
        card.hidden = !(topicMatches && textMatches);
        card.dataset.s5VideoSearchScore = String(score ?? 999);
        if (!card.hidden) visible += 1;
      }

      if (grid) {
        const ordered = [...cards].sort((left, right) => {
          if (query && left.hidden !== right.hidden) return left.hidden ? 1 : -1;
          if (query && !left.hidden && !right.hidden) {
            const scoreDifference = Number(left.dataset.s5VideoSearchScore)
              - Number(right.dataset.s5VideoSearchScore);
            if (scoreDifference !== 0) return scoreDifference;
          }
          return originalOrder.get(left) - originalOrder.get(right);
        });
        for (const card of ordered) grid.append(card);
      }

      if (status) status.textContent = availabilityCopy(visible);
      if (empty) empty.hidden = visible !== 0;
    };

    filterStrip?.addEventListener('scroll', syncFilterStrip, { passive: true });

    for (const filter of filters) {
      filter.addEventListener('click', () => {
        activeTopic = filter.dataset.s5VideoFilter || 'all';
        for (const candidate of filters) {
          candidate.setAttribute('aria-pressed', String(candidate === filter));
        }
        apply();
        requestAnimationFrame(() => {
          filter.scrollIntoView({ block: 'nearest', inline: 'nearest' });
          requestAnimationFrame(syncFilterStrip);
        });
      });
    }

    search.addEventListener('input', apply);
    apply();
    requestAnimationFrame(syncFilterStrip);
  };

  // These editions share a six-scene layout with three captions per scene.
  const alternatingDiagrams = new Set([
    'agentes-ia', 'agentes-voz-tiempo-real', 'coding-agents-agent-harnesses',
    'context-engineering-memory-mcp', 'datacenters-espacio', 'evaluating-ai-systems-production',
    'from-cave-to-agi', 'fundamentos-ia-iag', 'ia-pib-bienestar-energia',
    'llm-inference-engineering-economics', 'multimodalidad-iag',
  ]);

  // Bounds in a 640 × 360 grid, scaled to the original 1080p pixels when drawing.
  function diagramBounds(series, cues, time, en) {
    if (!cues?.length) return null;
    if (series === 'seguridad-ia' && cues.length === 15) return [310, 44, 323, 273];
    // The first caption follows each scene cut by the same lead-in, even across gaps.
    let index = cues.length - 1;
    while (index && cues[index].startTime - cues[0].startTime > time + 0.001) index--;
    if (alternatingDiagrams.has(series) && cues.length === 18) {
      const scene = Math.floor(index / 3);
      return [scene === 2 || scene === 4 ? 9 : 291, 40, 340, 278];
    }
    if (series !== 'modelos-razonadores') return null;
    const id = cues[index].id.split('-')[0];
    // Wide headings span both columns. The English opening of "Risks" uses two columns.
    if (['steps', 'inj'].includes(id)) return [319, 84, 309, 233];
    if (['tree', 'allocation', 'routing', 'guard'].includes(id) || (id === 'over' && !en)) {
      return [10, 84, 304, 233];
    }
    const left = ['budget', 'tradeoff', 'training', 'limits', 'bias', 'propagation', 'pipeline', 'ttft', 'over', 'taboo'];
    return [left.includes(id) ? 10 : 311, 42, 317, 272];
  }

  // Navigate the existing captions without covering any part of the diagram.
  function addFrameSteps(dialog, player, paint, en) {
    const source = player.querySelector('track[kind="captions"]');
    const track = source?.track;
    const wasOff = track?.mode === 'disabled';
    const panel = document.createElement('footer');
    const caption = document.createElement('p');
    caption.setAttribute('role', 'status');
    const clock = document.createElement('time');
    const back = document.createElement('button');
    const next = document.createElement('button');
    back.type = next.type = 'button';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 's5-frame-play';
    toggle.append(clock);
    panel.append(back, toggle, next, caption);
    dialog.append(panel);

    function update() {
      const t = player.currentTime;
      const timed = Boolean(track?.cues?.length);
      const minutes = Math.floor(t / 60);
      clock.textContent = minutes + ':' + String(Math.floor(t % 60)).padStart(2, '0');
      back.textContent = timed ? (en ? 'Previous' : 'Anterior') : '−5 s';
      next.textContent = timed ? (en ? 'Next' : 'Siguiente') : '+5 s';
      const text = Array.from(track?.activeCues || [], cue => cue.getCueAsHTML().textContent).join(' ');
      if (caption.textContent !== text) caption.textContent = text;
      caption.hidden = !text;
      back.disabled = t < 0.05;
      next.disabled = t >= player.duration - 0.1;
    }

    function step(direction) {
      const t = player.currentTime;
      player.pause();
      let target = t + direction * 5;
      if (track?.cues?.length) {
        const cues = Array.from(track.cues);
        // Use the middle of the cue to avoid transitions at the boundaries.
        const cue = direction > 0
          ? cues.find(item => item.startTime > t + 0.01)
          : cues.reverse().find(item => item.endTime <= t + 0.01);
        target = cue ? (cue.startTime + cue.endTime) / 2 : direction > 0 ? player.duration : 0;
      }
      player.currentTime = Math.max(0, Math.min(target, player.duration - 0.05));
    }

    function redraw() {
      if (player.readyState >= 2) paint();
      update();
    }
    // Only copy frames while the reader is open, using the original player's clock.
    let pending;
    function drawNext() {
      if (!dialog.open || player.paused) return;
      paint();
      pending = player.requestVideoFrameCallback(drawNext);
    }
    function syncPlayback() {
      const paused = player.paused;
      toggle.setAttribute('aria-label', paused ? (en ? 'Play' : 'Reproducir') : (en ? 'Pause' : 'Pausar'));
      toggle.classList.toggle('is-playing', !paused);
      if (pending !== undefined) player.cancelVideoFrameCallback(pending);
      if (!paused && player.requestVideoFrameCallback) pending = player.requestVideoFrameCallback(drawNext);
      redraw();
    }
    toggle.addEventListener('click', () => {
      if (player.paused) player.play().catch(syncPlayback);
      else player.pause();
    });
    const tick = player.requestVideoFrameCallback ? update : redraw;
    player.addEventListener('timeupdate', tick);
    player.addEventListener('playing', syncPlayback);
    player.addEventListener('pause', syncPlayback);
    back.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    player.addEventListener('seeked', redraw);
    track?.addEventListener('cuechange', update);
    source?.addEventListener('load', redraw);
    if (wasOff) track.mode = 'hidden';
    syncPlayback();
    dialog.addEventListener('close', () => {
      player.pause();
      if (pending !== undefined) player.cancelVideoFrameCallback(pending);
      player.removeEventListener('timeupdate', tick);
      player.removeEventListener('playing', syncPlayback);
      player.removeEventListener('pause', syncPlayback);
      player.removeEventListener('seeked', redraw);
      track?.removeEventListener('cuechange', update);
      source?.removeEventListener('load', redraw);
      if (wasOff && track.mode === 'hidden') track.mode = 'disabled';
    }, { once: true });
  }

  // Keep the diagram at source resolution without loading a second video.
  const initializeFrameReader = (player) => {
    if (player.dataset.frameReader || !window.HTMLDialogElement) return;
    player.dataset.frameReader = 'true';
    const en = isEnglish();
    const label = en ? 'Enlarge video' : 'Ampliar vídeo';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 's5-frame-reader';
    button.textContent = label;
    button.setAttribute('aria-haspopup', 'dialog');
    const frame = player.closest('.s5-video-embed__frame, .s5-watch-player') || player;
    player.addEventListener('playing', () => frame.after(button), { once: true });
    const inline = player.closest('[data-s5-inline-video]');
    player.addEventListener('ended', () => {
      if (inline && !player.dataset.enlarged) button.hidden = true;
    });
    player.addEventListener('playing', () => { button.hidden = false; });
    button.addEventListener('click', () => {
      if (player.readyState < 2) return;
      player.pause();
      const dialog = document.createElement('dialog');
      dialog.className = 's5-frame-dialog';
      dialog.setAttribute('aria-label', label);
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      const series = new URL(player.currentSrc, document.baseURI).pathname.match(/\/series\/([^/]+)\/[^/]+\.mp4$/)?.[1];
      const track = player.querySelector('track[kind="captions"]')?.track;
      let follow = false;
      function paint() {
        const bounds = follow && diagramBounds(series, track.cues, player.currentTime, en);
        const [x, y, w, h] = bounds ? bounds.map(n => n * 3) : [0, 0, player.videoWidth, player.videoHeight];
        if (canvas.width !== w) canvas.width = w;
        if (canvas.height !== h) canvas.height = h;
        context.drawImage(player, x, y, w, h, 0, 0, w, h);
      }
      const paper = document.createElement('div');
      paper.tabIndex = 0;
      paper.role = 'region';
      paper.setAttribute('aria-label', en ? 'Video. Scroll to explore.' : 'Vídeo. Desplázate para explorar.');
      paper.append(canvas);
      const bar = document.createElement('header');
      const controls = [];
      function select(button) {
        for (const control of controls) control.setAttribute('aria-pressed', String(control === button));
      }
      for (const [name, scale] of [[en ? 'Fit' : 'Ajustar', 1], ['2×', 2], ['4×', 4], ['6×', 6]]) {
        const zoom = document.createElement('button');
        zoom.type = 'button';
        zoom.textContent = name;
        zoom.addEventListener('click', () => {
          // Keep the current diagram in sight when switching to manual zoom.
          const bounds = follow && diagramBounds(series, track.cues, player.currentTime, en);
          const x = bounds ? (bounds[0] + bounds[2] / 2) / 640
            : (paper.scrollLeft + paper.clientWidth / 2) / paper.scrollWidth;
          const y = bounds ? (bounds[1] + bounds[3] / 2) / 360
            : (paper.scrollTop + paper.clientHeight / 2) / paper.scrollHeight;
          if (follow) {
            follow = false;
            canvas.classList.remove('s5-frame-diagram');
            paint();
          }
          canvas.style.width = scale * 100 + '%';
          paper.scrollLeft = paper.scrollWidth * x - paper.clientWidth / 2;
          paper.scrollTop = paper.scrollHeight * y - paper.clientHeight / 2;
          select(zoom);
        });
        controls.push(zoom);
        bar.append(zoom);
      }
      let initial = window.innerWidth < 700 ? controls[1] : controls[0];
      if (track && player.videoWidth === 1920 && player.videoHeight === 1080 &&
          (alternatingDiagrams.has(series) || series === 'seguridad-ia' || series === 'modelos-razonadores')) {
        const diagram = document.createElement('button');
        diagram.type = 'button';
        diagram.textContent = en ? 'Diagram' : 'Diagrama';
        diagram.addEventListener('click', () => {
          follow = true;
          select(diagram);
          canvas.classList.add('s5-frame-diagram');
          canvas.style.width = '100%';
          paint();
          paper.scrollTo(0, 0);
        });
        controls.push(diagram);
        bar.append(diagram);
        bar.className = 's5-frame-modes';
        if (window.innerWidth < 700) initial = diagram;
      }
      const close = document.createElement('button');
      close.type = 'button';
      close.textContent = en ? 'Close' : 'Cerrar';
      close.setAttribute('aria-label', close.textContent);
      close.addEventListener('click', () => dialog.close());
      bar.append(close);
      dialog.append(bar, paper);
      addFrameSteps(dialog, player, paint, en);
      player.dataset.enlarged = 'true';
      dialog.addEventListener('close', () => {
        delete player.dataset.enlarged;
        dialog.remove();
        if (inline && player.ended) {
          button.hidden = true;
          resetInlineVideo(inline, player);
          inline.querySelector('[data-s5-inline-video-start]')?.focus();
        }
      }, { once: true });
      document.body.append(dialog);
      dialog.showModal();
      initial.click();
      paper.scrollTo(0, 0);
      paper.focus();
    });
  };

  const initializeWatchPage = (root) => {
    if (root.dataset.s5VideoWatchReady === 'true') return;
    root.dataset.s5VideoWatchReady = 'true';

    const player = root.querySelector('[data-s5-watch-player]');
    if (!player) return;
    initializeFollowPlayer(player.closest('.s5-video-watch__player') || player, player);

    const seek = (seconds, { play = false } = {}) => {
      if (!Number.isFinite(seconds) || seconds < 0) return;
      const apply = () => {
        const target = Number.isFinite(player.duration)
          ? Math.min(seconds, Math.max(0, player.duration - 0.25))
          : seconds;
        player.currentTime = target;
        if (play) player.play().catch(() => {});
      };

      if (player.readyState >= 1) apply();
      else player.addEventListener('loadedmetadata', apply, { once: true });
    };

    const initial = parseTimestamp(new URL(window.location.href).searchParams.get('t'));
    if (initial !== null) seek(initial);

    for (const link of root.querySelectorAll('[data-s5-video-seek]')) {
      link.addEventListener('click', (event) => {
        const seconds = parseTimestamp(link.dataset.s5VideoSeek);
        if (seconds === null) return;
        event.preventDefault();
        const url = new URL(window.location.href);
        url.searchParams.set('t', String(seconds));
        window.history.replaceState({}, '', url);
        seek(seconds, { play: true });
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        player.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      });
    }
  };

  function resetInlineVideo(root, player) {
    root.classList.remove('is-playing');
    player.currentTime = 0;
  }

  const initializeInlineVideo = (root) => {
    if (root.dataset.s5InlineVideoReady === 'true') return;
    root.dataset.s5InlineVideoReady = 'true';

    const player = root.querySelector('[data-s5-inline-video-player]');
    const start = root.querySelector('[data-s5-inline-video-start]');
    if (!player || !start) return;
    const frame = root.querySelector('.s5-video-embed__frame') || root;
    initializeFollowPlayer(frame, player);

    start.addEventListener('click', () => {
      root.classList.add('is-playing');
      player.controls = true;
      player.load();
      const promise = player.play();
      if (promise && typeof promise.catch === 'function') promise.catch(() => {});
    });

    player.addEventListener('ended', () => {
      if (!player.dataset.enlarged) resetInlineVideo(root, player);
    });
  };

  const initialize = () => {
    for (const player of document.querySelectorAll('video')) {
      const poster = player.closest('[data-s5-inline-video]')?.querySelector('img')?.src || player.poster;
      if (poster.includes('/assets/video-covers/')) initializeFrameReader(player);
    }
    for (const root of document.querySelectorAll('[data-s5-video-library]')) initializeLibrary(root);
    for (const root of document.querySelectorAll('[data-s5-video-watch]')) initializeWatchPage(root);
    for (const root of document.querySelectorAll('[data-s5-inline-video]')) initializeInlineVideo(root);
  };

  if (typeof document$ !== 'undefined') {
    document$.subscribe(initialize);
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
