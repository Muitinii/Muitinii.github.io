const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');

function header(x, y, count) {
  return `<g transform="translate(${x} ${y})">
    <rect width="${count * 12 + 4}" height="17" rx="2" fill="#0c2633"/>
    <path d="M1 1h${count * 12 + 2}" stroke="#647781" stroke-width="2"/>
    ${repeat(count, (i) => `<rect x="${5 + i * 12}" y="5" width="6" height="6" fill="#040d16" stroke="#415462"/>`)}
  </g>`;
}

function chip(x, y, pins) {
  const width = pins * 10 + 2;
  return `<g transform="translate(${x} ${y})">
    ${repeat(pins, (i) => `<path d="M${6 + i * 10} -6v44" stroke="#bac2c5" stroke-width="4.5"/>`)}
    <rect width="${width}" height="32" rx="3" fill="#11101b"/>
    <path d="M1 28V1h${width - 2}l-5 5H6v18Z" fill="#454454"/>
    <rect x="5" y="5" width="${width - 10}" height="22" rx="2" fill="#262634"/>
    <circle cx="12" cy="11" r="2" fill="#77777d"/>
    <path d="M1 12q10 4 0 8" fill="#110f1c"/>
  </g>`;
}

function screw(x, y) {
  return `<g transform="translate(${x} ${y})">
    <circle r="9" fill="#001623"/>
    <circle cy="-1.5" r="7" fill="#9aa7ac" stroke="#f9e8cb" stroke-width="1.8"/>
    <path d="M-3 -4l6 6m0-6-6 6" stroke="#373642" stroke-width="2.6"/>
  </g>`;
}

export function circuitDefs() {
  return `<defs>
    <linearGradient id="pcb" x2="0.38" y2="1">
      <stop stop-color="#1396a5"/><stop offset="1" stop-color="#045469"/>
    </linearGradient>
    <linearGradient id="metal" x2="0.16" y2="1">
      <stop stop-color="#fff0cb"/><stop offset=".29" stop-color="#d7e3ec"/>
      <stop offset=".35" stop-color="#90a2b5"/><stop offset=".8" stop-color="#c5cbd3"/><stop offset="1" stop-color="#667483"/>
    </linearGradient>
  </defs>`;
}

export function arduino(hasSwitch) {
  const outline = 'M0 7Q0 0 8 0H282l11 13h11v196l-11 13H8q-8 0-8-8Z';
  return `<g class="pcb">
    <path d="${outline}" fill="#062c3c" transform="translate(1 10)" stroke="#09111e" stroke-width="4"/>
    <path d="${outline}" fill="url(#pcb)" stroke="#65c6bb" stroke-width="2.5"/>
    <g fill="none" stroke="#44bfb3" stroke-width="1.5" opacity=".65">
      ${repeat(7, (i) => `<path d="M${64 + i * 12} 10v${38 + i * 4}l38 38v69l-25 25v24"/>`)}
      ${repeat(5, (i) => `<path d="M${219 + i * 12} 201v-${34 + i * 2}l-28 -28V${102 - i * 6}l26 -26V20"/>`)}
      <path d="M10 103h32l20 20h49m-70-15 21 22h30l26 26v58M234 8v25l-19 19h-32l-21 21h-14"/>
    </g>
    ${screw(16, 16)}${screw(15, 205)}${screw(286, 204)}${screw(285, 21)}
    ${header(40, 6, 10)}${header(171, 6, 8)}${header(88, 197, 8)}${header(197, 197, 6)}
    <g fill="#e6f7e8" font-size="12" letter-spacing="1">
      <text x="49" y="36">13 12 11 10 9 8</text>
      <text x="188" y="36">7 6 5 4 3 2 1 0</text>
      <text x="99" y="192">POWER</text><text x="203" y="192">ANALOG IN</text>
    </g>
    <path d="M-9 47H42v56h-51Z" fill="#455060" stroke="#1d2e3d" stroke-width="3"/>
    <rect x="-9" y="42" width="51" height="54" rx="3" fill="url(#metal)"/>
    <path d="M-6 45h45M-6 51v40" stroke="#f4f1e0" stroke-width="3" fill="none"/>
    <path d="M14 56v9m0 7v9" stroke="#495363" stroke-width="6"/>
    <rect x="-6" y="143" width="55" height="40" rx="4" fill="#0f1b29"/>
    <path d="M-5 146H43v9H-5M1 163h40" fill="#444655" stroke="#111323" stroke-width="2"/>
    <rect x="-9" y="143" width="8" height="40" fill="#262537"/>
    ${chip(82, 143, 14)}
    <g fill="#102235" stroke="#7e98a2" stroke-width="2">
      <circle cx="59" cy="133" r="11"/><circle cx="59" cy="162" r="11"/>
    </g>
    <path d="M52 131h14m-7-7v14m-7 22h14m-7-7v14" stroke="#c2d1d1" stroke-width="2"/>
    <rect x="52" y="55" width="32" height="32" rx="3" fill="#141328" transform="rotate(45 68 71)"/>
    <path d="M45 71h-5m28-23v-6m24 29h5M68 94v6" stroke="#c7d3cb" stroke-width="5"/>
    ${repeat(3, (i) => `<g transform="translate(${99 + i * 14} 98)"><rect width="8" height="19" fill="#e7cea7"/><rect y="4" width="8" height="11" fill="#704e3c"/></g>`)}
    <rect x="142" y="100" width="20" height="12" rx="2" fill="#043d4b" />
    <rect x="145" y="102" width="14" height="8" rx="2" fill="#b3f663" class="board-led"/>
    <text x="142" y="128" font-size="13" fill="#d8f3ee">ON</text>
    <text x="103" y="82" font-size="45" font-weight="bold" fill="#edfaf1" letter-spacing="1">UNO</text>
    ${
      hasSwitch
        ? `<rect x="174" y="62" width="100" height="100" rx="12" fill="#113541" stroke="#daf4d5" stroke-width="2"/>
    <rect x="178" y="66" width="92" height="92" rx="10" fill="url(#metal)"/>
    <circle cx="224" cy="112" r="42" fill="#192733"/>
    <circle cx="224" cy="112" r="37" fill="#8b1d25"/>`
        : `<g transform="translate(198 64)">${header(0, 0, 3)}${header(0, 18, 3)}</g>${chip(171, 114, 9)}`
    }
  </g>`;
}

export function wire(path, color) {
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${path}" stroke="#170d1c" stroke-opacity=".48" stroke-width="9" transform="translate(1 3)"/>
    <path d="${path}" stroke="${color}" stroke-width="6"/>
    <path d="${path}" stroke="#fffcde" stroke-opacity=".38" stroke-width="1.4" transform="translate(0 -1.5)"/>
  </g>`;
}

export function backPanel() {
  const wires = [
    ['M144 106C85 6 255 15 351 120S548 190 551 80', '#e24c33'],
    ['M156 105C137 34 278 8 406 178S538 237 523 80', '#eba323'],
    ['M166 105C179 19 296 66 376 220S567 382 579 149', '#213156'],
    ['M199 105C152 69 233 14 270 33S386 106 424 80', '#395ee3'],
    ['M112 270C91 347 247 370 267 307S475 223 438 148', '#f06342'],
    ['M126 270C84 352 279 381 314 277S452 245 465 148', '#4465bd'],
    ['M179 270C217 365 366 369 410 287S570 302 528 259', '#2d2337'],
    ['M212 270C286 368 410 331 385 278S475 168 479 148', '#eec643'],
    ['M228 270C342 318 317 186 367 156S498 121 494 148', '#1cae92'],
    ['M541 259C596 235 706 236 657 155S576 127 567 80', '#e7462d'],
    ['M553 259C591 268 691 231 649 176S605 123 595 80', '#20223d'],
  ];
  return `<svg viewBox="0 0 740 400" aria-hidden="true" class="wiring">
    ${circuitDefs()}
    <defs>
      <pattern id="holes" width="14" height="11" patternUnits="userSpaceOnUse">
        <rect x="2" y="2" width="5" height="5" rx="1" fill="#56525a"/>
      </pattern>
    </defs>
    <rect x="27" y="28" width="686" height="344" rx="8" fill="#6b402c" stroke="#915d38" stroke-width="6"/>
    <path d="M27 368V28H712l-16 18H45v306Z" fill="#321a21" opacity=".6"/>
    <g transform="translate(38 93) scale(.86)">${arduino(false)}</g>
    <rect x="374" y="61" width="278" height="132" rx="6" fill="#88807d"/>
    <rect x="374" y="55" width="278" height="130" rx="6" fill="#eee5cf"/>
    <rect x="387" y="66" width="252" height="108" fill="url(#holes)"/>
    <path d="M381 119H645" stroke="#b2aba1" stroke-width="9"/>
    <path d="M389 64H639" stroke="#cb4531" stroke-width="3"/>
    <path d="M389 177H639" stroke="#406589" stroke-width="3"/>
    <rect x="485" y="237" width="110" height="100" rx="6" fill="#202b3a" stroke="#0e1324" stroke-width="4"/>
    ${screw(497, 249)}${screw(583, 325)}
    <circle cx="539" cy="292" r="26" fill="#0c1224" stroke="#59616a" stroke-width="5"/>
    ${wires.map((w) => wire(...w)).join('')}
    ${screw(15, 15)}${screw(725, 15)}${screw(15, 385)}${screw(725, 385)}
  </svg>`;
}
