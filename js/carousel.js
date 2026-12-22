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

  const gap = 10;
  strip.style.setProperty('--gap', `${gap}px`);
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
  let position = 0;
  let hovering = false;
  let frame;
  let resumeTimer;
  let labelTimer;
  let animations;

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
  function transform(offset) {
    const scale = 1 - 0.165 * Math.min(1, Math.abs(offset));
    return `translateX(calc(${offset * 100}% + ${gap * offset}px)) scale(${scale})`;
  }

  function render() {
    slots.forEach((slot, i) => {
      slot.style.transform = transform(wrap(i - position));
    });
  }

  const path = Array.from({ length: count + 1 }, (_, i) => ({
    transform: transform(count / 2 - i),
  }));

  function positionNow() {
    return (position + animations[0].currentTime / msPerCover) % count;
  }

  function updateLabel() {
    const value = positionNow();
    const nearest = Math.round(value);
    describe(nearest % count, false);
    labelTimer = setTimeout(updateLabel, Math.max(16, (nearest + 0.5 - value) * msPerCover));
  }

  function pause() {
    if (!animations) return;
    clearTimeout(labelTimer);
    position = positionNow();
    for (const animation of animations) animation.cancel();
    animations = null;
    render();
    describe(Math.round(position) % count, false);
  }

  function schedule() {
    const active =
      !quiet &&
      !document.hidden &&
      header.dataset.section === 'projects' &&
      !header.classList.contains('drawer-open') &&
      !root.classList.contains('gliding') &&
      !site.classList.contains('hoisting');
    if (!active && frame) {
      cancelAnimationFrame(frame);
      frame = null;
      position = current;
      render();
    }
    if (!active || hovering || resumeTimer || frame || library.querySelector(':focus-visible'))
      return pause();
    if (animations) return;
    animations = slots.map((slot, i) =>
      slot.animate(path, {
        duration: count * msPerCover,
        delay: (wrap(i - position) - count / 2) * msPerCover,
        iterations: Infinity,
      })
    );
    updateLabel();
  }

  function select(index, manual = false) {
    pause();
    cancelAnimationFrame(frame);
    frame = null;
    if (manual) {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        resumeTimer = null;
        schedule();
      }, 1600);
    }
    describe(index, manual);
    const from = position;
    const delta = wrap(index - from);
    if (manual && !quiet && Math.abs(delta) > 0.001) {
      const start = performance.now();
      function move(now) {
        const t = Math.min(1, Math.max(0, (now - start) / 320));
        position = from + delta * (1 - (1 - t) ** 3);
        if (t < 1) frame = requestAnimationFrame(move);
        else {
          position = index;
          frame = null;
        }
        render();
      }
      frame = requestAnimationFrame(move);
    } else {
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
  strip.addEventListener('click', (event) => {
    const link = event.target.closest('a.slot');
    if (!link || event.defaultPrevented) return;
    const project = new URL(link.href).searchParams.get('project');
    if (project) remember({ project });
  });
  library.addEventListener('pointermove', (event) => {
    const overCover =
      event.pointerType === 'mouse' && !!event.target.closest('.slot, .project-controls');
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
