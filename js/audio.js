'use strict';

let sound = true;
let audio;
try {
  sound = sessionStorage.getItem('sound') !== 'off';
} catch {}
let output, noise;
function enableAudio() {
  if (!sound || !window.AudioContext) return false;
  try {
    if (!audio) {
      audio = new AudioContext();
      output = audio.createGain();
      output.connect(audio.destination);
      noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    return true;
  } catch {
    return false;
  }
}

function voice(type, from, to, duration, level, delay = 0, attack = 0.004) {
  const start = audio.currentTime + delay;
  const volume = audio.createGain();
  let source, pitch;
  if (type === 'noise') {
    source = audio.createBufferSource();
    source.buffer = noise;
    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 0.75;
    source.connect(filter).connect(volume);
    pitch = filter.frequency;
  } else {
    source = audio.createOscillator();
    source.type = type;
    source.connect(volume);
    pitch = source.frequency;
  }
  pitch.setValueAtTime(from, start);
  pitch.exponentialRampToValueAtTime(to, start + duration);
  volume.gain.setValueAtTime(0, start);
  volume.gain.linearRampToValueAtTime(level, start + attack);
  volume.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  volume.connect(output);
  if (type === 'noise') source.start(start, Math.random() * 0.3);
  else source.start(start);
  source.stop(start + duration);
}

function strike(pitch, level, length, delay = 0, metal = false) {
  const ratios = metal ? [1, 1.488, 2.71, 4.182] : [1, 1.76, 2.56, 4.36];
  const base = pitch * (0.985 + Math.random() * 0.03);
  ratios.forEach((ratio, i) => {
    const freq = base * ratio;
    voice(
      'sine',
      freq * (metal ? 1.004 : 1.05),
      freq,
      length / (1 + i * 0.56),
      level / (1 + i * 0.9),
      delay,
      0.001
    );
  });
}
function keyClick(pitch, delay = 0) {
  voice('noise', 4400, 790, 0.024, 0.17, delay, 0.001);
  strike(pitch, 0.064, 0.084, delay);
  strike(pitch * 1.63, 0.027, 0.055, delay + 0.038);
}
function effect(name, index = 0) {
  if (!enableAudio()) return;
  switch (name) {
    case 'key':
      keyClick(340);
      break;
    case 'slide':
      keyClick(285);
      voice('noise', 650, 2550, 0.24, 0.052, 0.012, 0.063);
      strike(510, 0.032, 0.09, 0.18);
      break;
    case 'select':
      keyClick(368 + index * 56);
      break;
    case 'static':
      voice('noise', 4100, 960, 0.25, 0.1);
      voice('noise', 920, 4700, 0.14, 0.075, 0.082);
      break;
    case 'start':
      keyClick(235);
      voice('noise', 530, 3270, 0.52, 0.09, 0.07, 0.24);
      strike(392, 0.05, 0.4, 0.18, true);
      strike(784, 0.04, 0.45, 0.31, true);
      break;
    case 'cartridge':
      voice('noise', 720, 1840, 0.17, 0.11, 0, 0.07);
      strike(238, 0.087, 0.14, 0.098);
      keyClick(460, 0.151);
      [0.26, 0.31, 0.4, 0.44, 0.51, 0.6, 0.65].forEach((time, i) => {
        voice('noise', 900 + i * 325, 420, 0.024, 0.077, time, 0.001);
        voice('triangle', i % 2 ? 246 : 492, 185, 0.027, 0.027, time);
      });
      strike(731, 0.038, 0.275, 0.76, true);
      break;
    case 'drop':
      voice('noise', 2200, 390, 0.51, 0.17, 0, 0.34);
      voice('sine', 179, 51, 0.485, 0.068, 0, 0.29);
      break;
    case 'thump':
      voice('noise', 1450, 98, 0.15, 0.37, 0, 0.001);
      voice('sine', 113, 43, 0.36, 0.19);
      strike(125, 0.14, 0.33);
      strike(483, 0.037, 0.096, 0.017);
      break;
    case 'knock':
      strike(152, 0.12, 0.26);
      voice('noise', 2100, 290, 0.094, 0.22);
      strike(319, 0.047, 0.084, 0.092);
      strike(361, 0.024, 0.045, 0.163);
      break;
    case 'winch':
      voice('triangle', 78, 174, 0.57, 0.035, 0, 0.18);
      voice('noise', 470, 1330, 0.58, 0.08, 0, 0.21);
      for (let i = 0; i < 10; i++) {
        voice('noise', 2410, 620, 0.03, 0.072, 0.062 * i - i * i * 0.0015, 0.001);
      }
      break;
    case 'clamp':
      strike(336, 0.082, 0.24, 0, true);
      strike(564, 0.051, 0.16, 0.042, true);
      voice('noise', 4430, 670, 0.11, 0.23);
      break;
    case 'tune':
      keyClick(614);
      voice('noise', 3980, 1010, 0.13, 0.123, 0.035);
      break;
    case 'off':
      keyClick(287);
      voice('sine', 913, 118, 0.19, 0.026, 0.018);
      break;
    case 'boot':
      keyClick(311);
      voice('sine', 60, 60, 0.77, 0.046, 0.02, 0.089);
      voice('noise', 3300, 860, 0.45, 0.13, 0.052, 0.08);
      voice('sine', 2510, 3040, 0.33, 0.009, 0.1, 0.05);
      strike(329, 0.044, 0.38, 0.44, true);
      strike(494, 0.036, 0.38, 0.55, true);
      break;
    case 'message':
      strike(880, 0.056, 0.6, 0, true);
      strike(659, 0.065, 0.74, 0.131, true);
      strike(661, 0.019, 0.5, 0.158, true);
      break;
  }
}

function soundControls() {
  function update() {
    for (const toggle of all('[data-sound]')) {
      toggle.setAttribute('aria-pressed', sound);
      const label = toggle.querySelector('span');
      if (label) label.textContent = sound ? 'On' : 'Off';
    }
  }
  update();
  for (const toggle of all('[data-sound]')) {
    toggle.addEventListener('click', () => {
      sound = !sound;
      if (output) output.gain.setTargetAtTime(sound ? 1 : 0, audio.currentTime, 0.005);
      update();
      try {
        sessionStorage.setItem('sound', sound ? 'on' : 'off');
      } catch {}
      effect(toggle.closest('#startup') ? 'static' : 'key');
    });
  }
  document.addEventListener('click', (event) => {
    if (event.target.closest('.menu')) effect('slide');
    else if (event.target.closest('#options a, .dismiss, .copy')) effect('key');
  });
}
