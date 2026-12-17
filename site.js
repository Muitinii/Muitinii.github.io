'use strict';

const icons = {
  diagonal: '<path d="M5.5 18.5 18.5 5.5m-12 0h12v12"/>',
  down: '<path d="M12 3v18m-7-7 7 7 7-7"/>',
  left: '<path d="M21 12H3m7-7-7 7 7 7"/>',
  right: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
  up: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
  file: '<path d="M14 2.5H6A1.5 1.5 0 0 0 4.5 4v16A1.5 1.5 0 0 0 6 21.5h12a1.5 1.5 0 0 0 1.5-1.5V8Z"/><path d="M14 2.5V8h5.5M8.5 12h7m-7 4h5"/>',
  mouse: '<rect x="5" y="1" width="14" height="22" rx="7"/><path class="wheel" d="M12 6v4"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .9a11.4 11.4 0 0 0-3.6 22.2c.57.1.78-.25.78-.55v-2.12c-3.2.7-3.86-1.35-3.86-1.35-.52-1.34-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.01 1.75 2.67 1.25 3.32.96.1-.74.4-1.25.73-1.54-2.55-.29-5.22-1.27-5.22-5.66 0-1.25.44-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.31 3.15 1.17a11 11 0 0 1 5.74 0c2.19-1.48 3.15-1.17 3.15-1.17.62 1.58.23 2.74.11 3.03.74.8 1.18 1.82 1.18 3.07 0 4.4-2.68 5.36-5.23 5.65.41.36.78 1.06.78 2.14v3.13c0 .3.2.66.79.55A11.4 11.4 0 0 0 12 .9Z"/>',
  linkedin: '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3.4 1.5h17.2a1.9 1.9 0 0 1 1.9 1.9v17.2a1.9 1.9 0 0 1-1.9 1.9H3.4a1.9 1.9 0 0 1-1.9-1.9V3.4a1.9 1.9 0 0 1 1.9-1.9Zm2.8 3A1.8 1.8 0 1 0 6.2 8a1.8 1.8 0 1 0 0-3.6ZM4.65 9.3v10.1h3.12V9.3Zm5.2 0v10.1h3.13v-5c0-1.38.27-2.7 1.93-2.7 1.65 0 1.68 1.56 1.68 2.8v4.9h3.13v-5.54c0-2.71-.59-4.78-3.74-4.78-1.52 0-2.56.84-2.99 1.63h-.05V9.3Z"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 4V3H3v12h1"/>'
};

const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const fullName = `${profile.firstName} ${profile.lastName}`.trim();
const figure = index => `Fig. ${String(index + 1).padStart(2, '0')}`;
const projectUrl = project => `project.html?project=${encodeURIComponent(project.id)}`;
const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor"
  stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">${icons[name]}</svg>`;

const socials = `
  <a href="${profile.github}" aria-label="GitHub" target="_blank" rel="noopener">${icon('github')}</a>
  <a href="${profile.linkedin}" aria-label="LinkedIn" target="_blank" rel="noopener">${icon('linkedin')}</a>
  <a href="mailto:${profile.email}" aria-label="Email ${profile.firstName}">${icon('mail')}</a>`;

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
      toggle.querySelector('span').textContent = sound ? 'On' : 'Off';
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
  document.addEventListener('click', e => {
    if (e.target.closest('.menu, .next, .previous, #navigation a, .mobile-links a, .contact, [data-motion]')) {
      chime([660]);
    }
  });
}

function navigation() {
  const base = $('#home') ? '' : 'index.html';
  const links = ['Home', 'Projects', 'Experience', 'About'].map(label =>
    `<a href="${base}#${label.toLowerCase()}">${label}</a>`).join('');
  $('.site-header').innerHTML = `
    <div class="wrap bar">
      <a class="brand" href="${base}#home">
        <img src="assets/world.png" width="46" height="30" alt=""><span>${fullName}</span>
      </a>
      <nav id="navigation" aria-label="Main">${links}</nav>
      <button class="menu" aria-label="Menu" aria-controls="options" aria-expanded="false">
        <i></i><i></i><i></i>
      </button>
      <div id="options" inert>
        <nav class="mobile-links" aria-label="Sections">${links}</nav>
        <button data-sound>Sound effects <span aria-hidden="true"></span></button>
        <button data-motion>Reduce motion <span aria-hidden="true"></span></button>
        <a href="index.html">Replay intro ${icon('right')}</a>
      </div>
    </div>`;
  $('footer').innerHTML = `
    <div class="wrap">
      <span>© ${new Date().getFullYear()} ${fullName}</span>
      <div class="socials">${socials}</div>
      <a href="${base}#home">Back to top ${icon('up')}</a>
    </div>`;

  options();
  const menu = $('.menu');
  const panel = $('#options');
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', open);
    panel.inert = !open;
    panel.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') === 'false'));
  function closeMenu(event) {
    if (menu.getAttribute('aria-expanded') === 'false' || event.composedPath().includes(menu)) return;
    if (panel.contains(event.target) && (event.type === 'focusin' || !event.target.closest('a'))) return;
    toggleMenu(false);
  }
  document.addEventListener('click', closeMenu);
  window.addEventListener('pagehide', () => toggleMenu(false));
  document.addEventListener('focusin', closeMenu);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && panel.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });

  const header = $('.site-header');
  const navLinks = all('#navigation a, .mobile-links a');
  const sections = [...all('.portfolio > section')];
  let previous;
  function updateNav() {
    let active = 'projects';
    if (sections.length) {
      const atEnd = Math.ceil(scrollY + innerHeight) >= root.scrollHeight;
      const current = sections.findLast(section => section.getBoundingClientRect().top <= innerHeight * .4);
      active = atEnd ? 'about' : current?.id || 'home';
    }
    if (active === previous) return;
    previous = active;
    header.dataset.section = active;
    for (const link of navLinks) {
      if (link.hash === '#' + active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  if (sections.length) {
    window.addEventListener('scroll', updateNav, { passive: true });
    window.addEventListener('resize', updateNav);
    window.addEventListener('pageshow', updateNav);
  }
  updateNav();
}

function contactDialog() {
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'contact-title');
  dialog.className = 'contact-dialog';
  dialog.innerHTML = `
    <form method="dialog"><button aria-label="Close" class="circle">${icon('close')}</button></form>
    <p class="eyebrow">Contact</p>
    <h2 id="contact-title">Let’s talk<span>.</span></h2>
    <div class="contact-email">
      <a href="mailto:${profile.email}">${profile.email}</a>
      <button id="copy" class="circle" aria-label="Copy email address">${icon('copy')}</button>
    </div>
    <span role="status"></span>
    <div class="socials">${socials}</div>`;
  document.body.append(dialog);
  for (const button of all('.contact')) {
    button.addEventListener('click', () => {
      dialog.querySelector('[role=status]').textContent = '';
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
      status.textContent = 'Email copied';
    } catch {
      window.getSelection().selectAllChildren($('.contact-email a'));
      status.textContent = 'Email selected. Use your device’s Copy command.';
    }
  });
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

function home() {
  document.title = `${profile.firstName}'s World — ${profile.role}`;
  $('#role').textContent = profile.role;
  $('h1').innerHTML = `Hi, I’m <span>${profile.firstName}<svg aria-hidden="true" viewBox="0 0 241 19" preserveAspectRatio="none">
    <path d="M1 15Q79 -6 223 5Q244 8 239 11Q117 3 6 18Z" />
    <path d="M38 17Q118 2 220 13Q223 15 208 15Q138 9 38 18Z"/>
    </svg><b>.</b></span>`;
  if (profile.firstName.length > 8) $('h1').classList.add('long-name');
  $('#bio').textContent = profile.intro;
  $('.location').innerHTML = icon('pin') + profile.location;
  $('.socials').innerHTML = socials;
  for (const link of all('.resume')) link.href = profile.resume;

  let current = 0;
  function showSketch(index) {
    current = (index + projects.length) % projects.length;
    const project = projects[current];
    if (current !== (history.state?.sketch || 0)) remember({sketch: current});
    $('.sketch-image').href = $('.caption').href = projectUrl(project);
    $('.sketch-image').innerHTML = `<img width="1254" height="1254" fetchpriority="high"
      src="${project.image}" alt="View ${project.title} project">`;
    $('.caption').innerHTML = `<span>${figure(current)}</span> ${project.title}`;
  }
  $('.previous').addEventListener('click', () => showSketch(current - 1));
  $('.next').addEventListener('click', () => showSketch(current + 1));
  const returning = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  showSketch(returning ? history.state?.sketch || 0 : 0);


  $('.cards').innerHTML = projects.map((project, index) => `
    <a class="card" href="${projectUrl(project)}">
      <div class="art">
        <span>${figure(index)}</span>
        <img src="${project.image}" loading="lazy" width="1254" height="1254" alt="${project.alt}">
      </div>
      <div class="card-info">
        <div><h3>${project.title}</h3><p>${project.category} · ${project.year}</p></div>
        <span class="circle">${icon('diagonal')}</span>
      </div>
    </a>`).join('');
  $('.timeline').innerHTML = timeline();
  $('.story').innerHTML = profile.about.map(p => `<p>${p}</p>`).join('');
}

function projectPage() {
  const id = new URLSearchParams(location.search).get('project');
  const index = projects.findIndex(p => p.id === id);
  const project = projects[index];
  const back = `<a class="back" href="index.html#projects">${icon('left')} All projects</a>`;
  if (!project) {
    $('#project').innerHTML = `<div class="wrap section">${back}<h1>Project not found.</h1></div>`;
    return;
  }
  const next = projects[(index + 1) % projects.length];
  document.title = `${project.title} — ${fullName}`;
  $('#project').innerHTML = `
    <div class="paper">
      <div class="wrap">
        ${back}
        <div class="overview split">
          <div>
            <p class="eyebrow">${figure(index)} / ${project.category} / ${project.year}</p>
            <h1>${project.title}<b>.</b></h1>
            <p class="lead">${project.summary}</p>
            <dl>
              <dt>Role</dt><dd>${project.role}</dd>
              <dt>Tools</dt><dd>${project.tools.join(' · ')}</dd>
            </dl>
          </div>
          <img style="view-transition-name: drawing-${index}" src="${project.image}" width="1254" height="1254" alt="${project.alt}">
        </div>
      </div>
    </div>
    <div class="wrap details">
      <section><h2>The challenge</h2><p>${project.challenge}</p></section>
      <section><h2>My approach</h2><p>${project.approach}</p></section>
      <section><h2>The outcome</h2><p>${project.result}</p></section>
      <a href="${projectUrl(next)}" class="next-project">
        <div><p class="eyebrow">Next project</p><h2>${next.title}</h2></div>
        <span class="circle">${icon('right')}</span>
      </a>
    </div>`;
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
  if ($('#about')) contactDialog();
}
for (const item of all('[data-icon]')) item.innerHTML = icon(item.dataset.icon);

// The hero and the gallery can show the same drawing. Only the visible
// source should move into the detail page, including on browser Back.
function matchDrawing(transition, url) {
  if (!transition) return;
  if (quiet) {
    transition.skipTransition();
    return;
  }
  if (!url || !$('#home')) return;
  const id = new URL(url).searchParams.get('project');
  const index = projects.findIndex(project => project.id === id);
  if (index < 0) return;
  for (const link of all('.sketch-image, .card')) {
    if (link.href !== url) continue;
    const drawing = link.querySelector('img');
    const bounds = drawing.getBoundingClientRect();
    if (bounds.bottom < $('.site-header').offsetHeight || bounds.top >= innerHeight) continue;
    drawing.style.viewTransitionName = 'drawing-' + index;
    transition.finished.finally(() => drawing.style.removeProperty('view-transition-name'));
    break;
  }
}

window.addEventListener('pageswap', event => {
  matchDrawing(event.viewTransition, event.activation?.entry?.url);
});
window.addEventListener('pagereveal', event => {
  matchDrawing(event.viewTransition, window.navigation?.activation?.from?.url);
});
