import { backPanel } from './circuits.js';

const notes = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const semitones = [0, 2, 4, 5, 7, 9, 11];
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

function stick(type) {
  const octave = type === 'octave';
  return `<div class="joystick ${type}">
    <span class="stick-label">${octave ? 'Octave' : 'Note'}</span>
    <button class="step up" aria-label="${octave ? 'Higher octave' : 'Higher note'}" data-step="1"></button>
    <button type="button" class="stick" aria-label="${octave ? 'Change octave' : 'Play note'}"
      aria-keyshortcuts="${octave ? 'ArrowLeft ArrowRight' : 'ArrowDown ArrowUp Space'}">
      <span class="shaft"></span>
      <span class="cap"></span>
    </button>
    <button class="step down" aria-label="${octave ? 'Lower octave' : 'Lower note'}" data-step="-1"></button>
  </div>`;
}

function controllerParts() {
  return `<div class="sound-stage controller-stage">
    <div class="turntable">
      <div class="box">
        <div class="case-face case-top"></div>
        <div class="case-face case-bottom"></div>
        <div class="case-face case-left"><div class="connector"></div></div>
        <div class="case-face case-right"><div class="vents"></div></div>
        <div class="case-face case-back">${backPanel()}</div>
        <div class="case-face case-front">
          <div class="readscreen">
            <div class="lcd">
              <output aria-live="polite" aria-label="Selected note"></output>
              <div class="frequency"></div>
              <svg viewBox="0 0 144 28" aria-hidden="true">
                <path class="trace" d="M0 14H144"/>
              </svg>
            </div>
          </div>
          <div class="lamps" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
          <img class="stamp" src="assets/tam.svg" alt="" draggable="false">
          ${stick('octave')}
          ${stick('note')}
        </div>
      </div>
    </div>
  </div>
  <div class="sound-help">
    <p class="turn-hint">Drag to turn the box.</p>
    <button type="button" class="flip">See wiring</button>
  </div>
  <div class="playing-guide">
    <p><b>Octave</b> <span>Move the left stick</span> <kbd>← →</kbd></p>
    <p><b>Note</b> <span>Right stick up or down</span> <kbd>↑ ↓</kbd></p>
    <p><b>Play</b> <span>Press or hold the right stick</span> <kbd>Space</kbd></p>
  </div>
  <span class="audio-error" role="status" hidden>Audio is unavailable in this browser.</span>`;
}

function turnBox(panel, stop) {
  const stage = panel.querySelector('.controller-stage');
  const box = stage.querySelector('.box');
  const face = stage.querySelector('.case-front');
  const flip = panel.querySelector('.flip');
  let angle = -10;
  let drag = null;
  let animation;

  function rotate(yaw) {
    angle = yaw;
    const back = Math.cos((angle * Math.PI) / 180) < 0;
    box.style.transform = `rotateX(-13deg) rotateY(${angle}deg)`;
    if (face.inert === back) return;
    face.inert = back;
    flip.textContent = back ? 'See controls' : 'See wiring';
    if (back) stop();
  }

  function turn(target) {
    cancelAnimationFrame(animation);
    const from = angle;
    const delta = target - angle;
    const start = performance.now();
    const duration = quiet ? 0 : clamp(Math.abs(delta) * 3, 160, 540);
    function animate(now) {
      const t = duration ? clamp((now - start) / duration, 0, 1) : 1;
      rotate(from + delta * t * t * (3 - 2 * t));
      if (t < 1) animation = requestAnimationFrame(animate);
    }
    animate(start);
  }

  stage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || !event.isPrimary || event.target.closest('button') || drag) return;
    cancelAnimationFrame(animation);
    drag = { id: event.pointerId, x: event.clientX, start: angle, width: stage.clientWidth };
    stage.setPointerCapture(drag.id);
    stage.classList.add('turning');
  });
  stage.addEventListener('pointermove', (event) => {
    if (event.pointerId !== drag?.id) return;
    rotate(drag.start + (310 * (event.clientX - drag.x)) / drag.width);
  });
  stage.addEventListener('lostpointercapture', (event) => {
    if (event.pointerId !== drag?.id) return;
    drag = null;
    stage.classList.remove('turning');
    const rest = Math.round((angle + 10) / 180) * 180 - 10;
    if (Math.abs(angle - rest) < 24 || Math.abs(angle - rest) > 55) turn(rest);
  });
  flip.addEventListener('click', () => {
    const rest = Math.round(angle / 180) * 180;
    turn(rest + (face.inert ? -180 : 180) - 10);
  });
  rotate(angle);
}

export default function controller(panel, audio) {
  panel.innerHTML = controllerParts();
  const face = panel.querySelector('.case-front');
  const screen = panel.querySelector('output');
  const hz = panel.querySelector('.frequency');
  const trace = panel.querySelector('.trace');
  const lamps = panel.querySelectorAll('.lamps i');
  const sticks = {
    octave: panel.querySelector('.octave .stick'),
    note: panel.querySelector('.note .stick'),
  };
  let octave = 4;
  let index = 0;
  let frequency;
  let playing = false;
  let playingSince;
  let releaseTimer;
  let holdTimer;
  const touches = new Map();
  const returnTimers = new Map();
  let spaceHeld = false;

  function render() {
    frequency = 440 * 2 ** ((12 * (octave - 4) + semitones[index] - 9) / 12);
    screen.textContent = notes[index] + octave;
    hz.textContent = Math.round(frequency) + ' Hz';
    lamps.forEach((lamp, i) => lamp.classList.toggle('lit', i === octave - 2));
    if (playing) audio.tune(frequency);
    const cycles = 1 + index * 0.35 + (octave - 2) * 0.4;
    const wave = Array.from(
      { length: 73 },
      (_, i) => `${i * 2} ${Math.round(14 - Math.sin((i * Math.PI * cycles) / 36) * 11)}`
    ).join(' L');
    trace.setAttribute('d', 'M' + wave);
  }

  function stop() {
    clearTimeout(releaseTimer);
    clearTimeout(holdTimer);
    spaceHeld = false;
    playing = false;
    face.classList.remove('playing');
    audio.release();
  }

  function play() {
    clearTimeout(releaseTimer);
    playingSince = performance.now();
    playing = true;
    audio.play(frequency);
    face.classList.add('playing');
    releaseTimer = setTimeout(stop, 12000);
  }

  function finish() {
    clearTimeout(holdTimer);
    if (!playing || spaceHeld || touches.get('note')?.held) return;
    clearTimeout(releaseTimer);
    const held = performance.now() - playingSince;
    if (held < 220) releaseTimer = setTimeout(stop, 370 - held);
    else stop();
  }

  function centre(stick) {
    stick.style.removeProperty('--lean');
    stick.style.removeProperty('--side');
  }

  function tilt(type, direction) {
    if (touches.has(type)) return;
    const stick = sticks[type];
    clearTimeout(returnTimers.get(type));
    stick.style.setProperty('--lean', Math.sign(direction));
    returnTimers.set(
      type,
      setTimeout(() => centre(stick), 150)
    );
  }

  function change(type, direction) {
    if (type === 'octave') octave = clamp(octave + direction, 2, 6);
    else index = (((index + direction) % notes.length) + notes.length) % notes.length;
    tilt(type, direction);
    render();
  }

  function bindStick(type) {
    const stick = sticks[type];
    const note = type === 'note';
    const controls = stick.closest('.joystick');
    controls.querySelectorAll('.step').forEach((button) => {
      button.addEventListener('click', () => change(type, Number(button.dataset.step)));
    });
    stick.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || touches.has(type)) return;
      event.preventDefault();
      clearTimeout(returnTimers.get(type));
      centre(stick);
      stick.setPointerCapture(event.pointerId);
      touches.set(type, {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        startX: event.clientX,
        startY: event.clientY,
        moved: false,
        step: clamp(stick.clientWidth * 0.32, 16, 32),
      });
      stick.classList.add('pressed');
      if (note) {
        clearTimeout(releaseTimer);
        audio.activate();
        holdTimer = setTimeout(() => {
          const drag = touches.get(type);
          if (drag) {
            drag.held = true;
            play();
          }
        }, 130);
      }
    });
    stick.addEventListener('pointermove', (event) => {
      const drag = touches.get(type);
      if (drag?.id !== event.pointerId) return;
      const dx = (event.clientX - drag.startX) / drag.step;
      const dy = (drag.startY - event.clientY) / drag.step;
      stick.style.setProperty('--lean', clamp(dy, -1, 1));
      if (!note) stick.style.setProperty('--side', clamp(dx, -1, 1));
      const y = drag.y - event.clientY;
      const x = event.clientX - drag.x;
      const horizontal = !note && Math.abs(x) > Math.abs(y);
      const distance = horizontal ? x : y;
      if (Math.abs(distance) < drag.step) return;
      if (note) clearTimeout(holdTimer);
      drag.moved = true;
      const steps = Math.trunc(distance / drag.step);
      if (horizontal) {
        drag.x += steps * drag.step;
        drag.y = event.clientY;
      } else {
        drag.y -= steps * drag.step;
        drag.x = event.clientX;
      }
      change(type, steps);
    });
    function release(event) {
      const drag = touches.get(type);
      if (drag?.id !== event.pointerId) return;
      touches.delete(type);
      stick.classList.remove('pressed');
      centre(stick);
      const tap = event.type === 'pointerup' && !drag.moved;
      if (note) {
        clearTimeout(holdTimer);
        if (tap && !drag.held && !spaceHeld) play();
        if (drag.held && event.type === 'pointerup') audio.activate();
        finish();
      } else if (tap) {
        change('octave', octave === 6 ? -4 : 1);
      }
    }
    stick.addEventListener('pointerup', release);
    stick.addEventListener('lostpointercapture', release);
    stick.addEventListener('pointercancel', release);
    stick.addEventListener('click', (event) => {
      if (event.detail !== 0) return;
      if (note) {
        play();
        finish();
      } else change('octave', octave === 6 ? -4 : 1);
    });
  }

  function keydown(event) {
    if (face.inert) return;
    const actions = {
      ArrowLeft: ['octave', -1],
      ArrowRight: ['octave', 1],
      ArrowUp: ['note', 1],
      ArrowDown: ['note', -1],
    };
    if (actions[event.key]) {
      event.preventDefault();
      if (event.target !== document.body && event.target !== sticks.note)
        sticks.note.focus({ preventScroll: true });
      change(...actions[event.key]);
    } else if (
      event.code === 'Space' &&
      (event.target === document.body || event.target === sticks.note)
    ) {
      event.preventDefault();
      if (!event.repeat) {
        spaceHeld = true;
        play();
      }
    }
  }

  function keyup(event) {
    if (event.code !== 'Space' || !spaceHeld) return;
    spaceHeld = false;
    finish();
  }

  bindStick('octave');
  bindStick('note');
  function cancelInput() {
    stop();
    for (const [type, touch] of touches) {
      const stick = sticks[type];
      stick.classList.remove('pressed');
      centre(stick);
      if (stick.hasPointerCapture(touch.id)) stick.releasePointerCapture(touch.id);
    }
    touches.clear();
  }

  turnBox(panel, cancelInput);
  render();
  return { stop: cancelInput, keydown, keyup };
}
