const assets = 'assets/projects/gantry/';
const version = new URL(import.meta.url).search;

function photo(file, width, height, alt) {
  return `<button type="button" class="report-photo" aria-haspopup="dialog" aria-label="Enlarge image of ${alt}">
    <img src="${assets}${file}${version}" width="${width}" height="${height}"
      loading="lazy" decoding="async" fetchpriority="low" alt="${alt}">
  </button>`;
}

function mechanicalAssembly() {
  return `<section class="project-section">
    <h2>Mechanical assembly</h2>
    <p>For our first-year mechatronics project at Waterloo, the four of us built a robot so someone could play on a real chessboard without having to reach across it. The player uses a VEX IQ controller to pick a piece and tell the gantry where to put it.</p>
    <p>Two motors move the carriage across the board. A third raises and lowers the claw, and a fourth opens and closes the jaws. Getting the claw to land in the middle of a square took three versions of the drive system.</p>
    <div class="drive-designs">
      <figure>
        <h3>First design</h3>
        ${photo('single-track.jpg', 310, 413, 'the first gantry with a track on one side of each axis')}
        <figcaption>
          We used a single track on each axis to pull a guide rod from one end. The nuts sliding along the frame created enough friction for the other end to lag behind. The rod would twist and jam.
        </figcaption>
      </figure>
      <figure>
        <h3>Second design</h3>
        ${photo('paired-tracks.jpg', 359, 478, 'the second gantry with tracks on opposite sides of the board')}
        <figcaption>
          We linked two tracks with a threaded shaft so both ends moved together. That fixed the jamming, but slack in the tracks meant the claw could miss the same square on its way back.
        </figcaption>
      </figure>
      <figure>
        <h3>Final design</h3>
        ${photo('rack-and-pinion.jpg', 422, 563, 'the final gantry with fixed racks and motors riding on the carriage')}
        <figcaption>
          For our rack and pinion system, we fixed the racks to the frame and let the motors travel with the claw. Pinions drove both ends of each rod, with a bit of room on one end to shift under load. By this point, we’d also switched to a smaller chessboard.
        </figcaption>
      </figure>
    </div>
    <div class="build-pairs">
      <figure>
        <div class="frame-photos">
          ${photo('frame.jpg', 313, 417, 'the bare aluminum frame with printed corner joints')}
          ${photo('rod-holders.jpg', 302, 227, 'five versions of the printed rod holder laid out side by side')}
        </div>
        <figcaption>
          <h3>Frame and rod holders</h3>
          I helped cut the aluminum extrusion into 100 mm posts and fit the screwless corner joints. We tried different rod holders, adding bearings to reduce friction and gussets to stiffen the parts.
        </figcaption>
      </figure>
      <figure>
        <div class="claw-photos">
          ${photo('silicone.jpg', 311, 396, 'an early silicone finger bending around a gold chess piece')}
          ${photo('gripper.jpg', 299, 398, 'the reinforced fingers and vertical rack on the gripper')}
        </div>
        <figcaption>
          <h3>Gripping a piece</h3>
          I worked on the rack and pinion that raises and lowers the claw. Our cast silicone fingers could wrap around a piece, but they twisted away as we lifted it. A rigid backing kept them aligned.
        </figcaption>
      </figure>
    </div>
  </section>`;
}

function software() {
  return `<section class="project-section">
    <div class="software-heading">
      <h2>Software implementation</h2>
      <button type="button" class="view-code" aria-haspopup="dialog" aria-controls="appendix">
        ${icon('file')} View full VEX program
      </button>
    </div>
    <div class="control-loop">
      <div>
        <p>I wrote the controller input, X and Y positioning, chess clock and display functions in C++, and worked with a teammate on the main loop.</p>
        <h3>Finding the origin</h3>
        <p>At startup, <code>homingSequence()</code> drives each horizontal axis back to its stop. When the motor draws over 400 mA for a full second, the program sets that encoder to zero. A distance sensor sets the claw’s starting height to 100 mm.</p>
        <h3>Entering a move</h3>
        <p>White moves by hand and taps a bumper. The LED turns red for Black. The left stick selects the starting square and the right sets the destination relative to it. I made <code>getInput()</code> count one step when the stick returns to centre so holding it won’t skip squares.</p>
        <p>Black presses EUp to mark a capture and FUp to confirm. The controller keeps both squares on the board and rejects a move back to the same square. The players check the chess rules themselves. The browser demo above checks them for you.</p>
      </div>
      <figure>
        ${photo('control-flow.png', 928, 991, 'the program flow from calibration through turn selection, movement and game over')}
        <figcaption>Our original plan for the game loop.</figcaption>
      </figure>
    </div>
    <div class="move-code">
      <div>
        <h3>From d7 to d5</h3>
        <p>We measured eight motor angles for the ranks and eight for the files. Those 16 values cover all 64 squares. Moving a pawn from d7 to d5 changes X from 582° to 732°. Y stays at 670° because the pawn stays on file d.</p>
        <pre><code>const int chessNum[] = {
  1050, 968, 895, 810, 732, 658, 582, 500
};
const int chessLetter[] = {
  920, 837, 750, 670, 585, 503, 420, 338
};
int startSquare[] = {
  chessNum[input.startX],
  chessLetter[input.startY]
};</code></pre>
        <p><code>moveXY()</code> runs X first, then Y. My code checks the encoder every 20 ms and brakes when the error drops below 2°. Each axis also stops after 15 seconds or if someone presses the Brain’s left button.</p>
      </div>
      <div>
        <h3>Making a capture</h3>
        <p>Say that pawn now takes a piece on e4. The claw needs somewhere to put the captured piece before it can pick up the pawn. That’s why <code>robotMove()</code> starts with the destination on a capture.</p>
        <pre><code>if (capture)
  captureSequence(endSquare, numCaptures, firstX);

moveXY(startSquare);
grab();
moveXY(endSquare);
release();
moveXY(stationaryPos);</code></pre>
        <p>When the motor current reaches 300 mA, <code>closeClaw()</code> drops the motor speed setting from 10% to 2%. That keeps a little pressure on the piece while <code>grab()</code> lifts it.</p>
        <p>At first, every captured piece went to the same spot and they pushed each other over. We shifted the drop point by 80° of motor rotation after each capture so the pieces sit in a row.</p>
      </div>
    </div>
    <h3>Pausing the chess clock</h3>
    <p>In our first games, Black lost time while the robot moved. My <code>updateTime()</code> function subtracts the time since its last check from the active clock. Resetting <code>previousTime</code> as soon as the gantry parks skips that interval entirely. Now both players get their full 1, 3, 5 or 10 minutes.</p>
  </section>`;
}

function testing() {
  return `<section class="project-section test-results">
    <figure>
      ${photo('wiring.jpg', 542, 408, 'the wired gantry above the board with the VEX Brain beside it')}
      <figcaption>I helped route the cables over a printed corner support to keep them clear of the pieces.</figcaption>
    </figure>
    <div>
      <h2>Testing on the board</h2>
      <p>We tested every square and picked up each type of piece. In our games and longer move sequences, each robot move took under 30 seconds.</p>
      <p>The claw still landed off-centre occasionally. We saw drift with a low or freshly charged battery, and sometimes the mechanism would bind. We had to recalibrate several times. One improvement we proposed was to send the gantry back to its stops between games to reset its position.</p>
    </div>
  </section>`;
}

function appendix() {
  return `<dialog id="appendix" aria-labelledby="appendix-title">
    <div class="code-tools">
      <h2 id="appendix-title">Appendix A · C++</h2>
      <button type="button" aria-label="Close appendix" autofocus>${icon('close')}</button>
      <select aria-label="Jump to function" disabled>
        <option disabled selected>Jump to function</option>
        <option value="0">Top of file</option>
      </select>
      <a href="${assets}appendix-a.cpp${version}" download="main.cpp">${icon('download')} main.cpp</a>
    </div>
    <pre tabindex="0" aria-label="Full VEX IQ source code"><code></code></pre>
  </dialog>`;
}

function enableAppendix(report) {
  const dialog = report.querySelector('#appendix');
  const code = dialog.querySelector('code');
  const jump = dialog.querySelector('select');
  const file = dialog.querySelector('a');
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  jump.addEventListener('change', () => {
    code.children[jump.value].scrollIntoView({ block: 'start' });
  });
  report.querySelector('.view-code').addEventListener('click', async () => {
    dialog.showModal();
    if (code.children.length || code.hasAttribute('aria-busy')) return;
    code.setAttribute('aria-busy', 'true');
    code.textContent = 'Opening main.cpp…';
    try {
      const response = await fetch(file.href);
      if (!response.ok) throw new Error('Appendix unavailable');
      const source = await response.text();
      const blocks = source.split(/(?=^(?:bool|void|int|Input) \w+\()/m);
      code.textContent = '';
      blocks.forEach((block, index) => {
        const span = document.createElement('span');
        span.textContent = block;
        code.append(span);
        if (index) jump.add(new Option(block.split('(')[0].split(' ')[1] + '()', index));
      });
      jump.disabled = false;
    } catch {
      code.textContent = 'Couldn’t open the code. Try again or download main.cpp above.';
    } finally {
      code.removeAttribute('aria-busy');
    }
  });
}

export function mountReport(report) {
  report.innerHTML = mechanicalAssembly() + software() + testing() + appendix();
  enableAppendix(report);
}
