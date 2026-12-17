'use strict';

function projectLibrary() {
  const library = $('.library');
  const strip = $('.slots');
  const description = $('.description');
  const count = projects.length;
  const dots = $('.dots');
  let current = -1;

  // All covers are ordinary links. Fragment targets keep old selection URLs
  // working even though the carousel no longer needs five vertical stops.
  strip.innerHTML = projects.map(project =>
    `<a href="${projectUrl(project)}" class="slot" aria-label="${project.title}">${cover(project)}</a>`).join('');
  dots.innerHTML = projects.map(project =>
    `<button aria-label="Select ${project.title}"></button>`).join('');
  for (const project of projects) {
    const marker = document.createElement('span');
    marker.id = 'slot-' + project.id;
    marker.className = 'marker';
    $('#projects').append(marker);
  }
  const slots = [...strip.children];
  const markers = [...dots.children];

  // Position is measured in covers, so resizing doesn't reset the row.
  // The second picture within each link fills the opposite edge while
  // the first one wraps. There is just one focus target per project.
  const wrap = n => n - count * Math.round(n / count);
  const msPerCover = 9000;
  let position = 0, motion, frame, last;
  let playing = false, hovering = false;
  for (const slot of slots) slot.append(slot.firstElementChild.cloneNode());

  function describe(index, manual) {
    if (current === index) return;
    current = index;
    slots.forEach((slot, i) => {
      slot.setAttribute('aria-current', i === current);
      markers[i].setAttribute('aria-current', i === current);
    });
    description.setAttribute('aria-live', manual ? 'polite' : 'off');
    const project = projects[index];
    description.innerHTML = `<h3>${project.title}</h3><p>${project.summary}</p>`;
  }
  function render() {
    slots.forEach((slot, i) => {
      const offset = wrap(i - position);
      slot.style.setProperty('--offset', offset);
      slot.style.setProperty('--repeat', offset < 0 ? count : -count);
      slot.style.setProperty('--weight', Math.max(0, 1 - Math.abs(offset)));
    });
    if (!motion) describe((Math.round(position) + count) % count, false);
  }
  function tick(now) {
    const dt = Math.max(0, Math.min(now - last, 80));
    last = now;
    if (motion) {
      const t = Math.min(1, motion.elapsed / 580);
      position = motion.from + motion.delta * (1 - (1 - t) ** 3);
      motion.elapsed += dt;
      if (t === 1) {
        position = current;
        motion = null;
      }
    } else if (playing) {
      position = (position + dt / msPerCover) % count;
    }
    render();
    frame = playing || motion ? requestAnimationFrame(tick) : null;
  }
  function schedule() {
    playing = !quiet && !document.hidden && !hovering &&
      !library.querySelector(':focus-visible') && !document.querySelector('dialog[open]') &&
      $('#options').inert && $('.site-header').dataset.section === 'projects';
    if (quiet && motion) {
      position = current;
      motion = null;
      render();
    }
    if (!frame && (motion || playing)) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function select(index, manual = false) {
    if (manual) effect('select', index);
    describe(index, manual);
    if (manual && !quiet) {
      motion = {from:position, delta:wrap(index - position), elapsed:0};
    } else {
      motion = null;
      position = index;
      render();
    }
    schedule();
  }

  function restore() {
    const back = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
    const id = back && history.state?.project || location.hash.slice('#slot-'.length);
    select(Math.max(0, projects.findIndex(project => project.id === id)));
  }
  slots.forEach((slot, i) => {
    slot.style.viewTransitionName = 'cartridge-' + i;
    slot.addEventListener('click', () => remember({project: projects[i].id}));
    slot.addEventListener('focus', () => {
      if (slot.matches(':focus-visible')) select(i, true);
    });
    markers[i].addEventListener('click', () => select(i, true));
  });
  library.addEventListener('pointermove', event => {
    const overCover = event.pointerType === 'mouse' && !!event.target.closest('.slot, .dots');
    if (hovering === overCover) return;
    hovering = overCover;
    schedule();
  });
  library.addEventListener('pointerleave', () => { hovering = false; schedule(); });
  library.addEventListener('focusin', schedule);
  library.addEventListener('focusout', () => queueMicrotask(schedule));
  document.addEventListener('visibilitychange', schedule);
  document.addEventListener('drawerchange', schedule);
  document.addEventListener('preferenceschange', schedule);
  addEventListener('hashchange', () => {
    if (location.hash.startsWith('#slot-')) restore();
  });
  restore();
  return {
    schedule,
    open: () => slots[current].click(),
    swipe: direction => select((current + count + direction) % count, true)
  };
}

function portfolioScroll() {
  const carousel = projectLibrary();
  const workshop = createWorkshop(() => coolDown(130));
  const sections = [...all('.portfolio > section')];
  const header = $('.site-header');
  const site = $('#site');
  const landscape = $('.landscape');
  const intro = $('.title-screen');
  const library = $('.library');
  const clamp = n => Math.min(1, Math.max(0, n));
  let current = -1;

  // Both the room and its foreground stand follow the same camera. Two
  // low-pass stages ease into and out of the pullback, even on a short flick.
  let destination = 0, zoom = 0, room = 0, last, cameraFrame;
  function pullBack(now) {
    const dt = Math.max(0, Math.min(64, now - last));
    last = now;
    const rate = 1 - Math.exp(-dt / 78);
    zoom += (destination - zoom) * rate;
    room += (zoom - room) * rate;
    if (Math.abs(room - destination) + Math.abs(zoom - destination) < .001) {
      room = zoom = destination;
      cameraFrame = null;
    } else {
      cameraFrame = requestAnimationFrame(pullBack);
    }
    site.style.setProperty('--zoom', room);
  }
  function aim(progress, instant) {
    destination = progress;
    if (instant || quiet) {
      cancelAnimationFrame(cameraFrame);
      cameraFrame = null;
      zoom = room = destination;
      site.style.setProperty('--zoom', room);
    } else if (!cameraFrame && room !== destination) {
      last = performance.now();
      cameraFrame = requestAnimationFrame(pullBack);
    }
  }

  const signal = $('.signal');
  // A gesture gets one destination. Cover the native scroll first, then
  // let the actual loader, gantry or CRT boot determine when we can move.
  let readyAt = 0, pendingSection;
  function coolDown(ms) {
    readyAt = performance.now() + ms;
  }
  function busy() {
    return !quiet && (performance.now() < readyAt ||
      signal.classList.contains('tuning') || workshop.moving());
  }
  function endSignal() {
    pendingSection = null;
    signal.classList.remove('tuning', 'preset');
  }
  function tune(preset = false, destination = null) {
    if (quiet || $('dialog[open]') || signal.classList.contains('tuning')) return;
    pendingSection = destination;
    signal.classList.toggle('preset', preset);
    signal.classList.add('tuning');
    effect('cartridge');
  }
  // Change the picture only once the shutters cover the viewport. Using
  // the meter as the cue keeps this aligned even when a frame runs late.
  function switchChannel() {
    if (!pendingSection) return;
    const section = pendingSection;
    pendingSection = null;
    section.scrollIntoView({block:'start', behavior:'instant'});
    update();
  }
  signal.addEventListener('animationstart', event => {
    if (event.animationName === 'read-game') switchChannel();
  });
  signal.addEventListener('animationend', event => {
    if (event.target !== signal || event.animationName !== 'shutters') return;
    switchChannel();
    endSignal();
    coolDown(100);
  });
  document.addEventListener('preferenceschange', () => {
    switchChannel();
    endSignal();
    readyAt = 0;
    aim(destination, true);
  });
  document.addEventListener('drawerchange', () => {
    if (!$('#options').inert) endSignal();
  });
  // Don't follow links hidden by the shutter or the departing television.
  site.addEventListener('click', event => {
    if ((signal.classList.contains('tuning') || site.classList.contains('hoisting')) &&
        event.target.closest('#home, .library')) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);
  window.addEventListener('pagehide', endSignal);

  function changeChannel(index) {
    return (current === 0 && index === 1) || (current === 1 && index === 0);
  }
  function update({direct = false} = {}) {
    const tops = sections.map(section => section.getBoundingClientRect().top);
    const height = innerHeight;
    const index = Math.max(0, tops.findLastIndex(y => y <= height / 2));
    const slideIn = clamp(1 - tops[1] / height);
    const slideOut = clamp(1 - tops[2] / height);
    landscape.style.setProperty('--enter', slideIn);
    if (direct || index > 1) endSignal();
    // Only unmanaged scrolling (for example, keyboard tabbing) needs a
    // fallback. A change under the closed shutter already owns its loader.
    else if (changeChannel(index) && !signal.classList.contains('tuning')) tune();
    aim(slideOut, direct || current < 0);
    intro.style.setProperty('--leave', slideIn);
    library.style.setProperty('--away', Math.max(1 - slideIn, slideOut));
    if (index === current && !direct) return;

    // Keep Tab and Enter on the visible screen after a scroll. Leave the
    // header and any control already focused in the destination alone.
    if (sections[current]?.contains(document.activeElement)) {
      sections[index].focus({preventScroll:true});
    }
    current = index;
    const section = sections[index].id;
    header.dataset.section = section;
    for (const link of all('#options nav a')) {
      if (link.hash === '#' + section) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    carousel.schedule();
    workshop.show(section, direct);
  }

  // Menu selections are direct. A closed shutter covers the jump from a
  // distant screen, so no intermediate section can start its own animation.
  function jump(section, animate = true) {
    resetSwipe();
    readyAt = 0;
    const from = current;
    section.scrollIntoView({block:'start', behavior:'instant'});
    update({direct:true});
    section.focus({preventScroll:true});
    if (animate && (section.id === 'projects' || (section.id === 'home' && from === 1))) {
      tune(true);
    }
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('#options a, .brand');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) {
      try { history.pushState({entered:true}, '', link.hash); } catch { /* Embedded previews. */ }
    }
    jump($(link.hash));
  });
  addEventListener('hashchange', () => {
    if (location.hash === '#contact') jump($('#contact'));
  });

  function go(index) {
    if (!sections[index] || busy()) return;
    if (!quiet && changeChannel(index)) {
      tune(false, sections[index]);
      return;
    }
    coolDown(550);
    sections[index].scrollIntoView({block:'start', behavior:quiet ? 'instant' : 'smooth'});
  }
  function nativeScroll(event, direction) {
    const panel = event.target.closest('.display, #options');
    if (panel && panel.scrollHeight > panel.clientHeight) {
      return direction < 0 ? panel.scrollTop > 0 : panel.scrollTop + panel.clientHeight < panel.scrollHeight - 1;
    }
    return sections[current].offsetHeight > innerHeight + 1;
  }
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        $('dialog[open]') || !$('#options').inert) return;
    const space = event.key === ' ' && !event.target.closest('a, button');
    const direction = space ? 1 : {ArrowUp:-1, PageUp:-1, ArrowDown:1, PageDown:1}[event.key];
    if (direction && !nativeScroll(event, direction)) {
      event.preventDefault();
      if (busy() || event.repeat) return;
      const destination = sections[current + direction];
      destination?.focus({preventScroll:true});
      go(current + direction);
    } else if (current === 1 && event.key === 'Enter' && !event.target.closest('a, button')) {
      event.preventDefault();
      if (!busy()) carousel.open();
    }
  });

  // A swipe chooses a single neighbouring screen. Keep native scrolling
  // for long text and zoomed pages, and let pinch gestures pass through.
  const page = $('.portfolio');
  let touch;
  function resetSwipe() { touch = null; }
  page.addEventListener('touchstart', event => {
    if (event.touches.length !== 1 || window.visualViewport?.scale > 1) return resetSwipe();
    const point = event.touches[0];
    touch = {x:point.clientX, y:point.clientY, blocked:busy(), index:current};
  }, {passive:true});
  page.addEventListener('touchmove', event => {
    if (!touch || event.touches.length !== 1 || !event.cancelable) return resetSwipe();
    const point = event.touches[0];
    const dy = touch.y - point.clientY;
    if (Math.abs(dy) > Math.abs(touch.x - point.clientX) && nativeScroll(event, dy)) {
      return resetSwipe();
    }
    event.preventDefault();
  }, {passive:false});
  page.addEventListener('touchcancel', resetSwipe, {passive:true});
  page.addEventListener('touchend', event => {
    if (!touch) return;
    const {x, y, blocked, index} = touch;
    resetSwipe();
    if (blocked || busy() || current !== index) return;
    const point = event.changedTouches[0];
    const dx = x - point.clientX;
    const dy = y - point.clientY;
    if (Math.abs(dx) > Math.abs(dy)) {
      if (index === 1 && Math.abs(dx) > 45) carousel.swipe(Math.sign(dx));
    } else if (Math.abs(dy) > 45 && !nativeScroll(event, dy)) {
      go(index + Math.sign(dy));
    }
  }, {passive:true});

  // Count one wheel gesture per screen, ignoring the tail of a trackpad flick.
  let lastWheel = -Infinity, moved = -Infinity, delta = 0;
  window.addEventListener('wheel', event => {
    if (event.ctrlKey || event.metaKey || $('dialog[open]') || !$('#options').inert) return;
    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    const amount = horizontal ? event.deltaX : event.deltaY;
    if (!amount || (horizontal && current !== 1) || nativeScroll(event, amount)) return;
    event.preventDefault();
    const now = event.timeStamp;
    const fresh = now - lastWheel > 145;
    lastWheel = now;
    if (fresh) delta = 0;
    if (busy() || now - moved < 410 || (!fresh && delta === 0 && Math.abs(amount) < 35)) return;
    delta += event.deltaMode ? amount * 32 : amount;
    if (Math.abs(delta) < 26) return;
    moved = now;
    delta = 0;
    if (horizontal) carousel.swipe(Math.sign(amount));
    else go(current + Math.sign(amount));
  }, {passive:false});

  addEventListener('scroll', update, {passive:true});
  addEventListener('resize', update);
  addEventListener('pageshow', update);
  // A Projects menu link on a case study opens this document at #projects.
  // Specific #slot- links restore the selected cover without a loading screen.
  const initial = document.getElementById(location.hash.slice(1));
  const restoring = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  // Scroll navigation can leave an older menu hash in the address bar.
  // Browser Back must restore the open cover before considering that hash.
  if (restoring && history.state?.project) jump($('#projects'), false);
  else if (restoring) update();
  else if (initial?.matches('.marker')) jump($('#projects'), false);
  else if (sections.includes(initial)) jump(initial);
  else update();
}

portfolioScroll();
