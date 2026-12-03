// The word list Letterfall accepts, plus the bonus-word pool and scoring.
// All original, everyday English words, 3 to 7 letters long.
export const WORDS = new Set([
  'CAT', 'DOG', 'SUN', 'MOON', 'STAR', 'SKY', 'SEA', 'RAIN', 'WIND', 'SNOW',
  'FIRE', 'LEAF', 'TREE', 'FLOW', 'BIRD', 'FISH', 'BEAR', 'WOLF', 'LION', 'FROG',
  'APPLE', 'GRAPE', 'LEMON', 'MELON', 'BERRY', 'PEACH', 'MANGO', 'BREAD', 'CAKE',
  'MILK', 'SOUP', 'RICE', 'CORN', 'BEAN', 'NUTS', 'HONEY', 'SUGAR', 'SALT',
  'HOUSE', 'CHAIR', 'TABLE', 'DOOR', 'WINDOW', 'LIGHT', 'CLOCK', 'BOOK', 'PAGE',
  'PEN', 'INK', 'PAPER', 'STONE', 'SAND', 'GOLD', 'SILVER', 'IRON', 'GLASS',
  'ROAD', 'BRIDGE', 'TOWN', 'CITY', 'PARK', 'FARM', 'FIELD', 'RIVER', 'LAKE',
  'OCEAN', 'BEACH', 'WAVE', 'CLOUD', 'STORM', 'THUNDER', 'LIGHTNING', 'RAINBOW',
  'HAPPY', 'BRAVE', 'QUICK', 'SMART', 'KIND', 'CALM', 'WILD', 'FREE', 'FAST',
  'SLOW', 'SOFT', 'HARD', 'WARM', 'COOL', 'DARK', 'BRIGHT', 'SHARP', 'SWEET',
  'PLAY', 'GAME', 'BALL', 'TOY', 'SONG', 'DANCE', 'MUSIC', 'JUMP', 'RUN', 'SWIM',
  'CLIMB', 'FLY', 'DREAM', 'WISH', 'HOPE', 'LOVE', 'LUCK', 'MAGIC', 'SPELL',
  'WORD', 'LETTER', 'STORY', 'TALE', 'POEM', 'RHYME', 'VOICE', 'SOUND', 'ECHO',
  'KING', 'QUEEN', 'CASTLE', 'KNIGHT', 'SWORD', 'SHIELD', 'DRAGON', 'PIRATE',
  'SHIP', 'SAIL', 'ANCHOR', 'TREASURE', 'MAP', 'KEY', 'LOCK', 'DOOR', 'GATE',
  'GREEN', 'BLUE', 'RED', 'PINK', 'WHITE', 'BLACK', 'GOLDEN', 'SILVER',
  'MORNING', 'EVENING', 'NIGHT', 'SUMMER', 'WINTER', 'SPRING', 'AUTUMN',
  'GARDEN', 'FOREST', 'MOUNTAIN', 'VALLEY', 'DESERT', 'ISLAND', 'JUNGLE',
  'MONKEY', 'TIGER', 'EAGLE', 'SNAKE', 'HORSE', 'SHEEP', 'GOAT', 'MOUSE',
  'RABBIT', 'TURTLE', 'WHALE', 'SHARK', 'OCTOPUS', 'BUTTERFLY', 'BEE', 'ANT',
  'SCHOOL', 'TEACHER', 'STUDENT', 'LESSON', 'PENCIL', 'ERASER', 'RULER',
  'DOCTOR', 'NURSE', 'FARMER', 'BAKER', 'SINGER', 'DANCER', 'WRITER', 'PAINTER',
  'FRIEND', 'FAMILY', 'MOTHER', 'FATHER', 'SISTER', 'BROTHER', 'BABY', 'CHILD',
  'WATER', 'JUICE', 'COFFEE', 'TEA', 'PIZZA', 'PASTA', 'CHEESE', 'BUTTER',
  'ORANGE', 'BANANA', 'CHERRY', 'PLUM', 'PEAR', 'KIWI', 'MELON', 'FIG',
  'PLANET', 'COMET', 'METEOR', 'GALAXY', 'COSMOS', 'ROCKET', 'ASTRONAUT',
  'GUITAR', 'PIANO', 'DRUM', 'VIOLIN', 'TRUMPET', 'FLUTE', 'BANJO',
  'FOOTBALL', 'BASKET', 'TENNIS', 'HOCKEY', 'BOXING', 'YOGA', 'CYCLING',
  'TRAVEL', 'JOURNEY', 'VOYAGE', 'ADVENTURE', 'EXPLORE', 'DISCOVER',
]);

export const BONUS_WORDS = [
  'LETTER', 'RAINBOW', 'STORM', 'CLOUD', 'MAGIC', 'DRAGON', 'CASTLE',
  'GARDEN', 'OCEAN', 'FOREST', 'THUNDER', 'FRIEND', 'JOURNEY', 'BUTTERFLY',
];

export function isWord(text) {
  return text.length >= 3 && WORDS.has(text);
}

// Longer words pay quadratically, then the combo multiplier applies.
export function wordPoints(word, combo) {
  return word.length * word.length * 10 * combo;
}
