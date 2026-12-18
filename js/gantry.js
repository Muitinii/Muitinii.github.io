import { Chess, SQUARES } from '../assets/vendor/chess.js';

const names = { p: 'pawn', r: 'rook', n: 'knight', b: 'bishop', q: 'queen', k: 'king' };
const sides = { w: 'Gold', b: 'Silver' };
const shapes = {
  p: 'M9 5h6v2h2v5h-2v2h-1v2h3v3H7v-3h3v-2H9v-2H7V7h2Z',
  r: 'M5 3h3v3h3V3h2v3h3V3h3v7h-2v2h-1v5h2v2H6v-2h2v-5H7v-2H5Z M8 10h8',
  n: 'M8 3l4 2h4v2h2v3h1v9H6v-3h3v-2h2v-3H9v2H5v-2H4V9h2V7h2Z M9 8h2 M14 5v3h2v4',
  b: 'M11 2h2v2h2v2h2v3h1v3h-2v2h-2v2h3v3H7v-3h3v-2H8v-2H6V9h1V6h2V4h2Z M15 6l-4 5 M9 14h6',
  q: 'M5 3v3H3v3h2v5h2v3h1v2h8v-2h1v-3h2V9h2V6h-2V3l-4 7-3-8-3 8Z M7 14h10',
  k: 'M12 1v7 M9 4h6 M12 10l-2-3H6v2H4v4h2v2h2v4h8v-4h2v-2h2V9h-2V7h-4Z M8 15h8',
};

function sprite(piece) {
  if (!piece) return '';
  return `<svg class="piece ${piece.color}" data-token="${piece.color}${piece.type}" viewBox="0 0 24 24" aria-hidden="true">
    <path d="${shapes[piece.type]}"/>
    <path d="M6 18h12v2h2v2H4v-2h2Z"/>
  </svg>`;
}

function position(square) {
  const index = SQUARES.indexOf(square);
  return [index % 8, Math.floor(index / 8)];
}

export function playChess(panel) {
  const game = new Chess();
  panel.innerHTML = `
    <h2>Gantry simulator</h2>
    <p>Move Gold by hand. Enter Silver’s move for the gantry.</p>
    <div class="machine">
      <div class="readout"><span role="status"></span><span class="route"></span></div>
      <div class="gantry">
        <div class="bed">
          <div class="board" role="group" aria-label="Chessboard"></div>
          <div class="bridge" aria-hidden="true"><div class="head"></div></div>
        </div>
      </div>
      <div class="promotion" hidden></div>
      <div class="game-controls">
        <form class="move-input">
          <input aria-label="Move coordinates, for example e2 e4" placeholder="e2 e4" maxlength="8" autocomplete="off" autocapitalize="off" spellcheck="false" required>
          <button type="submit">Move</button>
        </form>
        <button type="button" class="undo">Undo</button>
        <button type="button" class="restart">New game</button>
      </div>
    </div>`;
  const board = panel.querySelector('.board');
  const bridge = panel.querySelector('.bridge');
  const head = panel.querySelector('.head');
  const form = panel.querySelector('.move-input');
  const input = form.querySelector('input');
  const message = panel.querySelector('[role=status]');
  const route = panel.querySelector('.route');
  const promotion = panel.querySelector('.promotion');
  const undo = panel.querySelector('.undo');
  const squares = new Map();
  let selected;
  let options = [];
  let busy = false;
  let serial = 0;
  const home = [0, -0.92];
  let location = home;
  const history = [];

  for (const square of SQUARES) {
    const [x, y] = position(square);
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.dataset.square = square;
    cell.className = (x + y) % 2 ? 'dark' : 'light';
    cell.tabIndex = square === 'e2' ? 0 : -1;
    if (x === 0) cell.dataset.rank = square[1];
    if (y === 7) cell.dataset.file = square[0];
    cell.addEventListener('click', () => select(square));
    cell.addEventListener('focus', () => {
      board.querySelector('[tabindex="0"]').tabIndex = -1;
      cell.tabIndex = 0;
    });
    board.append(cell);
    squares.set(square, cell);
  }

  function paint() {
    const side = sides[game.turn()];
    const previous = history.at(-1);
    input.placeholder = game.turn() === 'w' ? 'e2 e4' : 'e7 e5';
    form.querySelector('button').disabled = game.isGameOver();
    undo.disabled = !previous;
    const check = game.inCheck();
    if (game.isCheckmate()) message.textContent = `${sides[previous.color]} wins!`;
    else if (game.isDraw()) message.textContent = game.isStalemate() ? 'Stalemate' : 'Draw';
    else message.textContent = check ? `${side} in check` : `${side} to move`;
    route.textContent = selected || (previous ? previous.from + ' → ' + previous.to : '');
    for (const [square, cell] of squares) {
      const piece = game.get(square);
      const valid = options.some((move) => move.to === square);
      const token = piece ? piece.color + piece.type : '';
      if ((cell.firstElementChild?.dataset.token || '') !== token) cell.innerHTML = sprite(piece);
      cell.classList.toggle('selected', selected === square);
      cell.classList.toggle('target', valid);
      cell.classList.toggle('last', previous?.from === square || previous?.to === square);
      cell.classList.toggle('check', check && piece?.type === 'k' && piece.color === game.turn());
      cell.setAttribute(
        'aria-label',
        [square, piece && sides[piece.color] + ' ' + names[piece.type], valid && 'legal move']
          .filter(Boolean)
          .join(', ')
      );
      cell.setAttribute('aria-pressed', selected === square);
    }
  }

  function select(square) {
    if (busy || game.isGameOver()) return;
    promotion.hidden = true;
    const choices = options.filter((move) => move.to === square);
    if (choices.length > 1) {
      promotion.replaceChildren();
      for (const move of choices) {
        const button = document.createElement('button');
        button.textContent = names[move.promotion];
        button.onclick = () => {
          squares.get(square).focus({ preventScroll: true });
          play(move);
        };
        promotion.append(button);
      }
      message.textContent = 'Promote to…';
      promotion.hidden = false;
      promotion.firstChild.focus({ preventScroll: true });
      return;
    }
    if (choices.length) return play(choices[0]);
    selected = selected !== square && game.get(square)?.color === game.turn() ? square : null;
    options = selected ? game.moves({ square, verbose: true }) : [];
    paint();
  }

  function axes([x, y]) {
    return [`translateX(${x * 100}%)`, `translateY(${y * 100}%)`];
  }

  async function travel(destination) {
    const duration = quiet
      ? 0
      : 100 + Math.hypot(destination[0] - location[0], destination[1] - location[1]) * 45;
    const from = axes(location);
    const to = axes(destination);
    location = destination;
    const motions = [head, bridge].map((part, i) => {
      part.style.transform = to[i];
      if (!duration || from[i] === to[i]) return;
      return part
        .animate([{ transform: from[i] }, { transform: to[i] }], {
          duration,
          easing: 'cubic-bezier(.4,0,.25,1)',
        })
        .finished.catch(() => {});
    });
    await Promise.all(motions);
  }

  async function transfer(from, target, run) {
    await travel(position(from));
    if (run !== serial) return;
    head.replaceChildren(...squares.get(from).children);
    await travel(target);
    if (run !== serial) return;
    const cell = squares.get(SQUARES[target[1] * 8 + target[0]]);
    if (target[0] >= 0 && target[0] < 8 && cell) cell.replaceChildren(...head.children);
    else head.replaceChildren();
  }

  async function moveSilver(action, run) {
    const [x, y] = position(action.to);
    if (action.captured) {
      message.textContent = 'Clearing capture';
      const captured = action.isEnPassant() ? action.to[0] + action.from[1] : action.to;
      await transfer(captured, [x < 4 ? -0.93 : 7.93, position(captured)[1]], run);
      if (run !== serial) return;
    }
    message.textContent = 'Gantry moving';
    await transfer(action.from, [x, y], run);
    if (run !== serial) return;
    if (action.isKingsideCastle() || action.isQueensideCastle()) {
      const short = action.isKingsideCastle();
      await transfer((short ? 'h' : 'a') + action.from[1], [short ? 5 : 3, y], run);
      if (run !== serial) return;
    }
    await travel(home);
  }

  async function play(move) {
    const action = game.move(move);
    const run = ++serial;
    history.push(action);
    selected = null;
    options = [];
    input.value = '';
    promotion.hidden = true;
    if (action.color === 'b' && !quiet) {
      busy = true;
      undo.disabled = false;
      input.readOnly = true;
      form.querySelector('button').disabled = true;
      board.setAttribute('aria-busy', 'true');
      for (const cell of squares.values())
        cell.classList.remove('selected', 'target', 'last', 'check');
      route.textContent = action.from + ' → ' + action.to;
      await moveSilver(action, run);
      if (run !== serial) return;
      input.readOnly = false;
    }
    paint();
    busy = false;
    board.removeAttribute('aria-busy');
  }

  function reset(takeBack = false) {
    serial++;
    busy = false;
    for (const part of [bridge, head])
      for (const animation of part.getAnimations()) animation.cancel();
    if (takeBack) {
      game.undo();
      history.pop();
    } else {
      game.reset();
      history.length = 0;
    }
    options = [];
    selected = null;
    input.readOnly = false;
    input.value = '';
    head.replaceChildren();
    location = home;
    [head.style.transform, bridge.style.transform] = axes(home);
    board.removeAttribute('aria-busy');
    promotion.hidden = true;
    paint();
  }

  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && selected) {
      event.preventDefault();
      squares.get(selected).focus({ preventScroll: true });
      select(selected);
      return;
    }
    const square = event.target.dataset.square;
    if (!square) return;
    const [x, y] = position(square);
    const shifts = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const delta = shifts[event.key];
    if (!delta) return;
    event.preventDefault();
    const to = SQUARES[((y + delta[1] + 8) % 8) * 8 + ((x + delta[0] + 8) % 8)];
    squares.get(to).focus({ preventScroll: true });
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (busy || game.isGameOver()) return;
    const coordinates = input.value.toLowerCase().replace(/[\s-]/g, '');
    const from = coordinates.slice(0, 2);
    const to = coordinates.slice(2);
    const legal =
      coordinates.length === 4 && SQUARES.includes(from)
        ? game.moves({ square: from, verbose: true })
        : [];
    if (!legal.some((move) => move.to === to)) {
      message.textContent = 'Invalid move';
      input.select();
      return;
    }
    selected = from;
    options = legal;
    select(to);
  });
  undo.addEventListener('click', () => reset(true));
  panel.querySelector('.restart').addEventListener('click', () => reset());
  reset();
}
