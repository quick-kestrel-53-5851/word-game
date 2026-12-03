// Letterfall boot: wires the canvas, the HUD, the input and the loop.
// With ?shot=… the page freezes in a preset state for screenshots;
// otherwise it plays live with a fixed seed for the falling letters.
import { createGame, tick, moveCatcher, submitTray, tossAt, clearTray, startGame, bonusBlanks, TRAY_MAX } from './state.js';
import { drawBoard } from './render.js';
import { bindInput } from './input.js';
import { shotFromUrl } from './shots.js';

const DEFAULT_SEED = 20261203;
const $ = (id) => document.getElementById(id);
const canvas = $('board');
const ctx = canvas.getContext('2d');

const shot = shotFromUrl();
let game = shot ? shot.game : createGame(DEFAULT_SEED);

function syncHud() {
  $('score').textContent = String(game.score);
  $('time').textContent = String(Math.ceil(game.timeLeft));
  $('level').textContent = String(game.level);
  $('hearts').textContent = '♥'.repeat(Math.max(0, game.hearts)) + '♡'.repeat(Math.max(0, 3 - game.hearts));
  $('combo').textContent = `×${game.combo}`;
  $('bonusBlanks').textContent = bonusBlanks(game);
  const msg = $('message');
  msg.textContent = game.message;
  msg.classList.toggle('bad', game.messageBad);
  const tray = $('tray');
  tray.innerHTML = '';
  for (let i = 0; i < TRAY_MAX; i++) {
    const tile = document.createElement('div');
    if (i < game.tray.length) {
      const letter = game.tray[i];
      tile.className = 'tile' + (letter === '✕' ? ' stone' : '');
      tile.textContent = letter;
      tile.title = 'Click to toss this letter';
      tile.addEventListener('click', () => { tossAt(game, i); syncHud(); });
    } else {
      tile.className = 'tile empty';
      tile.textContent = '';
    }
    tray.appendChild(tile);
  }
  const log = $('log');
  log.innerHTML = '';
  if (game.log.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'No words yet — catch some letters!';
    log.appendChild(li);
  } else {
    for (const entry of game.log) {
      const li = document.createElement('li');
      const b = document.createElement('b');
      b.textContent = entry.word;
      li.appendChild(b);
      li.appendChild(document.createTextNode(` — +${entry.points} points`));
      log.appendChild(li);
    }
  }
  $('menuOverlay').hidden = game.phase !== 'menu';
  const over = $('overOverlay');
  over.hidden = game.phase !== 'over';
  if (game.phase === 'over') {
    $('overTitle').textContent = game.timeLeft <= 0 ? "TIME'S UP!" : 'OUT OF HEARTS!';
    $('finalScore').textContent = String(game.score);
    const best = game.bestWord ? `Best word: ${game.bestWord.word} (+${game.bestWord.points}). ` : '';
    $('finalDetail').textContent = `${game.overReason} ${best}You scored ${game.wordsScored} word${game.wordsScored === 1 ? '' : 's'} and reached level ${game.level}.`;
  }
  $('status').textContent = `Score ${game.score}, ${game.hearts} hearts, ${Math.ceil(game.timeLeft)} seconds left. ${game.message}`;
}

$('startBtn').addEventListener('click', () => { startGame(game); syncHud(); });
$('againBtn').addEventListener('click', () => { startGame(game); syncHud(); });
$('submitBtn').addEventListener('click', () => { submitTray(game); syncHud(); });
$('clearBtn').addEventListener('click', () => { clearTray(game); syncHud(); });

const heldDirection = bindInput(game, canvas, syncHud);

syncHud();
drawBoard(ctx, game);

if (!shot) {
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const dir = heldDirection();
    if (dir !== 0 && game.phase === 'playing') moveCatcher(game, dir, dt);
    const before = game.phase;
    tick(game, dt);
    drawBoard(ctx, game);
    if (game.phase !== before || game.phase === 'playing') syncHud();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
