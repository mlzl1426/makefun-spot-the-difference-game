# TWIN TIDES — 6 scenes, 8–11 hidden diffs, combo x5, hint ring, 90s timer

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mlzl1426/makefun-spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mlzl1426/makefun-spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A spot-the-difference game with six original procedurally drawn scenes:
Harbor Dawn, Garden Party, Night Market, Snow Peaks, Desert Oasis and the
Clockwork Library. Each scene hides 8–11 differences (vanished clouds,
recoloured sails and book spines, wandering cats, extra snowmen…) between
two side-by-side panels.

- Click a difference on either panel: a numbered ring marks it on both,
  the REMAINING counter drops, and your combo climbs toward x5.
- Wrong clicks cost 5 seconds and reset the combo.
- A hint ring (H key, 20s cooldown, −50 pts) pulses around one unfound
  difference. Every scene is a 90-second race with a draining timer bar.
- Keys: H hint, R restart, 1–6 jump to a scene. Scene-clear banner shows
  time bonus, best combo and score, then on to the next scene.

## Layout

- `game/index.html` + `game/style.css` — HUD, twin panels, controls.
- `game/src/scenes.js` — the six scenes and their hidden differences.
- `game/src/painter.js` — procedural painter for every scene element,
  found markers and the hint ring.
- `game/src/game.js` — timer, combo, scoring, hints, win/lose flow.
- `game/src/audio.js` — WebAudio find/miss/hint/win blips.
- `main.ts` — copies `game/` and `screenshots/` to the output directory
  and writes `dossier.json` via `vendor/makefun-game.ts`.

Run locally with any static server over `game/`, e.g.
`python3 -m http.server -d game 8080`. URL params (`?scene=2&found=3&hint=1&freeze=1`)
seed a reproducible state for screenshots.
