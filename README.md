# EMBERDECK: 54 Cards, 15 Rooms, 9 Relics, 1 Ember King

[![make.fun bounty](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/sunnywren57/emberdeck/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/sunnywren57/emberdeck/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

A little alchemist climbs a burning clock-tower, fighting ember spirits with a
deck of potion, flame and frost cards. Every run is a branching climb of
15 rooms — battles, elites, shops, rests, events and treasure — ending at the
Ember King on the roof.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). No build step, no network requests, no libraries — plain DOM,
richly painted local art atlases and WebAudio.

- **Click a card**, then click a glowing enemy to aim it. Cards that need no
  target play at once.
- **1–7** pick a card from your hand, **A / S / D** aim at an enemy,
  **Space / E** ends your turn, **V** views your deck, **Esc** pauses,
  **M** mutes.
- Enemies telegraph their **intent** above their heads — plan your block
  before the hit lands. Burn ticks at the start of an enemy's turn, Frost
  weakens its attacks, Vulnerable makes it take half again as much damage.

## What is inside

- **54 cards** across attacks, skills and powers in three rarities, each with
  its own detailed painted illustration; rewards offer 1 of 3, rests can
  upgrade a card forever.
- **15 rooms** on a branching tower map: battles, elites, a shop, rests,
  events, treasure, and the Ember King.
- **9 relics** and **3 potion slots** that bend the rules of a run.
- 8 ember-spirit enemy types plus the boss, all with readable intents,
  status effects (Burn, Frost, Vulnerable, Strength), gold, and run stats
  on the victory and defeat screens.
- A synthesized WebAudio soundscape — card whooshes, hits, coins and a low
  tower hum — with no audio files, and drifting embers over a cinematic
  painted clock-tower backdrop. Wren, all eight ember spirits, the Ember
  King, every card, relic, room marker and interface icon use detailed
  shaded fantasy illustrations from local WebP atlases.

## Screenshots

![Mid-battle against three ember spirits](screenshots/1-battle.jpg)
![The branching tower map](screenshots/2-map.jpg)
![Drafting a reward card](screenshots/3-reward.jpg)
![The Ember King](screenshots/4-boss.jpg)

## Structure

- `game/js/data.js` — the 54 cards, enemies, relics, potions and events
- `game/js/engine.js` — run state, the map, combat and rewards (pure logic)
- `game/js/ui.js` — every screen, the fanned hand, damage numbers
- `game/js/art.js` — painted atlas mapping for portraits, cards and icons
- `game/assets/` — character, icon and clock-tower backdrop paintings
- `game/js/audio.js` — synthesized sound effects and ambience
- `game/js/main.js` — boot, keyboard, seeded screenshot scenes

Add `?seed=<number>` to the URL for a reproducible run, or
`?shot=battle|map|reward|boss` to stage the screenshot scenes.
