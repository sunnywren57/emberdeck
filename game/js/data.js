// EMBERDECK content: 54 cards, 8 ember spirits + the Ember King, 9 relics,
// 5 potions and the tower's strange little events. All names and numbers are
// original to this game. Card text uses [tokens] so an upgraded card can
// print its own stronger numbers.

function card(id, name, cost, type, rarity, icon, text, fx) {
  return { id, name, cost, type, rarity, icon, text, fx, target: (type === 'attack' && !fx.aoe) || !!fx.target };
}

export const CARDS = [
  // ---- Attacks (20) ----
  card('ember-strike', 'Ember Strike', 1, 'attack', 'starter', 'flame', 'Deal [dmg] damage.', { dmg: 6 }),
  card('spark-dart', 'Spark Dart', 0, 'attack', 'starter', 'dart', 'Deal [dmg] damage. Draw [draw] card.', { dmg: 3, draw: 1 }),
  card('cinder-slash', 'Cinder Slash', 1, 'attack', 'common', 'slash', 'Deal [dmg] damage. Apply [burn] Burn.', { dmg: 7, burn: 2 }),
  card('twin-flames', 'Twin Flames', 1, 'attack', 'common', 'twin', 'Deal [dmg] damage [hits] times.', { dmg: 4, hits: 2 }),
  card('frost-shard', 'Frost Shard', 1, 'attack', 'common', 'frost', 'Deal [dmg] damage. Apply [frost] Frost.', { dmg: 6, frost: 2 }),
  card('glass-dagger', 'Glass Dagger', 0, 'attack', 'common', 'dagger', 'Deal [dmg] damage. Exhaust.', { dmg: 7, exhaust: true }),
  card('bell-toll', 'Bell Toll', 2, 'attack', 'common', 'bell', 'Deal [dmg] damage to ALL enemies.', { dmg: 8, aoe: true }),
  card('magma-hammer', 'Magma Hammer', 2, 'attack', 'uncommon', 'hammer', 'Deal [dmg] damage. Apply [vuln] Vulnerable.', { dmg: 12, vuln: 2 }),
  card('needle-rain', 'Needle Rain', 1, 'attack', 'uncommon', 'rain', 'Deal [dmg] damage to ALL enemies [hits] times.', { dmg: 3, hits: 2, aoe: true }),
  card('backdraft', 'Backdraft', 1, 'attack', 'uncommon', 'backdraft', 'Deal [dmg] damage. If the enemy is Burning, deal [bonus] more.', { dmg: 6, bonus: 7 }),
  card('frozen-lance', 'Frozen Lance', 2, 'attack', 'uncommon', 'lance', 'Deal [dmg] damage. Apply [frost] Frost.', { dmg: 11, frost: 3 }),
  card('ash-volley', 'Ash Volley', 1, 'attack', 'common', 'volley', 'Deal [dmg] damage [hits] times to random enemies.', { dmg: 3, hits: 3, random: true }),
  card('crucible-slam', 'Crucible Slam', 2, 'attack', 'uncommon', 'crucible', 'Deal [dmg] damage. Gain [block] Block.', { dmg: 10, block: 6 }),
  card('phoenix-dive', 'Phoenix Dive', 2, 'attack', 'rare', 'phoenix', 'Deal [dmg] damage. Heal [heal] HP.', { dmg: 14, heal: 4 }),
  card('winter-bite', 'Winter Bite', 1, 'attack', 'uncommon', 'bite', 'Deal [dmg] damage. Frosted enemies take [bonus] more.', { dmg: 7, bonus: 6 }),
  card('slag-burst', 'Slag Burst', 2, 'attack', 'uncommon', 'burst', 'Deal [dmg] damage to ALL. Apply [burn] Burn to ALL.', { dmg: 7, burn: 2, aoe: true }),
  card('mirror-edge', 'Mirror Edge', 1, 'attack', 'rare', 'mirror', 'Deal damage equal to your Block + [dmg].', { dmg: 4, mirror: true }),
  card('furnace-roar', 'Furnace Roar', 3, 'attack', 'rare', 'roar', 'Deal [dmg] damage to ALL enemies. Apply [vuln] Vulnerable to ALL.', { dmg: 13, vuln: 2, aoe: true }),
  card('comet-fall', 'Comet Fall', 3, 'attack', 'rare', 'comet', 'Deal [dmg] damage. Apply [burn] Burn.', { dmg: 24, burn: 3 }),
  card('kingsbane', 'Kingsbane', 2, 'attack', 'rare', 'crown', 'Deal [dmg] damage. Double against Elites and the King.', { dmg: 11, kingsbane: true }),

  // ---- Skills (22) ----
  card('ash-guard', 'Ash Guard', 1, 'skill', 'starter', 'shield', 'Gain [block] Block.', { block: 5 }),
  card('kindle', 'Kindle', 0, 'skill', 'starter', 'kindle', 'Gain [energy] Energy. Draw [draw] card. Exhaust.', { energy: 1, draw: 1, exhaust: true }),
  card('quench', 'Quench', 1, 'skill', 'common', 'quench', 'Gain [block] Block. Apply [frost] Frost to ALL enemies.', { block: 6, frost: 1, aoe: true }),
  card('smoke-veil', 'Smoke Veil', 1, 'skill', 'common', 'smoke', 'Gain [block] Block. Draw [draw] card.', { block: 5, draw: 1 }),
  card('deep-breath', 'Deep Breath', 0, 'skill', 'common', 'breath', 'Draw [draw] cards. Exhaust.', { draw: 2, exhaust: true }),
  card('frost-ward', 'Frost Ward', 2, 'skill', 'common', 'ward', 'Gain [block] Block.', { block: 12 }),
  card('potion-toss', 'Potion Toss', 1, 'skill', 'common', 'potion', 'Apply [burn] Burn and [vuln] Vulnerable to an enemy.', { burn: 3, vuln: 1, target: true }),
  card('second-wind', 'Second Wind', 1, 'skill', 'uncommon', 'wind', 'Heal [heal] HP. Exhaust.', { heal: 7, exhaust: true }),
  card('alchemists-eye', "Alchemist's Eye", 0, 'skill', 'uncommon', 'eye', 'Draw [draw] cards. Gain [energy] Energy. Exhaust.', { draw: 2, energy: 1, exhaust: true }),
  card('iron-skin', 'Iron Skin', 1, 'skill', 'uncommon', 'iron', 'Gain [block] Block. Gain [str] Strength.', { block: 7, str: 1 }),
  card('flash-freeze', 'Flash Freeze', 2, 'skill', 'uncommon', 'freeze', 'Apply [frost] Frost to ALL enemies. Gain [block] Block.', { frost: 3, block: 5, aoe: true }),
  card('ember-shield', 'Ember Shield', 2, 'skill', 'uncommon', 'embershield', 'Gain [block] Block. Attackers take [burn] Burn.', { block: 9, thorns: 2 }),
  card('transmute', 'Transmute', 1, 'skill', 'uncommon', 'transmute', 'Gain [gold] gold. Draw [draw] card.', { gold: 18, draw: 1 }),
  card('cauldron-stir', 'Cauldron Stir', 1, 'skill', 'common', 'cauldron', 'Draw [draw] cards. Discard a random card.', { draw: 3, discardRandom: 1 }),
  card('glimmer-step', 'Glimmer Step', 0, 'skill', 'common', 'step', 'Gain [block] Block. Draw [draw] card.', { block: 3, draw: 1 }),
  card('stoke', 'Stoke the Fire', 1, 'skill', 'uncommon', 'stoke', 'Gain [str] Strength. Lose [selfDmg] HP.', { str: 2, selfDmg: 2 }),
  card('permafrost', 'Permafrost', 2, 'skill', 'rare', 'permafrost', 'Gain [block] Block. It does not fade next turn.', { block: 14, keepBlock: true }),
  card('blood-boil', 'Blood Boil', 0, 'skill', 'uncommon', 'blood', 'Lose [selfDmg] HP. Gain [energy] Energy. Draw [draw] card.', { selfDmg: 3, energy: 2, draw: 1 }),
  card('time-dilation', 'Time Dilation', 2, 'skill', 'rare', 'clock', 'Draw [draw] cards. Gain [energy] Energy.', { draw: 3, energy: 1 }),
  card('mirror-coat', 'Mirror Coat', 1, 'skill', 'uncommon', 'coat', 'Gain Block equal to the strongest enemy intent, plus [block].', { block: 2, mirrorBlock: true }),
  card('grand-elixir', 'Grand Elixir', 2, 'skill', 'rare', 'elixir', 'Heal [heal] HP. Draw [draw] cards. Exhaust.', { heal: 10, draw: 2, exhaust: true }),
  card('ash-phoenix', 'Ash Phoenix', 3, 'skill', 'rare', 'ashphoenix', 'Heal [heal] HP. Gain [block] Block. Exhaust.', { heal: 8, block: 12, exhaust: true }),

  // ---- Powers (12) ----
  card('inner-furnace', 'Inner Furnace', 1, 'power', 'uncommon', 'furnace', 'At the start of your turn, a random enemy gains [burn] Burn.', { burn: 2, power: 'innerFurnace' }),
  card('frost-aura', 'Frost Aura', 1, 'power', 'uncommon', 'aura', 'At the start of your turn, ALL enemies gain [frost] Frost.', { frost: 1, power: 'frostAura' }),
  card('ember-heart', 'Ember Heart', 1, 'power', 'common', 'heart', 'At the start of your turn, heal [heal] HP.', { heal: 2, power: 'emberHeart' }),
  card('sharpened-mind', 'Sharpened Mind', 2, 'power', 'rare', 'mind', 'Draw [draw] extra card at the start of your turn.', { draw: 1, power: 'sharpenedMind' }),
  card('thick-skin', 'Thick Skin', 1, 'power', 'common', 'skin', 'At the start of your turn, gain [block] Block.', { block: 3, power: 'thickSkin' }),
  card('burning-rage', 'Burning Rage', 1, 'power', 'uncommon', 'rage', 'Gain [str] Strength now and at the start of each turn.', { str: 1, power: 'burningRage' }),
  card('frozen-core', 'Frozen Core', 1, 'power', 'uncommon', 'core', 'Whenever you play an Attack, the target gains [frost] Frost.', { frost: 1, power: 'frozenCore' }),
  card('alchemists-loop', "Alchemist's Loop", 2, 'power', 'rare', 'loop', 'Every 3rd card you play each turn gives [energy] Energy.', { energy: 1, power: 'alchemistsLoop' }),
  card('crown-of-ash', 'Crown of Ash', 1, 'power', 'uncommon', 'ashcrown', 'Burn you apply is increased by [burn].', { burn: 1, power: 'crownOfAsh' }),
  card('perpetual-motion', 'Perpetual Motion', 3, 'power', 'rare', 'motion', 'Gain [energy] extra Energy at the start of your turn.', { energy: 1, power: 'perpetualMotion' }),
  card('heart-of-winter', 'Heart of Winter', 1, 'power', 'uncommon', 'winterheart', 'Whenever you play a Skill, gain [block] Block.', { block: 2, power: 'heartOfWinter' }),
  card('living-flame', 'Living Flame', 2, 'power', 'rare', 'livingflame', 'Your Attacks apply [burn] Burn.', { burn: 1, power: 'livingFlame' }),
];

export const CARD_BY_ID = Object.fromEntries(CARDS.map((c) => [c.id, c]));
export const STARTER_DECK = [
  'ember-strike', 'ember-strike', 'ember-strike', 'ember-strike',
  'ash-guard', 'ash-guard', 'ash-guard', 'ash-guard', 'spark-dart', 'kindle',
];

// An upgraded card keeps its shape and grows its numbers by about half.
export function cardFx(def, upgraded) {
  const fx = { ...def.fx };
  if (!upgraded) return fx;
  for (const k of ['dmg', 'block', 'burn', 'frost', 'vuln', 'heal', 'bonus', 'gold']) {
    if (fx[k]) fx[k] += Math.max(1, Math.ceil(fx[k] / 2));
  }
  if (fx.draw && def.cost >= 2) fx.draw += 1;
  return fx;
}

export function cardText(def, upgraded) {
  const fx = cardFx(def, upgraded);
  return def.text.replace(/\[(\w+)\]/g, (_, k) => String(fx[k] ?? ''));
}

export function cardPrice(def) {
  return def.rarity === 'rare' ? 150 : def.rarity === 'uncommon' ? 90 : 55;
}

// ---- Enemies: intent patterns cycle, so a fight can be read and planned ----
function foe(id, name, hp, hue, body, pattern, flavor) {
  return { id, name, hp, hue, body, pattern, flavor };
}
const atk = (amt, hits = 1) => ({ kind: 'attack', amt, hits });
const def = (amt) => ({ kind: 'defend', amt });
const buff = (amt) => ({ kind: 'buff', amt });
const curse = (amt) => ({ kind: 'curse', amt });

export const ENEMIES = [
  foe('cinder-imp', 'Cinder Imp', 30, 18, 'imp', [atk(6), atk(8), def(6)], 'It giggles in sparks.'),
  foe('ash-hound', 'Ash Hound', 38, 28, 'hound', [atk(7), atk(5, 2), atk(9)], 'It smells fear and coal.'),
  foe('lantern-wraith', 'Lantern Wraith', 34, 45, 'wraith', [curse(1), atk(9), def(8)], 'Its light shows your last mistake.'),
  foe('coal-golem', 'Coal Golem', 58, 8, 'golem', [def(10), atk(12), atk(8), buff(2)], 'Slow, warm, unstoppable-ish.'),
  foe('smoke-serpent', 'Smoke Serpent', 42, 200, 'serpent', [atk(6, 2), curse(1), atk(11)], 'It is only mostly there.'),
  foe('bell-ringer', 'Bell Ringer', 46, 38, 'ringer', [buff(2), atk(10), atk(7, 2), def(7)], 'Every toll is a warning.'),
  foe('furnace-knight', 'Furnace Knight', 66, 14, 'knight', [atk(13), def(12), atk(8, 2), buff(3)], 'The tower’s last loyal guard.'),
  foe('mirror-moth', 'Mirror Moth', 36, 265, 'moth', [curse(2), atk(8), atk(6, 2)], 'It wears your reflection badly.'),
];
export const ELITES = ['furnace-knight', 'coal-golem', 'bell-ringer'];
export const BOSS = foe('ember-king', 'THE EMBER KING', 165, 22, 'king',
  [atk(14), curse(2), atk(9, 2), buff(3), atk(18), def(16)],
  'He burned the tower to keep it warm forever.');
export const ENEMY_BY_ID = Object.fromEntries([...ENEMIES, BOSS].map((e) => [e.id, e]));

export const RELICS = [
  { id: 'brass-compass', name: 'Brass Compass', icon: 'compass', text: 'Start each battle with 6 Block.' },
  { id: 'pocket-sun', name: 'Pocket Sun', icon: 'sun', text: 'Gain 1 extra Energy on your first turn of each battle.' },
  { id: 'mending-kettle', name: 'Mending Kettle', icon: 'kettle', text: 'Heal 4 HP after each battle.' },
  { id: 'gilded-tongs', name: 'Gilded Tongs', icon: 'tongs', text: 'Enemies drop 40% more gold.' },
  { id: 'second-brain', name: 'Second Brain', icon: 'brain', text: 'Draw 1 extra card on your first turn of each battle.' },
  { id: 'ember-lens', name: 'Ember Lens', icon: 'lens', text: 'Burn you apply is increased by 1.' },
  { id: 'haggling-bell', name: 'Haggling Bell', icon: 'haggle', text: 'The shop charges you 25% less.' },
  { id: 'iron-heart', name: 'Iron Heart', icon: 'ironheart', text: 'Gain 12 Max HP, and heal 12.' },
  { id: 'bottomless-flask', name: 'Bottomless Flask', icon: 'flask', text: 'Gain a 4th potion slot, filled at once.' },
];
export const RELIC_BY_ID = Object.fromEntries(RELICS.map((r) => [r.id, r]));

export const POTIONS = [
  { id: 'healing-draught', name: 'Healing Draught', icon: 'potion', color: '#e5484d', text: 'Heal 14 HP.' },
  { id: 'spark-tonic', name: 'Spark Tonic', icon: 'potion', color: '#f5b83d', text: 'Gain 2 Energy.' },
  { id: 'firebomb', name: 'Firebomb', icon: 'potion', color: '#ff7a29', text: 'Deal 12 damage to ALL enemies.' },
  { id: 'stoneskin', name: 'Stoneskin Brew', icon: 'potion', color: '#7dd3c8', text: 'Gain 14 Block.' },
  { id: 'giants-milk', name: "Giant's Milk", icon: 'potion', color: '#c4a7f5', text: 'Gain 2 Strength.' },
];
export const POTION_BY_ID = Object.fromEntries(POTIONS.map((p) => [p.id, p]));

export const EVENTS = [
  {
    id: 'weeping-furnace', title: 'The Weeping Furnace', icon: 'furnace',
    text: 'A furnace sobs steam in the corner. Something glitters in its grate, just past the flame.',
    choices: [
      { label: 'Reach in (lose 6 HP, gain a relic)', fx: { hp: -6, relic: true } },
      { label: 'Warm your hands (heal 8 HP)', fx: { hp: 8 } },
      { label: 'Walk away', fx: {} },
    ],
  },
  {
    id: 'moth-merchant', title: 'The Moth Merchant', icon: 'moth',
    text: 'A moth in a waistcoat offers you a card from a deck you almost recognize. “One memory,” it says. “Any memory.”',
    choices: [
      { label: 'Trade a memory (lose 5 Max HP, gain a rare card)', fx: { maxHp: -5, rareCard: true } },
      { label: 'Pay in gold instead (60 gold, gain a card)', fx: { gold: -60, card: true } },
      { label: 'Keep your memories', fx: {} },
    ],
  },
  {
    id: 'frozen-library', title: 'The Frozen Library', icon: 'book',
    text: 'Books burn with blue, cold flame here. Reading one would teach your hands a new trick — and chill them.',
    choices: [
      { label: 'Read the blue book (upgrade a random card, lose 4 HP)', fx: { hp: -4, upgradeRandom: true } },
      { label: 'Take notes (gain 45 gold)', fx: { gold: 45 } },
      { label: 'Leave the cold alone', fx: {} },
    ],
  },
  {
    id: 'bell-shrine', title: 'The Bell Shrine', icon: 'bell',
    text: 'A shrine of small bells. Ringing the largest is said to wake the tower — and reward the brave.',
    choices: [
      { label: 'Ring it (gain a potion and 35 gold)', fx: { potion: true, gold: 35 } },
      { label: 'Pray quietly (heal 10 HP)', fx: { hp: 10 } },
      { label: 'Do not wake anything', fx: {} },
    ],
  },
];

// The climb: 15 rooms in 9 rows, branching, ending at the King.
export const MAP_ROWS = [
  ['battle'],
  ['battle', 'event'],
  ['battle', 'shop'],
  ['elite', 'rest'],
  ['battle', 'treasure'],
  ['battle', 'event'],
  ['elite', 'shop'],
  ['rest'],
  ['boss'],
];
export const ROOM_INFO = {
  battle: { name: 'Battle', icon: 'swords' },
  elite: { name: 'Elite', icon: 'skull' },
  rest: { name: 'Rest', icon: 'campfire' },
  shop: { name: 'Shop', icon: 'shop' },
  event: { name: 'Mystery', icon: 'mystery' },
  treasure: { name: 'Treasure', icon: 'chest' },
  boss: { name: 'Ember King', icon: 'crown' },
};
