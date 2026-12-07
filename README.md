# Warung Malam — Cari Resep Sambal Mama

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/chipuystar/warung-malam/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/chipuystar/warung-malam/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

An original offline point-and-click game for the make.fun bounty
[Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000).
Night falls on a small Indonesian street-food stall, and Mama has lost her
sambal recipe. Only you can find it again.

## How to play

Open `game/index.html` in a desktop browser (or serve the folder with
`node serve.ts` and open http://localhost:8080). Mouse click only.

1. Click **Mama** — she tells you her sambal recipe is lost.
2. Click the **spice shelf** — take the dried chili hanging there.
3. Click **under the counter** — lift out the heavy stone mortar.
4. In the inventory strip, click the **chili**, then the **mortar** — you
   grind them together into sambal.
5. Click **Mama** again and serve it. The recipe card is yours, and the
   warung is saved. Click anywhere to play again.

Mama remembers what you did: her lines change once you have talked to her,
once you found the chili, once you found the mortar, and once the sambal is
ready. Hovering a hotspot lights it up and tells you what will answer back.
The `?` button in the dialogue bar always gives a hint about the one thing
still missing.

## What is in the game

- A painted night scene, drawn entirely on canvas — string lights, a paper
  lantern, the moon, the spice shelf, the wok and Mama herself. No image
  files, no fonts to download, no network requests at all.
- Three clickable hotspots (spice shelf, under the counter, Mama), a
  dialogue line on screen, and an inventory strip with two objects in it
  (dried chili and stone mortar, plus the sambal you grind from them).
- Title screen, play, and a win screen with the recovered recipe card.

## Files

- `game/index.html` — the page; loads `game/src/main.js` as a module.
- `game/src/main.js` — boot, mouse input, the click flow, the frame loop.
- `game/src/state.js` — the game's memory: screen, inventory, Mama's memory.
- `game/src/dialogue.js` — every line Mama and the warung say.
- `game/src/hotspots.js` — the three hotspots and the inventory slots.
- `game/src/scene.js` — the painted night scene, drawn on canvas.
- `game/src/render.js` — dialogue bar, inventory strip, title and win screens.
- `game/src/shots.js` — staging for the screenshots.
- `main.ts` — the make.fun entrypoint: copies `game/` and `screenshots/`
  to `/output` and writes `dossier.json` with the kit's `vendor/makefun-game.ts`.
- `serve.ts` — a tiny static server for local play-testing.
- `screenshots.mjs` / `playtest.mjs` — screenshot runner and an end-to-end
  click-through playtest in headless Chromium.

## Play-test

```sh
node screenshots.mjs   # takes 1-title.jpg … 4-win.jpg into screenshots/
node playtest.mjs      # clicks through the whole game: title → win → restart
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
```

The playtest passes 6/6 checks (Mama's intro, the chili pickup, the mortar
pickup, the combine, the restart, and zero page or console errors), and the
screenshots are real renders of the game's own code.

## Design notes

The puzzle is solved from the story, not by combining everything with
everything: Mama tells you exactly what is missing, the shelf and the
counter each hide one of the two things, and the only combination the game
allows is the one the story asks for — chili ground in the mortar. The
scene is one room, painted to be re-read: the chili hangs where a cook
would hang it, the mortar hides under the cloth where it is always kept,
and Mama stands where she has stood every night for years.
