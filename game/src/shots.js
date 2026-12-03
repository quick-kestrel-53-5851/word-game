// Screenshot presets: ?shot=start|play|end&seed=N freezes the game in a
// readable, deterministic state so the cover shows the rules and a game
// in progress, the second shot shows scoring mid-round, and the third
// shows the end of a round. Same seed, same picture, every time.
import { createGame } from './state.js';

function placeTiles(game, rows) {
  game.falling = rows.map(([col, y, letter, stone]) => ({
    col, y, letter, stone: !!stone, speed: 80,
  }));
}

export function shotState(name, seed) {
  const game = createGame(seed);
  if (name === 'start') {
    game.phase = 'menu';
    placeTiles(game, [
      [0, 60, 'L', false], [1, 140, 'E', false], [2, 40, 'T', false],
      [3, 200, 'T', false], [4, 90, 'E', false], [5, 170, 'R', false],
      [6, 70, '✕', true], [2, 300, 'A', false], [4, 330, 'I', false],
      [1, 380, 'N', false],
    ]);
    game.message = 'Catch letters, then press ENTER to score a word!';
    return game;
  }
  if (name === 'play') {
    game.phase = 'playing';
    game.score = 240;
    game.level = 2;
    game.combo = 3;
    game.hearts = 3;
    game.timeLeft = 47;
    game.elapsed = 43;
    game.wordsScored = 4;
    game.tray = ['C', 'L', 'O', 'U', 'D'];
    game.log = [
      { word: 'RAIN', points: 160 },
      { word: 'SUN', points: 90 },
      { word: 'LEAF', points: 160 },
    ];
    game.bestWord = { word: 'RAIN', points: 160 };
    game.bonusWord = 'STORM';
    game.bonusRevealed = 2;
    game.message = '“RAIN” +160! Combo is now ×3.';
    game.messageBad = false;
    game.catcherCol = 3.5;
    placeTiles(game, [
      [0, 80, 'S', false], [1, 180, 'T', false], [2, 50, 'O', false],
      [3, 240, 'R', false], [4, 120, 'M', false], [5, 300, '✕', true],
      [6, 90, 'A', false], [1, 330, 'G', false], [5, 60, 'E', false],
    ]);
    return game;
  }
  if (name === 'end') {
    game.phase = 'over';
    game.score = 480;
    game.level = 3;
    game.combo = 1;
    game.hearts = 0;
    game.timeLeft = 0;
    game.elapsed = 90;
    game.wordsScored = 7;
    game.tray = [];
    game.log = [
      { word: 'LETTER', points: 360 },
      { word: 'CLOUD', points: 250 },
      { word: 'RAIN', points: 160 },
      { word: 'SUN', points: 90 },
    ];
    game.bestWord = { word: 'LETTER', points: 360 };
    game.bonusWord = 'STORM';
    game.overReason = "Time's up! You scored 7 words.";
    game.message = "Time's up! You scored 7 words.";
    placeTiles(game, [
      [0, 120, 'S', false], [2, 60, 'U', false], [4, 150, 'N', false],
      [6, 90, '✕', true],
    ]);
    return game;
  }
  return game;
}

export function shotFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get('shot');
  if (!name) return null;
  const seed = Number(params.get('seed') || '20261203') || 20261203;
  return { game: shotState(name, seed), name };
}
