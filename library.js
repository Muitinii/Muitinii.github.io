'use strict';

function projectLibrary() {
  const library = $('.library');
  const strip = $('.slots');
  const description = $('.description');
  const count = projects.length;
  const dots = $('.dots');
  let current = -1;
  let timer, hovering = false;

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

  function schedule() {
    clearTimeout(timer);
    if (quiet || document.hidden || hovering || library.querySelector(':focus-visible') ||
        $('.site-header').dataset.section !== 'projects') return;
    timer = setTimeout(() => {
      if (!$('dialog[open]') && $('#options').inert) select((current + 1) % count);
      else schedule();
    }, 4800);
  }

  function select(index, manual = false) {
    if (index === current) return;
    if (manual) chime([392 + index * 49]);
    slots.forEach((slot, i) => {
      let offset = i - index;
      if (offset > count / 2) offset -= count;
      if (offset < -count / 2) offset += count;
      const cross = Number(slot.dataset.offset) - offset;
      const wrapped = Math.abs(cross) > count / 2;
      if (wrapped) {
        slot.style.setProperty('--cross', cross);
        slot.style.setProperty('--direction', Math.sign(offset));
      }
      slot.classList.toggle('wrap-around', wrapped);
      slot.dataset.offset = offset;
      slot.style.setProperty('--offset', offset);
      slot.style.setProperty('--distance', Math.abs(offset));
      slot.setAttribute('aria-current', i === index);
      markers[i].setAttribute('aria-current', i === index);
    });
    current = index;
    const project = projects[index];
    description.setAttribute('aria-live', manual ? 'polite' : 'off');
    description.innerHTML = `<h3>${project.title}</h3><p>${project.summary}</p>`;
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
  const landscape = $('.landscape');
  const message = $('.message');
  const library = $('.library');
  const clamp = n => Math.min(1, Math.max(0, n));
  let current = -1;

  function update() {
    const tops = sections.map(section => section.getBoundingClientRect().top);
    const height = innerHeight;
    const index = Math.max(0, tops.findLastIndex(y => y <= height / 2));
    const slideIn = clamp(1 - tops[1] / height);
    const slideOut = clamp(1 - tops[2] / height);
    landscape.style.setProperty('--enter', slideIn);
    landscape.style.setProperty('--exit', slideOut);
    message.style.setProperty('--leave', slideIn);
    library.style.setProperty('--away', Math.max(1 - slideIn, slideOut));
    if (index === current) return;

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
    workshop.show(section);
  }

  function go(index) {
    sections[index]?.scrollIntoView({block: 'start', behavior: quiet ? 'instant' : 'smooth'});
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
    if (event.ctrlKey || event.metaKey || $('dialog[open]') || event.target.closest('#options')) return;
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
  update();
}

portfolioScroll();
