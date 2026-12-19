'use strict';

function projectLibrary() {
  const library = $('.library');
  const strip = $('.slots');
  const header = $('.site-header');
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
  const visibility = new IntersectionObserver((entries) => {
    for (const entry of entries) entry.target.classList.toggle('offstage', !entry.isIntersecting);
  });
  for (const slot of slots) {
    if (slot.classList.contains('locked')) visibility.observe(slot);
  }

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
      !root.classList.contains('gliding') &&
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
