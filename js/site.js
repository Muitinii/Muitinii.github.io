'use strict';

const icons = {
  right:
    '<path stroke="none" fill="currentColor" d="M12 3h3v2h2v2h2v2h2v2h2v2h-2v2h-2v2h-2v2h-2v2h-3v-3h2v-2h2v-2H1v-4h15V8h-2V6h-2z"/>',
  power: '<path d="M12 2v9M6.5 5.6a9 9 0 1 0 11 0" stroke-width="2.8"/>',
  sound:
    '<g fill="currentColor" stroke="none"><path d="M1 8h4V6h2V4h2V2h3v20H9v-2H7v-2H5v-2H1z"/><path class="audible" d="M14 8h2v2h2v4h-2v2h-2v-2h1v-4h-1zM17 4h2v2h2v2h2v8h-2v2h-2v2h-2v-2h2v-3h1V9h-1V6h-2z"/><path class="muted" d="M14 8h3v2h3V8h3v3h-2v2h2v3h-3v-2h-3v2h-3v-3h2v-2h-2z"/></g>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />',
  file: '<path d="M14 2.5H6A1.5 1.5 0 0 0 4.5 4v16A1.5 1.5 0 0 0 6 21.5h12a1.5 1.5 0 0 0 1.5-1.5V8Z"/><path d="M14 2.5V8h5.5M8.5 12h7m-7 4h5"/>',
  mail: '<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M1 4h22v16H1zM4 6v2h2v2h3v2h2v2h2v-2h2v-2h3V8h2V6zM3 10v8h18v-8h-2v2h-3v2h-2v2h-4v-2H8v-2H5v-2z"/>',
  github:
    '<path fill="currentColor" stroke="none" d="M12 .9a11.4 11.4 0 0 0-3.6 22.2c.57.1.78-.25.78-.55v-2.12c-3.2.7-3.86-1.35-3.86-1.35-.52-1.34-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.01 1.75 2.67 1.25 3.32.96.1-.74.4-1.25.73-1.54-2.55-.29-5.22-1.27-5.22-5.66 0-1.25.44-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.31 3.15 1.17a11 11 0 0 1 5.74 0c2.19-1.48 3.15-1.17 3.15-1.17.62 1.58.23 2.74.11 3.03.74.8 1.18 1.82 1.18 3.07 0 4.4-2.68 5.36-5.23 5.65.41.36.78 1.06.78 2.14v3.13c0 .3.2.66.79.55A11.4 11.4 0 0 0 12 .9Z"/>',
  linkedin:
    '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3.4 1.5h17.2a1.9 1.9 0 0 1 1.9 1.9v17.2a1.9 1.9 0 0 1-1.9 1.9H3.4a1.9 1.9 0 0 1-1.9-1.9V3.4a1.9 1.9 0 0 1 1.9-1.9Zm2.8 3A1.8 1.8 0 1 0 6.2 8a1.8 1.8 0 1 0 0-3.6ZM4.65 9.3v10.1h3.12V9.3Zm5.2 0v10.1h3.13v-5c0-1.38.27-2.7 1.93-2.7 1.65 0 1.68 1.56 1.68 2.8v4.9h3.13v-5.54c0-2.71-.59-4.78-3.74-4.78-1.52 0-2.56.84-2.99 1.63h-.05V9.3Z"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 4V3H3v12h1"/>',
};

icons.left = `<g transform="translate(24 0) scale(-1 1)">${icons.right}</g>`;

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

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let quiet = reduced.matches;
root.classList.toggle('quiet', quiet);
reduced.addEventListener('change', (event) => {
  quiet = event.matches;
  root.classList.toggle('quiet', quiet);
  document.dispatchEvent(new Event('preferenceschange'));
});

function remember(state) {
  try {
    history.replaceState({ ...history.state, ...state }, '');
  } catch {}
}

function navigation() {
  const base = $('#home') ? '' : homeUrl;
  const links = [
    ['home', 'About Me'],
    ['projects', 'Projects'],
    ['experience', 'Experience'],
    ['skills', 'Skills'],
    ['contact', 'Contact'],
  ];
  const items = links.map(([id, label]) => `<a href="${base}#${id}">${label}</a>`).join('');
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

  if ($('#project')) $('#options a[href$="#projects"]').setAttribute('aria-current', 'location');
  const clock = $('.clock');
  const formatter = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' });
  function tick() {
    const now = new Date();
    clock.dateTime = now.toTimeString().slice(0, 5);
    clock.textContent = formatter.format(now);
  }
  tick();
  setInterval(tick, 10000);
  soundControls();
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
      event.preventDefault();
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

function projectUrl(project, game) {
  const params = new URLSearchParams({ project: project.id });
  if (game) params.set('game', game.id);
  if (release) params.set('v', release);
  return `project.html?${params}`;
}

function cover(project) {
  if (project.locked || project.inProgress) {
    return '<span class="cover static-cover"><span class="tape">In progress</span></span>';
  }
  return `<span class="cover"><img src="${project.cover}" alt="${project.alt}"></span>`;
}

navigation();

for (const item of all('[data-icon]')) item.innerHTML = icon(item.dataset.icon);
