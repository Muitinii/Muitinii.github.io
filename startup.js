'use strict';

// Render the noisy signal at a lower resolution than the typography and scanlines.
function television(canvas) {
  const ctx = canvas.getContext('2d');
  const grain = document.createElement('canvas');
  const noise = grain.getContext('2d');
  grain.width = 240;
  grain.height = 120;
  const texture = noise.createImageData(grain.width, grain.height);
  let streaks, frame, last = 0;
  const colors = ['#fbe7be', '#30abc1', '#ff6952', '#ffa32e'];

  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    let seed = 764;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    streaks = Array.from({length: 38}, (_, i) => ({
      offset: random(), y: .12 + random() * .63,
      length: .012 + random() * .13, speed: .23 + random() * .8,
      color: colors[i % colors.length]
    }));
    draw(0);
  }

  function draw(t) {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0,0,w,h);
    for (let i = 0; i < texture.data.length; i += 4) {
      const n = Math.random() * 255;
      texture.data[i] = n;
      texture.data[i+1] = n * .91;
      texture.data[i+2] = n * .77;
      texture.data[i+3] = 14;
    }
    noise.putImageData(texture,0,0);
    ctx.fillStyle = ctx.createPattern(grain, 'repeat');
    ctx.fillRect(0,0,w,h);

    // Three dashes form each passing streak.
    for (const streak of streaks) {
      const phase = (streak.offset + t * .00035 * streak.speed) % 1;
      const x = w * (phase * 1.3 - .23), y = Math.round(streak.y * h);
      const length = w * streak.length;
      ctx.fillStyle = streak.color;
      ctx.globalAlpha = .45 * Math.sin(phase * Math.PI) ** 2;
      ctx.fillRect(x, y, length, 1);
      ctx.fillRect(x - .16 * length, y, .1 * length, 1);
      ctx.fillRect(x - .24 * length, y, .045 * length, 1);
    }

    // Two soft tracking bands roll in opposite directions.
    for (const phase of [(t * .00022) % 1.2 - .1, 1.1 - (t * .00039) % 1.2]) {
      const y = phase * h;
      ctx.fillStyle = colors[0];
      ctx.globalAlpha = .065;
      ctx.fillRect(0, y, w, 1);
      for (let j = 0; j < 80; j++) {
        ctx.globalAlpha = Math.random() * .15;
        ctx.fillRect(Math.random()*w, Math.floor(y + Math.random()**2*27), Math.random()*w*.13, 1);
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
    remember({entered:true});
    if (enableAudio()) {
      voice('triangle', 260, 94, .1, .12);
      voice('noise', 550, 3200, .53, .1, .07, .24);
      chime([392, 523, 784], .25);
    }
    const section = document.getElementById(location.hash.slice(1)) || $('#home');
    section.scrollIntoView({behavior: 'instant'});
    const site = $('#site');
    try {
      if (!quiet && section.id === 'home') {
        // Keep the dialog modal until the last stripe clears the screen.
        site.classList.add('starting');
        intro.classList.add('arriving');
        await Promise.allSettled(intro.getAnimations().map(animation => animation.finished));
      }
    } finally {
      intro.close();
      intro.remove();
      section.tabIndex = -1;
      section.focus({preventScroll:true, focusVisible:false});
      window.removeEventListener('hashchange', enterSite);
    }
  }
  // A click outside the controls can move focus off the button.
  intro.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target === intro) enterSite();
  });
  window.addEventListener('hashchange', enterSite);
  intro.addEventListener('cancel', event => {
    event.preventDefault();
    enterSite();
  });
  enter.addEventListener('click', enterSite);
}

// Shared section URLs and links back from a case study bypass the title screen.
const backToSite = performance.getEntriesByType('navigation')[0]?.type === 'back_forward' && history.state?.entered;
if (!location.hash && !backToSite) startGame();
else $('#startup').remove();
