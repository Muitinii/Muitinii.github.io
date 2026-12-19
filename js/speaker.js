import { arduino, circuitDefs, wire } from './circuits.js';

function speakerArt() {
  return `<svg class="speaker-art" aria-hidden="true" viewBox="0 0 800 500">
    ${circuitDefs()}
    <defs>
      <linearGradient id="card" x2=".42" y2="1">
        <stop stop-color="#edb878"/><stop offset="1" stop-color="#bd7946"/>
      </linearGradient>
      <linearGradient id="side" x2=".55" y2="1">
        <stop stop-color="#b07041"/><stop offset="1" stop-color="#78432f"/>
      </linearGradient>
      <linearGradient id="horn" x2="0" y2="1">
        <stop stop-color="#693822"/><stop offset="1" stop-color="#ad6633"/>
      </linearGradient>
      <radialGradient id="cone">
        <stop stop-color="#161124"/><stop offset=".73" stop-color="#413947"/><stop offset="1" stop-color="#151423"/>
      </radialGradient>
      <pattern id="paper" width="47" height="41" patternUnits="userSpaceOnUse">
        <path d="M3 6l5-1m14 21 6 1m8-19h4M2 35h4m26 3 3-2" stroke="#663c28" stroke-width=".95" opacity=".35"/>
        <path d="M19 4h4M34 21l6-1M9 25h2m12 9 5 1" stroke="#ffe8b0" opacity=".5"/>
      </pattern>
      <pattern id="flute" width="10" height="8" patternUnits="userSpaceOnUse">
        <path d="M0 0l5 8 5-8" stroke="#613620" stroke-width="1.5" fill="none"/>
      </pattern>
    </defs>
    <g fill="#0b0917" opacity=".8">
      <ellipse cx="530" cy="428" rx="179" ry="26"/>
      <ellipse cx="222" cy="415" rx="190" ry="18"/>
    </g>
    ${wire('M411 402C353 440 307 413 363 327S297 85 223 180', '#20202f')}
    ${wire('M644 308C761 386 680 458 515 462S312 438 363 348S414 141 314 117S142 112 147 188', '#ee5342')}
    <g transform="translate(55 180) rotate(-7 224 112)">
      ${arduino(true)}
      <path d="M106 21V7m76 14V6" stroke="#211823" stroke-width="9"/>
      <path d="M106 9V-7" stroke="#ed5843" stroke-width="6"/>
      <path d="M182 9V-7" stroke="#282339" stroke-width="6"/>
    </g>
    <g class="speaker-body" stroke="#371f1d" stroke-width="3" stroke-linejoin="round">
      <path d="M400 109 636 89 696 156 648 415 485 435 428 394Z" fill="#805033"/>
      <path d="M412 213 465 260 487 435 428 394Z" fill="url(#side)"/>
      <path d="M465 260 670 244 648 415 485 435Z" fill="url(#card)"/>
      <path d="M465 260 670 244 648 415 485 435Z" fill="url(#paper)" stroke="none"/>
      <path d="M484 351 652 332m-155 85 30-4" fill="none" stroke="#804423" stroke-width="2"/>
      <path d="M470 309 657 292 653 307 473 327Z" fill="#754225" stroke="none" opacity=".5"/>
      <path d="M400 109 452 174 474 315 424 266Z" fill="url(#side)"/>
      <path d="M452 174 696 156 660 296 474 315Z" fill="url(#card)"/>
      <path d="M452 174 696 156 660 296 474 315Z" fill="url(#paper)" stroke="none"/>
      <path d="M400 109 636 89 696 156 452 174Z" fill="#744024" stroke="#f4c081" stroke-width="7"/>
      <path d="M407 112 634 94 635 144 443 158Z" fill="url(#horn)" stroke="none"/>
      <g class="speaker-cone">
        <ellipse cx="541" cy="137" rx="95" ry="24" fill="#171526" transform="rotate(-4 541 137)"/>
        <ellipse cx="541" cy="136" rx="85" ry="19" fill="url(#cone)" stroke="#726975" transform="rotate(-4 541 136)"/>
        <ellipse cx="541" cy="134" rx="30" ry="11" fill="#191727" stroke="#59525c"/>
      </g>
      <path d="M403 105 639 86 700 156 450 177Z" stroke="#eaaf6b" stroke-width="5" fill="none"/>
      <path d="M451 180 696 160" stroke="#935e32" stroke-dasharray="2 4" stroke-width="4"/>
      <path d="M450 179 474 316 660 297" fill="none" stroke="#f2be7d" stroke-width="4"/>
      <path d="M476 315 491 429 644 412" fill="none" stroke="#f4cc8b" stroke-width="2.5"/>
      <g transform="rotate(-5 565 250)">
        <path d="M363 211 569 159 773 208 570 190Z" fill="#643a24" stroke="none" opacity=".54" transform="translate(0 6)"/>
        <path d="M363 211 569 152 773 208 570 184Z" fill="#e1a669"/>
        <path d="M363 211 569 152 773 208" fill="none" stroke="#f2c48d" stroke-width="5"/>
        <path d="M363 211 569 154 773 208" fill="none" stroke="#754626" stroke-dasharray="2 5" stroke-width="4"/>
        <ellipse cx="569" cy="247" rx="63" ry="55" fill="#8e522d" transform="translate(3 6)" stroke="none"/>
        <ellipse cx="569" cy="247" rx="63" ry="55" fill="#eeb474" stroke="#613620"/>
        <ellipse cx="569" cy="247" rx="63" ry="55" fill="url(#paper)" stroke="none"/>
        <path d="M530 229 555 242M582 240 605 222M543 258Q571 282 596 251" fill="none" stroke="#281b21" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M515 275 617 275 577 410 569 399 563 409Z" transform="translate(6 7)" fill="#794621" stroke="none" opacity=".55"/>
        <path d="M515 275H565l-2 134Z" fill="#f2b976"/>
        <path d="M572 275H617l-40 135Z" fill="#d69250"/>
        <path d="M517 279H564m9 0h42" stroke="#ffd294" stroke-width="4"/>
        <path d="M524 280 562 398M610 280 578 398" stroke="#9b5931" stroke-width="2"/>
      </g>
      <circle cx="435" cy="340" r="9" fill="#231827"/>
      <path d="M435 340C407 349 447 380 411 402" stroke="#0e1123" fill="none" stroke-width="6"/>
      <path d="M435 340C407 349 447 380 411 402" stroke="#807780" fill="none" stroke-width="1.5"/>
    </g>
    <g class="sound-waves" fill="none" stroke-linecap="round" stroke-width="7">
      <path d="M462 76Q519 39 579 64M393 163q-20 17-16 39m334-84q23 20 24 41" />
      <path d="M439 60Q514 8 601 48M374 149q-25 20-21 55m376-103q32 25 32 62" />
      <path d="M419 43Q509-18 622 30M354 135q-25 16-25 37m420-88q36 27 37 76" />
    </g>
  </svg>`;
}

export default function speaker(panel, audio) {
  panel.innerHTML = `
    <div class="sound-stage speaker-stage">
      ${speakerArt()}
      <button type="button" class="uno-toggle" aria-label="Play speaker test" aria-keyshortcuts="Space">
        <span></span>
      </button>
    </div>
    <div class="sound-help">
      <p>Press the red button to play the speaker.</p>
      <kbd>Space</kbd>
    </div>
    <span class="audio-error" role="status" hidden>Audio is unavailable in this browser.</span>
  `;
  const stage = panel.querySelector('.speaker-stage');
  const trigger = panel.querySelector('.uno-toggle');
  let timer;

  function stop() {
    clearTimeout(timer);
    stage.classList.remove('sounding');
    trigger.setAttribute('aria-label', 'Play speaker test');
    audio.silence();
  }

  function test() {
    if (stage.classList.contains('sounding')) {
      stop();
      return;
    }
    audio.testSpeaker();
    stage.classList.add('sounding');
    trigger.setAttribute('aria-label', 'Stop speaker test');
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
