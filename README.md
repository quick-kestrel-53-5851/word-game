# word-game

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/quick-kestrel-53-5851/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/quick-kestrel-53-5851/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Letterfall — letters rain from the sky; catch them with your basket, spell real words, chain combos, and hunt the hidden bonus word before the 90-second clock runs out.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

To play locally, serve the game folder and open it in a desktop browser:

```sh
node serve.ts
# then open http://localhost:8080
```

## How to play

- **← → or mouse** — move the basket and catch falling letters into your tray.
- **Enter** — score the tray as one word (3+ letters, must be a real word).
- **Backspace** — toss the last letter; **C** — clear the tray. Click a tray tile to toss it.
- Points = letters × letters × 10, times your combo multiplier (up to ×5).
- Spell the hidden **bonus word** for +150. Grey stone tiles clog your tray — toss them.
- A wrong word costs a heart. 3 hearts, 90 seconds, levels speed the rain up every 3 words.

The game is plain static files under `game/` — no install, no network, no build step.
