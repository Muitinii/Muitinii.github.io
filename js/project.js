'use strict';

function gameLibrary(project) {
  return `<nav class="game-grid" aria-label="Choose a game">
    ${project.games
      .map(
        (game) => `
      <a class="game-tile" data-game="${game.id}" href="${projectUrl(project, game)}">
        ${cover(game)}
        <span class="game-caption">${game.title}${icon('right')}</span>
      </a>`
      )
      .join('')}
  </nav>`;
}

function enableGameGrid() {
  const grid = $('.game-grid');
  const tiles = [...grid.children];
  grid.addEventListener('keydown', (event) => {
    if (!event.key.startsWith('Arrow') || event.metaKey || event.ctrlKey || event.altKey) return;
    const columns = Number(getComputedStyle(grid).getPropertyValue('--columns'));
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns }[event.key];
    event.preventDefault();
    const current = tiles.indexOf(event.target.closest('a'));
    const next = (current + step + tiles.length) % tiles.length;
    tiles[next].focus();
  });
}

function projectMedia({ image, video, alt, caption }) {
  const preview = video
    ? `<video controls playsinline preload="metadata" src="${video}" aria-label="${alt}"></video>`
    : `<img loading="lazy" src="${image}" alt="${alt}">`;
  return `<figure>
    ${preview}
    ${caption ? `<figcaption>${caption}</figcaption>` : ''}
  </figure>`;
}

function projectSection({ title, paragraphs = [], media = [] }) {
  return `<section class="project-section">
    <h2>${title}</h2>
    ${paragraphs.map((text) => `<p>${text}</p>`).join('')}
    ${media.map(projectMedia).join('')}
  </section>`;
}

function gamePlayer(game) {
  const video = game.youtube;
  const source = video
    ? `https://www.youtube-nocookie.com/embed/${video}?autoplay=1&rel=0`
    : game.itchUpload && `https://itch.io/embed-upload/${game.itchUpload}?color=100f23`;
  const action = video ? 'Watch playthrough' : 'Play CHROMA*';
  const launch = source
    ? `<button type="button" class="launch" data-player="${source}">
         <img src="${game.cover}" alt="">
         <span>${icon('right')} ${action}</span>
       </button>`
    : '';
  return `<div class="game-player">
    ${launch}
    <div class="player-links">
      <a href="${game.itch}" target="_blank" rel="noopener">Open on itch.io ${icon('right')}</a>
      ${video ? `<a href="https://www.youtube.com/watch?v=${video}" target="_blank" rel="noopener">YouTube ${icon('right')}</a>` : ''}
    </div>
  </div>`;
}

function launchPlayer(button, title) {
  const frame = document.createElement('iframe');
  frame.title = title;
  frame.allow = 'autoplay; fullscreen; gamepad; picture-in-picture';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.src = button.dataset.player;
  if (document.fullscreenEnabled && !frame.src.includes('youtube-nocookie.com')) {
    const expand = document.createElement('button');
    expand.type = 'button';
    expand.textContent = 'Full screen';
    expand.addEventListener('click', () =>
      frame
        .requestFullscreen()
        .then(() => frame.focus())
        .catch(() => frame.focus())
    );
    button.parentElement.querySelector('.player-links').append(expand);
  }
  button.replaceWith(frame);
  frame.focus();
}

function assembly(id, name) {
  return `<section class="assembly" data-assembly="${id}">
    <h2>${name}</h2>
    <div class="model-space">
      <img class="model-poster" src="assets/models/${id}.webp" alt="${name} assembly">
      <canvas tabindex="0" aria-label="${name}. Drag or use arrow keys to rotate. Plus and minus zoom."></canvas>
      <span class="model-status">Loading 3D view...</span>
    </div>
    <div class="model-tools">
      <button data-separate aria-pressed="false">Separate</button>
      <button data-reset>Reset</button>
      <button data-zoom="1.2" aria-label="Zoom out">−</button>
      <button data-zoom="0.83" aria-label="Zoom in">+</button>
    </div>
  </section>`;
}

function wargModels() {
  return `<div class="assemblies">
    <p>Drag a model to rotate it.</p>
    ${assembly('landing-gear', 'Landing gear')}
    ${assembly('esc-case', 'ESC case')}
  </div>`;
}

function projectDetails(item, isGame) {
  const demo =
    item.id === 'xy-gantry-chess-robot'
      ? '<section class="chess-demo">Loading simulator...</section>'
      : item.id === 'warg-designs'
        ? wargModels()
        : '';
  const grid = item.games ? gameLibrary(item) : '';
  const player = item.itch ? gamePlayer(item) : '';
  const sections = item.sections?.map(projectSection).join('') || '';
  const media = item.media?.length
    ? `<div class="project-media">${item.media.map(projectMedia).join('')}</div>`
    : '';
  if (demo || grid || player || sections || media) return demo + grid + player + sections + media;
  return projectSection({
    title: isGame ? 'Game details' : 'Project details',
    paragraphs: ['Add description'],
  });
}

function renderProject(page) {
  const params = new URLSearchParams(location.search);
  const project = projects.find((item) => item.id === params.get('project'));
  if (project?.locked) {
    location.replace(`${homeUrl}#slot-${project.id}`);
    return;
  }
  const game = project?.games?.find((item) => item.id === params.get('game'));
  const insideGames = Boolean(project?.games) && params.has('game');
  const parentUrl = insideGames
    ? projectUrl(project)
    : `${homeUrl}#${project ? 'slot-' + project.id : 'projects'}`;
  const back = `<a class="back" href="${parentUrl}">${icon('left')} ${insideGames ? 'All games' : 'All projects'}</a>`;
  const item = insideGames ? game : project;
  if (!item) {
    page.innerHTML = `<div>${back}<h1>${insideGames ? 'Game' : 'Project'} not found</h1></div>`;
    return;
  }
  const collection = game ? project.games : projects.filter((entry) => !entry.locked);
  const index = collection.indexOf(item);
  const number = (n) => String(n).padStart(2, '0');
  const nextGame = game && collection[(index + 1) % collection.length];
  const next = nextGame
    ? `<a class="next-game" href="${projectUrl(project, nextGame)}">Next game ${icon('right')}</a>`
    : '';
  document.title = `${item.title} — ${fullName}`;
  page.innerHTML = `
    <article class="cartridge${item.games ? ' game-library' : ''}">
      <div class="project-copy">
        ${back}
        <h1 tabindex="-1">${item.title}</h1>
        ${item.summary ? `<p>${item.summary}</p>` : ''}
      </div>
      <div class="project-details">
        <div class="project-meta">
          <span class="number">${game ? 'Game' : 'Project'} ${number(index + 1)} / ${number(collection.length)}</span>
          ${next}
        </div>
        ${item.inProgress ? '<span class="progress">In progress</span>' : ''}
        ${projectDetails(item, Boolean(game))}
      </div>
    </article>`;
  if (item.games) enableGameGrid();
  if (item.id === 'warg-designs') {
    const viewer = import(`./warg.js?v=${release || 'local'}`);
    for (const section of page.querySelectorAll('.assembly')) {
      viewer
        .then(({ mount }) => mount(section))
        .catch(() => {
          section.classList.add('unavailable');
          section.querySelector('.model-status').textContent = '3D view unavailable';
        });
    }
  }
  if (item.id === 'xy-gantry-chess-robot') {
    const demo = page.querySelector('.chess-demo');
    import(`./gantry.js?v=${release || 'local'}`)
      .then(({ playChess }) => playChess(demo))
      .catch(() => {
        demo.textContent = 'The simulator could not load. Refresh to try again.';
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
    const button = event.target.closest('[data-player]');
    if (button) return launchPlayer(button, page.querySelector('h1').textContent);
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
    if (event.key !== 'Escape' || event.repeat || event.defaultPrevented) return;
    $('.back').click();
  });
  window.addEventListener('popstate', () => show(true));
  show();
}

projectPage();
