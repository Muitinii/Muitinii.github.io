'use strict';

const icons = {
  tools:
    '<path d="M21 4.5 17 8.5 14.5 6 18.5 2A6 6 0 0 0 11 9.5l-8 8a2.5 2.5 0 0 0 3.5 3.5l8-8A6 6 0 0 0 21 4.5Z"/>',
  games:
    '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  tv: '<rect x="2" y="6" width="20" height="15" rx="3"/><path d="m8 2 4 4 4-4M17 11v1m0 3v1M5 10h8v7H5z"/>',
  power: '<path d="M12 2v9M6.5 5.6a9 9 0 1 0 11 0" stroke-width="2.8"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2c0-7 16-7 16 0v2"/>',
  sound:
    '<path fill="currentColor" stroke="none" d="M1 9h4l6-5v16l-6-5H1z"/><path class="muted" d="m16 9 6 6m-6 0 6-6"/><path class="audible" d="M15 8q4 4 0 8M18 5q7 7 0 14"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />',
  left: '<path d="M21 12H3m7-7-7 7 7 7"/>',
  right: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
  file: '<path d="M14 2.5H6A1.5 1.5 0 0 0 4.5 4v16A1.5 1.5 0 0 0 6 21.5h12a1.5 1.5 0 0 0 1.5-1.5V8Z"/><path d="M14 2.5V8h5.5M8.5 12h7m-7 4h5"/>',
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  github:
    '<path fill="currentColor" stroke="none" d="M12 .9a11.4 11.4 0 0 0-3.6 22.2c.57.1.78-.25.78-.55v-2.12c-3.2.7-3.86-1.35-3.86-1.35-.52-1.34-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.01 1.75 2.67 1.25 3.32.96.1-.74.4-1.25.73-1.54-2.55-.29-5.22-1.27-5.22-5.66 0-1.25.44-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.31 3.15 1.17a11 11 0 0 1 5.74 0c2.19-1.48 3.15-1.17 3.15-1.17.62 1.58.23 2.74.11 3.03.74.8 1.18 1.82 1.18 3.07 0 4.4-2.68 5.36-5.23 5.65.41.36.78 1.06.78 2.14v3.13c0 .3.2.66.79.55A11.4 11.4 0 0 0 12 .9Z"/>',
  linkedin:
    '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3.4 1.5h17.2a1.9 1.9 0 0 1 1.9 1.9v17.2a1.9 1.9 0 0 1-1.9 1.9H3.4a1.9 1.9 0 0 1-1.9-1.9V3.4a1.9 1.9 0 0 1 1.9-1.9Zm2.8 3A1.8 1.8 0 1 0 6.2 8a1.8 1.8 0 1 0 0-3.6ZM4.65 9.3v10.1h3.12V9.3Zm5.2 0v10.1h3.13v-5c0-1.38.27-2.7 1.93-2.7 1.65 0 1.68 1.56 1.68 2.8v4.9h3.13v-5.54c0-2.71-.59-4.78-3.74-4.78-1.52 0-2.56.84-2.99 1.63h-.05V9.3Z"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 4V3H3v12h1"/>',
};

const $ = (selector) => document.querySelector(selector);
const all = (selector) => document.querySelectorAll(selector);
const fullName = `${profile.firstName} ${profile.lastName}`.trim();
const scriptUrl = document.currentScript?.src;
const release = scriptUrl && new URL(scriptUrl).searchParams.get('v');
const homeUrl = release ? `index.html?v=${encodeURIComponent(release)}` : 'index.html';
const icon = (
  name
) => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor"
  stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">${icons[name]}</svg>`;

const github = `<a href="${profile.github}" aria-label="GitHub" target="_blank" rel="noopener">${icon('github')}</a>`;
const linkedin = `<a href="${profile.linkedin}" aria-label="LinkedIn" target="_blank" rel="noopener">${icon('linkedin')}</a>`;
const contactButton = `<a href="#contact" aria-label="Email ${profile.firstName}" title="Get in touch">${icon('mail')}</a>`;

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let sound = true;
let audio;
let quiet = reduced.matches;
try {
  sound = sessionStorage.getItem('sound') !== 'off';
} catch {}
root.classList.toggle('quiet', quiet);

function remember(state) {
  try {
    history.replaceState({ ...history.state, ...state }, '');
  } catch {}
}

let output, noise;
function enableAudio() {
  if (!sound || !window.AudioContext) return false;
  try {
    if (!audio) {
      audio = new AudioContext();
      output = audio.createGain();
      output.connect(audio.destination);
      noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    return true;
  } catch {
    return false;
  }
}

function voice(type, from, to, duration, level, delay = 0, attack = 0.004) {
  const start = audio.currentTime + delay;
  const volume = audio.createGain();
  let source, pitch;
  if (type === 'noise') {
    source = audio.createBufferSource();
    source.buffer = noise;
    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 0.75;
    source.connect(filter).connect(volume);
    pitch = filter.frequency;
  } else {
    source = audio.createOscillator();
    source.type = type;
    source.connect(volume);
    pitch = source.frequency;
  }
  pitch.setValueAtTime(from, start);
  pitch.exponentialRampToValueAtTime(to, start + duration);
  volume.gain.setValueAtTime(0, start);
  volume.gain.linearRampToValueAtTime(level, start + attack);
  volume.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  volume.connect(output);
  if (type === 'noise') source.start(start, Math.random() * 0.3);
  else source.start(start);
  source.stop(start + duration);
}

function strike(pitch, level, length, delay = 0, metal = false) {
  const ratios = metal ? [1, 1.488, 2.71, 4.182] : [1, 1.76, 2.56, 4.36];
  const base = pitch * (0.985 + Math.random() * 0.03);
  ratios.forEach((ratio, i) => {
    const freq = base * ratio;
    voice(
      'sine',
      freq * (metal ? 1.004 : 1.05),
      freq,
      length / (1 + i * 0.56),
      level / (1 + i * 0.9),
      delay,
      0.001
    );
  });
}
function keyClick(pitch, delay = 0) {
  voice('noise', 4400, 790, 0.024, 0.17, delay, 0.001);
  strike(pitch, 0.064, 0.084, delay);
  strike(pitch * 1.63, 0.027, 0.055, delay + 0.038);
}
function effect(name, index = 0) {
  if (!enableAudio()) return;
  switch (name) {
    case 'key':
      keyClick(340);
      break;
    case 'slide':
      keyClick(285);
      voice('noise', 650, 2550, 0.24, 0.052, 0.012, 0.063);
      strike(510, 0.032, 0.09, 0.18);
      break;
    case 'select':
      keyClick(368 + index * 56);
      break;
    case 'static':
      voice('noise', 4100, 960, 0.25, 0.1);
      voice('noise', 920, 4700, 0.14, 0.075, 0.082);
      break;
    case 'start':
      keyClick(235);
      voice('noise', 530, 3270, 0.52, 0.09, 0.07, 0.24);
      strike(392, 0.05, 0.4, 0.18, true);
      strike(784, 0.04, 0.45, 0.31, true);
      break;
    case 'cartridge':
      voice('noise', 720, 1840, 0.17, 0.11, 0, 0.07);
      strike(238, 0.087, 0.14, 0.098);
      keyClick(460, 0.151);
      [0.26, 0.31, 0.4, 0.44, 0.51, 0.6, 0.65].forEach((time, i) => {
        voice('noise', 900 + i * 325, 420, 0.024, 0.077, time, 0.001);
        voice('triangle', i % 2 ? 246 : 492, 185, 0.027, 0.027, time);
      });
      strike(731, 0.038, 0.275, 0.76, true);
      break;
    case 'drop':
      voice('noise', 2200, 390, 0.51, 0.17, 0, 0.34);
      voice('sine', 179, 51, 0.485, 0.068, 0, 0.29);
      break;
    case 'thump':
      voice('noise', 1450, 98, 0.15, 0.37, 0, 0.001);
      voice('sine', 113, 43, 0.36, 0.19);
      strike(125, 0.14, 0.33);
      strike(483, 0.037, 0.096, 0.017);
      break;
    case 'knock':
      strike(152, 0.12, 0.26);
      voice('noise', 2100, 290, 0.094, 0.22);
      strike(319, 0.047, 0.084, 0.092);
      strike(361, 0.024, 0.045, 0.163);
      break;
    case 'winch':
      voice('triangle', 78, 174, 0.57, 0.035, 0, 0.18);
      voice('noise', 470, 1330, 0.58, 0.08, 0, 0.21);
      for (let i = 0; i < 10; i++) {
        voice('noise', 2410, 620, 0.03, 0.072, 0.062 * i - i * i * 0.0015, 0.001);
      }
      break;
    case 'clamp':
      strike(336, 0.082, 0.24, 0, true);
      strike(564, 0.051, 0.16, 0.042, true);
      voice('noise', 4430, 670, 0.11, 0.23);
      break;
    case 'tune':
      keyClick(614);
      voice('noise', 3980, 1010, 0.13, 0.123, 0.035);
      break;
    case 'off':
      keyClick(287);
      voice('sine', 913, 118, 0.19, 0.026, 0.018);
      break;
    case 'boot':
      keyClick(311);
      voice('sine', 60, 60, 0.77, 0.046, 0.02, 0.089);
      voice('noise', 3300, 860, 0.45, 0.13, 0.052, 0.08);
      voice('sine', 2510, 3040, 0.33, 0.009, 0.1, 0.05);
      strike(329, 0.044, 0.38, 0.44, true);
      strike(494, 0.036, 0.38, 0.55, true);
      break;
    case 'message':
      strike(880, 0.056, 0.6, 0, true);
      strike(659, 0.065, 0.74, 0.131, true);
      strike(661, 0.019, 0.5, 0.158, true);
      break;
  }
}

function options() {
  function update() {
    for (const toggle of all('[data-sound]')) {
      toggle.setAttribute('aria-pressed', sound);
      const label = toggle.querySelector('span');
      if (label) label.textContent = sound ? 'On' : 'Off';
    }
  }
  update();
  reduced.addEventListener('change', (event) => {
    quiet = event.matches;
    root.classList.toggle('quiet', quiet);
    document.dispatchEvent(new Event('preferenceschange'));
  });
  for (const toggle of all('[data-sound]')) {
    toggle.addEventListener('click', () => {
      sound = !sound;
      if (output) output.gain.setTargetAtTime(sound ? 1 : 0, audio.currentTime, 0.005);
      update();
      try {
        sessionStorage.setItem('sound', sound ? 'on' : 'off');
      } catch {}
      effect(toggle.closest('#startup') ? 'static' : 'key');
    });
  }
  document.addEventListener('click', (event) => {
    if (event.target.closest('.menu')) effect('slide');
    else if (event.target.closest('#options a, .dismiss, .copy')) effect('key');
  });
}

function navigation() {
  const base = $('#home') ? '' : homeUrl;
  const links = [
    ['home', 'user', 'About Me'],
    ['projects', 'games', 'Projects'],
    ['experience', 'tv', 'Experience'],
    ['skills', 'tools', 'Skills'],
    ['contact', 'mail', 'Contact'],
  ];
  const items = links
    .map(([id, glyph, label]) => `<a href="${base}#${id}">${icon(glyph)}${label}</a>`)
    .join('');
  $('.site-header').innerHTML = `
    <a class="brand" href="${base}#home">
      <span class="avatar"><img src="assets/tam.svg" width="78" height="24" alt=""></span><span class="brand-name">${fullName}</span>
    </a>
    <time class="clock"></time>
    <button class="volume" data-sound aria-label="Sound effects">${icon('sound')}</button>
    <button class="menu" aria-label="Menu" aria-controls="options" aria-expanded="false">
      <i></i><i></i><i></i>
    </button>
    <div class="shade" aria-hidden="true"></div>
    <div id="options" inert>
      <div class="menu-title"><img src="assets/tam.svg" alt="" width="75" height="23">Menu</div>
      <nav aria-label="Sections">
        ${items}
      </nav>
    </div>`;

  const clock = $('.clock');
  const formatter = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' });
  function tick() {
    const now = new Date();
    clock.dateTime = now.toTimeString().slice(0, 5);
    clock.textContent = formatter.format(now);
  }
  tick();
  setInterval(tick, 10000);
  options();
  const menu = $('.menu');
  const panel = $('#options');
  const header = $('.site-header');
  const background = [$('.brand'), $('.volume'), $('main')];
  function toggle(open) {
    if (open === !panel.inert) return;
    for (const region of background) region.inert = open;
    header.classList.toggle('drawer-open', open);
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    menu.setAttribute('aria-expanded', open);
    panel.inert = !open;
    document.dispatchEvent(new Event('drawerchange'));
  }
  menu.addEventListener('click', () => toggle(panel.inert));
  function closeOutside(event) {
    if (panel.inert || menu.contains(event.target)) return;
    if (panel.contains(event.target) && (event.type === 'focusin' || !event.target.closest('a')))
      return;
    toggle(false);
  }
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  window.addEventListener('pagehide', () => toggle(false));
  window.addEventListener('popstate', () => toggle(false));
  document.addEventListener('keydown', (event) => {
    if (panel.inert) return;
    if (event.key === 'Escape') {
      toggle(false);
      menu.focus();
    } else if (event.key === 'Tab') {
      const last = panel.querySelector('nav a:last-child');
      if (event.shiftKey && document.activeElement === menu) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        menu.focus();
      }
    }
  });
}

function emailControl(element) {
  element.innerHTML = `
    <a href="mailto:${profile.email}">${profile.email}</a>
    <button class="copy" aria-label="Copy email address">${icon('copy')}</button>
    <small role="status"></small>`;
  const status = element.querySelector('small');
  let timeout;
  element.querySelector('.copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      status.textContent = 'Copied!';
    } catch {
      window.getSelection().selectAllChildren(element.querySelector('a'));
      status.textContent = 'Selected for copying';
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => (status.textContent = ''), 2800);
  });
}

function projectUrl(project, game) {
  const params = new URLSearchParams({ project: project.id });
  if (game) params.set('game', game.id);
  if (release) params.set('v', release);
  return `project.html?${params}`;
}

function cover(project, showAlt = false) {
  if (project.locked || project.inProgress) {
    return '<span class="cover static-cover"><span class="tape">In progress</span></span>';
  }
  return `<span class="cover">
    <img src="${project.cover}" alt="${showAlt ? project.alt : ''}" decoding="async" ${showAlt ? 'fetchpriority="high"' : 'fetchpriority="low"'}>
  </span>`;
}

function home() {
  document.title = `${fullName} — ${profile.role}`;
  $('#greeting').innerHTML = `Hi, I’m <span>${profile.firstName}!</span>`;
  $('#role').innerHTML = profile.role.replace(' @ ', ' <br>@ ');
  $('#bio').textContent = profile.intro;
  $('#home .socials').innerHTML = linkedin + contactButton;
  $('#contact .socials').innerHTML = github + linkedin;
  emailControl($('#contact .email'));
  for (const link of all('.resume-links a')) link.href = profile.resume;
}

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
    effect('select', next);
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
  const next = collection[(index + 1) % collection.length];
  const nextUrl = game ? projectUrl(project, next) : projectUrl(next);
  const number = (n) => String(n).padStart(2, '0');
  const details = item.sections?.length
    ? `<div class="detail-sections">${item.sections.map(projectSection).join('')}</div>`
    : '';
  document.title = `${item.title} — ${fullName}`;
  page.innerHTML = `
    <article class="cartridge${item.games ? ' game-library' : ''}">
      ${back}
      ${item.games ? '' : `<div class="art">${cover(item, true)}</div>`}
      <div class="project-copy">
        <div class="number">${game ? 'Game' : 'Project'} ${number(index + 1)} / ${number(collection.length)}</div>
        <h1 tabindex="-1">${item.title}</h1>
        ${item.summary ? `<p>${item.summary}</p>` : ''}
      </div>
      ${item.games ? gameLibrary(item) : ''}
      ${details}
      <a href="${nextUrl}" class="next-project">
        ${cover(next)}
        <span>Next ${game ? 'game' : 'project'}<strong>${next.title}</strong></span>
        ${icon('right')}
      </a>
    </article>`;
  if (item.games) enableGameGrid();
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
    if (event.key === 'Escape' && !event.repeat && $('#options').inert) $('.back').click();
  });
  window.addEventListener('popstate', () => show(true));
  show();
}

function highlights(job) {
  return `<ul>${job.highlights.map((note) => `<li>${note}</li>`).join('')}</ul>`;
}

if ($('#home')) home();
else projectPage();
navigation();

for (const item of all('[data-icon]')) item.innerHTML = icon(item.dataset.icon);
