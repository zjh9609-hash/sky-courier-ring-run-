Platform: make.fun

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/zjh9609-hash/sky-courier-ring-run-/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/zjh9609-hash/sky-courier-ring-run-/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

# Sky Courier — Ring Run

An original, complete flight game that plays offline in a desktop browser
from its own static files. No network requests, no dependencies.

You are the valley mail pilot. Fly a red-and-white courier plane in chase
view over a river valley with patchwork fields, pine forest and snow-capped
mountains, thread 12 golden target rings, then line up on Runway 09 before
the clock runs out.

## Play

Open `game/index.html` in Chrome (or any current desktop browser).

- Arrow keys / WASD — steer and climb/dive (mouse steering also works)
- SHIFT — boost
- P — pause, R — restart

The HUD shows altitude, speed and heading, a compass tape, an artificial
horizon and lit instrument gauges. Centre each golden ring as you reach it
for points; clearing all 12 earns a delivery bonus.

## Layout

- `game/index.html` — the whole game (canvas, original art and code)
- `main.ts` — Node 22 entry that verifies the deliverable files
- `screenshots/` — real renders of the game running in Chrome

## License

MIT — see `LICENSE`.
