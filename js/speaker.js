import { uno } from './circuits.js';

function speakerArt() {
  return `<svg viewBox="0 0 400 240" aria-hidden="true">
    <path d="M70 218h184l96-20H168Z" fill="#151425"/>
    <g stroke="#171427" stroke-width="4" stroke-linejoin="round">
      <path d="M80 48l96-20h160l-96 20Z" fill="#f1cd93"/>
      <path d="M240 48l96-20v160l-96 20Z" fill="#a56946"/>
      <rect x="80" y="48" width="160" height="160" fill="#dbac72"/>
    </g>
    <path d="M84 204V52h152" fill="none" stroke="#f8d9a1" stroke-width="4"/>
    <path d="M84 202h150V52" fill="none" stroke="#b77a50" stroke-width="6"/>
    <path d="M96 64h6m116 0h6M96 192h6m116 0h6" stroke="#5a3940" stroke-width="6"/>
    <g transform="translate(160 128)" fill="#151425">
      <path id="rim" d="M-24-64H24V-56H40V-48H48V-40H56V-24H64V24H56V40H48V48H40V56H24V64H-24V56H-40V48H-48V40H-56V24H-64V-24H-56V-40H-48V-48H-40V-56H-24Z"/>
      <g class="speaker-cone">
        <use href="#rim" transform="scale(.87)" fill="#635c77"/>
        <use href="#rim" transform="scale(.72)" fill="#39354d"/>
        <use href="#rim" transform="scale(.42)" fill="#161528"/>
        <path d="M-12-18H12V-12H18V12H12V18H-12V12H-18V-12H-12Z" fill="#b7aebe"/>
        <path d="M-10-9H6M-14-5V5" stroke="#fff1d6" stroke-width="5"/>
      </g>
    </g>
    <g transform="translate(240 48) skewY(-11.77) translate(8 14)">${uno(true)}</g>
    <g class="sound-waves" stroke="#71ffe1" stroke-width="6" fill="none">
      <path d="M66 106h-6v10h-5v24h5v10h6"/>
      <path d="M52 92h-6v10h-6v12h-5v28h5v12h6v10h6"/>
      <path d="M38 78h-6v10h-6v12h-6v12h-5v32h5v12h6v12h6v10h6"/>
    </g>
  </svg>`;
}

export default function speaker(panel, audio) {
  panel.innerHTML = `
    <div class="readout">
      <span role="status">Ready</span>
      <kbd>Space to play</kbd>
    </div>
    <div class="sound-stage speaker-stage">
      ${speakerArt()}
      <button type="button" class="uno-toggle" aria-label="Play speaker test" aria-keyshortcuts="Space">
        <span></span>
      </button>
    </div>
    <span class="audio-error" role="status" hidden>Audio is unavailable in this browser.</span>
  `;
  const stage = panel.querySelector('.speaker-stage');
  const trigger = panel.querySelector('.uno-toggle');
  const status = panel.querySelector('[role="status"]');
  const shortcut = panel.querySelector('kbd');
  let timer;

  function setPlaying(playing) {
    stage.classList.toggle('sounding', playing);
    status.textContent = playing ? 'Playing' : 'Ready';
    shortcut.textContent = playing ? 'Space to stop' : 'Space to play';
    trigger.setAttribute('aria-label', playing ? 'Stop speaker test' : 'Play speaker test');
  }

  function stop() {
    clearTimeout(timer);
    setPlaying(false);
    audio.silence();
  }

  function test() {
    if (stage.classList.contains('sounding')) {
      stop();
      return;
    }
    audio.testSpeaker();
    setPlaying(true);
    timer = setTimeout(stop, 1410);
  }

  trigger.addEventListener('click', test);
  function keydown(event) {
    if (event.code !== 'Space' || event.target === trigger) return;
    event.preventDefault();
    if (!event.repeat) test();
  }

  return { stop, keydown };
}
