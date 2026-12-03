// Canvas drawing: the night-sky playfield, the falling letter tiles,
// the basket catcher, and the column guides. Colours stay bright and
// high-contrast so the game reads at a glance when shrunk.
import { COLUMNS } from './state.js';

const TILE = 62;
const GAP = 10;
const FIELD_W = 740;
const COL_W = (FIELD_W - 40) / COLUMNS;

function colX(col) {
  return 20 + col * COL_W;
}

export function drawBoard(ctx, game) {
  ctx.clearRect(0, 0, FIELD_W, 620);
  // sky
  const sky = ctx.createLinearGradient(0, 0, 0, 620);
  sky.addColorStop(0, '#1a2350');
  sky.addColorStop(1, '#0a0e24');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, FIELD_W, 620);
  // stars
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  const stars = [[60, 60], [180, 40], [320, 90], [470, 50], [620, 80], [120, 150], [700, 180], [260, 30]];
  for (const [x, y] of stars) {
    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // column guides
  ctx.strokeStyle = 'rgba(120,140,220,0.18)';
  ctx.lineWidth = 2;
  for (let c = 0; c <= COLUMNS; c++) {
    ctx.beginPath();
    ctx.moveTo(20 + c * COL_W, 10);
    ctx.lineTo(20 + c * COL_W, 560);
    ctx.stroke();
  }
  // falling tiles
  for (const tile of game.falling) drawTile(ctx, tile);
  // floor
  ctx.fillStyle = '#2b3a72';
  ctx.fillRect(0, 560, FIELD_W, 4);
  // basket catcher
  drawBasket(ctx, game);
}

function drawTile(ctx, tile) {
  const x = colX(tile.col) + (COL_W - TILE) / 2;
  const y = tile.y;
  ctx.save();
  ctx.shadowColor = tile.stone ? 'rgba(0,0,0,0.6)' : 'rgba(255,210,63,0.45)';
  ctx.shadowBlur = 10;
  ctx.fillStyle = tile.stone ? '#5a6478' : '#ffd23f';
  roundRect(ctx, x, y, TILE, TILE, 10);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = tile.stone ? '#dfe4f0' : '#201a00';
  ctx.font = 'bold 36px "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tile.letter, x + TILE / 2, y + TILE / 2 + 2);
}

function drawBasket(ctx, game) {
  const cx = 20 + game.catcherCol * COL_W;
  const w = COL_W * 1.5;
  const x = cx - w / 2;
  const y = 566;
  ctx.fillStyle = '#4dd8ff';
  roundRect(ctx, x, y, w, 16, 8);
  ctx.fill();
  ctx.fillStyle = '#1d7ea6';
  ctx.fillRect(x + 8, y + 16, w - 16, 26);
  ctx.fillStyle = '#ffd23f';
  ctx.font = 'bold 15px "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CATCH HERE', cx, y + 34);
  // little rim lights
  ctx.fillStyle = '#7dff9e';
  ctx.beginPath();
  ctx.arc(x + 10, y + 8, 4, 0, Math.PI * 2);
  ctx.arc(x + w - 10, y + 8, 4, 0, Math.PI * 2);
  ctx.fill();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
