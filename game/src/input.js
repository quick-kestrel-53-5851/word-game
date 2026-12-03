// Keyboard and mouse controls. Arrow keys / A,D move the basket,
// mouse position steers it, Enter scores the tray, Backspace tosses
// the last letter, C clears, and Enter / Space starts or restarts.
import { COLUMNS, moveCatcher, setCatcher, submitTray, tossLast, clearTray, startGame } from './state.js';

export function bindInput(game, canvas, onHud) {
  const keys = new Set();
  const keyOf = (e) => e.key;

  window.addEventListener('keydown', (e) => {
    const k = keyOf(e);
    if (['ArrowLeft', 'ArrowRight', ' '].includes(k)) e.preventDefault();
    if (k === 'Enter' || k === ' ') {
      if (game.phase === 'menu' || game.phase === 'over') startGame(game);
      else submitTray(game);
      onHud();
      return;
    }
    if (game.phase !== 'playing') return;
    if (k === 'Backspace') { tossLast(game); onHud(); }
    else if (k === 'c' || k === 'C') { clearTray(game); onHud(); }
    else keys.add(k);
  });
  window.addEventListener('keyup', (e) => keys.delete(keyOf(e)));

  // Pointer x maps to a basket column: the 740px playfield has 20px
  // margins on each side, split into COLUMNS equal lanes.
  const FIELD_WIDTH = 740;
  const FIELD_MARGIN = 20;
  const columnFromClientX = (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * FIELD_WIDTH;
    return Math.max(0, Math.min(COLUMNS, (x - FIELD_MARGIN) / ((FIELD_WIDTH - 2 * FIELD_MARGIN) / COLUMNS)));
  };

  canvas.addEventListener('pointermove', (e) => {
    if (game.phase !== 'playing') return;
    setCatcher(game, columnFromClientX(e));
  });
  canvas.addEventListener('pointerdown', (e) => {
    if (game.phase === 'menu' || game.phase === 'over') { startGame(game); onHud(); return; }
    setCatcher(game, columnFromClientX(e));
  });

  // Held keys steer the basket every frame; main.js calls this from the loop.
  return function heldDirection() {
    let dir = 0;
    if (keys.has('ArrowLeft') || keys.has('a') || keys.has('A')) dir -= 1;
    if (keys.has('ArrowRight') || keys.has('d') || keys.has('D')) dir += 1;
    return dir;
  };
}

export { moveCatcher };
