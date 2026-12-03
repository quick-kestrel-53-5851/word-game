// Game state: the basket, the falling letters, the tray, hearts, timer,
// combo and the hidden bonus word. Pure logic over a seeded RNG — no clock
// reads and no Math.random here, so a seed replays the same rain.
import { makeRng, drawLetter, pickFrom } from './rng.js';
import { isWord, wordPoints, BONUS_WORDS } from './words.js';

export const COLUMNS = 7;
export const TRAY_MAX = 8;
export const GAME_SECONDS = 90;
export const START_HEARTS = 3;
export const BONUS_POINTS = 150;

export function createGame(seed) {
  const rng = makeRng(seed);
  const game = {
    seed,
    rng,
    phase: 'menu', // menu | playing | over
    score: 0,
    hearts: START_HEARTS,
    timeLeft: GAME_SECONDS,
    level: 1,
    combo: 1,
    wordsScored: 0,
    tray: [], // letters, or '✕' for a stone tile
    falling: [], // {col, y, letter, stone, speed}
    catcherCol: 3, // basket centre in column units (float)
    spawnIn: 0.4,
    elapsed: 0,
    bonusWord: pickFrom(rng, BONUS_WORDS),
    bonusRevealed: 1,
    log: [], // {word, points} newest first
    bestWord: null,
    message: 'Catch letters, then press ENTER to score a word!',
    messageBad: false,
    overReason: '',
  };
  seedRain(game, 5);
  return game;
}

// Pre-fill a few letters mid-fall so the board never opens empty.
export function seedRain(game, count) {
  for (let i = 0; i < count; i++) {
    game.falling.push(spawnLetter(game, game.rng() * 420));
  }
}

function spawnLetter(game, y) {
  const stone = game.rng() < 0.12;
  return {
    col: Math.floor(game.rng() * COLUMNS),
    y: y === undefined ? -30 : y,
    letter: stone ? '✕' : drawLetter(game.rng),
    stone,
    speed: 55 + game.level * 14 + game.rng() * 30,
  };
}

export function startGame(game) {
  const fresh = createGame(game.seed);
  Object.assign(game, fresh, { phase: 'playing' });
}

export function moveCatcher(game, dir, dt) {
  game.catcherCol += dir * 5.4 * dt;
  clampCatcher(game);
}

export function setCatcher(game, col) {
  game.catcherCol = col;
  clampCatcher(game);
}

function clampCatcher(game) {
  const half = 0.75;
  game.catcherCol = Math.max(half, Math.min(COLUMNS - half, game.catcherCol));
}

export function tick(game, dt) {
  if (game.phase !== 'playing') return;
  game.elapsed += dt;
  game.timeLeft = Math.max(0, GAME_SECONDS - game.elapsed);
  if (game.timeLeft <= 0) {
    endGame(game, "Time's up!");
    return;
  }
  game.spawnIn -= dt;
  const interval = Math.max(0.35, 0.95 - game.level * 0.09);
  if (game.spawnIn <= 0) {
    game.falling.push(spawnLetter(game));
    game.spawnIn = interval;
  }
  const floor = 560;
  const kept = [];
  for (const tile of game.falling) {
    tile.y += tile.speed * dt;
    if (tile.y >= floor) {
      if (Math.abs(tile.col + 0.5 - game.catcherCol) < 0.85) catchTile(game, tile);
      // a missed letter simply splashes away — no penalty
    } else kept.push(tile);
  }
  game.falling = kept;
}

function catchTile(game, tile) {
  if (game.tray.length >= TRAY_MAX) {
    game.message = 'Tray is full — score it or toss a letter!';
    game.messageBad = true;
    return;
  }
  game.tray.push(tile.letter);
  if (tile.stone) {
    game.message = 'A stone tile! Toss it with BACKSPACE.';
    game.messageBad = true;
  } else {
    game.message = `Caught “${tile.letter}”.`;
    game.messageBad = false;
  }
}

export function tossLast(game) {
  const removed = game.tray.pop();
  if (removed !== undefined) {
    game.message = removed === '✕' ? 'Stone tossed. Good riddance!' : `Tossed “${removed}”.`;
    game.messageBad = false;
  }
}

export function tossAt(game, index) {
  if (index < 0 || index >= game.tray.length) return;
  const removed = game.tray.splice(index, 1)[0];
  game.message = removed === '✕' ? 'Stone tossed. Good riddance!' : `Tossed “${removed}”.`;
  game.messageBad = false;
}

export function clearTray(game) {
  if (game.tray.length > 0) {
    game.tray = [];
    game.message = 'Tray cleared.';
    game.messageBad = false;
  }
}

export function submitTray(game) {
  if (game.phase !== 'playing') return;
  const word = game.tray.join('');
  if (game.tray.includes('✕') || game.tray.length < 3) {
    game.message = game.tray.includes('✕')
      ? 'Stones are not letters — toss them first!'
      : 'Too short! Words need at least 3 letters.';
    game.messageBad = true;
    return;
  }
  if (!isWord(word)) {
    game.hearts -= 1;
    game.combo = 1;
    game.tray = [];
    if (game.hearts <= 0) {
      endGame(game, `“${word}” is not a word — last heart lost!`);
      return;
    }
    game.message = `“${word}” is not a word — lost a heart!`;
    game.messageBad = true;
    return;
  }
  let points = wordPoints(word, game.combo);
  let bonus = false;
  if (word === game.bonusWord) {
    points += BONUS_POINTS;
    bonus = true;
  }
  game.score += points;
  game.wordsScored += 1;
  game.combo = Math.min(5, game.combo + 1);
  game.log.unshift({ word, points });
  game.log = game.log.slice(0, 6);
  if (!game.bestWord || points > game.bestWord.points) game.bestWord = { word, points };
  game.tray = [];
  const nextLevel = 1 + Math.floor(game.wordsScored / 3);
  if (nextLevel > game.level) {
    game.level = nextLevel;
    game.bonusWord = pickFrom(game.rng, BONUS_WORDS);
    game.bonusRevealed = 1;
    game.message = `“${word}” +${points}! LEVEL ${game.level} — the rain falls faster!`;
  } else {
    game.message = bonus
      ? `“${word}” +${points} — BONUS WORD! +${BONUS_POINTS}!`
      : `“${word}” +${points}! Combo is now ×${game.combo}.`;
  }
  game.messageBad = false;
}

// The bonus word shows as blanks with one letter peeking out, growing
// clearer each time the player scores any word.
export function bonusBlanks(game) {
  const shown = Math.min(game.bonusWord.length, game.bonusRevealed + Math.floor(game.wordsScored / 2));
  return [...game.bonusWord].map((ch, i) => (i < shown ? ch : '_')).join(' ');
}

function endGame(game, reason) {
  game.phase = 'over';
  game.overReason = reason;
}
