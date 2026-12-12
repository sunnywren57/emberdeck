// EMBERDECK boot: backdrop, drifting embers, keyboard, and the seeded
// screenshot scenes (?shot=battle|map|reward|boss) used for the entry's
// real in-browser screenshots. Normal play starts at the title screen.

import { Game } from './engine.js';
import { UI } from './ui.js';
import { backdropSVG } from './art.js';
import { CARD_BY_ID } from './data.js';

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed')) || Math.floor(Math.random() * 1e9) + 1;
const game = new Game(seed);
const ui = new UI(game, () => {
  location.search = `?seed=${Math.floor(Math.random() * 1e9) + 1}`;
});

document.getElementById('backdrop').innerHTML = backdropSVG();
const emberBox = document.getElementById('embers');
for (let i = 0; i < 42; i++) {
  const dot = document.createElement('span');
  dot.className = 'ember-dot';
  const size = 3 + Math.random() * 6;
  dot.style.width = `${size}px`;
  dot.style.height = `${size}px`;
  dot.style.left = `${Math.random() * 100}%`;
  dot.style.animationDuration = `${7 + Math.random() * 9}s`;
  dot.style.animationDelay = `${-Math.random() * 12}s`;
  emberBox.appendChild(dot);
}

document.addEventListener('keydown', (event) => ui.key(event));
document.getElementById('screen').addEventListener('click', () => {
  if (ui.selected !== null) { ui.selected = null; ui.logLine = ''; ui.render(); }
});

// Build a rich, honest mid-run state for screenshots: the same engine and
// renderer as normal play, just dealt a dramatic hand.
function stageShot(kind) {
  game.startRun();
  game.gold = 137;
  game.hp = 54;
  game.relics = ['brass-compass', 'ember-lens', 'mending-kettle', 'gilded-tongs'];
  game.potions = ['firebomb', 'spark-tonic', 'healing-draught'];
  const extra = ['cinder-slash', 'twin-flames', 'frost-shard', 'ember-shield', 'magma-hammer',
    'smoke-veil', 'inner-furnace', 'bell-toll'];
  for (const id of extra) game.deck.push({ uid: 9000 + game.deck.length, id, up: id === 'twin-flames' });

  if (kind === 'map') {
    for (const id of ['0-0', '1-0', '2-0', '3-1']) {
      game.nodeById(id).done = true;
    }
    game.current = '3-1';
    game.screen = 'map';
    ui.logLine = 'Four rooms climbed. The elite or the treasure next?';
    return;
  }
  if (kind === 'reward') {
    game.current = '4-0';
    game.reward = {
      gold: 46,
      cards: [
        { uid: 9101, id: 'phoenix-dive', up: false },
        { uid: 9102, id: 'frozen-lance', up: false },
        { uid: 9103, id: 'living-flame', up: false },
      ],
      potion: 'giants-milk',
      relic: 'pocket-sun',
      taken: false,
    };
    game.screen = 'reward';
    return;
  }
  if (kind === 'boss') {
    game.current = '8-0';
    game.hp = 38;
    game.relics.push('pocket-sun', 'iron-heart');
    game.maxHp = 84;
    game.startCombat('boss', 8);
    const [king, imp] = game.combat.enemies;
    king.hp = 96; king.burn = 4; king.vuln = 2; king.intentIdx = 4; // 18-damage slam
    imp.hp = 17; imp.frost = 2; imp.intentIdx = 0;
    game.combat.block = 12;
    game.combat.str = 2;
    game.combat.powers = { innerFurnace: 2, thickSkin: 3 };
    game.combat.energy = 3;
    game.combat.hand = ['comet-fall', 'mirror-edge', 'permafrost', 'twin-flames', 'kindle']
      .map((id, i) => ({ uid: 9200 + i, id, up: id === 'twin-flames' }));
    game.combat.discard = game.deck.slice(0, 7);
    game.combat.drawPile = game.deck.slice(7, 13);
    ui.logLine = 'THE EMBER KING winds up a crushing slam — block, or burn him first!';
    return;
  }
  // battle: three spirits, statuses stacked, a fanned hand mid-turn.
  game.current = '2-0';
  game.startCombat('battle', 2);
  const kinds = ['cinder-imp', 'ash-hound', 'lantern-wraith'];
  game.combat.enemies = kinds.map((id, i) => {
    const base = game.combat.enemies[i] || { ...game.combat.enemies[0] };
    return {
      ...base, uid: 9300 + i, defId: id,
      name: { 'cinder-imp': 'Cinder Imp', 'ash-hound': 'Ash Hound', 'lantern-wraith': 'Lantern Wraith' }[id],
      hp: [21, 29, 26][i], maxHp: [34, 42, 38][i], block: i === 2 ? 8 : 0,
      burn: [3, 0, 2][i], frost: [0, 2, 0][i], vuln: [0, 1, 0][i], str: 0,
      intentIdx: [1, 1, 1][i], elite: false, boss: false,
    };
  });
  game.combat.block = 9;
  game.combat.str = 1;
  game.combat.energy = 2;
  game.combat.turn = 3;
  game.combat.hand = ['cinder-slash', 'twin-flames', 'frost-shard', 'ember-shield', 'spark-dart']
    .map((id, i) => ({ uid: 9400 + i, id, up: id === 'twin-flames' }));
  game.combat.discard = game.deck.slice(0, 6);
  game.combat.drawPile = game.deck.slice(6, 14);
  ui.logLine = 'Turn 3 — the Hound lunges twice; your Block holds. Burn finishes the Imp.';
}

const shot = params.get('shot');
if (shot) stageShot(shot);
ui.render();
if (shot === 'battle' || shot === 'boss') {
  const first = game.combat.enemies[0];
  ui.floatEvents([
    { kind: 'dmg', target: first.uid, amount: 12, blocked: 0, source: 'card' },
  ]);
}

// Exposed for automated play-testing in a headless browser.
window.__emberdeck = { game, ui, CARD_BY_ID };
