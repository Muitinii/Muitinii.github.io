'use strict';

const icons = {
  games: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  tv: '<rect x="2" y="6" width="20" height="15" rx="3"/><path d="m8 2 4 4 4-4M17 11v1m0 3v1M5 10h8v7H5z"/>',
  power: '<path d="M12 2v9M6.5 5.6a9 9 0 1 0 11 0" stroke-width="2.8"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2c0-7 16-7 16 0v2"/>',
  sound: '<path fill="currentColor" stroke="none" d="M1 9h4l6-5v16l-6-5H1z"/><path class="muted" d="m16 9 6 6m-6 0 6-6"/><path class="audible" d="M15 8q4 4 0 8M18 5q7 7 0 14"/>',
  trophy: '<path d="M3 4h18v2h2v7h-2v2h-4v2h-3v3h4v2H6v-2h4v-3H7v-2H3v-2H1V6h2zm1 4v4h3V8zm13 0v4h3V8z" fill="#ffbe30" stroke="none" fill-rule="evenodd"/><path d="M8 6h2v6H8z" fill="#fff" stroke="none"/>',
  bolt: '<path fill="#9065fc" stroke="none" d="M11 1h8v3h-2v3h-2v3h6v2h-2v2h-2v2h-2v2h-2v2h-2v2H8v-5h2v-4H4v-3h2V7h2V4h3z"/>',
  flask: '<path d="M8 3h8M10 3v7L3 20v1h18v-1l-7-10V3"/><path fill="#0cdbbb" stroke="none" d="M9 14h6l4 6H5z"/>',
  diagonal: '<path d="M5.5 18.5 18.5 5.5m-12 0h12v12"/>',
  left: '<path d="M21 12H3m7-7-7 7 7 7"/>',
  right: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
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
  <a href="${profile.github}" aria-label="GitHub" target="_blank" rel="noopener">${icon('github')}</a>
  <a href="${profile.linkedin}" aria-label="LinkedIn" target="_blank" rel="noopener">${icon('linkedin')}</a>
  <a href="mailto:${profile.email}" aria-label="Email ${profile.firstName}">${icon('mail')}</a>`;

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let sound = true;
let audio;
let quiet = reduced.matches;
try {
  sound = sessionStorage.getItem('sound') !== 'off';
} catch { /* Session storage is optional. */ }
root.classList.toggle('quiet', quiet);

// History is best-effort. A sandboxed preview may disallow state updates.
function remember(state) {
  try { history.replaceState({...history.state, ...state}, ''); } catch {}
}

// Generate a shared bank of white noise and shape it with a swept filter.
// All effects use the same gain control so muting also stops ringing tails.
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

function voice(type, from, to, duration, level, delay = 0, attack = .004) {
  const start = audio.currentTime + delay;
  const volume = audio.createGain();
  let source, pitch;
  if (type === 'noise') {
    source = audio.createBufferSource();
    source.buffer = noise;
    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = .75;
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
  volume.gain.exponentialRampToValueAtTime(.0001, start + duration);
  volume.connect(output);
  if (type === 'noise') source.start(start, Math.random() * .3);
  else source.start(start);
  source.stop(start + duration);
}

// Damped, inharmonic partials stand in for the ringing case, metal parts
// and desk. A small variation keeps successive key presses from repeating.
function strike(pitch, level, length, delay = 0, metal = false) {
  const ratios = metal ? [1, 1.488, 2.71, 4.182] : [1, 1.76, 2.56, 4.36];
  const base = pitch * (.985 + Math.random() * .03);
  ratios.forEach((ratio, i) => {
    const freq = base * ratio;
    voice('sine', freq * (metal ? 1.004 : 1.05), freq, length / (1 + i * .56),
      level / (1 + i * .9), delay, .001);
  });
}
function keyClick(pitch, delay = 0) {
  voice('noise', 4400, 790, .024, .17, delay, .001);
  strike(pitch, .064, .084, delay);
  strike(pitch * 1.63, .027, .055, delay + .038);
}
function effect(name, index = 0) {
  if (!enableAudio()) return;
  switch (name) {
    case 'key':
      keyClick(340);
      break;
    case 'slide':
      keyClick(285);
      voice('noise', 650, 2550, .24, .052, .012, .063);
      strike(510, .032, .09, .18);
      break;
    case 'select':
      keyClick(368 + index * 56);
      break;
    case 'static':
      voice('noise', 4100, 960, .25, .1);
      voice('noise', 920, 4700, .14, .075, .082);
      break;
    case 'start':
      keyClick(235);
      voice('noise', 530, 3270, .52, .09, .07, .24);
      strike(392, .05, .4, .18, true);
      strike(784, .04, .45, .31, true);
      break;
    case 'cartridge':
      // Plastic sliding into a slot, spring latch, then a short data read.
      voice('noise', 720, 1840, .17, .11, 0, .07);
      strike(238, .087, .14, .098);
      keyClick(460, .151);
      [.26, .31, .4, .44, .51, .6, .65].forEach((time, i) => {
        voice('noise', 900 + i * 325, 420, .024, .077, time, .001);
        voice('triangle', i % 2 ? 246 : 492, 185, .027, .027, time);
      });
      strike(731, .038, .275, .76, true);
      break;
    case 'drop':
      voice('noise', 2200, 390, .51, .17, 0, .34);
      voice('sine', 179, 51, .485, .068, 0, .29);
      break;
    case 'thump':
      voice('noise', 1450, 98, .15, .37, 0, .001);
      voice('sine', 113, 43, .36, .19);
      strike(125, .14, .33);
      strike(483, .037, .096, .017);
      break;
    case 'knock':
      strike(152, .12, .26);
      voice('noise', 2100, 290, .094, .22);
      strike(319, .047, .084, .092);
      strike(361, .024, .045, .163);
      break;
    case 'winch':
      // Accelerating motor and the teeth of the reel passing the pawl.
      voice('triangle', 78, 174, .57, .035, 0, .18);
      voice('noise', 470, 1330, .58, .08, 0, .21);
      for (let i = 0; i < 10; i++) {
        voice('noise', 2410, 620, .03, .072, .062 * i - i * i * .0015, .001);
      }
      break;
    case 'clamp':
      strike(336, .082, .24, 0, true);
      strike(564, .051, .16, .042, true);
      voice('noise', 4430, 670, .11, .23);
      break;
    case 'tune':
      keyClick(614);
      voice('noise', 3980, 1010, .13, .123, .035);
      break;
    case 'off':
      keyClick(287);
      voice('sine', 913, 118, .19, .026, .018);
      break;
    case 'boot':
      keyClick(311);
      voice('sine', 60, 60, .77, .046, .02, .089);
      voice('noise', 3300, 860, .45, .13, .052, .08);
      voice('sine', 2510, 3040, .33, .009, .1, .05);
      strike(329, .044, .38, .44, true);
      strike(494, .036, .38, .55, true);
      break;
    case 'message':
      // The two tines of a mechanical doorbell, with a quiet second strike.
      strike(880, .056, .6, 0, true);
      strike(659, .065, .74, .131, true);
      strike(661, .019, .5, .158, true);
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
  reduced.addEventListener('change', event => {
    quiet = event.matches;
    root.classList.toggle('quiet', quiet);
    document.dispatchEvent(new Event('preferenceschange'));
  });
  for (const toggle of all('[data-sound]')) {
    toggle.addEventListener('click', () => {
      sound = !sound;
      if (output) output.gain.setTargetAtTime(sound ? 1 : 0, audio.currentTime, .005);
      update();
      try { sessionStorage.setItem('sound', sound ? 'on' : 'off'); } catch {}
      effect(toggle.closest('#startup') ? 'static' : 'key');
    });
  }
  document.addEventListener('click', event => {
    if (event.target.closest('.menu')) effect('slide');
    else if (event.target.closest('#options a, .dismiss, .copy')) effect('key');
  });
}

function navigation() {
  const base = $('#home') ? '' : 'index.html';
  const links = [
    ['home', 'user', 'About Me'],
    ['projects', 'games', 'Projects'],
    ['experience', 'tv', 'Experience'],
    ['contact', 'mail', 'Contact']
  ];
  const items = links.map(([id, glyph, label]) =>
    `<a href="${base}#${id}">${icon(glyph)}${label}</a>`).join('');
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
  const background = [$('.brand'), $('.volume'), ...all('main, footer')];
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
    if (panel.contains(event.target) && (event.type === 'focusin' || !event.target.closest('a'))) return;
    toggle(false);
  }
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  window.addEventListener('pagehide', () => toggle(false));
  document.addEventListener('keydown', event => {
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
    timeout = setTimeout(() => status.textContent = '', 2800);
  });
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
  for (const row of all('.socials')) row.innerHTML = socials;
  emailControl($('#contact .email'));
  $('.resume').href = profile.resume;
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
}
for (const item of all('[data-icon]')) item.innerHTML = icon(item.dataset.icon);
for (const event of ['pageswap', 'pagereveal']) {
  window.addEventListener(event, e => {
    if (quiet) e.viewTransition?.skipTransition();
  });
}
