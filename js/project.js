'use strict';

function gameLibrary(project) {
  const tiles = project.games.map((game) => {
    const caption = `<span class="game-caption">${game.title}${game.locked ? '' : icon('right')}</span>`;
    const content = cover(game) + caption;
    return game.locked
      ? `<span class="game-tile" data-game="${game.id}" aria-disabled="true" role="link">${content}</span>`
      : `<a class="game-tile" data-game="${game.id}" href="${projectUrl(project, game)}">${content}</a>`;
  });
  return `<nav class="game-grid" aria-label="Choose a game">${tiles.join('')}</nav>`;
}

function enableGameGrid() {
  const grid = $('.game-grid');
  const tiles = [...grid.children];
  function connectPlayer(event) {
    const tile = event.target.closest('a[data-game]');
    if (!tile) return;
    const game = games.find((item) => item.id === tile.dataset.game);
    if (!game?.youtube && !game?.itchUpload) return;
    const origin = game.youtube ? 'https://www.youtube-nocookie.com' : 'https://itch.io';
    if (document.head.querySelector(`link[rel="preconnect"][href="${origin}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = origin;
    document.head.append(link);
  }
  grid.addEventListener('pointerover', connectPlayer);
  grid.addEventListener('focusin', connectPlayer);
  grid.addEventListener('keydown', (event) => {
    if (!event.key.startsWith('Arrow') || event.metaKey || event.ctrlKey || event.altKey) return;
    const columns = Number(getComputedStyle(grid).getPropertyValue('--columns'));
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns }[event.key];
    event.preventDefault();
    const current = tiles.indexOf(event.target.closest('a'));
    let next = current;
    do {
      next = (next + step + tiles.length) % tiles.length;
    } while (!tiles[next].hasAttribute('href') && next !== current);
    tiles[next].focus();
  });
}

function projectMedia({ title, image, video, alt, caption }) {
  let preview = '';
  if (image) preview = `<img loading="lazy" decoding="async" src="${image}" alt="${alt}">`;
  if (video)
    preview = `<video controls playsinline preload="metadata" src="${video}" aria-label="${alt}"></video>`;
  return `<figure>
    ${title ? `<h3>${title}</h3>` : ''}
    ${preview}
    ${caption ? `<figcaption>${caption}</figcaption>` : ''}
  </figure>`;
}

function plainText(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function screenshotUrl(image) {
  return release ? `${image}?v=${release}` : image;
}

function photoDetail({ image, width }, [x, y, w, h, scale = 1], alt = '') {
  const position = `width:${(100 * width) / w}%;left:${(-100 * x) / w}%;top:${(-100 * y) / h}%`;
  return `<span class="photo-detail" style="aspect-ratio:${w}/${h};--detail-width:${w * scale}px">
    <img src="${screenshotUrl(image)}" style="${position}" alt="${alt}" loading="lazy" decoding="async">
  </span>`;
}

function reportPhoto(photo) {
  const { image, width, height, alt, crop } = photo;
  const preview = crop
    ? photoDetail(photo, crop, alt)
    : `<img src="${screenshotUrl(image)}" width="${width}" height="${height}" alt="${alt}" loading="lazy" decoding="async">`;
  return `<button type="button" class="report-photo" aria-haspopup="dialog" aria-label="Enlarge ${alt}">
    ${preview}
  </button>`;
}

function sketchbook(sketches) {
  const pages = sketches.map(
    (sketch) => `<figure>
      ${reportPhoto(sketch)}
      <figcaption>
        <h3>${plainText(sketch.heading)}</h3>
        ${sketch.notes.map((text) => `<p>${plainText(text)}</p>`).join('')}
      </figcaption>
    </figure>`
  );
  return `<section class="sketchbook" aria-label="Speaker design sketches">${pages.join('')}</section>`;
}

function projectReport(item, sections) {
  if (item.sketches || item.photos) {
    const gallery = item.sketches
      ? sketchbook(item.sketches)
      : `<section class="controller-photos" aria-label="Controller wiring photos">
          ${item.photos.map(reportPhoto).join('')}
        </section>`;
    return `<div class="project-report instrument-report">${sections}${gallery}</div>`;
  }
  if (item.sections?.some((section) => section.screenshot))
    return `<div class="project-report game-report">${sections}</div>`;
  return '';
}

function developmentFigure(screenshot) {
  const { closeups, heading, notes } = screenshot;
  const details = closeups.map((crop) => photoDetail(screenshot, crop));
  return `<figure>
    ${reportPhoto(screenshot)}
    <figcaption>
      <div>
        <h3>${plainText(heading)}</h3>
        ${notes.map((text) => `<p>${plainText(text)}</p>`).join('')}
      </div>
      <div class="closeups" aria-hidden="true">${details.join('')}</div>
    </figcaption>
  </figure>`;
}

function projectSection({ title, paragraphs = [], steps = [], media = [], screenshot }) {
  const instructions = steps.map((step) => `<li>${plainText(step)}</li>`).join('');
  return `<section class="project-section">
    <h2>${plainText(title)}</h2>
    ${paragraphs.map((text) => `<p>${plainText(text)}</p>`).join('')}
    ${instructions ? `<ol>${instructions}</ol>` : ''}
    ${media.map(projectMedia).join('')}
    ${screenshot ? developmentFigure(screenshot) : ''}
  </section>`;
}

function description(text) {
  return `<p class="description-box">${text}</p>`;
}

function gamePlayer(game) {
  const video = game.youtube;
  if (!video && !game.itchUpload) return '';
  const source = video
    ? `https://www.youtube-nocookie.com/embed/${video}?playsinline=1&rel=0`
    : `https://itch.io/embed-upload/${game.itchUpload}?color=100f23`;
  const itchLink = game.itch
    ? `<a href="${game.itch}" target="_blank" rel="noopener">Open on itch.io ${icon('right')}</a>`
    : '';
  const fullScreen =
    document.fullscreenEnabled && !video
      ? '<button type="button" class="expand">Full screen</button>'
      : '';
  const story = game.story?.length
    ? `<div class="description-box game-story">${game.story.map((text) => `<p>${text}</p>`).join('')}</div>`
    : '';
  return `<div class="game-player">
    <div class="player-stage">
      <iframe title="${game.title} ${video ? 'gameplay video' : 'game'}" src="${source}"
        allow="autoplay; gamepad; picture-in-picture; encrypted-media; fullscreen ${video ? '*' : "'none'"}"
        referrerpolicy="strict-origin-when-cross-origin"></iframe>
    </div>
    <div class="player-links">
      ${itchLink}
      ${video ? `<a href="https://www.youtube.com/watch?v=${video}" target="_blank" rel="noopener">Watch on YouTube ${icon('right')}</a>` : fullScreen}
    </div>
  </div>
  ${story}`;
}

function screenshotGallery(game) {
  const buttons = game.screenshots.map((path, index) => {
    const src = screenshotUrl(path);
    const label = `${game.title} screenshot ${index + 1}`;
    return `<button type="button" aria-label="Enlarge ${label}" aria-haspopup="dialog">
      <img loading="lazy" decoding="async" fetchpriority="low" src="${src}" alt="${label}">
    </button>`;
  });
  return `<section class="game-shots" aria-label="Screenshots">
    ${buttons.join('')}
  </section>`;
}

function enableImageViewer(gallery, label, item) {
  gallery.insertAdjacentHTML(
    'beforeend',
    `
    <dialog class="shot-viewer" aria-label="${label}">
      <div class="shot-frame"></div>
      <div class="shot-tools">
        <button type="button" aria-label="Previous ${item}" data-step="-1">${icon('left')}</button>
        <span aria-live="polite"></span>
        <button type="button" aria-label="Next ${item}" data-step="1">${icon('right')}</button>
        <button type="button" aria-label="Close ${item}" autofocus>${icon('close')}</button>
      </div>
    </dialog>`
  );
  const viewer = gallery.querySelector('.shot-viewer');
  const images = [...gallery.querySelectorAll('button > img, button > .photo-detail')];
  const frame = viewer.querySelector('.shot-frame');
  const caption = viewer.querySelector('.shot-tools span');
  let current = 0;
  function show(index) {
    current = (index + images.length) % images.length;
    const image = images[current];
    const ratio = image.clientHeight ? image.clientWidth / image.clientHeight : 16 / 9;
    viewer.style.setProperty('--ratio', ratio);
    const full = image instanceof HTMLImageElement ? new Image() : image.cloneNode(true);
    if (full instanceof HTMLImageElement) {
      full.decoding = 'async';
      full.alt = image.alt;
      full.src = image.currentSrc || image.src;
    }
    frame.replaceChildren(full);
    caption.textContent = `${current + 1} / ${images.length}`;
  }
  images.forEach((image, index) => {
    image.parentElement.addEventListener('click', () => {
      show(index);
      viewer.showModal();
    });
  });
  for (const button of viewer.querySelectorAll('[data-step]')) {
    button.hidden = images.length < 2;
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  }
  viewer.querySelector('[autofocus]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  let start;
  frame.addEventListener(
    'touchstart',
    (event) => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    },
    { passive: true }
  );
  frame.addEventListener(
    'touchend',
    (event) => {
      if (!start || window.visualViewport?.scale > 1) return;
      const end = event.changedTouches[0];
      const dx = start.clientX - end.clientX;
      const dy = start.clientY - end.clientY;
      start = null;
      if (Math.abs(dx) > Math.max(48, 1.5 * Math.abs(dy))) show(current + Math.sign(dx));
    },
    { passive: true }
  );
}

function expandGame() {
  const stage = $('.player-stage');
  const frame = stage.querySelector('iframe');
  stage
    .requestFullscreen()
    .then(() => frame.focus())
    .catch(() => frame.focus());
}

function assembly(id, name, text) {
  return `<section class="assembly" data-assembly="${id}">
    <h2>${name}</h2>
    <div class="model-space">
      <img class="model-poster" src="assets/models/${id}.webp?v=${release || 'local'}" alt="${name} assembly">
      <canvas tabindex="0" aria-label="${name}. Drag or use arrow keys to rotate. Plus and minus zoom. Home restores the view."></canvas>
      <span class="model-status">Loading 3D view...</span>
    </div>
    <div class="model-tools">
      <button data-separate aria-pressed="false">Separate</button>
      <button data-zoom="1.2" aria-label="Zoom out">−</button>
      <button data-zoom="0.83" aria-label="Zoom in">+</button>
    </div>
    ${description(text)}
  </section>`;
}

function wargModels(project) {
  return `<div class="assemblies">
    ${assembly('landing-gear', 'Landing gear', project.descriptions.landingGear)}
    ${assembly('esc-case', 'ESC case', project.descriptions.escCase)}
  </div>`;
}

function loadModels(page) {
  const viewer = import(`./warg.js?v=${release || 'local'}`);
  for (const section of page.querySelectorAll('.assembly')) {
    const model = fetch(
      `assets/models/${section.dataset.assembly}.glb?v=${release || 'local'}`
    ).then((response) => {
      if (!response.ok) throw new Error('Could not load model');
      return response.arrayBuffer();
    });
    Promise.all([viewer, model])
      .then(([{ mount }, data]) => mount(section, data))
      .catch(() => {
        section.classList.add('unavailable');
        section.querySelector('.model-status').textContent = '3D view unavailable';
      });
  }
}

function projectDemo(item) {
  if (item.instrument) {
    const music = item.instrument === 'music';
    return `<section class="simulator sound-demo" data-instrument="${item.instrument}" aria-labelledby="instrument-title">
      <h2 id="instrument-title">${music ? 'Synthesizer' : 'Speaker test'}</h2>
      <p>${
        music
          ? 'Set the octave on the left. Slide the right stick to pick a note. Press or hold it to play.'
          : 'Press the centre of the speaker to play or stop the test tones.'
      }</p>
      <div class="machine sound-console">
        <div class="readout" role="status">Loading...</div>
        <div class="sound-stage"></div>
      </div>
      ${
        music
          ? `<div class="shortcuts">
        <span><kbd>← →</kbd> Octave</span>
        <span><kbd>↑ ↓</kbd> Note</span>
        <span><kbd>Space</kbd> Play</span>
      </div>`
          : ''
      }
    </section>`;
  }
  if (item.id === 'xy-gantry-chess-robot')
    return `<section class="simulator chess-demo">
      <h2>Gantry simulator</h2>
      <p>White player moves by hand, black player is moved by the gantry.</p>
      <div class="machine">
        <div class="readout">
          <span role="status">Loading…</span>
          <form class="move-input">
            <input disabled aria-label="Move coordinates, for example e2 e4. Press Enter to play." enterkeyhint="go"
              maxlength="8" autocomplete="off" autocapitalize="off" spellcheck="false" required>
          </form>
        </div>
        <div class="gantry">
          <div class="bed">
            <div class="board" role="group" aria-label="Chessboard"></div>
            <div class="bridge" aria-hidden="true"><div class="head"></div></div>
          </div>
        </div>
        <div class="promotion" hidden></div>
      </div>
    </section>`;
  if (item.id === 'warg-designs') return wargModels(item);
  return '';
}

function projectDetails(item, isGame, sections) {
  const demo = projectDemo(item);
  const grid = item.games ? gameLibrary(item) : '';
  const player = isGame ? gamePlayer(item) : '';
  const gallery = item.gallery?.length
    ? `<section class="game-gallery" aria-label="${item.title} screenshots">
        ${item.galleryIntro ? description(plainText(item.galleryIntro)) : ''}
        ${item.gallery.map(reportPhoto).join('')}
      </section>`
    : '';
  const media = item.media?.length
    ? `<div class="project-media">${item.media.map(projectMedia).join('')}</div>`
    : '';
  const gameUrl = item.itch || item.roblox;
  const gameLink = gameUrl
    ? `<a class="game-link" href="${gameUrl}" target="_blank" rel="noopener">
        <span>${gameUrl.replace('/games/', '/games/<wbr>')}</span> ${icon('right')}
      </a>`
    : '';
  if (demo || grid || player || sections || media || gallery || gameLink)
    return demo + grid + player + sections + media + gallery + gameLink;
  return projectSection({
    title: isGame ? 'Game details' : 'Project details',
    paragraphs: ['Add description'],
  });
}

let unmount;

function renderProject(page) {
  unmount?.();
  unmount = null;
  const params = new URLSearchParams(location.search);
  const project = projects.find((item) => item.id === params.get('project'));
  if (project?.locked) {
    location.replace(`${homeUrl}#slot-${project.id}`);
    return;
  }
  const game = project?.games?.find((item) => item.id === params.get('game'));
  if (game?.locked) {
    history.replaceState(null, '', projectUrl(project));
  }
  const insideGames = Boolean(project?.games) && params.has('game') && !game?.locked;
  const parentUrl = insideGames
    ? projectUrl(project)
    : `${homeUrl}#${project ? 'slot-' + project.id : 'projects'}`;
  const back = `<a class="back" href="${parentUrl}">${icon('left')} ${insideGames ? 'All games' : 'All projects'}</a>`;
  const item = insideGames ? game : project;
  if (!item) {
    page.innerHTML = `<div>${back}<h1>${insideGames ? 'Game' : 'Project'} not found</h1></div>`;
    return;
  }
  const intro = item.intro || item.summary;
  const sections = item.sections?.map(projectSection).join('') || '';
  const report = projectReport(item, sections);
  document.title = `${item.title} — ${fullName}`;
  page.innerHTML = `
    <article class="cartridge${project.games ? ' game-page' : ''}${item.games ? ' game-library' : ''}">
      <div class="project-copy">
        ${back}
        <h1 tabindex="-1">${item.title}</h1>
        ${intro ? `<p>${intro}</p>` : ''}
        ${item.screenshots?.length ? screenshotGallery(item) : ''}
      </div>
      <div class="project-details">
        ${item.inProgress ? '<span class="progress">In progress</span>' : ''}
        ${projectDetails(item, insideGames, report ? '' : sections)}
      </div>
      ${report}
    </article>`;
  if (report) {
    const label = item.sketches ? 'sketch' : item.photos ? 'photo' : 'figure';
    enableImageViewer(page.querySelector('.project-report'), `${item.title} development`, label);
  }
  if (item.instrument) {
    const panel = page.querySelector('.sound-console');
    const version = release || 'local';
    const demo =
      item.instrument === 'music'
        ? import(`./controller.js?v=${version}`)
        : import(`./speaker.js?v=${version}`);
    Promise.all([import(`./instruments.js?v=${version}`), demo])
      .then(([{ mountInstrument }, { default: build }]) => {
        if (panel.isConnected) unmount = mountInstrument(panel, build);
      })
      .catch(() => {
        panel.textContent = 'The demo could not load. Refresh to try again.';
      });
  }
  if (item.games) enableGameGrid();
  const gallery = page.querySelector('.game-shots, .game-gallery');
  if (gallery) enableImageViewer(gallery, `${item.title} screenshots`, 'screenshot');
  if (item.id === 'warg-designs') loadModels(page);
  if (item.itch) page.querySelector('.expand')?.addEventListener('click', expandGame);
  if (item.id === 'xy-gantry-chess-robot') {
    const demo = page.querySelector('.chess-demo');
    import(`./gantry.js?v=${release || 'local'}`)
      .then(({ playChess }) => playChess(demo))
      .catch(() => {
        demo.textContent = 'The simulator could not load. Refresh to try again.';
      });
    const report = document.createElement('div');
    report.className = 'project-report gantry-report';
    page.querySelector('.cartridge').append(report);
    import(`./gantry-report.js?v=${release || 'local'}`)
      .then(({ mountReport }) => {
        mountReport(report);
        enableImageViewer(report, 'Chess robot photos and flowchart', 'figure');
      })
      .catch(() => {
        report.innerHTML =
          '<a href="assets/projects/gantry/appendix-a.cpp" download="main.cpp">Download Appendix A (C++)</a>';
      });
  }
}

function projectPage() {
  const page = $('#project');
  let previousGame;
  function show(restore = false) {
    renderProject(page);
    const tile = [...all('.game-tile')].find((link) => link.dataset.game === previousGame);
    previousGame = new URLSearchParams(location.search).get('game');
    if (!restore) return;
    const target = tile || page.querySelector('h1');
    target?.focus({ preventScroll: true });
    if (tile) tile.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    else scrollTo({ top: 0, behavior: 'instant' });
  }

  page.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (
      !link ||
      link.origin !== location.origin ||
      link.pathname !== location.pathname ||
      !new URL(link.href).searchParams.has('project') ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    history.pushState(null, '', link.href);
    show(true);
  });
  document.addEventListener('keydown', (event) => {
    if (
      event.key !== 'Escape' ||
      event.repeat ||
      event.defaultPrevented ||
      document.fullscreenElement ||
      page.querySelector('dialog[open]')
    )
      return;
    $('.back').click();
  });
  window.addEventListener('popstate', () => show(true));
  show();
}

projectPage();
