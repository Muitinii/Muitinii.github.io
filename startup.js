'use strict';

function television(canvas) {
  const ctx = canvas.getContext('2d');
  const grain = document.createElement('canvas');
  const noise = grain.getContext('2d');
  grain.width = 240;
  grain.height = 120;
  const texture = noise.createImageData(grain.width, grain.height);
  for (let i = 0; i < texture.data.length; i += 4) {
    const n = Math.random() * 255;
    texture.data[i] = n;
    texture.data[i + 1] = n * 0.91;
    texture.data[i + 2] = n * 0.77;
    texture.data[i + 3] = 14;
  }
  noise.putImageData(texture, 0, 0);
  const pattern = ctx.createPattern(grain, 'repeat');
  let streaks,
    frame,
    last = 0;
  const colors = ['#fbe7be', '#30abc1', '#ff6952', '#ffa32e'];

  function resize() {
    const scale = Math.min(1, 1440 / innerWidth, 960 / innerHeight);
    canvas.width = Math.round(innerWidth * scale);
    canvas.height = Math.round(innerHeight * scale);
    let seed = 764;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    streaks = Array.from({ length: 38 }, (_, i) => ({
      offset: random(),
      y: 0.12 + random() * 0.63,
      length: 0.012 + random() * 0.13,
      speed: 0.23 + random() * 0.8,
      color: colors[i % colors.length],
    }));
    draw(0);
  }

  function draw(t) {
    const w = canvas.width,
      h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const xOffset = Math.floor(Math.random() * grain.width);
    const yOffset = Math.floor(Math.random() * grain.height);
    ctx.save();
    ctx.translate(-xOffset, -yOffset);
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, w + xOffset, h + yOffset);
    ctx.restore();

    for (const streak of streaks) {
      const phase = (streak.offset + t * 0.00035 * streak.speed) % 1;
      const x = w * (phase * 1.3 - 0.23),
        y = Math.round(streak.y * h);
      const length = w * streak.length;
      ctx.fillStyle = streak.color;
      ctx.globalAlpha = 0.45 * Math.sin(phase * Math.PI) ** 2;
      ctx.fillRect(x, y, length, 1);
      ctx.fillRect(x - 0.16 * length, y, 0.1 * length, 1);
      ctx.fillRect(x - 0.24 * length, y, 0.045 * length, 1);
    }

    for (const phase of [((t * 0.00022) % 1.2) - 0.1, 1.1 - ((t * 0.00039) % 1.2)]) {
      const y = phase * h;
      ctx.fillStyle = colors[0];
      ctx.globalAlpha = 0.065;
      ctx.fillRect(0, y, w, 1);
      for (let j = 0; j < 80; j++) {
        ctx.globalAlpha = Math.random() * 0.15;
        ctx.fillRect(
          Math.random() * w,
          Math.floor(y + Math.random() ** 2 * 27),
          Math.random() * w * 0.13,
          1
        );
      }
    }
    ctx.globalAlpha = 1;
  }
  function tick(t) {
    if (t - last > 42) {
      draw(t);
      last = t;
    }
    frame = requestAnimationFrame(tick);
  }
  function motionChanged() {
    cancelAnimationFrame(frame);
    if (!quiet) frame = requestAnimationFrame(tick);
  }
  resize();
  motionChanged();
  reduced.addEventListener('change', motionChanged);
  addEventListener('resize', resize);
  return () => {
    cancelAnimationFrame(frame);
    removeEventListener('resize', resize);
    reduced.removeEventListener('change', motionChanged);
  };
}

function startGame() {
  const intro = $('#startup');
  const enter = $('.enter');
  intro.showModal();
  const stop = television($('canvas'));
  let playing = false;

  async function enterSite() {
    if (playing) return;
    playing = true;
    stop();
    remember({ entered: true });
    effect('start');
    const section = document.getElementById(location.hash.slice(1)) || $('#home');
    section.scrollIntoView({ behavior: 'instant' });
    const site = $('#site');
    try {
      if (!quiet && section.id === 'home') {
        site.classList.add('starting');
        intro.classList.add('arriving');
        await Promise.allSettled(intro.getAnimations().map((animation) => animation.finished));
      }
    } finally {
      intro.close();
      intro.remove();
      section.tabIndex = -1;
      section.focus({ preventScroll: true, focusVisible: false });
      window.removeEventListener('hashchange', enterSite);
    }
  }
  intro.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target === intro) enterSite();
  });
  window.addEventListener('hashchange', enterSite);
  intro.addEventListener('cancel', (event) => {
    event.preventDefault();
    enterSite();
  });
  enter.addEventListener('click', enterSite);
}

const backToSite =
  performance.getEntriesByType('navigation')[0]?.type === 'back_forward' && history.state?.entered;
if (!location.hash && !backToSite) startGame();
else $('#startup').remove();
