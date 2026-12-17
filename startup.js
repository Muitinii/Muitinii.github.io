'use strict';

// Render the noisy signal at a lower resolution than the typography and scanlines.
function television(canvas) {
  const ctx = canvas.getContext('2d');
  const grain = document.createElement('canvas');
  const noise = grain.getContext('2d');
  grain.width = 240;
  grain.height = 120;
  const texture = noise.createImageData(grain.width, grain.height);
  let stars, frame, last = 0;
  const colors = ['#bcd5ff','#fcfaff','#75fafd','#b788ff','#fb93ff'];

  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    let seed = 764;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    stars = Array.from({ length: Math.max(76, innerWidth * innerHeight / 4350) }, (_, i) => ({
      x: Math.round(random()*innerWidth), y: Math.round(random()*innerHeight),
      size: random() * 2.3 + .4, color: colors[i % colors.length]
    }));
    draw(0);
  }

  function draw(t) {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0,0,w,h);
    for (let i = 0; i < texture.data.length; i += 4) {
      const n = Math.random() * 255;
      texture.data[i] = texture.data[i+1] = n;
      texture.data[i+2] = n*1.25;
      texture.data[i+3] = 13;
    }
    noise.putImageData(texture,0,0);
    ctx.fillStyle = ctx.createPattern(grain, 'repeat');
    ctx.fillRect(0,0,w,h);
    stars.forEach(({x,y,size,color}, i) => {
      ctx.globalAlpha = .45 + .28 * Math.sin(i*119 + t*.002);
      ctx.fillStyle = color;
      ctx.fillRect(x,y,size,size);
    });
    // Larger stepped stars flank the title and the planet.
    const sparkles = [[15,29,2],[24,37,1],[33,20,3],[72,30,0],[82,23,1],[88,65,3],
      [21,74,0],[32,66,2],[66,78,3],[8,49,3],[92,43,2],[46,87,1],[59,14,2],[76,68,1]];
    sparkles.forEach(([x,y,index],i) => {
      const unit = Math.max(1, Math.round(Math.min(h,w)/355)) * (i % 3 ? 1 : 1.5);
      ctx.save();
      ctx.globalAlpha = .76 + Math.sin(t*.002 + i*37)*.24;
      ctx.translate(Math.round(w*x/100), Math.round(h*y/100));
      ctx.fillStyle = ctx.shadowColor = colors[index];
      ctx.shadowBlur = 8;
      ctx.fillRect(-unit/2,-3.5*unit,unit,7*unit);
      ctx.fillRect(-2.5*unit,-unit/2,5*unit,unit);
      ctx.fillRect(-1.5*unit,-1.5*unit,3*unit,3*unit);
      ctx.restore();
    });

    // Independent tracking bands travel in opposite directions, with broken ends.
    const positions = [(t*.00027)%1.2-.1, 1.1-(t*.00049)%1.2, .5+.55*Math.sin(t*.0017)];
    positions.forEach((p,i) => {
      const y = p*h;
      const spread = i === 0 ? 60 : 15;
      ctx.fillStyle = i === 2 ? '#b8a6ff' : '#c3dcff';
      ctx.globalAlpha = .09;
      ctx.fillRect(0,y,w,1);
      for (let j = 0; j < 150; j++) {
        ctx.globalAlpha = Math.random()*.19;
        ctx.fillRect(Math.random()*w, Math.floor(y + Math.random()**2*spread), Math.random()*w*.13, 1);
      }
    });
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
  const planet = $('.planet');
  intro.showModal();
  const stop = television($('canvas'));
  let playing = false;

  async function enterSite() {
    if (playing) return;
    playing = true;
    stop();
    remember({entered:true});
    effect('static');
    chime([330,494,659,988,1318], .1);
    const section = document.getElementById(location.hash.slice(1)) || $('#home');
    section.scrollIntoView({behavior: 'instant'});
    const site = $('#site');
    try {
      if (!quiet && section.id === 'home') {
        // Move the CRT out of the top layer so the actual page can open over
        // it. Keep the site inert until the circular reveal is complete.
        const box = planet.getBoundingClientRect();
        root.style.setProperty('--center', (box.top + box.height / 2) + 'px');
        site.inert = true;
        site.classList.add('starting');
        intro.close();
        intro.classList.add('arriving');
        intro.show();
        await Promise.allSettled(site.getAnimations().map(animation => animation.finished));
      }
    } finally {
      intro.close();
      intro.remove();
      root.style.removeProperty('--center');
      site.inert = false;
      section.tabIndex = -1;
      section.focus({preventScroll:true, focusVisible:false});
      window.removeEventListener('hashchange', enterSite);
    }
  }
  // A click on the star field can move focus off the button.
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
