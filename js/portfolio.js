'use strict';

function socialLink(name, label) {
  return `<a href="${profile[name]}" aria-label="${label}" title="${label}" target="_blank" rel="noopener">${icon(name)}</a>`;
}

function copyControl(button, value, status, link) {
  let timer;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = link ? 'Email copied!' : `Copied ${value}!`;
    } catch {
      status.textContent = link ? 'Selected for copying' : value;
      window.getSelection().selectAllChildren(link || status);
    }
    button.classList.add('copied');
    clearTimeout(timer);
    timer = setTimeout(() => {
      status.textContent = '';
      button.classList.remove('copied');
    }, 2400);
  });
}

function socialControls() {
  const links =
    socialLink('linkedin', 'LinkedIn') +
    socialLink('instagram', 'Instagram') +
    `<button type="button" class="discord" aria-label="Copy Discord username ${profile.discord}" data-handle="${profile.discord}">
       ${icon('discord')}<small role="status"></small>
     </button>`;
  $('#home .socials').innerHTML =
    links +
    `<a href="#contact" aria-label="Email ${profile.firstName}" title="Get in touch">${icon('mail')}</a>
     <button type="button" class="about-button" aria-haspopup="dialog" aria-controls="about">About Me</button>`;
  $('#contact .socials').innerHTML = links;
  for (const button of all('.discord')) {
    copyControl(button, profile.discord, button.querySelector('small'));
  }
  const email = $('#contact .email');
  email.innerHTML = `
    <a href="mailto:${profile.email}">${profile.email}</a>
    <button type="button" class="copy" aria-label="Copy email address">${icon('copy')}</button>
    <small role="status"></small>`;
  copyControl(
    email.querySelector('.copy'),
    profile.email,
    email.querySelector('small'),
    email.querySelector('a')
  );
}

function aboutMe() {
  const dialog = $('#about');
  dialog.querySelector('p').textContent = profile.about;
  if (profile.portrait) {
    const photo = new Image();
    photo.src = profile.portrait;
    photo.alt = fullName;
    dialog.querySelector('.portrait').replaceChildren(photo);
  }
  $('.about-button').addEventListener('click', () => dialog.showModal());
  dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  window.addEventListener('popstate', () => dialog.close());
}

function home() {
  document.title = `${fullName} — ${profile.role}`;
  $('#greeting').innerHTML = `Hi, I’m <span>${profile.firstName}!</span>`;
  $('#role').innerHTML = profile.role.replace(' @ ', ' <br>@ ');
  $('#bio').textContent = profile.intro;
  socialControls();
  aboutMe();
  for (const link of all('.resume-links a')) link.href = profile.resume;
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
  const intro = $('.intro');
  const about = $('#about');
  const library = $('.library');
  const clamp = (n) => Math.min(1, Math.max(0, n));
  const smooth = (t) => t * t * (3 - 2 * t);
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

  let readyAt = 0;
  let glide;

  function coolDown(ms) {
    readyAt = performance.now() + ms;
  }

  function busy() {
    return !quiet && (!!glide || performance.now() < readyAt || workshop.moving());
  }

  function crossesLake(index) {
    return (current === 0 && index === 1) || (current === 1 && index === 0);
  }

  function startGlide(index) {
    glide = {
      index,
      top: scrollY,
      distance: sections[1].getBoundingClientRect().top + scrollY,
    };
    root.classList.add('gliding');
    carousel.schedule();
  }

  function stopGlide() {
    if (!glide) return;
    cancelAnimationFrame(glide.frame);
    glide = null;
    root.classList.remove('gliding');
    carousel.schedule();
  }

  function renderLake(progress) {
    landscape.style.setProperty('--enter', progress);
    intro.style.setProperty('--leave', progress);
    library.style.setProperty('--approach', 1 - progress);
  }

  function moveGlide(top) {
    const progress = clamp(top / glide.distance);
    window.scrollTo({ top: progress * glide.distance, behavior: 'instant' });
    renderLake(progress);
    activate(progress < 0.5 ? 0 : 1);
  }

  function glideTo(index) {
    if (!glide) startGlide(index);
    glide.index = index;
    const from = scrollY;
    const delta = index * glide.distance - from;
    const duration = 840 * Math.sqrt(Math.abs(delta) / glide.distance);
    let elapsed = 0;
    let last = performance.now();

    function advance(now) {
      elapsed += Math.max(0, Math.min(34, now - last));
      last = now;
      const t = duration ? clamp(elapsed / duration) : 1;
      moveGlide(from + delta * smooth(t));
      if (t < 1) {
        glide.frame = requestAnimationFrame(advance);
        return;
      }
      stopGlide();
      sections[index].focus({ preventScroll: true });
      coolDown(90);
    }

    glide.frame = requestAnimationFrame(advance);
  }

  function settleGlide() {
    if (glide) jump(sections[glide.index]);
  }

  document.addEventListener('preferenceschange', () => {
    settleGlide();
    readyAt = 0;
    aim(destination, true);
  });
  window.addEventListener('pagehide', settleGlide);

  function update({ direct = false } = {}) {
    const tops = sections.map((section) => section.getBoundingClientRect().top);
    const height = innerHeight;
    const index = Math.max(
      0,
      tops.findLastIndex((y) => y <= height / 2)
    );
    const slideOut = clamp(1 - tops[2] / height);
    renderLake(clamp(1 - tops[1] / height));
    aim(slideOut, direct || current < 0);
    library.style.setProperty('--away', slideOut);
    activate(index, direct);
  }

  function activate(index, direct = false) {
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

  function jump(section) {
    resetSwipe();
    stopGlide();
    readyAt = 0;
    if (section.id === 'skills' || section.id === 'experience') {
      workshop.openPage(section.id);
      section = $('#experience');
    }
    section.scrollIntoView({ block: 'start', behavior: 'instant' });
    update({ direct: true });
    section.focus({ preventScroll: true });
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
      remember({ section: activeSection() });
      try {
        history.pushState({ section }, '', link.hash);
      } catch {}
    }
    const target = $(link.hash);
    const index = sections.indexOf(target);
    if (!quiet && !glide && crossesLake(index)) glideTo(index);
    else jump(target);
  });
  addEventListener('popstate', (event) => {
    const section = document.getElementById(event.state?.section);
    if (section) jump(section);
  });
  addEventListener('hashchange', () => {
    if (history.state?.section) return;
    if (location.hash === '#contact' || location.hash === '#skills') jump($(location.hash));
  });

  function go(index) {
    if (!sections[index] || busy()) return;
    if (!quiet && crossesLake(index)) {
      glideTo(index);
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
      about.open ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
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
    if (touch?.dragging && glide) glideTo(touch.index);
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
      const vertical = Math.abs(dy) > Math.abs(touch.x - point.clientX);
      if (!touch.dragging && vertical && nativeScroll(event, dy)) return resetSwipe();
      event.preventDefault();
      if (touch.blocked || quiet) return;
      if (
        !touch.dragging &&
        vertical &&
        Math.abs(dy) > 6 &&
        crossesLake(touch.index + Math.sign(dy))
      ) {
        startGlide(touch.index);
        touch.dragging = true;
      }
      if (touch.dragging) moveGlide(glide.top + dy);
    },
    { passive: false }
  );
  page.addEventListener('touchcancel', resetSwipe, { passive: true });
  page.addEventListener(
    'touchend',
    (event) => {
      if (!touch) return;
      const { x, y, blocked, index, dragging } = touch;
      touch = null;
      const point = event.changedTouches[0];
      const dx = x - point.clientX;
      const dy = y - point.clientY;
      if (dragging) {
        const next = index + Math.sign(dy);
        glideTo(Math.abs(dy) > 45 && (next === 0 || next === 1) ? next : index);
        return;
      }
      if (blocked || busy() || current !== index) return;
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
      if (about.open || event.ctrlKey || event.metaKey || !$('#options').inert) return;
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

  addEventListener('scroll', () => {
    if (!glide) update();
  });
  addEventListener('resize', () => {
    settleGlide();
    update();
  });
  addEventListener('pageshow', update);
  const initial = document.getElementById(location.hash.slice(1));
  const restoring = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  if (restoring && history.state?.project) jump($('#projects'));
  else if (restoring && history.state?.section)
    jump(document.getElementById(history.state.section));
  else if (initial?.matches('.marker')) {
    jump($('#projects'));
    library.classList.add('arriving');
  } else if (sections.includes(initial) || initial?.id === 'skills') jump(initial);
  else update();
}

home();
portfolioScroll();
