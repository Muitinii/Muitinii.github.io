'use strict';

function createWorkshop(onSettled, onViewChange) {
  const site = $('#site');
  const desk = $('.desk');
  const rig = $('.rig');
  const tv = $('.receiver');
  const power = $('.power');
  const display = $('.display');
  const channels = $('.channels');
  const record = $('.record');
  const back = $('.directory');
  const invitation = $('.invitation');
  const heading = $('.tv-bar h2');
  const skills = $('#skills');
  const toggleSkills = $('.skills-toggle');
  const medals = ['trophy', 'bolt', 'flask'];
  let selected = 0;

  channels.innerHTML = experience
    .map(
      (job, index) => `
    <button class="channel">
      <span class="medal">${icon(medals[index % medals.length])}</span>
      <span class="job"><strong>${job.shortName || job.company}</strong>${job.role}</span>
      <span class="period">${job.dates}</span>
      <i aria-hidden="true"></i>
    </button>`
    )
    .join('');
  $('#skills ul').innerHTML = profile.skills.map((skill) => `<li>${skill}</li>`).join('');

  function view(panel) {
    heading.hidden = panel !== channels;
    back.hidden = panel === channels;
    channels.hidden = panel !== channels;
    record.hidden = panel !== record;
    skills.hidden = panel !== skills;
    toggleSkills.setAttribute('aria-pressed', panel === skills);
    panel.scrollTop = 0;
    display.scrollTop = 0;
    onViewChange();
  }

  function tune(index, focus) {
    selected = (index + experience.length) % experience.length;
    const job = experience[selected];
    $('.record-body').innerHTML = `
      <h3>${job.role}</h3>
      <p class="employer">${job.company} · ${job.location} <span>${job.dates}</span></p>
      ${highlights(job)}`;
    view(record);
    if (focus) record.focus({ preventScroll: true });
    effect('tune');
  }

  function directory() {
    view(channels);
    channels.children[selected].focus({ preventScroll: true });
    effect('key');
  }
  [...channels.children].forEach((button, i) =>
    button.addEventListener('click', () => tune(i, true))
  );
  back.addEventListener('click', directory);
  toggleSkills.addEventListener('click', () => {
    if (!skills.hidden) return directory();
    view(skills);
    skills.focus({ preventScroll: true });
    effect('tune');
  });
  desk.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && channels.hidden) directory();
  });

  function openPage(id) {
    view(id === 'skills' ? skills : channels);
    if (time === landed) switchTV(true);
  }

  function switchTV(on, silent = false) {
    if (tv.classList.contains('on') === on) return;
    tv.classList.toggle('on', on);
    display.inert = !on;
    power.setAttribute('aria-pressed', on);
    if (silent) return;
    effect(on ? 'boot' : 'off');
  }
  power.addEventListener('click', () => switchTV(!tv.classList.contains('on')));
  function changeChannel(delta) {
    switchTV(true);
    tune(record.hidden ? (delta > 0 ? 0 : -1) : selected + delta, false);
  }
  $('.channel-down').addEventListener('click', () => changeChannel(-1));
  $('.channel-up').addEventListener('click', () => changeChannel(1));

  const shadow = $('.shadow');
  const sparks = [$('.hit.left'), $('.hit.right')];
  const first = 505,
    second = 675,
    landed = 980;
  const collected = landed + 1590;
  let time = 0,
    target = 0,
    lastFrame,
    frame;
  let returning = false;
  const interval = (from, to) => Math.min(1, Math.max(0, (time - from) / (to - from)));
  const ease = (t) => t * t * (3 - 2 * t);

  function paint(previous) {
    const fall = interval(0, first);
    const lift = interval(landed + 730, landed + 1390);
    const high = 1 - fall * fall + lift * lift;
    const swing = interval(first, second);
    const rebound = Math.sin(Math.PI * interval(second, 830));
    const settle = Math.sin(Math.PI * interval(830, 935));
    const tilt =
      time >= 935 ? 0 : (-15 + 6 * fall) * (1 - swing * swing) + 3.6 * rebound - 0.95 * settle;
    const rise = 39 * Math.abs(Math.sin((tilt * Math.PI) / 180));
    const claw = ease(interval(landed + 30, landed + 480));
    const grip = ease(interval(landed + 480, landed + 690));
    const popup = returning ? 0 : interval(collected - 370, collected);
    const atDesk = time === landed && target === landed;
    const onContact = time === collected && !returning;
    const hold = ease(interval(first - 170, first)) * (1 - ease(interval(landed + 990, collected)));
    site.style.setProperty('--hold', hold);
    rig.style.visibility = time === 0 || time === collected ? 'hidden' : 'visible';
    desk.inert = !atDesk;
    rig.style.transform = `translateY(calc(${-110 * high}dvh - ${rise}cqw)) rotate(${tilt}deg)`;
    rig.style.setProperty('--hang', `${(claw - 1) * 100}dvh`);
    rig.style.setProperty('--open', `${(1 - grip) * 32}deg`);
    shadow.style.opacity = Math.max(0, 1 - high * 1.8 - rise * 0.08);
    shadow.style.transform = `translateX(${tilt * 1.55}%) scaleX(${1 - rise * 0.05})`;
    const hits = [interval(first, first + 215), interval(second, second + 160)];
    let jolt = 0;
    hits.forEach((t, i) => {
      sparks[i].style.opacity = t === 0 ? 0 : (1 - t) ** 2;
      sparks[i].style.transform = `scale(${0.45 + t}) translateY(${-30 * t}%)`;
      jolt += Math.sin(t * 3 * Math.PI) * (1 - t) ** 2;
    });
    desk.style.setProperty('--jolt', `${jolt * 3}px`);
    site.style.setProperty('--message', popup);
    invitation.inert = !onContact;
    invitation.style.opacity = Math.min(1, popup * 2);
    invitation.style.transform = quiet
      ? 'none'
      : `translateY(${(1 - popup) * 45}px) scale(${1 + 2.6 * (popup - 1) ** 3 + 1.6 * (popup - 1) ** 2})`;

    if (!quiet) {
      if (previous === 0 && time > 0) effect('drop');
      if (previous < first && time >= first) effect('thump');
      if (previous < second && time >= second) effect('knock');
      if (previous === landed && time > landed) effect('winch');
      if (previous < landed + 680 && time >= landed + 680) effect('clamp');
      if (previous < landed + 730 && time >= landed + 730) effect('winch');
      if (previous === collected && time < collected) effect('winch');
      if (!returning && previous < collected - 300 && time >= collected - 300) effect('message');
    }
    const powered = (t) => t >= 940 && t < landed + 700;
    if (powered(time) !== powered(previous)) switchTV(powered(time), quiet);
  }

  function tick(now) {
    const previous = time;
    const elapsed = Math.max(0, Math.min(64, now - lastFrame));
    lastFrame = now;
    const speed = returning ? 1.24 : 1;
    time = quiet
      ? target
      : time + Math.sign(target - time) * Math.min(Math.abs(target - time), elapsed * speed);
    paint(previous);
    if (returning && time === collected) {
      time = target = 0;
      returning = false;
      site.classList.remove('hoisting');
    }
    frame = time === target ? null : requestAnimationFrame(tick);
    if (!frame && !quiet) onSettled();
  }

  let entrance;
  function show(section, direct = false) {
    entrance?.cancel();
    returning = section === 'projects' && !direct && !quiet && time > 0 && time < collected;
    site.classList.toggle('hoisting', returning);
    target = returning || section === 'contact' ? collected : section === 'experience' ? landed : 0;
    if (target === 0 || (direct && section === 'contact')) {
      cancelAnimationFrame(frame);
      frame = null;
      time = target;
      switchTV(false, true);
      paint(time);
      if (target === collected && !quiet) {
        effect('message');
        entrance = invitation.animate(
          [
            { opacity: 0.5, transform: 'translateY(14px) scale(.91)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 280, easing: 'cubic-bezier(.2,1.45,.45,1)' }
        );
      }
      return;
    }
    if (quiet) {
      cancelAnimationFrame(frame);
      tick(performance.now());
    } else if (!frame && time !== target) {
      lastFrame = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  document.addEventListener('preferenceschange', () => show($('.site-header').dataset.section));
  paint(0);
  function moving() {
    return (
      !!frame ||
      entrance?.playState === 'running' ||
      display.getAnimations().some((animation) => animation.playState === 'running')
    );
  }
  return { show, moving, openPage };
}
