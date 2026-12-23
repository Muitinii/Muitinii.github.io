'use strict';

function highlights(job) {
  return `<ul>${job.highlights.map((note) => `<li>${note}</li>`).join('')}</ul>`;
}

function createWorkshop(onSettled, onViewChange, onLift) {
  const site = $('#site');
  const desk = $('.desk');
  const rig = $('.rig');
  const gantry = $('.rig .gantry');
  const fingers = all('.gantry .finger');
  const stand = $('.stand');
  const background = $('.workshop');
  const tv = $('.receiver');
  const power = $('.power');
  const display = $('.display');
  const channels = $('.channels');
  const record = $('.record');
  const back = $('.directory');
  const invitation = $('#contact .invitation');
  const heading = $('.tv-bar h2');
  const skills = $('#skills');
  const toggleSkills = $('.skills-toggle');
  let selected = 0;

  channels.innerHTML = experience
    .map(
      (job) => `
    <button class="channel">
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
  }

  function directory() {
    view(channels);
    channels.children[selected].focus({ preventScroll: true });
  }
  [...channels.children].forEach((button, i) =>
    button.addEventListener('click', () => tune(i, true))
  );
  back.addEventListener('click', directory);
  toggleSkills.addEventListener('click', () => {
    if (!skills.hidden) return directory();
    view(skills);
    skills.focus({ preventScroll: true });
  });
  desk.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && channels.hidden) directory();
  });

  function openPage(id) {
    view(id === 'skills' ? skills : channels);
    if (time === landed) switchTV(true);
  }

  function switchTV(on) {
    if (tv.classList.contains('on') === on) return;
    tv.classList.toggle('on', on);
    display.inert = !on;
    power.setAttribute('aria-pressed', on);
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
  let lastPopup;
  let lastClaw;
  let lastGrip;
  const interval = (from, to) => Math.min(1, Math.max(0, (time - from) / (to - from)));
  const ease = (t) => t * t * (3 - 2 * t);

  function paintImpact() {
    const hits = [interval(first, first + 215), interval(second, second + 160)];
    let jolt = 0;
    hits.forEach((t, i) => {
      sparks[i].style.opacity = t === 0 ? 0 : (1 - t) ** 2;
      sparks[i].style.transform = `scale(${0.45 + t}) translateY(${-30 * t}%)`;
      jolt += Math.sin(t * 3 * Math.PI) * (1 - t) ** 2;
    });
    stand.style.setProperty('--jolt', `${jolt * 3}px`);
  }

  function paintInvitation(popup) {
    if (lastPopup === popup) return;
    lastPopup = popup;
    stand.style.setProperty('--message', popup);
    background.style.setProperty('--message', popup);
    invitation.style.opacity = Math.min(1, popup * 2);
    invitation.style.transform = quiet
      ? 'none'
      : `translateY(${(1 - popup) * 45}px) scale(${1 + 2.6 * (popup - 1) ** 3 + 1.6 * (popup - 1) ** 2})`;
  }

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
    onLift(hold);
    rig.style.visibility = time === 0 || time === collected ? 'hidden' : 'visible';
    if (desk.inert === atDesk) desk.inert = !atDesk;
    rig.style.transform = `translateY(calc(${-110 * high}dvh - ${rise}cqw)) rotate(${tilt}deg)`;
    if (claw !== lastClaw) {
      gantry.style.transform = `translateY(${(claw - 1) * 100}dvh)`;
      lastClaw = claw;
    }
    if (grip !== lastGrip) {
      for (const finger of fingers) finger.style.transform = `rotate(${(1 - grip) * 32}deg)`;
      lastGrip = grip;
    }
    shadow.style.opacity = Math.max(0, 1 - high * 1.8 - rise * 0.08);
    shadow.style.transform = `translateX(${tilt * 1.55}%) scaleX(${1 - rise * 0.05})`;
    if (time === previous || (time >= first && previous < landed)) paintImpact();
    if (invitation.inert === onContact) invitation.inert = !onContact;
    paintInvitation(popup);

    const powered = (t) => t >= 940 && t < landed + 700;
    if (powered(time) !== powered(previous)) switchTV(powered(time));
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
    if (!frame) desk.classList.remove('moving');
    if (!frame && !quiet) onSettled();
  }

  let entrance;
  function show(section, direct = false) {
    entrance?.cancel();
    returning = section === 'projects' && !direct && !quiet && time > 0 && time < collected;
    site.classList.toggle('hoisting', returning);
    target = returning || section === 'contact' ? collected : section === 'experience' ? landed : 0;
    if (target === 0 || (direct && section === 'contact')) {
      desk.classList.remove('moving');
      cancelAnimationFrame(frame);
      frame = null;
      time = target;
      switchTV(false);
      paint(time);
      if (target === collected && !quiet) {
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
      desk.classList.add('moving');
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
      (time === landed &&
        display.getAnimations().some((animation) => animation.playState === 'running'))
    );
  }
  return { show, moving, openPage };
}
