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
    if (manual) chime([392 + index * 49]);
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
  const workshop = createWorkshop();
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
  let tuningTo = null;
  function endSignal() {
    tuningTo = null;
    signal.classList.remove('tuning', 'preset');
  }
  function tune(index, preset = false) {
    if (quiet || $('dialog[open]') || tuningTo === index) return;
    if (tuningTo !== null) {
      endSignal();
      // A quick reversal needs a fresh shutter and progress bar.
      void signal.offsetWidth;
    }
    tuningTo = index;
    $('.channel-id').textContent = index ? 'CH 02' : 'CH 01';
    $('.loading').textContent = index ? 'Loading projects' : 'Loading About Me';
    signal.classList.toggle('preset', preset);
    signal.classList.add('tuning');
    effect('static');
    chime(index ? [392, 523, 784] : [784, 523, 392], .26);
    chime(index ? [784, 1047] : [523, 392], .98);
  }
  signal.addEventListener('animationend', event => {
    if (event.target === signal) endSignal();
  });
  document.addEventListener('preferenceschange', () => {
    endSignal();
    aim(destination, true);
  });
  document.addEventListener('drawerchange', () => {
    if (!$('#options').inert) endSignal();
  });
  // A tap during the loading picture dismisses it without following a
  // cover link underneath. Wheel, touch panning and keyboard still work.
  site.addEventListener('click', event => {
    if (signal.classList.contains('tuning') && event.target.closest('#home, .library') && event.detail) {
      event.preventDefault();
      event.stopPropagation();
      endSignal();
    }
  }, true);
  window.addEventListener('pagehide', endSignal);

  let previousIntro = 0;
  function update({direct = false} = {}) {
    const tops = sections.map(section => section.getBoundingClientRect().top);
    const height = innerHeight;
    const index = Math.max(0, tops.findLastIndex(y => y <= height / 2));
    const slideIn = clamp(1 - tops[1] / height);
    const slideOut = clamp(1 - tops[2] / height);
    landscape.style.setProperty('--enter', slideIn);
    // Native touch scrolling and the scrollbar can also cross the threshold.
    if (direct || slideOut > 0) {
      endSignal();
    } else if (current >= 0) {
      if (current === 0 && previousIntro < .14 && slideIn >= .14) tune(1);
      if (current === 1 && previousIntro > .86 && slideIn <= .86) tune(0);
      // A short drag can snap back before reaching the other section.
      if ((tuningTo === 1 && slideIn === 0) || (tuningTo === 0 && slideIn === 1)) endSignal();
    }
    previousIntro = slideIn;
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
    const from = current;
    section.scrollIntoView({block:'start', behavior:'instant'});
    update({direct:true});
    section.focus({preventScroll:true});
    if (animate && (section.id === 'projects' || (section.id === 'home' && from === 1))) {
      tune(section.id === 'projects' ? 1 : 0, true);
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
    if (!sections[index]) return;
    if ((current === 0 && index === 1) || (current === 1 && index === 0)) tune(index);
    else if (index !== tuningTo) endSignal();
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
    const direction = {ArrowUp:-1, PageUp:-1, ArrowDown:1, PageDown:1}[event.key];
    if (direction && !nativeScroll(event, direction)) {
      event.preventDefault();
      const destination = sections[current + direction];
      destination?.focus({preventScroll:true});
      go(current + direction);
    } else if (current === 1 && event.key === 'Enter' && !event.target.closest('a, button')) {
      event.preventDefault();
      carousel.open();
    }
  });

  // Let the browser track the finger, but keep its snap-back animation
  // from competing with the destination chosen for a short swipe.
  let touch, settleTimer, snapTimer;
  function resetSwipe() {
    touch = null;
    clearTimeout(settleTimer);
    clearTimeout(snapTimer);
    root.style.scrollSnapType = '';
  }
  const page = $('.portfolio');
  page.addEventListener('touchstart', event => {
    if (event.touches.length !== 1 || window.visualViewport?.scale > 1) return resetSwipe();
    clearTimeout(settleTimer);
    clearTimeout(snapTimer);
    const point = event.touches[0];
    touch = {index: current, x: point.clientX, y: point.clientY, start: scrollY};
    root.style.scrollSnapType = 'none';
  }, {passive:true});
  page.addEventListener('touchcancel', resetSwipe, {passive:true});
  page.addEventListener('touchend', event => {
    if (!touch) return;
    const {index, x, y, start} = touch;
    touch = null;
    const point = event.changedTouches[0];
    const dx = x - point.clientX;
    const dy = y - point.clientY;
    if (Math.abs(dx) > Math.abs(dy)) {
      if (index === 1 && Math.abs(dx) > 45) carousel.swipe(Math.sign(dx));
    } else if (Math.abs(dy) > 45 && !nativeScroll(event, dy) && Math.abs(scrollY - start) > 5) {
      settleTimer = setTimeout(() => go(index + Math.sign(dy)), 45);
      snapTimer = setTimeout(resetSwipe, 800);
      return;
    }
    resetSwipe();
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
    if (now - moved < 410 || (!fresh && delta === 0 && Math.abs(amount) < 35)) return;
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
