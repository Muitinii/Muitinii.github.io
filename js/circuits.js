export function uno(button = false) {
  return `<g stroke="#151426" stroke-width="4">
    <rect width="80" height="132" fill="#207886"/>
    <path d="M3 129V3H77" fill="none" stroke="#4cb7b5" stroke-width="3"/>
    <path d="M10 12V120M70 12V120" stroke-width="7" stroke-dasharray="5 5"/>
    <rect x="27" y="-5" width="26" height="15" fill="#cdc9cd"/>
    <text x="40" y="39" text-anchor="middle" font-size="27" fill="#f9f3da" stroke="none">UNO</text>
    ${
      button
        ? '<rect x="14" y="50" width="52" height="52" fill="#aaa2b4"/>'
        : '<rect x="28" y="50" width="24" height="52" fill="#342f49"/><path d="M24 54v48m32-48v48" stroke="#ddd0b2" stroke-dasharray="4 4"/>'
    }
    <path d="M22 116h16" stroke-width="7"/>
    <rect class="board-led" x="50" y="112" width="8" height="8" stroke="none" fill="#79edb8"/>
  </g>`;
}

export function backPanel() {
  return `<svg viewBox="0 0 352 184" class="wiring" role="img" aria-label="Wiring between the Arduino Uno, display and two joysticks">
    <rect x="9" y="9" width="334" height="166" fill="#925535" stroke="#5d392c" stroke-width="4"/>
    <g transform="translate(36 26)">${uno()}</g>
    <g fill="#28273c" stroke="#141224" stroke-width="4">
      <rect x="218" y="26" width="96" height="52"/>
      <rect x="210" y="110" width="48" height="44"/>
      <rect x="274" y="110" width="48" height="44"/>
    </g>
    <path d="M238 49h56M224 132h20M288 132h20" stroke-width="10" stroke="#100f21"/>
    <g stroke-width="6" fill="none">
      <path d="M106 49H222" stroke="#ffaf43"/>
      <path d="M106 69h72v63h36" stroke="#67ebce"/>
      <path d="M106 89h52v8h140v17" stroke="#ff7660"/>
    </g>
  </svg>`;
}
