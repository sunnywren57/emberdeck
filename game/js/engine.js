// EMBERDECK engine: run state, the branching tower map, turn-based combat
// with readable intents, and every reward, shop, rest and event between.
// Pure logic — the UI renders state and animates the events returned here.

import {
  CARDS, CARD_BY_ID, STARTER_DECK, cardFx, ENEMIES, ELITES, BOSS,
  ENEMY_BY_ID, RELICS, POTIONS, EVENTS, MAP_ROWS,
} from './data.js';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let uidCounter = 1;
const makeCard = (id, up = false) => ({ uid: uidCounter++, id, up });

export class Game {
  constructor(seed = 1) {
    this.seed = seed;
    this.rng = mulberry32(seed);
    this.screen = 'title';
    this.maxHp = 80;
    this.hp = 80;
    this.gold = 99;
    this.deck = STARTER_DECK.map((id) => makeCard(id));
    this.relics = [];
    this.potionSlots = 3;
    this.potions = ['healing-draught', null, null];
    this.stats = { turns: 0, cardsPlayed: 0, damageDealt: 0, goldEarned: 0, roomsCleared: 0, enemiesBurned: 0 };
    this.map = this.buildMap();
    this.current = null; // node id the player stands on
    this.combat = null;
    this.reward = null;
    this.shop = null;
    this.event = null;
    this.log = [];
  }

  rand() { return this.rng(); }
  randInt(lo, hi) { return lo + Math.floor(this.rng() * (hi - lo + 1)); }
  pick(arr) { return arr[Math.floor(this.rng() * arr.length)]; }
  shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(this.rng() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  hasRelic(id) { return this.relics.includes(id); }

  buildMap() {
    const nodes = [];
    MAP_ROWS.forEach((row, r) => {
      row.forEach((type, i) => {
        nodes.push({
          id: `${r}-${i}`, row: r, col: i, cols: row.length, type,
          done: false, next: [],
        });
      });
    });
    for (const node of nodes) {
      const nextRow = nodes.filter((n) => n.row === node.row + 1);
      node.next = nextRow.map((n) => n.id);
    }
    return nodes;
  }

  nodeById(id) { return this.map.find((n) => n.id === id); }

  reachable() {
    if (!this.current) return this.map.filter((n) => n.row === 0);
    const cur = this.nodeById(this.current);
    return cur.next.map((id) => this.nodeById(id));
  }

  startRun() {
    this.screen = 'map';
    this.log = ['The tower door sighs open. Fifteen rooms to the King.'];
  }

  // ---------- entering rooms ----------
  enterNode(node) {
    this.current = node.id;
    this.stats.roomsCleared += 1;
    if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
      this.startCombat(node.type, node.row);
    } else if (node.type === 'shop') {
      this.openShop();
    } else if (node.type === 'rest') {
      this.screen = 'rest';
    } else if (node.type === 'treasure') {
      this.openTreasure();
    } else if (node.type === 'event') {
      this.event = { ...this.pick(EVENTS), resolved: null };
      this.screen = 'event';
    }
  }

  finishNode() {
    const node = this.nodeById(this.current);
    if (node) node.done = true;
    this.combat = null;
    this.reward = null;
    this.screen = 'map';
  }

  encounterFor(kind, row) {
    if (kind === 'boss') return [BOSS.id, 'cinder-imp'];
    if (kind === 'elite') return [this.pick(ELITES), this.pick(ENEMIES).id];
    const pool = ENEMIES.filter((e) => !ELITES.includes(e.id));
    const count = row === 0 ? 2 : this.randInt(2, 3);
    return Array.from({ length: count }, () => this.pick(pool).id);
  }

  startCombat(kind, row) {
    const enemies = this.encounterFor(kind, row).map((id, i) => {
      const def = ENEMY_BY_ID[id];
      const hp = Math.round(def.id === BOSS.id
        ? def.hp * 0.85
        : def.hp * 0.8 * (1 + row * 0.055) * (kind === 'elite' && i === 0 ? 1.25 : 1));
      return {
        uid: uidCounter++, defId: id, name: def.name, hp, maxHp: hp, block: 0,
        burn: 0, frost: 0, vuln: 0, str: 0, intentIdx: this.randInt(0, def.pattern.length - 1),
        elite: kind === 'elite' && i === 0, boss: id === BOSS.id, flash: 0,
      };
    });
    this.combat = {
      kind, row, enemies,
      drawPile: this.shuffle([...this.deck]),
      hand: [], discard: [], exhausted: [],
      energy: 3, maxEnergy: 3, turn: 1, block: 0, str: 0,
      powers: {}, thorns: 0, keepBlock: false, cardsThisTurn: 0, busy: false,
    };
    if (this.hasRelic('brass-compass')) this.combat.block += 6;
    if (this.hasRelic('pocket-sun')) this.combat.energy += 1;
    this.drawCards(5 + (this.hasRelic('second-brain') ? 1 : 0));
    this.screen = 'battle';
    this.log = [kind === 'boss' ? 'THE EMBER KING rises from his throne of coals.'
      : kind === 'elite' ? 'An elite spirit bars the stair!'
      : 'Ember spirits gather in the warm dark.'];
  }

  intentOf(enemy) {
    const def = ENEMY_BY_ID[enemy.defId];
    const base = def.pattern[enemy.intentIdx % def.pattern.length];
    const scale = Math.floor((this.combat?.row ?? 0) / 3);
    const amt = base.kind === 'attack'
      ? Math.max(3, base.amt - 2 + scale + enemy.str)
      : base.amt;
    return { ...base, amt };
  }

  drawCards(n) {
    const c = this.combat;
    for (let i = 0; i < n; i++) {
      if (c.hand.length >= 10) return;
      if (c.drawPile.length === 0) {
        if (c.discard.length === 0) return;
        c.drawPile = this.shuffle(c.discard);
        c.discard = [];
      }
      c.hand.push(c.drawPile.pop());
    }
  }

  burnBonus() {
    return (this.combat.powers.crownOfAsh || 0) + (this.hasRelic('ember-lens') ? 1 : 0);
  }

  damageEnemy(enemy, amount, events, source = 'card') {
    if (enemy.hp <= 0) return;
    let dmg = amount;
    if (enemy.vuln > 0 && source === 'card') dmg = Math.floor(dmg * 1.5);
    const blocked = Math.min(enemy.block, dmg);
    enemy.block -= blocked;
    dmg -= blocked;
    enemy.hp = Math.max(0, enemy.hp - dmg);
    enemy.flash = Date.now();
    this.stats.damageDealt += dmg;
    events.push({ kind: 'dmg', target: enemy.uid, amount: dmg, blocked, source });
    if (enemy.hp <= 0) events.push({ kind: 'death', target: enemy.uid, name: enemy.name });
  }

  damageHero(amount, events) {
    const c = this.combat;
    const blocked = Math.min(c.block, amount);
    c.block -= blocked;
    const dmg = amount - blocked;
    this.hp = Math.max(0, this.hp - dmg);
    events.push({ kind: 'heroDmg', amount: dmg, blocked });
    if (this.hp <= 0) this.screen = 'defeat';
  }

  heal(amount, events) {
    const healed = Math.min(this.maxHp - this.hp, amount);
    this.hp += healed;
    if (events) events.push({ kind: 'heal', amount: healed });
    return healed;
  }

  gainGold(amount) {
    this.gold += amount;
    if (amount > 0) this.stats.goldEarned += amount;
  }

  // ---------- playing cards ----------
  canPlay(handIdx) {
    const c = this.combat;
    if (!c || c.busy || this.screen !== 'battle') return false;
    const inst = c.hand[handIdx];
    return inst && CARD_BY_ID[inst.id].cost <= c.energy;
  }

  playCard(handIdx, targetUid = null) {
    const c = this.combat;
    const events = [];
    if (!this.canPlay(handIdx)) return events;
    const inst = c.hand[handIdx];
    const def = CARD_BY_ID[inst.id];
    const fx = cardFx(def, inst.up);
    const alive = c.enemies.filter((e) => e.hp > 0);
    let target = alive.find((e) => e.uid === targetUid) || alive[0];
    if (def.target && !target) return events;

    c.energy -= def.cost;
    c.hand.splice(handIdx, 1);
    c.cardsThisTurn += 1;
    this.stats.cardsPlayed += 1;
    events.push({ kind: 'play', card: def.name, cardType: def.type });

    if (c.powers.alchemistsLoop && c.cardsThisTurn % 3 === 0) {
      c.energy += c.powers.alchemistsLoop;
      events.push({ kind: 'energy', amount: c.powers.alchemistsLoop });
    }
    if (def.type === 'skill' && c.powers.heartOfWinter) c.block += c.powers.heartOfWinter;

    const applyStatus = (enemy) => {
      if (fx.burn) { enemy.burn += fx.burn + this.burnBonus(); this.stats.enemiesBurned += 1; events.push({ kind: 'status', target: enemy.uid, label: `Burn ${enemy.burn}` }); }
      if (fx.frost) { enemy.frost += fx.frost; events.push({ kind: 'status', target: enemy.uid, label: `Frost ${enemy.frost}` }); }
      if (fx.vuln) { enemy.vuln += fx.vuln; events.push({ kind: 'status', target: enemy.uid, label: `Vulnerable ${enemy.vuln}` }); }
      if (def.type === 'attack' && c.powers.frozenCore) enemy.frost += c.powers.frozenCore;
      if (def.type === 'attack' && c.powers.livingFlame) enemy.burn += c.powers.livingFlame;
    };

    if (def.type === 'attack') {
      const hits = fx.hits || 1;
      for (let h = 0; h < hits; h++) {
        const targets = fx.aoe ? c.enemies.filter((e) => e.hp > 0)
          : fx.random ? [this.pick(c.enemies.filter((e) => e.hp > 0))].filter(Boolean)
          : [target].filter((e) => e && e.hp > 0);
        for (const enemy of targets) {
          let dmg = (fx.dmg || 0) + c.str;
          if (fx.mirror) dmg += c.block;
          if (fx.bonus && enemy.burn > 0 && def.id === 'backdraft') dmg += fx.bonus;
          if (fx.bonus && enemy.frost > 0 && def.id === 'winter-bite') dmg += fx.bonus;
          if (fx.kingsbane && (enemy.elite || enemy.boss)) dmg *= 2;
          this.damageEnemy(enemy, dmg, events);
        }
      }
      const statusTargets = fx.aoe ? c.enemies.filter((e) => e.hp > 0) : [target].filter(Boolean);
      statusTargets.forEach(applyStatus);
    } else if (fx.target || fx.aoe) {
      const statusTargets = fx.aoe ? c.enemies.filter((e) => e.hp > 0) : [target].filter(Boolean);
      statusTargets.forEach(applyStatus);
    }

    if (fx.block) {
      let block = fx.block;
      if (fx.mirrorBlock) {
        const strongest = Math.max(0, ...c.enemies.filter((e) => e.hp > 0)
          .map((e) => { const i = this.intentOf(e); return i.kind === 'attack' ? i.amt * (i.hits || 1) : 0; }));
        block += strongest;
      }
      c.block += block;
      events.push({ kind: 'block', amount: block });
    }
    if (fx.str) { c.str += fx.str; events.push({ kind: 'status', target: 'hero', label: `Strength ${c.str}` }); }
    if (fx.heal) this.heal(fx.heal, events);
    if (fx.energy) { c.energy += fx.energy; events.push({ kind: 'energy', amount: fx.energy }); }
    if (fx.gold) { this.gainGold(fx.gold); events.push({ kind: 'gold', amount: fx.gold }); }
    if (fx.selfDmg) this.damageHero(fx.selfDmg, events);
    if (fx.thorns) c.thorns += fx.thorns;
    if (fx.keepBlock) c.keepBlock = true;
    if (fx.power) {
      const magnitude = fx.burn || fx.frost || fx.heal || fx.draw || fx.block || fx.str || fx.energy || 1;
      c.powers[fx.power] = (c.powers[fx.power] || 0) + magnitude;
      if (fx.power === 'burningRage') c.str += fx.str;
      events.push({ kind: 'power', label: def.name });
    }
    if (fx.draw) this.drawCards(fx.draw);
    if (fx.discardRandom && c.hand.length) {
      const idx = this.randInt(0, c.hand.length - 1);
      const [gone] = c.hand.splice(idx, 1);
      c.discard.push(gone);
      events.push({ kind: 'discard', label: CARD_BY_ID[gone.id].name });
    }

    if (def.type === 'power' || fx.exhaust) c.exhausted.push(inst);
    else c.discard.push(inst);

    this.checkCombatEnd(events);
    return events;
  }

  usePotion(slot) {
    const c = this.combat;
    const events = [];
    const id = this.potions[slot];
    if (!id || !c || c.busy) return events;
    this.potions[slot] = null;
    events.push({ kind: 'potion', label: id });
    if (id === 'healing-draught') this.heal(14, events);
    if (id === 'spark-tonic') { c.energy += 2; events.push({ kind: 'energy', amount: 2 }); }
    if (id === 'firebomb') c.enemies.filter((e) => e.hp > 0).forEach((e) => this.damageEnemy(e, 12, events, 'potion'));
    if (id === 'stoneskin') { c.block += 14; events.push({ kind: 'block', amount: 14 }); }
    if (id === 'giants-milk') { c.str += 2; events.push({ kind: 'status', target: 'hero', label: `Strength ${c.str}` }); }
    this.checkCombatEnd(events);
    return events;
  }

  checkCombatEnd(events) {
    const c = this.combat;
    if (!c || this.screen !== 'battle') return;
    if (c.enemies.every((e) => e.hp <= 0)) {
      if (c.kind === 'boss') {
        this.screen = 'victory';
        events.push({ kind: 'victory' });
        return;
      }
      if (this.hasRelic('mending-kettle')) this.heal(4, events);
      let gold = c.kind === 'elite' ? this.randInt(38, 55) : this.randInt(16, 30);
      if (this.hasRelic('gilded-tongs')) gold = Math.round(gold * 1.4);
      this.gainGold(gold);
      this.reward = {
        gold,
        cards: [this.randomRewardCard(), this.randomRewardCard(), this.randomRewardCard()],
        potion: this.rand() < 0.45 ? this.pick(POTIONS).id : null,
        relic: c.kind === 'elite' ? this.randomRelic() : null,
        taken: false,
      };
      this.screen = 'reward';
      events.push({ kind: 'reward', gold });
    }
  }

  randomRewardCard() {
    const roll = this.rand();
    const rarity = roll < 0.12 ? 'rare' : roll < 0.45 ? 'uncommon' : 'common';
    const pool = CARDS.filter((c) => c.rarity === rarity);
    return makeCard(this.pick(pool).id);
  }

  randomRelic() {
    const pool = RELICS.filter((r) => !this.relics.includes(r.id));
    return pool.length ? this.pick(pool).id : null;
  }

  takeRewardCard(uid) {
    const inst = this.reward?.cards.find((c) => c.uid === uid);
    if (inst) this.deck.push(inst);
    this.claimRewardExtras();
    this.finishNode();
  }

  skipRewardCard() {
    this.claimRewardExtras();
    this.finishNode();
  }

  claimRewardExtras() {
    if (!this.reward || this.reward.taken) return;
    this.reward.taken = true;
    if (this.reward.potion) this.addPotion(this.reward.potion);
    if (this.reward.relic) this.addRelic(this.reward.relic);
  }

  addPotion(id) {
    const slot = this.potions.indexOf(null);
    if (slot >= 0) { this.potions[slot] = id; return true; }
    return false;
  }

  addRelic(id) {
    if (!id || this.relics.includes(id)) return;
    this.relics.push(id);
    if (id === 'iron-heart') { this.maxHp += 12; this.heal(12); }
    if (id === 'bottomless-flask') {
      this.potionSlots += 1;
      this.potions.push(this.pick(POTIONS).id);
    }
  }

  endTurn() {
    const c = this.combat;
    const events = [];
    if (!c || c.busy || this.screen !== 'battle') return events;
    c.discard.push(...c.hand);
    c.hand = [];
    this.stats.turns += 1;

    for (const enemy of c.enemies) {
      if (enemy.hp <= 0 || this.hp <= 0) continue;
      if (enemy.burn > 0) {
        this.damageEnemy(enemy, enemy.burn, events, 'burn');
        enemy.burn = Math.max(0, enemy.burn - 1);
        if (enemy.hp <= 0) continue;
      }
      const intent = this.intentOf(enemy);
      enemy.intentIdx += 1;
      if (intent.kind === 'attack') {
        const perHit = Math.max(0, intent.amt - enemy.frost);
        for (let h = 0; h < (intent.hits || 1); h++) {
          this.damageHero(perHit, events);
          if (c.thorns) enemy.burn += c.thorns;
          if (this.hp <= 0) break;
        }
        events.push({ kind: 'enemyAttack', name: enemy.name, amount: perHit, hits: intent.hits || 1 });
      } else if (intent.kind === 'defend') {
        enemy.block += intent.amt;
        events.push({ kind: 'enemyDefend', name: enemy.name, amount: intent.amt });
      } else if (intent.kind === 'buff') {
        enemy.str += intent.amt;
        events.push({ kind: 'enemyBuff', name: enemy.name, amount: intent.amt });
      } else if (intent.kind === 'curse') {
        c.str = Math.max(0, c.str - intent.amt);
        if (c.block > 0) c.block = Math.max(0, c.block - intent.amt * 2);
        events.push({ kind: 'enemyCurse', name: enemy.name, amount: intent.amt });
      }
      enemy.frost = Math.max(0, enemy.frost - 1);
      enemy.vuln = Math.max(0, enemy.vuln - 1);
    }
    if (this.hp <= 0) return events;
    this.checkCombatEnd(events);
    if (this.screen !== 'battle') return events;

    // New player turn: block fades (unless Permafrost), powers tick.
    if (!c.keepBlock) c.block = 0;
    c.keepBlock = false;
    c.thorns = 0;
    c.turn += 1;
    c.cardsThisTurn = 0;
    c.energy = c.maxEnergy + (c.powers.perpetualMotion || 0);
    const p = c.powers;
    if (p.innerFurnace) {
      const alive = c.enemies.filter((e) => e.hp > 0);
      if (alive.length) this.pick(alive).burn += p.innerFurnace;
    }
    if (p.frostAura) c.enemies.forEach((e) => { if (e.hp > 0) e.frost += p.frostAura; });
    if (p.emberHeart) this.heal(p.emberHeart, events);
    if (p.thickSkin) c.block += p.thickSkin;
    if (p.burningRage) c.str += p.burningRage;
    this.drawCards(5 + (p.sharpenedMind || 0));
    events.push({ kind: 'newTurn', turn: c.turn });
    return events;
  }

  // ---------- shop / rest / treasure / event ----------
  openShop() {
    const discount = this.hasRelic('haggling-bell') ? 0.75 : 1;
    this.shop = {
      cards: Array.from({ length: 5 }, () => {
        const inst = this.randomRewardCard();
        const def = CARD_BY_ID[inst.id];
        const price = Math.round((def.rarity === 'rare' ? 150 : def.rarity === 'uncommon' ? 90 : 55) * discount);
        return { inst, price, sold: false };
      }),
      relic: this.randomRelic(),
      relicPrice: Math.round(160 * discount),
      relicSold: false,
      potion: this.pick(POTIONS).id,
      potionPrice: Math.round(50 * discount),
      potionSold: false,
      removePrice: 75,
      removed: false,
    };
    this.screen = 'shop';
  }

  buyCard(uid) {
    const item = this.shop.cards.find((c) => c.inst.uid === uid);
    if (!item || item.sold || this.gold < item.price) return false;
    this.gold -= item.price;
    item.sold = true;
    this.deck.push(item.inst);
    return true;
  }

  buyRelic() {
    if (!this.shop.relic || this.shop.relicSold || this.gold < this.shop.relicPrice) return false;
    this.gold -= this.shop.relicPrice;
    this.shop.relicSold = true;
    this.addRelic(this.shop.relic);
    return true;
  }

  buyPotion() {
    if (this.shop.potionSold || this.gold < this.shop.potionPrice) return false;
    if (!this.addPotion(this.shop.potion)) return false;
    this.gold -= this.shop.potionPrice;
    this.shop.potionSold = true;
    return true;
  }

  removeCard(uid) {
    if (this.shop.removed || this.gold < this.shop.removePrice) return false;
    const idx = this.deck.findIndex((c) => c.uid === uid);
    if (idx < 0 || this.deck.length <= 5) return false;
    this.gold -= this.shop.removePrice;
    this.deck.splice(idx, 1);
    this.shop.removed = true;
    return true;
  }

  restHeal() {
    this.heal(Math.round(this.maxHp * 0.3));
    this.finishNode();
  }

  restUpgrade(uid) {
    const inst = this.deck.find((c) => c.uid === uid);
    if (inst) inst.up = true;
    this.finishNode();
  }

  openTreasure() {
    const gold = this.randInt(35, 60);
    this.gainGold(gold);
    this.reward = { gold, cards: [], potion: this.pick(POTIONS).id, relic: this.randomRelic(), taken: false, treasure: true };
    this.screen = 'treasure';
  }

  claimTreasure() {
    this.claimRewardExtras();
    this.finishNode();
  }

  resolveEvent(choiceIdx) {
    const choice = this.event.choices[choiceIdx];
    const fx = choice.fx;
    const notes = [];
    if (fx.gold) {
      if (fx.gold < 0 && this.gold < -fx.gold) { notes.push('Not enough gold. The moth shrugs.'); this.event.resolved = notes.join(' '); return; }
      this.gainGold(fx.gold);
      notes.push(fx.gold > 0 ? `+${fx.gold} gold.` : `${fx.gold} gold.`);
    }
    if (fx.maxHp) { this.maxHp = Math.max(20, this.maxHp + fx.maxHp); this.hp = Math.min(this.hp, this.maxHp); notes.push(`${fx.maxHp} Max HP.`); }
    if (fx.hp) {
      if (fx.hp > 0) notes.push(`Healed ${this.heal(fx.hp)} HP.`);
      else { this.hp = Math.max(1, this.hp + fx.hp); notes.push(`Lost ${-fx.hp} HP.`); }
    }
    if (fx.relic) {
      const relic = this.randomRelic();
      if (relic) { this.addRelic(relic); notes.push('A relic, warm to the touch.'); }
    }
    if (fx.rareCard) {
      const pool = CARDS.filter((c) => c.rarity === 'rare');
      const inst = makeCard(this.pick(pool).id);
      this.deck.push(inst);
      notes.push(`Gained ${CARD_BY_ID[inst.id].name}.`);
    }
    if (fx.card) {
      const inst = this.randomRewardCard();
      this.deck.push(inst);
      notes.push(`Gained ${CARD_BY_ID[inst.id].name}.`);
    }
    if (fx.upgradeRandom) {
      const pool = this.deck.filter((c) => !c.up);
      if (pool.length) {
        const inst = this.pick(pool);
        inst.up = true;
        notes.push(`${CARD_BY_ID[inst.id].name} upgraded.`);
      }
    }
    if (fx.potion) notes.push(this.addPotion(this.pick(POTIONS).id) ? 'A potion for the road.' : 'Your potion belt is full.');
    this.event.resolved = notes.join(' ') || 'Nothing happens. The tower keeps its secrets.';
  }
}
