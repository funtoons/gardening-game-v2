# Loam & Lantern

[![make.fun](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/c/best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/funtoons/gardening-game-v2/rank.svg)](https://make.fun/c/best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/funtoons/gardening-game-v2/reward.svg)](https://make.fun/c/best-gardening-game-20261201-2200)

Entry for the [make.fun bounty "Make the best gardening game"](https://make.fun/c/best-gardening-game-20261201-2200).

Tend 24 soil beds through 28-day seasons with Mira the keeper and her copper
watering can. Fourteen crops pay off on different schedules and love different
seasons; soil moisture and fertility carry between days; the season calendar
shows every day's weather so you can plan watering around the rain. Fill
market orders before their deadlines, grade your harvest in stars, build six
upgrades and clear twelve jobs on the notice board.

Play: serve `game/` with any static server and open `index.html` — no build
step, no network. Click a bed to use the tool in hand; keys 1–6 pick tools,
Q/E cycle seeds, Space ends the day.

Hand in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/`
and `screenshots/` to the output and writes `dossier.json`.
