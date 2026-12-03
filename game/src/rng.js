// Seeded random numbers (mulberry32). No Math.random / Date.now anywhere in
// game logic, so a fixed seed always deals the same letters in the same order.
export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pickFrom(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

// Weighted letter draw: vowels show up often enough to spell with, rare
// letters stay rare, so catching feels fair instead of random.
const LETTER_BAG =
  'EEEEEEEEAAAAAAAIIIIOOOOUUUUNNNNRRRRTTTTLLLLSSSSDDDDGGGBBCCMMPPFFHHVVWWYYKJXQZ';
export function drawLetter(rng) {
  return LETTER_BAG[Math.floor(rng() * LETTER_BAG.length)];
}
