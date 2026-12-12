// EMBERDECK painted art. Dynamic character sprites plus card illustration,
// relic, room marker and interface icon is a cell from one of the richly
// shaded fantasy paintings in game/assets; no flat placeholder shapes.

const ICON_CELLS = {
  // icons-a.webp — 7 columns x 6 rows
  flame: ['a', 0], dart: ['a', 1], dagger: ['a', 2], slash: ['a', 3],
  twin: ['a', 4], frost: ['a', 5], bell: ['a', 6], hammer: ['a', 7],
  rain: ['a', 8], backdraft: ['a', 9], lance: ['a', 10], volley: ['a', 11],
  crucible: ['a', 12], phoenix: ['a', 13], bite: ['a', 14], burst: ['a', 15],
  mirror: ['a', 16], roar: ['a', 17], comet: ['a', 18], crown: ['a', 19],
  shield: ['a', 20], kindle: ['a', 21], quench: ['a', 22], smoke: ['a', 23],
  breath: ['a', 24], ward: ['a', 25], potion: ['a', 26], wind: ['a', 27],
  eye: ['a', 28], iron: ['a', 29], freeze: ['a', 30], embershield: ['a', 31],
  transmute: ['a', 32], cauldron: ['a', 33], step: ['a', 34], stoke: ['a', 35],
  permafrost: ['a', 36], blood: ['a', 37], clock: ['a', 39], coat: ['a', 40],
  elixir: ['a', 41],
  // icons-b.webp — 7 columns x 6 rows
  ashphoenix: ['b', 0], furnace: ['b', 1], aura: ['b', 2], heart: ['b', 3],
  mind: ['b', 4], skin: ['b', 5], rage: ['b', 6], core: ['b', 7],
  loop: ['b', 8], ashcrown: ['b', 9], motion: ['b', 10], winterheart: ['b', 11],
  livingflame: ['b', 12], compass: ['b', 13], sun: ['b', 14], kettle: ['b', 15],
  tongs: ['b', 16], brain: ['b', 17], lens: ['b', 18], haggle: ['b', 19],
  ironheart: ['b', 20], flask: ['b', 21], swords: ['b', 22], skull: ['b', 23],
  campfire: ['b', 24], shop: ['b', 25], mystery: ['b', 26], chest: ['b', 27],
  book: ['b', 28], moth: ['b', 29], coin: ['b', 30], deck: ['b', 31],
  energy: ['b', 32], attack: ['b', 33], defend: ['b', 34], buff: ['b', 35],
  curse: ['b', 36], tower: ['b', 37], key: ['b', 38], door: ['b', 39],
  gem: ['b', 40], scroll: ['b', 41],
};

function atlasPosition(index, columns, rows) {
  const col = index % columns;
  const row = Math.floor(index / columns);
  const x = columns === 1 ? 0 : (col / (columns - 1)) * 100;
  const y = rows === 1 ? 0 : (row / (rows - 1)) * 100;
  return `${x}% ${y}%`;
}

export function icon(name, cls = '') {
  const [sheet, index] = ICON_CELLS[name] || ICON_CELLS.flame;
  const position = atlasPosition(index, 7, 6);
  return `<span class="icon painted-icon ${cls}" role="img" aria-label="${name}"
    style="background-image:url('assets/icons-${sheet}.webp');background-position:${position}"></span>`;
}

export function backdropSVG() {
  return `<img class="painted-backdrop" src="assets/backdrop.webp" alt="" aria-hidden="true">`;
}

// Dynamic full-body character sprites: every fighter is caught mid-action
// (lunging, swooping, swinging, striking) as a transparent painted figure
// standing in the scene — no portrait frames, no stiff cutouts.
const CHARACTER_SPRITES = {
  hero: 'hero', imp: 'imp', hound: 'hound', wraith: 'wraith',
  golem: 'golem', serpent: 'serpent', ringer: 'ringer',
  knight: 'knight', moth: 'moth', king: 'king',
};

function characterSprite(body, label, cls = '') {
  const sprite = CHARACTER_SPRITES[body] || 'imp';
  return `<div class="sprite-wrap ${cls}">
    <div class="ground-shadow" aria-hidden="true"></div>
    <img class="char-sprite" src="assets/sprites/${sprite}.webp" alt="${label}" draggable="false">
  </div>`;
}

export function heroSVG() {
  return characterSprite('hero', 'Wren the Alchemist', 'hero-sprite');
}

export function enemySVG(def, uid) {
  return characterSprite(def.body, def.name, `enemy-sprite enemy-${def.body}`);
}
