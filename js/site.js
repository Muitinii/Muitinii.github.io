'use strict';

const icons = {
  right:
    '<path stroke="none" fill="currentColor" d="M12 3h3v2h2v2h2v2h2v2h2v2h-2v2h-2v2h-2v2h-2v2h-3v-3h2v-2h2v-2H1v-4h15V8h-2V6h-2z"/>',
  power: '<path d="M12 2v9M6.5 5.6a9 9 0 1 0 11 0" stroke-width="2.8"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />',
  file: '<path d="M14 2.5H6A1.5 1.5 0 0 0 4.5 4v16A1.5 1.5 0 0 0 6 21.5h12a1.5 1.5 0 0 0 1.5-1.5V8Z"/><path d="M14 2.5V8h5.5M8.5 12h7m-7 4h5"/>',
  mail: '<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M1 4h22v16H1zM4 6v2h2v2h3v2h2v2h2v-2h2v-2h3V8h2V6zM3 10v8h18v-8h-2v2h-3v2h-2v2h-4v-2H8v-2H5v-2z"/>',
  discord:
    '<path fill="currentColor" stroke="none" d="M20.3 4.4a19 19 0 0 0-4.7-1.5l-.6 1.3a16.8 16.8 0 0 0-6 0l-.6-1.3a19 19 0 0 0-4.7 1.5C.7 8.8-.1 13 .3 17.2a19 19 0 0 0 5.8 3l1.2-2a10 10 0 0 1-1.9-.9l.5-.4a13.7 13.7 0 0 0 12.2 0l.5.4a10 10 0 0 1-1.9.9l1.2 2a19 19 0 0 0 5.8-3c.5-4.9-.8-9.1-3.4-12.8ZM8 14.9c-1.2 0-2.1-1.1-2.1-2.5S6.8 10 8 10s2.1 1.1 2.1 2.4S9.2 14.9 8 14.9Zm8 0c-1.2 0-2.1-1.1-2.1-2.5S14.8 10 16 10s2.1 1.1 2.1 2.4-.9 2.5-2.1 2.5Z"/>',
  instagram:
    '<rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke-width="2.2"/><circle cx="12" cy="12" r="4.6" stroke-width="2.2"/><circle cx="17.8" cy="6.4" r="1.4" fill="currentColor" stroke="none"/>',
  camera:
    '<path stroke="none" fill="currentColor" fill-rule="evenodd" d="M8 3h8v2h2v2h4v2h1v10h-2v2H3v-2H1V9h1V7h4V5h2zm1 6v2H7v5h2v2h6v-2h2v-5h-2V9zm2 2h2v1h2v3h-2v1h-2v-1H9v-3h2z"/>',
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

function socialLink(name, label) {
  return `<a href="${profile[name]}" aria-label="${label}" title="${label}" target="_blank" rel="noopener noreferrer">${icon(name)}</a>`;
}

function copyControl(button, value, status, link) {
  let timer;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = link ? 'Email copied!' : `Copied ${value}!`;
    } catch {
      status.textContent = link ? 'Selected for copying' : value;
      window.getSelection().selectAllChildren(link || status);
    }
    button.classList.add('copied');
    clearTimeout(timer);
    timer = setTimeout(() => {
      status.textContent = '';
      button.classList.remove('copied');
    }, 2400);
  });
}

function contactLinks(base) {
  const links =
    socialLink('linkedin', 'LinkedIn') +
    socialLink('instagram', 'Instagram') +
    `<button type="button" class="discord" aria-label="Copy Discord username ${profile.discord}" data-handle="${profile.discord}">
       ${icon('discord')}<small role="status"></small>
     </button>`;
  const message = `<a href="${base}#contact" aria-label="Email ${profile.firstName}" title="Get in touch">${icon('mail')}</a>`;
  $('.site-header .socials').innerHTML = links + message;
  if ($('#home')) {
    $('#home .socials').innerHTML =
      links +
      message +
      '<button type="button" class="about-button" aria-haspopup="dialog" aria-controls="about">About Me</button>';
    $('#contact .socials').innerHTML = links;
  }
  for (const button of all('.discord')) {
    copyControl(button, profile.discord, button.querySelector('small'));
  }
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
    <nav class="socials" aria-label="Contact"></nav>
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

  contactLinks(base);
  if ($('#project')) $('#options a[href$="#projects"]').setAttribute('aria-current', 'location');
  const menu = $('.menu');
  const panel = $('#options');
  const header = $('.site-header');
  const background = [$('.brand'), $('.site-header .socials'), $('main')];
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
  const sources = project.thumbnail
    ? `srcset="${project.thumbnail} 1x, ${project.cover} 2x" fetchpriority="low"`
    : '';
  return `<span class="cover"><img src="${project.cover}" ${sources} decoding="async" alt="${project.alt}"></span>`;
}

navigation();

for (const item of all('[data-icon]')) item.innerHTML = icon(item.dataset.icon);
