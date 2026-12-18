'use strict';

function projectLibrary() {
  const library = $('.library');
  const strip = $('.slots');
  const header = $('.site-header');
  const signal = $('.signal');
  const site = $('#site');
  const description = $('.description');
  const count = projects.length;
  const dots = $('.dots');
  let current = -1;

  strip.style.setProperty('--count', count);
  strip.innerHTML = projects
    .map((project) => {
      if (project.locked) {
        return `<div class="slot locked" role="img" aria-label="${project.title}, in progress">${cover(project)}</div>`;
      }
      return `<a href="${projectUrl(project)}" class="slot" aria-label="${project.title}">${cover(project)}</a>`;
    })
    .join('');
  dots.innerHTML = projects
    .map(
      (project) =>
        `<button aria-label="Select ${project.title}${project.locked ? ', in progress' : ''}"></button>`
    )
    .join('');
  for (const project of projects) {
    const marker = document.createElement('span');
    marker.id = 'slot-' + project.id;
    marker.className = 'marker';
    $('#projects').append(marker);
  }
  const slots = [...strip.children];
  const markers = [...dots.children];

  const wrap = (n) => n - count * Math.round(n / count);
  const msPerCover = 9000;
  let position = 0,
    motion,
    frame,
    last;
  let playing = false,
    hovering = false;
  let resumeTimer;

  function describe(index, manual) {
    if (current === index) return;
    current = index;
    slots.forEach((slot, i) => {
      slot.setAttribute('aria-current', i === current);
      markers[i].setAttribute('aria-current', i === current);
    });
    description.setAttribute('aria-live', manual ? 'polite' : 'off');
    const project = projects[index];
    const title = project.locked
      ? project.title
      : `<a href="${projectUrl(project)}">${project.title}</a>`;
    description.innerHTML = `<h3>${title}</h3><p>${project.summary}</p>`;
  }
  function render() {
    slots.forEach((slot, i) => {
      const offset = wrap(i - position);
      const scale = 1 - 0.165 * Math.min(1, Math.abs(offset));
      slot.style.transform = `translateX(calc(var(--stride) * ${offset})) scale(${scale})`;
    });
    if (!motion) describe((Math.round(position) + count) % count, false);
  }
  function tick(now) {
    const dt = Math.max(0, Math.min(now - last, 80));
    last = now;
    if (motion) {
      motion.elapsed += dt;
      const t = Math.min(1, motion.elapsed / 320);
      position = motion.from + motion.delta * (1 - (1 - t) ** 3);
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
    const active =
      !quiet &&
      !document.hidden &&
      header.dataset.section === 'projects' &&
      !header.classList.contains('drawer-open') &&
      !signal.classList.contains('tuning') &&
      !site.classList.contains('hoisting');
    playing = active && !hovering && !resumeTimer && !library.querySelector(':focus-visible');
    if (!active && motion) {
      position = current;
      motion = null;
      render();
    }
    if (!playing && !motion) {
      cancelAnimationFrame(frame);
      frame = null;
    } else if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function select(index, manual = false) {
    if (manual) {
      effect('select', index);
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        resumeTimer = null;
        schedule();
      }, 1600);
    }
    describe(index, manual);
    if (manual && !quiet && Math.abs(wrap(index - position)) > 0.001) {
      motion = { from: position, delta: wrap(index - position), elapsed: 0 };
    } else {
      motion = null;
      position = index;
      render();
    }
    schedule();
  }

  function step(direction) {
    const index = (current + count + direction) % count;
    select(index, true);
    const focus = document.activeElement;
    if (dots.contains(focus) || strip.contains(focus)) {
      const next = strip.contains(focus) && !projects[index].locked ? slots[index] : markers[index];
      next.focus({ preventScroll: true });
    }
  }

  function restore(back = false) {
    const id = (back && history.state?.project) || location.hash.slice('#slot-'.length);
    select(
      Math.max(
        0,
        projects.findIndex((project) => project.id === id)
      )
    );
  }
  $('.previous-slot').addEventListener('click', () => step(-1));
  $('.next-slot').addEventListener('click', () => step(1));
  slots.forEach((slot, i) => {
    markers[i].addEventListener('click', () => select(i, true));
    if (projects[i].locked) return;
    slot.addEventListener('focus', () => {
      if (i !== current && slot.matches(':focus-visible')) select(i, true);
    });
  });
  library.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link || event.defaultPrevented) return;
    const project = new URL(link.href).searchParams.get('project');
    if (project) remember({ project });
  });
  library.addEventListener('pointermove', (event) => {
    const overCover =
      event.pointerType === 'mouse' &&
      !!event.target.closest('.slot, .project-controls, .description a');
    if (hovering === overCover) return;
    hovering = overCover;
    schedule();
  });
  library.addEventListener('pointerleave', () => {
    hovering = false;
    schedule();
  });
  library.addEventListener('focusin', schedule);
  library.addEventListener('focusout', () => queueMicrotask(schedule));
  document.addEventListener('visibilitychange', schedule);
  document.addEventListener('drawerchange', schedule);
  document.addEventListener('preferenceschange', schedule);
  addEventListener('hashchange', () => {
    if (location.hash.startsWith('#slot-')) restore();
  });
  addEventListener('pageshow', (event) => {
    if (event.persisted && history.state?.project) restore(true);
    schedule();
  });
  restore(performance.getEntriesByType('navigation')[0]?.type === 'back_forward');
  return {
    schedule,
    open: () => {
      if (!projects[current].locked) slots[current].click();
    },
    step,
  };
}

function portfolioScroll() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const carousel = projectLibrary();
  const workshop = createWorkshop(() => {
    coolDown(130);
    carousel.schedule();
  }, highlightSection);
  const sections = [...all('.portfolio > section')];
  const header = $('.site-header');
  const site = $('#site');
  const landscape = $('.landscape');
  const intro = $('.title-screen');
  const library = $('.library');
  const clamp = (n) => Math.min(1, Math.max(0, n));
  let current = -1;

  let destination = 0,
    zoom = 0,
    room = 0,
    last,
    cameraFrame;
  function pullBack(now) {
    const dt = Math.max(0, Math.min(64, now - last));
    last = now;
    const rate = 1 - Math.exp(-dt / 78);
    zoom += (destination - zoom) * rate;
    room += (zoom - room) * rate;
    if (Math.abs(room - destination) + Math.abs(zoom - destination) < 0.001) {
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
  let readyAt = 0,
    pendingSection;
  function coolDown(ms) {
    readyAt = performance.now() + ms;
  }
  function busy() {
    return (
      !quiet &&
      (performance.now() < readyAt || signal.classList.contains('tuning') || workshop.moving())
    );
  }
  function endSignal() {
    pendingSection = null;
    if (!signal.classList.contains('tuning')) return;
    signal.classList.remove('tuning', 'preset');
    carousel.schedule();
  }
  function tune(preset = false, destination = null) {
    if (quiet || $('dialog[open]') || signal.classList.contains('tuning')) return;
    pendingSection = destination;
    signal.classList.toggle('preset', preset);
    signal.classList.add('tuning');
    carousel.schedule();
    effect('cartridge');
  }
  function switchChannel() {
    if (!pendingSection) return;
    const section = pendingSection;
    pendingSection = null;
    section.scrollIntoView({ block: 'start', behavior: 'instant' });
    update();
  }
  signal.addEventListener('animationstart', (event) => {
    if (event.animationName === 'read-game') switchChannel();
  });
  signal.addEventListener('animationend', (event) => {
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
  site.addEventListener(
    'click',
    (event) => {
      if (
        (signal.classList.contains('tuning') || site.classList.contains('hoisting')) &&
        event.target.closest('#home, .library')
      ) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    true
  );
  window.addEventListener('pagehide', endSignal);

  function changeChannel(index) {
    return (current === 0 && index === 1) || (current === 1 && index === 0);
  }
  function update({ direct = false } = {}) {
    const tops = sections.map((section) => section.getBoundingClientRect().top);
    const height = innerHeight;
    const index = Math.max(
      0,
      tops.findLastIndex((y) => y <= height / 2)
    );
    const slideIn = clamp(1 - tops[1] / height);
    const slideOut = clamp(1 - tops[2] / height);
    landscape.style.setProperty('--enter', slideIn);
    if (direct || index > 1) endSignal();
    else if (changeChannel(index) && !signal.classList.contains('tuning')) tune();
    aim(slideOut, direct || current < 0);
    intro.style.setProperty('--leave', slideIn);
    library.style.setProperty('--away', Math.max(1 - slideIn, slideOut));
    if (index === current && !direct) return;

    if (sections[current]?.contains(document.activeElement)) {
      sections[index].focus({ preventScroll: true });
    }
    current = index;
    const section = sections[index].id;
    header.dataset.section = section;
    highlightSection();
    workshop.show(section, direct);
    carousel.schedule();
  }

  function activeSection() {
    const section = header.dataset.section;
    return section === 'experience' && !$('#skills').hidden ? 'skills' : section;
  }

  function highlightSection() {
    const active = activeSection();
    for (const link of all('#options nav a')) {
      if (link.hash === '#' + active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function jump(section, animate = true) {
    resetSwipe();
    readyAt = 0;
    const from = current;
    if (section.id === 'skills' || section.id === 'experience') {
      workshop.openPage(section.id);
      section = $('#experience');
    }
    section.scrollIntoView({ block: 'start', behavior: 'instant' });
    update({ direct: true });
    section.focus({ preventScroll: true });
    if (animate && (section.id === 'projects' || (section.id === 'home' && from === 1))) {
      tune(true);
    }
  }
  document.addEventListener('click', (event) => {
    const link = event.target.closest('#options a, .brand, #home a[href^="#"]');
    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    const section = link.hash.slice(1);
    if (activeSection() !== section) {
      remember({ entered: true, section: activeSection() });
      try {
        history.pushState({ entered: true, section }, '', link.hash);
      } catch {}
    }
    if (!quiet && changeChannel(sections.indexOf($(link.hash)))) {
      tune(true, $(link.hash));
      return;
    }
    jump($(link.hash), activeSection() !== section);
  });
  addEventListener('popstate', (event) => {
    const section = document.getElementById(event.state?.section);
    if (section) jump(section, false);
  });
  addEventListener('hashchange', () => {
    if (history.state?.section) return;
    if (location.hash === '#contact' || location.hash === '#skills') jump($(location.hash));
  });

  function go(index) {
    if (!sections[index] || busy()) return;
    if (!quiet && changeChannel(index)) {
      tune(false, sections[index]);
      return;
    }
    coolDown(550);
    sections[index].scrollIntoView({ block: 'start', behavior: quiet ? 'instant' : 'smooth' });
  }
  function nativeScroll(event, direction) {
    const panel = event.target.closest('.record, #skills, .display, #options');
    if (panel && panel.scrollHeight > panel.clientHeight) {
      return direction < 0
        ? panel.scrollTop > 0
        : panel.scrollTop + panel.clientHeight < panel.scrollHeight - 1;
    }
    const bounds = sections[current].getBoundingClientRect();
    if (bounds.height <= innerHeight + 1) return false;
    return direction < 0 ? bounds.top < -1 : bounds.bottom > innerHeight + 1;
  }
  document.addEventListener('keydown', (event) => {
    if (
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      $('dialog[open]') ||
      !$('#options').inert
    )
      return;
    if (current === 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      if (!busy() && !event.repeat) carousel.step(event.key === 'ArrowLeft' ? -1 : 1);
      return;
    }
    const space = event.key === ' ' && !event.target.closest('a, button');
    const direction = space ? 1 : { ArrowUp: -1, PageUp: -1, ArrowDown: 1, PageDown: 1 }[event.key];
    if (direction && !nativeScroll(event, direction)) {
      event.preventDefault();
      if (busy() || event.repeat) return;
      const destination = sections[current + direction];
      destination?.focus({ preventScroll: true });
      go(current + direction);
    } else if (current === 1 && event.key === 'Enter' && !event.target.closest('a, button')) {
      event.preventDefault();
      if (!busy()) carousel.open();
    }
  });

  const page = $('.portfolio');
  let touch;
  function resetSwipe() {
    touch = null;
  }
  page.addEventListener(
    'touchstart',
    (event) => {
      if (event.touches.length !== 1 || window.visualViewport?.scale > 1) return resetSwipe();
      const point = event.touches[0];
      touch = { x: point.clientX, y: point.clientY, blocked: busy(), index: current };
    },
    { passive: true }
  );
  page.addEventListener(
    'touchmove',
    (event) => {
      if (!touch || event.touches.length !== 1 || !event.cancelable) return resetSwipe();
      const point = event.touches[0];
      const dy = touch.y - point.clientY;
      if (Math.abs(dy) > Math.abs(touch.x - point.clientX) && nativeScroll(event, dy)) {
        return resetSwipe();
      }
      event.preventDefault();
    },
    { passive: false }
  );
  page.addEventListener('touchcancel', resetSwipe, { passive: true });
  page.addEventListener(
    'touchend',
    (event) => {
      if (!touch) return;
      const { x, y, blocked, index } = touch;
      resetSwipe();
      if (blocked || busy() || current !== index) return;
      const point = event.changedTouches[0];
      const dx = x - point.clientX;
      const dy = y - point.clientY;
      if (Math.abs(dx) > Math.abs(dy)) {
        if (index === 1 && Math.abs(dx) > 45) carousel.step(Math.sign(dx));
      } else if (Math.abs(dy) > 45 && !nativeScroll(event, dy)) {
        go(index + Math.sign(dy));
      }
    },
    { passive: true }
  );

  let lastWheel = -Infinity,
    moved = -Infinity,
    delta = 0;
  window.addEventListener(
    'wheel',
    (event) => {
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
      if (horizontal) carousel.step(Math.sign(amount));
      else go(current + Math.sign(amount));
    },
    { passive: false }
  );

  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  addEventListener('pageshow', update);
  const initial = document.getElementById(location.hash.slice(1));
  const restoring = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  if (restoring && history.state?.project) jump($('#projects'), false);
  else if (restoring && history.state?.section)
    jump(document.getElementById(history.state.section), false);
  else if (initial?.matches('.marker')) {
    jump($('#projects'), false);
    library.classList.add('arriving');
  } else if (sections.includes(initial) || initial?.id === 'skills') jump(initial);
  else update();
}

portfolioScroll();
