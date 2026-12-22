function speakerArt() {
  return `<svg viewBox="0 0 400 220" aria-hidden="true">
    <g class="sound-waves" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="square">
      <path d="M95 89h-8v12h-5v18h5v12h8 M305 89h8v12h5v18h-5v12h-8"/>
      <path d="M77 71h-8v12h-7v14h-5v26h5v14h7v12h8 M323 71h8v12h7v14h5v26h-5v14h-7v12h-8"/>
      <path d="M59 53h-8v10h-7v12h-7v16h-5v38h5v16h7v12h7v10h8 M341 53h8v10h7v12h7v16h5v38h-5v16h-7v12h-7v10h-8"/>
    </g>
    <rect x="118" y="28" width="164" height="164" fill="#dfac6c" stroke="#141226" stroke-width="5"/>
    <path d="M121 31h158v5H121z" fill="#ffdb9c"/>
    <path d="M121 182h158v7H121z" fill="#ac6848"/>
    <path d="M181 31h38v13h-38z" fill="#ffe0ac"/>
    <path d="M131 42h7m124 0h7M131 175h7m124 0h7" stroke="#613942" stroke-width="7"/>
    <g transform="translate(200 110)" fill="#151425">
      <path id="rim" d="M-24-64H24V-56H40V-48H48V-40H56V-24H64V24H56V40H48V48H40V56H24V64H-24V56H-40V48H-48V40H-56V24H-64V-24H-56V-40H-48V-48H-40V-56H-24Z"/>
      <g class="speaker-cone">
        <use href="#rim" transform="scale(.89)" fill="#6d637c"/>
        <use href="#rim" transform="scale(.77)" fill="#39354d"/>
        <use href="#rim" transform="scale(.57)"/>
      </g>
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
      <button type="button" class="speaker-toggle" aria-label="Play speaker test" aria-keyshortcuts="Space">
        <span></span>
      </button>
    </div>
    <span class="audio-error" role="status" hidden>Audio is unavailable in this browser.</span>
  `;
  const stage = panel.querySelector('.speaker-stage');
  const trigger = panel.querySelector('.speaker-toggle');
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
