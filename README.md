# Dua Senja di Dermaga — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/anisakansa/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/anisakansa/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A cozy spot-the-difference game: two near-identical hand-drawn canvas scenes side by
side — a harbor at dusk, a night market, an autumn park, a snowy town — and a handful
of sneaky differences hiding in each. Click a difference in either picture to ring it
in green on both. Find them all before the timer runs out.

## Play

Open `game/index.html` in a desktop browser (static files, no network), or serve it:

```
node serve.ts   # http://localhost:8080
```

- Click a difference in either panel: +100, green marker rings on both pictures
- Wrong click: −25 score, −5 seconds, red ✗
- 3 hints per level (H or the button): a dashed gold ring around one difference
- Levels grow from 6 to 12 differences and cycle through 4 themes
- Keyboard: arrows + Enter move a crosshair and click, H hint, R restart, N next level
- Win screen with 1–3 stars, time bonus, WebAudio chimes (no audio files)

Every scene is generated deterministically from a fixed seed per level
(mulberry32): the two panels, the differences (colour change, missing object,
party hat, shrunk object, painted stripe) and the screenshots are identical on
every load. No `Math.random`, no wall-clock scene logic, no external assets.

## Hand-in

`main.ts` (Node 22+, standard library only) copies `game/` and `screenshots/`
into `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json` with the
vendored make.fun library:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. Built for the make.fun bounty
"Make the best spot the difference game".
