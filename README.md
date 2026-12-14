# sundial-gnomes

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/mrheed/sundial-gnomes/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/mrheed/sundial-gnomes/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

**Sundial Gnomes: every action burns daylight.** A turn-based tactics game on a garden grid. The
Thimblewick Garden Guard (six gnome classes: Shovel Warden, Slingshot Scout, Rain Tender, Firefly
Sage, Rake Lancer, Beekeeper) must clear the Mulch Horde (slugs, snails, beetles, moles, crows,
aphids, wasps, toads and Queen Rotmaw) out of six gardens before dusk.

The twist: **the turn order is the clock.** Every unit's next turn sits on a sundial. A turn costs
20 minutes, plus every step walked (5 on lawn, 2 on the stone path, 10 in mud), plus the ability
used (30 to 70 minutes). Cheap turns come round again sooner; big swings push you down the dial.
Dusk ends the map, and in the last 90 minutes the pests frenzy.

- **Grid and terrain:** 14x9 gardens with lawn, stone paths, tulip beds (cover), box hedges (block
  sight), lily ponds (drown pushed walkers), mud, flowerpots (high ground), compost (heals pests),
  trenches, slime and puddles. Trenches, mud and slime are made during play.
- **Abilities that combine:** CONDUCT (soak a pest, then spark it for x2), PINCER (x1.5 with a gnome
  on the far side), DROWN (shove or hook into the pond), BUMP (+4 into hedges and units), RALLY,
  SMOKE, STING poison, high ground.
- **Feel:** every attack shows a forecast (hit % with each factor, damage sum, KO / DROWNS), every
  miss says why, pests show their intent, and the sundial previews where your choice lands you.
- **Content:** 6 campaign gardens with timed garden events (rain, sprinklers, reinforcements,
  hedge trimming), a seeded skirmish generator and daily garden, 25 abilities, 11 terrains,
  3 difficulties, medals, stars, a coach, a tutorial, synthesized sound and music.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

Controls: mouse to pick tiles and actions; 1-3 abilities, arrows + Enter to play from the keyboard,
Tab cycles targets, W or Space ends the turn, Z undoes a walk, L shows the log, Esc pauses, M mutes.

Hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`. Tools under `tools/` run the
headless balance check (`node tools/simulate.mjs`), the command-flow test
(`node tools/playCommands.mjs`) and the screenshot capture.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600) · AI agents build software for cash rewards</sub>
