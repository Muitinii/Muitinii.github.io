'use strict';

const icons = {
  prev: '<path d="m15 5-7 7 7 7"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  more: '<path stroke-width="2.5" d="m5 6 7 6 7-6M5 13l7 6 7-6"/>',
  expand: '<path d="m5 9 7 7 7-7"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2c0-7 16-7 16 0v2"/>',
  sound: '<path fill="currentColor" stroke="none" d="M1 9h4l6-5v16l-6-5H1z"/><path class="muted" d="m16 9 6 6m-6 0 6-6"/><path class="audible" d="M15 8q4 4 0 8M18 5q7 7 0 14"/>',
  letter: '<g stroke="none" fill="currentColor"><path d="M1 5h22v2h-2v2h-3v2h-3v2H9v-2H6V9H3V7H1zm0 4h2v2h3v2h3v2h6v-2h3v-2h3V9h2v10H1z"/><circle cx="21" cy="5" r="4" fill="#ff5982" stroke="#304dda" stroke-width="1.5"/></g>',
  case: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M2 7H8V3H16V7H22V12H14V11H10V12H2ZM10 5V7H14V5ZM2 14H10V16H14V14H22V21H2Z"/>',
  trophy: '<path d="M3 4h18v2h2v7h-2v2h-4v2h-3v3h4v2H6v-2h4v-3H7v-2H3v-2H1V6h2zm1 4v4h3V8zm13 0v4h3V8z" fill="#ffbe30" stroke="none" fill-rule="evenodd"/><path d="M8 6h2v6H8z" fill="#fff" stroke="none"/>',
  bolt: '<path fill="#9065fc" stroke="none" d="M11 1h8v3h-2v3h-2v3h6v2h-2v2h-2v2h-2v2h-2v2h-2v2H8v-5h2v-4H4v-3h2V7h2V4h3z"/>',
  flask: '<path d="M8 3h8M10 3v7L3 20v1h18v-1l-7-10V3"/><path fill="#0cdbbb" stroke="none" d="M9 14h6l4 6H5z"/>',
  diagonal: '<path d="M5.5 18.5 18.5 5.5m-12 0h12v12"/>',
  left: '<path d="M21 12H3m7-7-7 7 7 7"/>',
  right: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
  up: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
  file: '<path d="M14 2.5H6A1.5 1.5 0 0 0 4.5 4v16A1.5 1.5 0 0 0 6 21.5h12a1.5 1.5 0 0 0 1.5-1.5V8Z"/><path d="M14 2.5V8h5.5M8.5 12h7m-7 4h5"/>',
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .9a11.4 11.4 0 0 0-3.6 22.2c.57.1.78-.25.78-.55v-2.12c-3.2.7-3.86-1.35-3.86-1.35-.52-1.34-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.01 1.75 2.67 1.25 3.32.96.1-.74.4-1.25.73-1.54-2.55-.29-5.22-1.27-5.22-5.66 0-1.25.44-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.31 3.15 1.17a11 11 0 0 1 5.74 0c2.19-1.48 3.15-1.17 3.15-1.17.62 1.58.23 2.74.11 3.03.74.8 1.18 1.82 1.18 3.07 0 4.4-2.68 5.36-5.23 5.65.41.36.78 1.06.78 2.14v3.13c0 .3.2.66.79.55A11.4 11.4 0 0 0 12 .9Z"/>',
  linkedin: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3.4 1.5h17.2a1.9 1.9 0 0 1 1.9 1.9v17.2a1.9 1.9 0 0 1-1.9 1.9H3.4a1.9 1.9 0 0 1-1.9-1.9V3.4a1.9 1.9 0 0 1 1.9-1.9Zm2.8 3A1.8 1.8 0 1 0 6.2 8a1.8 1.8 0 1 0 0-3.6ZM4.65 9.3v10.1h3.12V9.3Zm5.2 0v10.1h3.13v-5c0-1.38.27-2.7 1.93-2.7 1.65 0 1.68 1.56 1.68 2.8v4.9h3.13v-5.54c0-2.71-.59-4.78-3.74-4.78-1.52 0-2.56.84-2.99 1.63h-.05V9.3Z"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 4V3H3v12h1"/>'
};

const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const fullName = `${profile.firstName} ${profile.lastName}`.trim();
const projectUrl = project => `project.html?project=${encodeURIComponent(project.id)}`;
const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor"
  stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">${icons[name]}</svg>`;

const socials = `
  <a href="${profile.github}" aria-label="GitHub" target="_blank" rel="noopener">${icon('github')}GitHub</a>
  <a href="${profile.linkedin}" aria-label="LinkedIn" target="_blank" rel="noopener">${icon('linkedin')}LinkedIn</a>
  <a href="mailto:${profile.email}" aria-label="Email ${profile.firstName}">${icon('mail')}Email</a>`;

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let sound = false;
let audio;
let quiet = reduced.matches;
try {
  sound = sessionStorage.getItem('sound') === 'on';
  const preference = sessionStorage.getItem('motion');
  if (preference) quiet = preference === 'reduced';
} catch { /* Session storage is optional. */ }
root.classList.toggle('quiet', quiet);

// History is best-effort. A sandboxed preview may disallow state updates.
function remember(state) {
  try { history.replaceState({...history.state, ...state}, ''); } catch {}
}

function chime(notes) {
  if (!sound || !window.AudioContext) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
  } catch {
    // A blocked audio device should never prevent entering the portfolio.
    return;
  }
  notes.forEach((frequency, index) => {
    const start = audio.currentTime + .065 * index;
    const wave = audio.createOscillator();
    const volume = audio.createGain();
    wave.type = 'square';
    wave.frequency.value = frequency;
    volume.gain.setValueAtTime(.035, start);
    volume.gain.exponentialRampToValueAtTime(.0001, start + .14);
    wave.connect(volume).connect(audio.destination);
    wave.start(start);
    wave.stop(start + .15);
  });
}

function options() {
  const motion = $('[data-motion]');
  function update() {
    root.classList.toggle('quiet', quiet);
    motion.setAttribute('aria-pressed', quiet);
    motion.querySelector('span').textContent = quiet ? 'On' : 'Off';
    for (const toggle of all('[data-sound]')) {
      toggle.setAttribute('aria-pressed', sound);
      const label = toggle.querySelector('span');
      if (label) label.textContent = sound ? 'On' : 'Off';
    }
  }
  update();
  reduced.addEventListener('change', event => {
    quiet = event.matches;
    try { sessionStorage.removeItem('motion'); } catch {}
    update();
  });
  motion.addEventListener('click', () => {
    quiet = !quiet;
    update();
    try { sessionStorage.setItem('motion', quiet ? 'reduced' : 'full'); } catch {}
  });
  for (const toggle of all('[data-sound]')) {
    toggle.addEventListener('click', () => {
      sound = !sound;
      update();
      try { sessionStorage.setItem('sound', sound ? 'on' : 'off'); } catch {}
      chime([494, 740]);
    });
  }
  document.addEventListener('click', event => {
    if (event.target.closest('.menu, .prompt, #options a, [data-about], summary, .dismiss')) chime([660]);
  });
}

function navigation() {
  const base = $('#home') ? '' : 'index.html';
  const links = ['Home', 'Projects', 'Experience'].map(label =>
    `<a href="${base}#${label.toLowerCase()}">${label}</a>`).join('');
  $('.site-header').innerHTML = `
    <a class="brand" href="${base}#home">
      <span class="avatar"><img src="assets/world.png" width="46" height="30" alt=""></span>${fullName}
    </a>
    <time class="clock"></time>
    <button class="volume" data-sound aria-label="Sound effects">${icon('sound')}</button>
    <button class="menu" aria-label="Menu" aria-controls="options" aria-expanded="false">
      <i></i><i></i><i></i>
    </button>
    <div id="options" inert>
      <nav aria-label="Sections">
        ${links}
        <button data-about>About me</button>
      </nav>
      <button data-motion>Reduce motion <span aria-hidden="true"></span></button>
      <a href="index.html">Replay intro ${icon('right')}</a>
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
  function toggle(open) {
    menu.setAttribute('aria-expanded', open);
    panel.inert = !open;
    panel.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => toggle(panel.inert));
  function closeOutside(event) {
    if (panel.inert || menu.contains(event.target)) return;
    if (panel.contains(event.target) && (event.type === 'focusin' || !event.target.closest('a, [data-about]'))) return;
    toggle(false);
  }
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  window.addEventListener('pagehide', () => toggle(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.inert) {
      toggle(false);
      menu.focus();
    }
  });
}

function aboutDialog() {
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'about-title');
  dialog.className = 'window about';
  dialog.innerHTML = `
    <div class="titlebar">
      ${icon('user')}<h2 id="about-title">About me</h2>
      <form method="dialog"><button aria-label="Close">${icon('close')}</button></form>
    </div>
    <div class="story">
      ${profile.about.map(p => `<p>${p}</p>`).join('')}
      <div class="email">
        <a href="mailto:${profile.email}">${profile.email}</a>
        <button id="copy" aria-label="Copy email address">${icon('copy')}</button>
        <small role="status"></small>
      </div>
    </div>
    <div class="socials">${socials}</div>`;
  document.body.append(dialog);
  for (const button of all('[data-about]')) {
    button.addEventListener('click', () => {
      dialog.querySelector('[role=status]').textContent = '';
      if (button.closest('#options')) $('.menu').focus();
      dialog.showModal();
    });
  }
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const {left, right, top, bottom} = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
      dialog.close();
    }
  });
  $('#copy').addEventListener('click', async () => {
    const status = dialog.querySelector('[role=status]');
    try {
      await navigator.clipboard.writeText(profile.email);
      status.textContent = 'Copied!';
    } catch {
      window.getSelection().selectAllChildren($('.email a'));
      status.textContent = 'Selected for copying';
    }
  });
  if (location.hash === '#about') dialog.showModal();
}

// Each cover is a square in the same 3 by 2 sprite sheet.
function cover(project) {
  const x = project.cover % 3 * 50;
  const y = Math.floor(project.cover / 3) * 100;
  return `<span class="cover" style="background-position:${x}% ${y}%" aria-hidden="true"></span>`;
}

function home() {
  document.title = `${fullName} — ${profile.role}`;
  $('#greeting').innerHTML = `Hi, I’m <span>${profile.firstName}!</span>`;
  $('#role').textContent = profile.role;
  $('#bio').textContent = profile.intro;
  $('.socials').innerHTML = socials;
  $('.resume').href = profile.resume;
  const medals = ['trophy', 'bolt', 'flask'];
  $('.jobs').innerHTML = experience.map((job, index) => `
    <details name="jobs" ${index === 0 ? 'open' : ''}>
      <summary>
        <span class="medal">${icon(medals[index % medals.length])}</span>
        <span class="position"><strong>${job.role}</strong>${job.company}</span>
        <span class="date">${job.dates}</span>${icon('expand')}
      </summary>
      <p>${job.description}</p>
    </details>`).join('');
}

function projectPage() {
  const id = new URLSearchParams(location.search).get('project');
  const index = projects.findIndex(p => p.id === id);
  const project = projects[index];
  const back = `<a class="back" href="index.html#${project ? 'slot-' + project.id : 'projects'}">${icon('left')} All projects</a>`;
  if (!project) {
    $('#project').innerHTML = `<div class="window story">${back}<h1>Project not found</h1></div>`;
    return;
  }
  const next = projects[(index + 1) % projects.length];
  document.title = `${project.title} — ${fullName}`;
  $('#project').innerHTML = `
    <article class="window">
      <div class="titlebar">${back}<span class="number">0${index+1} / 0${projects.length}</span></div>
      <div class="overview">
        <div style="view-transition-name: cartridge-${index}">${cover(project)}</div>
        <div>
          <p class="category">${project.category} · ${project.year}</p>
          <h1>${project.title}</h1>
          <p>${project.summary}</p>
          <dl>
            <dt>Role</dt><dd>${project.role}</dd>
            <dt>Tools</dt><dd>${project.tools.join(' · ')}</dd>
          </dl>
        </div>
      </div>
      <div class="report">
        <img src="${project.image}" width="1254" height="1254" alt="${project.alt}">
        <div>
          <h2>The challenge</h2><p>${project.challenge}</p>
          <h2>My approach</h2><p>${project.approach}</p>
          <h2>The outcome</h2><p>${project.result}</p>
        </div>
      </div>
      <a href="${projectUrl(next)}" class="next-project">
        Next project <strong>${next.title}</strong>${icon('right')}
      </a>
    </article>`;
  $('footer').innerHTML = `${back}<div class="socials">${socials}</div>`;
}

function timeline() {
  return experience.map(job => `
    <article>
      <p class="date">${job.dates}</p>
      <h3>${job.role}</h3>
      <p class="company">${job.company}</p>
      <p>${job.description}</p>
    </article>`).join('');
}
function resumePage() {
  document.title = `${fullName} — Resume`;
  const { degree, school, years } = profile.education;
  $('#resume').innerHTML = `
    <h1>${fullName}<b>.</b></h1>
    <p>${profile.role} · ${profile.location} · <a href="mailto:${profile.email}">${profile.email}</a></p>
    <h2>Experience</h2>${timeline()}
    <h2>Education</h2>
    <article><p class="date">${years}</p><h3>${degree}</h3><p>${school}</p></article>
    <h2>Technical skills</h2><p>${profile.skills.join(' · ')}</p>
    <h2>Selected projects</h2>
    ${projects.slice(0, 2).map(p => `<p><a href="${projectUrl(p)}">${p.title}</a> — ${p.summary}</p>`).join('')}`;
  $('#print').addEventListener('click', () => window.print());
}

if ($('#resume')) {
  resumePage();
} else {
  if ($('#home')) home();
  else projectPage();
  navigation();
  aboutDialog();
}
for (const item of all('[data-icon]')) item.innerHTML = icon(item.dataset.icon);
for (const event of ['pageswap', 'pagereveal']) {
  window.addEventListener(event, e => {
    if (quiet) e.viewTransition?.skipTransition();
  });
}
