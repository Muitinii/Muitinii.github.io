'use strict';

// Each scroll stop under the sticky library represents one slot. The scroll
// position is the source of truth for gestures, deep links and browser Back.
function projectLibrary() {
  const shelf = $('#projects');
  const library = $('.library');
  const count = projects.length;
  const strip = $('.slots');
  const description = $('.description');
  const launch = $('.launch');
  const header = $('.site-header');
  const landscape = $('.landscape');
  const message = $('.message');
  const log = $('.log');
  const home = $('#home');
  const work = $('#experience');
  let current = -1;

  $('.stops').innerHTML = projects.map(p => `<div id="slot-${p.id}"></div>`).join('');
  strip.innerHTML = projects.map(p => `
    <a href="${projectUrl(p)}" class="slot" aria-label="${p.title}">${cover(p)}</a>`).join('');
  $('.dots').innerHTML = projects.map(p =>
    `<button aria-label="Select ${p.title}"></button>`).join('');

  const slots = [...strip.children];
  const dots = [...$('.dots').children];
  const stops = [...$('.stops').children];

  function select(index) {
    if (current === index) return;
    if (current !== -1 && Math.abs(index - current) === 1) chime([392 + index * 49]);
    const project = projects[index];
    slots.forEach((slot, i) => {
      // Arrange neighbors around the selected title. Move the outermost
      // cover directly to the other end instead of flying across the row.
      let offset = i - index;
      if (offset > count / 2) offset -= count;
      if (offset < -count / 2) offset += count;
      const wrapped = Math.abs(Number(slot.dataset.offset) - offset) > count / 2;
      slot.classList.toggle('wrap-around', current === -1 || wrapped);
      slot.dataset.offset = offset;
      slot.style.setProperty('--offset', offset);
      slot.style.setProperty('--distance', Math.abs(offset));
      slot.style.viewTransitionName = 'cartridge-' + i;
      slot.tabIndex = i === index ? 0 : -1;
      slot.setAttribute('aria-current', i === index);
      dots[i].setAttribute('aria-current', i === index);
    });
    if (slots.includes(document.activeElement)) slots[index].focus({preventScroll:true});
    current = index;
    description.innerHTML = `<h3>${project.title}</h3><p>${project.summary}</p>`;
    launch.href = projectUrl(project);
  }

  const clamp = n => Math.min(1, Math.max(0, n));
  function update() {
    const top = shelf.getBoundingClientRect().top;
    const end = work.getBoundingClientRect().top;
    const height = innerHeight;
    const slideIn = clamp(1 - top / height);
    const slideOut = clamp(1 - end / height);
    const section = slideIn < .5 ? 'home' : slideOut > .5 ? 'experience' : 'projects';
    const step = stops[0].getBoundingClientRect().height;
    select(Math.min(count - 1, Math.max(0, Math.round(-top / step))));
    if (header.dataset.section !== section) {
      header.dataset.section = section;
      for (const link of all('#options nav a')) {
        if (link.hash === '#' + section) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
    // Camera push toward the horizon, then down into the workshop.
    landscape.style.setProperty('--enter', slideIn);
    landscape.style.setProperty('--exit', slideOut);
    message.style.setProperty('--leave', slideIn);
    library.style.setProperty('--away', Math.max(1 - slideIn, slideOut));
    log.style.setProperty('--arrive', slideOut);
  }

  function go(index, settle = false) {
    const target = index < 0 ? home : index >= count ? work : stops[index];
    const withinRow = !settle && header.dataset.section === 'projects' && target === stops[index];
    // Covers have their own horizontal easing. Don't animate through all
    // intervening titles when a distant cover is picked directly.
    target.scrollIntoView({block: 'start', behavior: quiet || withinRow ? 'instant' : 'smooth'});
    if (withinRow) update();
  }
  slots.forEach((slot, i) => {
    slot.addEventListener('click', event => {
      if (current === i || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      go(i);
    });
    dots[i].addEventListener('click', () => go(i));
  });
  // Left and right wrap around the row. Up and down continue to the
  // adjacent sections when they reach the first or last cover.
  const across = direction => go((current + count + direction) % count);
  $('.previous').addEventListener('click', () => across(-1));
  $('.next').addEventListener('click', () => across(1));

  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        $('dialog[open]') || !$('#options').inert) return;
    const inLibrary = header.dataset.section === 'projects';
    if (!inLibrary) return;
    const forward = ['ArrowDown', 'PageDown'].includes(event.key);
    const back = ['ArrowUp', 'PageUp'].includes(event.key);
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      across(event.key === 'ArrowRight' ? 1 : -1);
    } else if (forward || back) {
      event.preventDefault();
      go(current + (forward ? 1 : -1));
    } else if (event.key.toLowerCase() === 'a' ||
        (event.key === 'Enter' && !event.target.closest('a, button, summary'))) {
      event.preventDefault();
      launch.click();
    }
  });

  // Leave native scrolling available when text zoom makes a screen taller.
  function activeStep() {
    const section = header.dataset.section;
    const active = section === 'home' ? home : section === 'experience' ? work : library;
    if (active.offsetHeight > innerHeight + 1) return null;
    return active === home ? -1 : active === work ? count : current;
  }

  // Let the page follow a finger, then help short swipes settle on the
  // adjacent stop. Multi-touch and gestures inside dialogs stay native.
  let touch, settleTimer;
  const page = $('.portfolio');
  page.addEventListener('touchstart', event => {
    clearTimeout(settleTimer);
    const index = activeStep();
    touch = event.touches.length === 1 && index !== null
      ? {index, x: event.touches[0].clientX, y: event.touches[0].clientY} : null;
  }, {passive: true});
  page.addEventListener('touchend', event => {
    if (!touch) return;
    const point = event.changedTouches[0];
    const {index, x, y} = touch;
    touch = null;
    const dx = x - point.clientX;
    const dy = y - point.clientY;
    const horizontal = Math.abs(dx) > Math.abs(dy);
    if (horizontal && !stops[index]) return;
    const distance = horizontal ? dx : dy;
    if (Math.abs(distance) <= 45) return;
    const next = index + Math.sign(distance);
    if (horizontal) across(Math.sign(dx));
    // Wait for the browser to begin its inertial scroll before settling.
    else settleTimer = setTimeout(() => go(next, true), 65);
  }, {passive: true});

  // Native scroll snapping can swallow a wheel notch or skip several covers
  // on a fast trackpad. Group momentum events into a single console move.
  let lastWheel = -Infinity;
  let moved = -Infinity;
  let delta = 0;
  let direction = 0;
  window.addEventListener('wheel', event => {
    if (event.ctrlKey || event.metaKey || $('dialog[open]') || event.target.closest('#options')) return;
    const index = activeStep();
    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    if (index === null || (horizontal && !stops[index])) return;
    const amount = horizontal ? event.deltaX : event.deltaY;
    if (!amount) return;
    event.preventDefault();
    const now = event.timeStamp;
    const newGesture = now - lastWheel > 140 || Math.sign(amount) !== direction;
    lastWheel = now;
    direction = Math.sign(amount);
    if (newGesture) delta = 0;
    if (now - moved < 320 || (!newGesture && delta === 0 && Math.abs(amount) < 35)) return;
    delta += event.deltaMode ? amount * 32 : amount;
    if (Math.abs(delta) < 26) return;
    moved = now;
    delta = 0;
    if (horizontal) across(direction);
    else go(index + direction);
  }, {passive:false});

  addEventListener('scroll', update, {passive:true});
  addEventListener('resize', update);
  addEventListener('pageshow', update);
  update();
}

projectLibrary();
