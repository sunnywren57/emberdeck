// EMBERDECK interface: renders every screen from engine state, turns clicks
// and keys into plays, and animates damage numbers, shakes and sounds.

import { CARD_BY_ID, cardText, ENEMY_BY_ID, RELIC_BY_ID, POTION_BY_ID, ROOM_INFO } from './data.js';
import { icon, heroSVG, enemySVG } from './art.js';
import { sfx, isMuted, setMuted, startAmbient } from './audio.js';

const $ = (sel, root = document) => root.querySelector(sel);

export class UI {
  constructor(game, restart) {
    this.game = game;
    this.restart = restart;
    this.selected = null; // hand index awaiting a target
    this.overlay = null; // 'deck' | 'pause' | 'help' | 'upgrade' | 'remove'
    this.busy = false;
    this.logLine = '';
  }

  // ---------- shared pieces ----------
  cardHTML(inst, opts = {}) {
    const def = CARD_BY_ID[inst.id];
    const classes = ['card', `type-${def.type}`, `rarity-${def.rarity}`];
    if (opts.static) classes.push('static');
    if (opts.sold) classes.push('sold');
    if (opts.unaffordable) classes.push('unaffordable');
    if (opts.selected) classes.push('selected');
    const style = opts.fan ? `style="transform: rotate(${opts.fan.rot}deg) translateY(${opts.fan.y}px); z-index:${opts.fan.z}"` : '';
    return `<div class="${classes.join(' ')}" ${style} ${opts.attrs || ''} role="button"
      aria-label="${def.name}, cost ${def.cost}, ${cardText(def, inst.up)}">
      <div class="cost">${def.cost}</div>
      ${opts.keyHint ? `<div class="key-hint">${opts.keyHint}</div>` : ''}
      <div class="card-name">${def.name}${inst.up ? ' +' : ''}</div>
      <div class="card-art">${icon(def.icon)}</div>
      <div class="card-type">${def.type.toUpperCase()}</div>
      <div class="card-text">${cardText(def, inst.up)}</div>
      <div class="card-rarity">${def.rarity}${inst.up ? ' · upgraded' : ''}</div>
    </div>`;
  }

  topbarHTML() {
    const g = this.game;
    if (g.screen === 'title') {
      return `<span class="brand">EMBERDECK</span><span class="spacer"></span>
        <button class="icon-btn" data-act="mute" title="Mute (M)">${isMuted() ? '✕' : '♪'}</button>`;
    }
    const node = g.current ? g.nodeById(g.current) : null;
    const room = node ? `Floor ${node.row + 1} / 9 · ${ROOM_INFO[node.type].name}` : 'The climb begins';
    const relics = g.relics.map((id) => {
      const r = RELIC_BY_ID[id];
      return `<div class="relic-chip" title="${r.name} — ${r.text}">${icon(r.icon)}</div>`;
    }).join('');
    const potions = g.potions.map((id, i) => id
      ? `<div class="potion-slot full" data-potion="${i}" style="color:${POTION_BY_ID[id].color}" title="${POTION_BY_ID[id].name} — ${POTION_BY_ID[id].text}">${icon('potion')}</div>`
      : '<div class="potion-slot" title="Empty potion slot">·</div>').join('');
    return `<span class="brand">EMBERDECK</span>
      <span class="pill hp">♥ ${g.hp} / ${g.maxHp}</span>
      <span class="pill gold">${icon('coin')} ${g.gold}</span>
      <span class="pill floor">${room}</span>
      <span class="pill deckpill" data-act="deck" title="View your deck (V)">${icon('deck')} Deck ${g.deck.length}</span>
      <span class="relic-row">${relics}</span>
      <span class="spacer"></span>
      <span class="potion-row">${potions}</span>
      <button class="icon-btn" data-act="mute" title="Mute (M)">${isMuted() ? '✕' : '♪'}</button>
      <button class="icon-btn" data-act="pause" title="Pause (Esc)">Ⅱ</button>`;
  }

  render() {
    $('#topbar').innerHTML = this.topbarHTML();
    const g = this.game;
    const screens = {
      title: () => this.titleHTML(), map: () => this.mapHTML(), battle: () => this.battleHTML(),
      reward: () => this.rewardHTML(), shop: () => this.shopHTML(), rest: () => this.restHTML(),
      event: () => this.eventHTML(), treasure: () => this.treasureHTML(),
      victory: () => this.endHTML(true), defeat: () => this.endHTML(false),
    };
    $('#screen').innerHTML = (screens[g.screen] || screens.title)();
    this.renderOverlay();
    this.bind();
    $('#status').textContent = this.logLine || g.log[g.log.length - 1] || '';
  }

  // ---------- screens ----------
  titleHTML() {
    return `<div class="center-col">
      <div>
        <h1 class="title-logo">EMBERDECK</h1>
        <p class="subtitle">54 CARDS &nbsp;·&nbsp; 15 ROOMS &nbsp;·&nbsp; 9 RELICS &nbsp;·&nbsp; 1 EMBER KING</p>
      </div>
      <p style="max-width:640px;font-size:17px;line-height:1.55;color:#e8dfc8">
        A little alchemist climbs a burning clock-tower, fighting ember spirits with a deck of
        potion, flame and frost cards. Read their intents, build a deck that sings, and take
        the crown of coals from the Ember King.</p>
      <button class="big-btn" data-act="start">▶ &nbsp;CLIMB THE TOWER</button>
      <div class="howto">
        <div class="tip panel"><b>${icon('deck')}Play cards</b>Click a card, then a glowing enemy. Keys 1–7 pick a card, A/S/D aim, Space ends your turn.</div>
        <div class="tip panel"><b>${icon('eye')}Read intents</b>Every spirit telegraphs its next move. Block the big hits, burn the rest.</div>
        <div class="tip panel"><b>${icon('tower')}Choose your road</b>15 rooms branch upward — elites guard relics, rests heal or upgrade, shops sell power.</div>
        <div class="tip panel"><b>${icon('flame')}Combine statuses</b>Burn ticks, Frost weakens attacks, Vulnerable amplifies damage. Stack them.</div>
      </div>
    </div>`;
  }

  mapHTML() {
    const g = this.game;
    const open = new Set(g.reachable().map((n) => n.id));
    const pos = (n) => {
      const y = 94 - n.row * 10.35;
      const x = n.cols === 1 ? 50 : 26 + n.col * 48;
      return { x, y };
    };
    let links = '';
    for (const n of g.map) {
      for (const nextId of n.next) {
        const a = pos(n); const b = pos(g.nodeById(nextId));
        const next = g.nodeById(nextId);
        const lit = n.done && (next.done || g.current === nextId);
        links += `<line x1="${a.x}%" y1="${a.y}%" x2="${b.x}%" y2="${b.y}%"
          stroke="${lit ? '#ffb03a' : '#4d8a90'}" stroke-width="${lit ? 4 : 3}"
          stroke-dasharray="${lit ? '0' : '7 7'}" opacity="${lit ? 0.95 : 0.9}"/>`;
      }
    }
    const nodes = g.map.map((n) => {
      const { x, y } = pos(n);
      const cls = ['map-node', n.cols === 2 && n.col === 0 ? 'label-left' : 'label-right'];
      if (n.type === 'boss') cls.push('boss-node');
      if (n.done) cls.push('done');
      if (g.current === n.id) cls.push('current');
      if (open.has(n.id) && !n.done) cls.push('open');
      return `<div class="${cls.join(' ')}" style="left:${x}%;top:${y}%"
        ${open.has(n.id) && !n.done ? `data-node="${n.id}" role="button"` : ''}
        title="${ROOM_INFO[n.type].name}">${icon(ROOM_INFO[n.type].icon)}
        <span class="node-label">${ROOM_INFO[n.type].name}${n.done ? ' ✓' : ''}</span></div>`;
    }).join('');
    return `<div class="map-wrap">
      <div class="map-title">THE BURNING CLOCK-TOWER</div>
      <div class="map-sub">15 rooms to the Ember King — choose your next room</div>
      <div class="map-board"><svg class="links">${links}</svg>${nodes}</div>
    </div>`;
  }

  intentHTML(enemy) {
    const intent = this.game.intentOf(enemy);
    const labels = {
      attack: `${icon('attack')} ${intent.amt}${intent.hits > 1 ? ` × ${intent.hits}` : ''} <small>ATTACK</small>`,
      defend: `${icon('defend')} +${intent.amt} <small>BLOCK</small>`,
      buff: `${icon('buff')} +${intent.amt} <small>STRENGTH</small>`,
      curse: `${icon('curse')} <small>CURSE ${intent.amt}</small>`,
    };
    return `<div class="intent ${intent.kind}" title="Next move: ${intent.kind}">${labels[intent.kind]}</div>`;
  }

  statusChips(enemy) {
    const chips = [];
    if (enemy.burn) chips.push(`<span class="status-chip burn">${icon('flame')} Burn ${enemy.burn}</span>`);
    if (enemy.frost) chips.push(`<span class="status-chip frost">${icon('frost')} Frost ${enemy.frost}</span>`);
    if (enemy.vuln) chips.push(`<span class="status-chip vuln">${icon('curse')} Vulnerable ${enemy.vuln}</span>`);
    if (enemy.str) chips.push(`<span class="status-chip str">${icon('buff')} Strength ${enemy.str}</span>`);
    return chips.join('');
  }

  battleHTML() {
    const g = this.game;
    const c = g.combat;
    const selectedDef = this.selected !== null && c.hand[this.selected]
      ? CARD_BY_ID[c.hand[this.selected].id] : null;
    const aiming = selectedDef && selectedDef.target;

    const powerNames = {
      innerFurnace: 'Inner Furnace', frostAura: 'Frost Aura', emberHeart: 'Ember Heart',
      sharpenedMind: 'Sharpened Mind', thickSkin: 'Thick Skin', burningRage: 'Burning Rage',
      frozenCore: 'Frozen Core', alchemistsLoop: "Alchemist's Loop", crownOfAsh: 'Crown of Ash',
      perpetualMotion: 'Perpetual Motion', heartOfWinter: 'Heart of Winter', livingFlame: 'Living Flame',
    };
    const heroChips = [
      c.str ? `<span class="status-chip str">${icon('buff')} Strength ${c.str}</span>` : '',
      ...Object.entries(c.powers).map(([k, v]) => `<span class="status-chip power">${icon('gem')} ${powerNames[k] || k} ${v}</span>`),
    ].join('');

    const enemies = c.enemies.map((enemy) => {
      const def = ENEMY_BY_ID[enemy.defId];
      const dead = enemy.hp <= 0;
      return `<div class="fighter ${enemy.boss ? 'boss' : ''} ${dead ? 'dead' : ''} ${aiming && !dead ? 'targetable' : ''}"
          data-enemy="${enemy.uid}">
        ${dead ? '' : this.intentHTML(enemy)}
        <div class="body">${enemySVG(def, enemy.uid)}</div>
        <div class="nameplate">
          <div class="fname">${enemy.name}${enemy.elite ? ' ★' : ''}</div>
          <div class="hpbar"><div class="fill" style="width:${Math.max(0, (enemy.hp / enemy.maxHp) * 100)}%"></div>
            <span>♥ ${enemy.hp} / ${enemy.maxHp}</span></div>
          ${enemy.block ? `<div class="block-chip">${icon('defend')} ${enemy.block} Block</div>` : ''}
          <div class="status-row">${this.statusChips(enemy)}</div>
        </div>
      </div>`;
    }).join('');

    const mid = (c.hand.length - 1) / 2;
    const hand = c.hand.map((inst, i) => this.cardHTML(inst, {
      keyHint: i + 1,
      selected: this.selected === i,
      unaffordable: CARD_BY_ID[inst.id].cost > c.energy,
      fan: { rot: (i - mid) * 4.2, y: Math.abs(i - mid) * 5, z: 10 + i },
      attrs: `data-hand="${i}"`,
    })).join('');

    const pips = Array.from({ length: Math.max(c.maxEnergy, c.energy) }, (_, i) =>
      `<i class="${i < c.energy ? 'on' : ''}"></i>`).join('');

    return `<div class="battle">
      <div class="battle-log">${this.logLine || g.log[g.log.length - 1] || ''}</div>
      <div class="arena">
        <div class="hero-side">
          <div class="fighter hero" data-hero="1">
            <div class="body">${heroSVG()}</div>
            <div class="nameplate">
              <div class="fname">Wren the Alchemist</div>
              <div class="hpbar hero-hp"><div class="fill" style="width:${(g.hp / g.maxHp) * 100}%"></div>
                <span>♥ ${g.hp} / ${g.maxHp}</span></div>
              ${c.block ? `<div class="block-chip">${icon('defend')} ${c.block} Block</div>` : ''}
              <div class="status-row">${heroChips}</div>
            </div>
          </div>
        </div>
        <div class="enemy-side">${enemies}</div>
      </div>
      <div class="hand-zone">
        <div class="energy-orb" title="Energy: spend it on cards">
          <div class="energy-num">${c.energy}/${c.maxEnergy}</div>
          <div class="energy-label">ENERGY</div>
          <div class="energy-pips">${pips}</div>
        </div>
        <div class="pile draw" title="Draw pile">${icon('deck')}<span class="pile-count">${c.drawPile.length}</span><span class="pile-label">DRAW</span></div>
        <div class="hand">${hand || '<p style="color:#a7e8e0;font-weight:700;padding-bottom:60px">No cards in hand — end your turn.</p>'}</div>
        <div class="pile discard" title="Discard pile">${icon('deck')}<span class="pile-count">${c.discard.length}</span><span class="pile-label">DISCARD</span></div>
        <button class="end-turn" data-act="end-turn" ${this.busy ? 'disabled' : ''}>END<br>TURN ⏎</button>
      </div>
    </div>`;
  }

  lootLineHTML() {
    const r = this.game.reward;
    const bits = [`<span class="pill gold">${icon('coin')} +${r.gold} gold</span>`];
    if (r.potion) bits.push(`<span class="pill" style="color:${POTION_BY_ID[r.potion].color}">${icon('potion')} ${POTION_BY_ID[r.potion].name}</span>`);
    if (r.relic) bits.push(`<span class="pill gold">${icon(RELIC_BY_ID[r.relic].icon)} Relic: ${RELIC_BY_ID[r.relic].name} — ${RELIC_BY_ID[r.relic].text}</span>`);
    return `<div class="loot-line">${bits.join('')}</div>`;
  }

  rewardHTML() {
    const r = this.game.reward;
    return `<div class="center-col">
      <div class="reward-banner">✦ VICTORY ✦</div>
      ${this.lootLineHTML()}
      <p class="subtitle" style="font-size:18px">Choose a card for your deck (${this.game.deck.length} cards)</p>
      <div class="choice-row">${r.cards.map((inst) => this.cardHTML(inst, { static: true, attrs: `data-reward="${inst.uid}"` })).join('')}</div>
      <button class="ghost-btn" data-act="skip-reward">Skip — keep the deck lean</button>
    </div>`;
  }

  treasureHTML() {
    return `<div class="center-col">
      <div style="font-size:110px;color:#f5b83d">${icon('chest')}</div>
      <div class="reward-banner">A TREASURE OF THE TOWER</div>
      ${this.lootLineHTML()}
      <button class="big-btn" data-act="claim-treasure">TAKE IT ALL</button>
    </div>`;
  }

  shopHTML() {
    const g = this.game;
    const s = g.shop;
    const price = (amount) => `<div class="price-tag ${g.gold < amount ? 'cant' : ''}">${icon('coin')} ${amount}</div>`;
    const cards = s.cards.map((item) => `<div class="shop-item">
      ${this.cardHTML(item.inst, { static: true, sold: item.sold, attrs: `data-buy="${item.inst.uid}"` })}
      ${item.sold ? '<div class="price-tag">SOLD</div>' : price(item.price)}</div>`).join('');
    const relic = s.relic ? `<div class="shop-item"><div class="service-card ${s.relicSold ? 'sold' : ''}" data-act="buy-relic">
      ${icon(RELIC_BY_ID[s.relic].icon)}<b>${RELIC_BY_ID[s.relic].name}</b><p>${RELIC_BY_ID[s.relic].text}</p></div>
      ${s.relicSold ? '<div class="price-tag">SOLD</div>' : price(s.relicPrice)}</div>` : '';
    const potion = `<div class="shop-item"><div class="service-card ${s.potionSold ? 'sold' : ''}" data-act="buy-potion">
      <span style="color:${POTION_BY_ID[s.potion].color}">${icon('potion')}</span>
      <b>${POTION_BY_ID[s.potion].name}</b><p>${POTION_BY_ID[s.potion].text}</p></div>
      ${s.potionSold ? '<div class="price-tag">SOLD</div>' : price(s.potionPrice)}</div>`;
    const remove = `<div class="shop-item"><div class="service-card ${s.removed ? 'sold' : ''}" data-act="remove-card">
      ${icon('curse')}<b>Forget a Card</b><p>The moth-eaten shopkeeper eats one card from your deck, forever.</p></div>
      ${s.removed ? '<div class="price-tag">DONE</div>' : price(s.removePrice)}</div>`;
    return `<div class="center-col" style="justify-content:flex-start;padding-top:16px;gap:13px">
      <div class="reward-banner" style="font-size:34px">THE MOTH-EATEN SHOP</div>
      <p class="subtitle" style="font-size:16px">“Everything must go. The tower is, after all, on fire.” &nbsp;·&nbsp; You have ${icon('coin')} ${g.gold}</p>
      <div class="shop-grid">${cards}${relic}${potion}${remove}</div>
      <button class="big-btn" data-act="leave-shop">LEAVE THE SHOP →</button>
    </div>`;
  }

  restHTML() {
    const heal = Math.round(this.game.maxHp * 0.3);
    return `<div class="center-col">
      <div style="font-size:100px">${icon('campfire')}</div>
      <div class="reward-banner">A QUIET LANDING</div>
      <p style="font-size:17px;color:#e8dfc8;max-width:560px">For a moment the tower is only warm, not burning.
        Rest, or hone one card until it glows.</p>
      <div class="choice-row">
        <div class="service-card" data-act="rest-heal" style="width:210px;height:230px">
          ${icon('heart')}<b>Rest</b><p>Heal ${heal} HP (30% of max).<br>Currently ${this.game.hp} / ${this.game.maxHp} HP.</p></div>
        <div class="service-card" data-act="rest-upgrade" style="width:210px;height:230px">
          ${icon('hammer')}<b>Hone a Card</b><p>Upgrade one card in your deck forever — bigger numbers, same cost.</p></div>
      </div>
    </div>`;
  }

  eventHTML() {
    const ev = this.game.event;
    const body = ev.resolved
      ? `<p style="margin-top:16px;color:#ffd98a;font-weight:700">${ev.resolved}</p>
         <div class="event-choices"><button class="event-choice" data-act="event-done">→ Climb on</button></div>`
      : `<div class="event-choices">${ev.choices.map((choice, i) =>
          `<button class="event-choice" data-event="${i}">→ ${choice.label}</button>`).join('')}</div>`;
    return `<div class="center-col">
      <div class="panel event-card">
        <div class="event-icon">${icon(ev.icon)}</div>
        <h2>${ev.title}</h2>
        <p>${ev.text}</p>
        ${body}
      </div>
    </div>`;
  }

  endHTML(won) {
    const g = this.game;
    const s = g.stats;
    const stat = (num, label) => `<div class="stat-box panel"><div class="stat-num">${num}</div><div class="stat-label">${label}</div></div>`;
    return `<div class="center-col">
      <div style="font-size:96px;color:${won ? '#f5b83d' : '#64748b'}">${icon(won ? 'crown' : 'skull')}</div>
      <h1 class="title-logo" style="font-size:64px">${won ? 'THE KING FALLS' : 'THE TOWER WINS'}</h1>
      <p style="max-width:620px;font-size:17.5px;line-height:1.55;color:#e8dfc8">${won
        ? 'The Ember King’s crown of coals cools in your hands. Below, the clock-tower ticks quietly for the first time in a hundred years. Wren pockets a warm ember, for luck.'
        : 'The ember spirits dim their lights, almost gently. Somewhere below, a little alchemist will try the climb again — with a better deck.'}</p>
      <div class="stats-grid">
        ${stat(s.roomsCleared, 'ROOMS CLIMBED')}${stat(g.deck.length, 'CARDS IN DECK')}${stat(g.relics.length, 'RELICS FOUND')}
        ${stat(s.cardsPlayed, 'CARDS PLAYED')}${stat(s.damageDealt, 'DAMAGE DEALT')}${stat(s.goldEarned, 'GOLD EARNED')}
      </div>
      <button class="big-btn" data-act="again">↻ &nbsp;CLIMB AGAIN</button>
    </div>`;
  }

  // ---------- overlays ----------
  renderOverlay() {
    const el = $('#overlay');
    if (!this.overlay) { el.className = ''; el.innerHTML = ''; return; }
    const g = this.game;
    let inner = '';
    if (this.overlay === 'deck' || this.overlay === 'upgrade' || this.overlay === 'remove') {
      const titles = {
        deck: `YOUR DECK — ${g.deck.length} CARDS`,
        upgrade: 'CHOOSE A CARD TO HONE',
        remove: 'CHOOSE A CARD TO FORGET',
      };
      const pool = this.overlay === 'upgrade' ? g.deck.filter((c) => !c.up) : g.deck;
      const sorted = [...pool].sort((a, b) => CARD_BY_ID[a.id].name.localeCompare(CARD_BY_ID[b.id].name));
      inner = `<h2>${titles[this.overlay]}</h2>
        <div class="deck-grid">${sorted.map((inst) => this.cardHTML(inst, {
          static: true, attrs: `data-pick="${inst.uid}"`,
        })).join('') || '<p>Nothing to upgrade — every card already glows.</p>'}</div>
        <button class="ghost-btn" data-act="close-overlay">Close</button>`;
    } else if (this.overlay === 'pause') {
      inner = `<h2>PAUSED</h2>
        <p style="color:#e8dfc8;margin-bottom:20px">The tower holds its breath.</p>
        <div style="display:flex;flex-direction:column;gap:11px;align-items:center">
          <button class="big-btn" data-act="close-overlay">▶ RESUME</button>
          <button class="ghost-btn" data-act="help">How to play</button>
          <button class="ghost-btn" data-act="mute">${isMuted() ? 'Unmute' : 'Mute'} sound (M)</button>
          <button class="ghost-btn" data-act="again">Abandon run &amp; restart</button>
        </div>`;
    } else if (this.overlay === 'help') {
      inner = `<h2>HOW TO PLAY</h2>
        <div style="text-align:left;max-width:640px;margin:0 auto 20px;line-height:1.65;font-size:16px;color:#e8dfc8">
          <p><b style="color:#ffd98a">Goal.</b> Climb 15 rooms and defeat the Ember King. If your HP reaches 0, the run ends.</p>
          <p><b style="color:#ffd98a">Your turn.</b> You have 3 Energy and draw 5 cards. Click a card to play it; attacks then need a glowing target. Space or the END TURN orb passes play.</p>
          <p><b style="color:#ffd98a">Intents.</b> The badge above each spirit is its next move — attack damage, block, strength or a curse. Plan around it.</p>
          <p><b style="color:#ffd98a">Statuses.</b> Burn damages at the start of the enemy turn. Frost reduces its attack. Vulnerable makes it take 50% more card damage. Strength adds damage to every hit.</p>
          <p><b style="color:#ffd98a">Between fights.</b> Draft 1 of 3 cards, spend gold in shops, rest to heal or upgrade, and collect 9 possible relics and potions.</p>
          <p><b style="color:#ffd98a">Keys.</b> 1–7 card · A/S/D aim · Space/E end turn · V deck · Esc pause · M mute.</p>
        </div>
        <button class="big-btn" data-act="close-overlay">BACK TO THE CLIMB</button>`;
    }
    el.className = 'open';
    el.innerHTML = `<div class="panel overlay-panel">${inner}</div>`;
    el.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => this.action(b.dataset.act)));
    el.querySelectorAll('[data-pick]').forEach((cardEl) => cardEl.addEventListener('click', () => this.pickCard(Number(cardEl.dataset.pick))));
  }

  pickCard(uid) {
    const g = this.game;
    if (this.overlay === 'upgrade') { sfx.power(); g.restUpgrade(uid); this.overlay = null; }
    else if (this.overlay === 'remove') {
      if (g.removeCard(uid)) { sfx.coin(); this.overlay = null; }
      else { this.logLine = 'The shopkeeper shakes his head — not enough gold, or the deck is too thin.'; }
    } else { this.overlay = null; }
    this.render();
  }

  // ---------- actions ----------
  action(act) {
    const g = this.game;
    startAmbient();
    if (act === 'mute') { setMuted(!isMuted()); }
    else if (act === 'start') { sfx.power(); g.startRun(); this.logLine = g.log[0]; }
    else if (act === 'again') { this.restart(); return; }
    else if (act === 'deck') { this.overlay = 'deck'; sfx.click(); }
    else if (act === 'pause') { this.overlay = 'pause'; sfx.click(); }
    else if (act === 'help') { this.overlay = 'help'; }
    else if (act === 'close-overlay') { this.overlay = null; sfx.click(); }
    else if (act === 'end-turn') { this.endTurn(); return; }
    else if (act === 'skip-reward') { sfx.click(); g.skipRewardCard(); this.logLine = 'You climb on, deck unchanged.'; }
    else if (act === 'claim-treasure') { sfx.coin(); g.claimTreasure(); this.logLine = 'Treasure pocketed. Onward and upward.'; }
    else if (act === 'leave-shop') { sfx.click(); g.finishNode(); this.logLine = 'The shop bell tinkles behind you.'; }
    else if (act === 'buy-relic') { if (g.buyRelic()) sfx.power(); }
    else if (act === 'buy-potion') { if (g.buyPotion()) sfx.potion(); else this.logLine = 'No room — your potion belt is full, or gold is short.'; }
    else if (act === 'remove-card') { this.overlay = 'remove'; }
    else if (act === 'rest-heal') { sfx.potion(); g.restHeal(); this.logLine = 'Warmth, quiet, and a mended coat.'; }
    else if (act === 'rest-upgrade') { this.overlay = 'upgrade'; }
    else if (act === 'event-done') { sfx.click(); g.finishNode(); this.logLine = 'The stair spirals on.'; }
    this.render();
  }

  bind() {
    document.querySelectorAll('[data-act]').forEach((el) => {
      if (el.closest('#overlay')) return;
      el.addEventListener('click', (e) => { e.stopPropagation(); this.action(el.dataset.act); });
    });
    document.querySelectorAll('[data-node]').forEach((el) => el.addEventListener('click', () => {
      startAmbient(); sfx.select();
      this.game.enterNode(this.game.nodeById(el.dataset.node));
      this.selected = null;
      this.logLine = this.game.log[this.game.log.length - 1] || '';
      this.render();
    }));
    document.querySelectorAll('[data-hand]').forEach((el) => el.addEventListener('click', (e) => {
      e.stopPropagation();
      this.clickHand(Number(el.dataset.hand));
    }));
    document.querySelectorAll('[data-enemy]').forEach((el) => el.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.selected !== null) this.playSelected(Number(el.dataset.enemy));
    }));
    document.querySelectorAll('[data-reward]').forEach((el) => el.addEventListener('click', () => {
      sfx.card();
      this.game.takeRewardCard(Number(el.dataset.reward));
      this.logLine = 'A new card joins the deck.';
      this.render();
    }));
    document.querySelectorAll('[data-buy]').forEach((el) => el.addEventListener('click', () => {
      if (this.game.buyCard(Number(el.dataset.buy))) sfx.coin();
      else this.logLine = 'Not enough gold for that one.';
      this.render();
    }));
    document.querySelectorAll('[data-event]').forEach((el) => el.addEventListener('click', () => {
      sfx.select();
      this.game.resolveEvent(Number(el.dataset.event));
      this.render();
    }));
    document.querySelectorAll('[data-potion]').forEach((el) => el.addEventListener('click', (e) => {
      e.stopPropagation();
      this.clickPotion(Number(el.dataset.potion));
    }));
  }

  clickHand(index) {
    const g = this.game;
    if (this.busy || g.screen !== 'battle') return;
    startAmbient();
    const inst = g.combat.hand[index];
    if (!inst) return;
    const def = CARD_BY_ID[inst.id];
    if (def.cost > g.combat.energy) {
      this.logLine = `Not enough Energy for ${def.name} (needs ${def.cost}).`;
      sfx.click();
      this.render();
      return;
    }
    if (def.target) {
      this.selected = this.selected === index ? null : index;
      sfx.select();
      this.logLine = this.selected === null ? '' : `${def.name} — choose a target (A/S/D or click).`;
      this.render();
    } else {
      this.selected = index;
      this.playSelected(null);
    }
  }

  playSelected(targetUid) {
    const g = this.game;
    if (this.selected === null || this.busy) return;
    const events = g.playCard(this.selected, targetUid);
    this.selected = null;
    this.announce(events);
    this.render();
    this.floatEvents(events);
  }

  clickPotion(slot) {
    const g = this.game;
    if (g.screen !== 'battle') {
      if (g.potions[slot] === 'healing-draught' && g.hp < g.maxHp) {
        g.potions[slot] = null;
        g.heal(14);
        sfx.potion();
        this.logLine = 'Healing Draught: +14 HP.';
        this.render();
      } else {
        this.logLine = 'Potions are for battle — except a Healing Draught.';
        this.render();
      }
      return;
    }
    if (this.busy) return;
    const events = g.usePotion(slot);
    sfx.potion();
    this.announce(events);
    this.render();
    this.floatEvents(events);
  }

  endTurn() {
    const g = this.game;
    if (this.busy || g.screen !== 'battle') return;
    this.selected = null;
    this.busy = true;
    sfx.turn();
    const events = g.endTurn();
    this.announce(events, true);
    this.render();
    this.floatEvents(events);
    setTimeout(() => {
      this.busy = false;
      if (g.combat) g.combat.busy = false;
      if (g.screen === 'battle') {
        this.logLine = `Turn ${g.combat.turn} — the spirits show their intents.`;
      }
      this.render();
    }, 950);
  }

  announce(events, enemyPhase = false) {
    const lines = [];
    for (const ev of events) {
      if (ev.kind === 'play') lines.push(`You play ${ev.card}.`);
      if (ev.kind === 'death') lines.push(`${ev.name} bursts into harmless sparks!`);
      if (ev.kind === 'enemyAttack') lines.push(`${ev.name} attacks for ${ev.amount}${ev.hits > 1 ? ` × ${ev.hits}` : ''}.`);
      if (ev.kind === 'enemyDefend') lines.push(`${ev.name} gathers ${ev.amount} Block.`);
      if (ev.kind === 'enemyBuff') lines.push(`${ev.name} grows stronger (+${ev.amount} Strength).`);
      if (ev.kind === 'enemyCurse') lines.push(`${ev.name} curses you — Strength and Block wither.`);
      if (ev.kind === 'reward') lines.push(`Victory! +${ev.gold} gold.`);
      if (ev.kind === 'victory') { sfx.victory(); }
    }
    if (lines.length) this.logLine = lines[lines.length - 1];
    if (events.some((e) => e.kind === 'heroDmg' && e.amount >= 10)) {
      document.getElementById('stage').classList.add('screen-shake');
      setTimeout(() => document.getElementById('stage').classList.remove('screen-shake'), 450);
    }
    if (!enemyPhase && events.some((e) => e.kind === 'play')) sfx.card();
  }

  floatEvents(events) {
    const stage = document.getElementById('stage').getBoundingClientRect();
    const spawn = (selector, text, color, size = 30) => {
      const el = document.querySelector(selector);
      const box = el ? el.getBoundingClientRect() : stage;
      const floater = document.createElement('div');
      floater.className = 'floater';
      floater.textContent = text;
      floater.style.left = `${box.left - stage.left + box.width / 2 + (Math.random() * 44 - 22)}px`;
      floater.style.top = `${box.top - stage.top + box.height * 0.34}px`;
      floater.style.color = color;
      floater.style.fontSize = `${size}px`;
      document.getElementById('floaters').appendChild(floater);
      setTimeout(() => floater.remove(), 1300);
    };
    let delay = 0;
    for (const ev of events) {
      const at = delay;
      delay += 110;
      setTimeout(() => {
        if (ev.kind === 'dmg') {
          spawn(`[data-enemy="${ev.target}"]`, ev.amount > 0 ? `-${ev.amount}` : 'BLOCKED',
            ev.source === 'burn' ? '#ffb03a' : '#ff8a5c', ev.amount >= 14 ? 42 : 31);
          if (ev.amount > 0) (ev.amount >= 14 ? sfx.bigHit : sfx.hit)();
          const el = document.querySelector(`[data-enemy="${ev.target}"]`);
          if (el) { el.classList.add('hit'); setTimeout(() => el.classList.remove('hit'), 400); }
        } else if (ev.kind === 'heroDmg') {
          spawn('[data-hero]', ev.amount > 0 ? `-${ev.amount}` : 'BLOCKED', ev.amount > 0 ? '#ff8f8f' : '#a7e8e0', 32);
          if (ev.amount > 0) sfx.hurt(); else sfx.block();
        } else if (ev.kind === 'block') { spawn('[data-hero]', `Block +${ev.amount}`, '#a7e8e0', 27); sfx.block(); }
        else if (ev.kind === 'heal' && ev.amount > 0) spawn('[data-hero]', `+${ev.amount} HP`, '#86efac', 28);
        else if (ev.kind === 'energy') spawn('[data-hero]', `+${ev.amount} Energy`, '#ffd98a', 27);
        else if (ev.kind === 'gold') { spawn('[data-hero]', `+${ev.amount} gold`, '#ffd98a', 25); sfx.coin(); }
        else if (ev.kind === 'status') spawn(ev.target === 'hero' ? '[data-hero]' : `[data-enemy="${ev.target}"]`, ev.label, '#ffe9b8', 21);
        else if (ev.kind === 'power') { spawn('[data-hero]', `✦ ${ev.label}`, '#d8b4fe', 25); sfx.power(); }
        else if (ev.kind === 'death') sfx.death();
      }, at);
    }
    if (this.game.screen === 'defeat') sfx.defeat();
  }

  // ---------- keyboard ----------
  key(event) {
    const k = event.key.toLowerCase();
    if (k === 'm') { this.action('mute'); return; }
    if (k === 'escape') {
      if (this.overlay) { this.overlay = null; this.render(); }
      else if (this.game.screen !== 'title') { this.overlay = 'pause'; this.render(); }
      return;
    }
    if (this.overlay) return;
    const g = this.game;
    if (g.screen === 'title' && (k === 'enter' || k === ' ')) { this.action('start'); return; }
    if (k === 'v') { this.overlay = 'deck'; this.render(); return; }
    if (g.screen !== 'battle' || this.busy) return;
    if (k >= '1' && k <= '9') { this.clickHand(Number(k) - 1); return; }
    if (['a', 's', 'd'].includes(k) && this.selected !== null) {
      const alive = g.combat.enemies.filter((e) => e.hp > 0);
      const target = alive['asd'.indexOf(k)];
      if (target) this.playSelected(target.uid);
      return;
    }
    if (k === ' ' || k === 'e' || k === 'enter') { event.preventDefault(); this.endTurn(); }
  }
}
