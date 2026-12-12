// Original SVG art, drawn in code: card icons, the alchemist, the ember
// spirits and the burning clock-tower behind them. No image files at all.

const P = {
  flame: '<path d="M50 6 C58 24 78 34 78 58 a28 28 0 1 1 -56 0 C22 40 34 30 40 18 C42 28 46 32 50 34 C46 24 47 14 50 6Z"/><path opacity=".55" fill="#fff3c4" d="M50 44 C56 54 64 58 64 70 a14 14 0 1 1 -28 0 C36 60 44 54 50 44Z"/>',
  dart: '<path d="M14 86 L74 26 l12-12 -4 20 -56 56z"/><path opacity=".6" d="M74 26 l-16 4 12 12z"/><circle cx="24" cy="76" r="5" fill="#fff3c4"/>',
  slash: '<path d="M18 82 C40 60 62 38 84 14 l4 14 C66 52 44 72 24 88z"/><path opacity=".5" d="M12 62 C30 48 46 32 58 16 l6 8 C50 42 32 56 16 68z"/>',
  twin: '<path d="M34 10 C40 24 52 30 52 46 a18 18 0 1 1 -36 0 C16 32 26 24 34 10Z"/><path opacity=".75" d="M68 22 C73 33 83 38 83 50 a15 15 0 1 1 -30 0 C53 40 61 34 68 22Z"/>',
  frost: '<path d="M50 6 v88 M14 28 l72 44 M86 28 L14 72" stroke="currentColor" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="50" cy="50" r="10" fill="#eafcff"/>',
  dagger: '<path d="M62 6 L84 28 L44 68 L30 54z"/><path d="M30 54 l-16 22 8 8 22-16z" opacity=".7"/><rect x="34" y="58" width="18" height="8" rx="3" transform="rotate(45 43 62)"/>',
  bell: '<path d="M50 12 a30 30 0 0 1 30 30 c0 16 5 24 10 30 H10 c5-6 10-14 10-30 a30 30 0 0 1 30-30Z"/><circle cx="50" cy="84" r="8"/><rect x="42" y="2" width="16" height="10" rx="4"/>',
  hammer: '<rect x="18" y="12" width="56" height="26" rx="7"/><rect x="40" y="34" width="13" height="56" rx="6" transform="rotate(18 46 62)"/><path opacity=".5" d="M24 18 h44 v6 H24z"/>',
  rain: '<path d="M26 10 l-8 34 M50 6 l-8 38 M74 10 l-8 34" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><path d="M18 62 h64 M26 78 h48" stroke="currentColor" stroke-width="7" stroke-linecap="round" opacity=".6"/>',
  backdraft: '<path d="M84 50 a34 34 0 1 1 -12-25" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"/><path d="M86 8 l-2 26 -24-8z"/><path opacity=".65" d="M50 36 C55 45 62 48 62 58 a12 12 0 1 1 -24 0 C38 50 45 45 50 36Z"/>',
  lance: '<path d="M50 2 L62 34 L54 34 L58 96 L42 96 L46 34 L38 34z"/><path opacity=".55" fill="#eafcff" d="M50 2 L56 30 L44 30z"/>',
  volley: '<path d="M12 30 L64 18 l-6 14z M10 56 L68 48 l-8 14z M16 82 L66 76 l-6 12z"/><circle cx="84" cy="24" r="7"/><circle cx="86" cy="55" r="7" opacity=".75"/><circle cx="80" cy="82" r="7" opacity=".5"/>',
  crucible: '<path d="M18 34 h64 l-8 44 a10 10 0 0 1 -10 8 H36 a10 10 0 0 1 -10-8z"/><path opacity=".6" d="M24 44 h52 l-3 16 H27z"/><path d="M38 28 C42 18 48 22 50 12 C54 20 60 18 62 28z" fill="#ffd98a"/>',
  phoenix: '<path d="M50 30 C34 8 14 8 6 22 C18 24 22 32 20 42 C30 38 38 42 42 52 L34 84 L50 66 L66 84 L58 52 C62 42 70 38 80 42 C78 32 82 24 94 22 C86 8 66 8 50 30Z"/><circle cx="50" cy="40" r="7" fill="#fff3c4"/>',
  bite: '<path d="M14 30 C30 14 70 14 86 30 L78 52 L66 34 L54 56 L42 34 L30 52 L22 34z"/><path opacity=".65" d="M20 76 C36 88 64 88 80 76 L72 60 L60 76 L50 60 L40 76 L28 60z"/>',
  burst: '<path d="M50 4 L58 32 L86 16 L70 42 L98 44 L72 58 L90 82 L62 70 L56 98 L44 72 L16 88 L30 60 L2 52 L30 40 L14 14 L42 30z"/><circle cx="50" cy="52" r="11" fill="#fff3c4"/>',
  mirror: '<ellipse cx="50" cy="42" rx="30" ry="36"/><ellipse cx="50" cy="42" rx="20" ry="26" fill="#dff6ff" opacity=".85"/><path d="M42 78 h16 l4 16 H38z"/>',
  roar: '<circle cx="38" cy="50" r="24"/><path d="M66 28 a30 30 0 0 1 0 44 M80 16 a46 46 0 0 1 0 68" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><circle cx="38" cy="50" r="10" fill="#fff3c4"/>',
  comet: '<circle cx="68" cy="68" r="20"/><path opacity=".8" d="M56 52 L10 10 L34 14 L22 30 L44 30 L34 48z"/><circle cx="62" cy="62" r="6" fill="#fff3c4"/>',
  crown: '<path d="M10 78 L16 34 L38 56 L50 22 L62 56 L84 34 L90 78z"/><rect x="10" y="80" width="80" height="10" rx="4"/><circle cx="50" cy="64" r="7" fill="#e5484d"/><circle cx="28" cy="68" r="5" fill="#7dd3c8"/><circle cx="72" cy="68" r="5" fill="#7dd3c8"/>',
  shield: '<path d="M50 4 L88 16 V46 C88 72 70 88 50 98 C30 88 12 72 12 46 V16z"/><path opacity=".45" fill="#ffffff" d="M50 14 L78 23 V46 C78 66 65 79 50 87 C35 79 22 66 22 46 V23z"/>',
  kindle: '<path d="M22 78 L78 40 M30 88 L84 56" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M44 14 C50 26 62 30 62 44 a16 16 0 1 1 -32 0 C30 32 38 26 44 14Z" fill="#ffd98a"/>',
  quench: '<path d="M28 8 h44 l-6 34 a16 16 0 0 1 -32 0z"/><path d="M50 58 C56 68 64 72 64 82 a14 14 0 1 1 -28 0 C36 72 44 68 50 58Z" opacity=".8"/>',
  smoke: '<path d="M28 84 a18 18 0 0 1 4-35 a22 22 0 0 1 42-6 a16 16 0 0 1 2 41z" opacity=".85"/><path d="M34 62 a10 10 0 0 1 18-6" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>',
  breath: '<path d="M14 36 h44 a14 14 0 1 0 -14-14 M8 56 h58 a14 14 0 1 1 -14 14 M18 76 h30" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>',
  ward: '<path d="M50 4 L88 16 V46 C88 72 70 88 50 98 C30 88 12 72 12 46 V16z"/><path d="M50 24 v44 M32 36 l36 22 M68 36 L32 58" stroke="#eafcff" stroke-width="6" stroke-linecap="round"/>',
  potion: '<path d="M40 6 h20 v14 l14 20 a26 26 0 1 1 -48 0 l14-20z"/><path opacity=".55" fill="#ffffff" d="M30 58 a18 18 0 0 0 40 0z"/><circle cx="44" cy="70" r="4" fill="#ffffff"/><circle cx="58" cy="78" r="3" fill="#ffffff"/>',
  wind: '<path d="M10 30 h52 a13 13 0 1 0 -13-13 M6 52 h66 a13 13 0 1 1 -13 13 M16 74 h34" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>',
  eye: '<path d="M4 50 C24 22 76 22 96 50 C76 78 24 78 4 50Z"/><circle cx="50" cy="50" r="17" fill="#123"/><circle cx="50" cy="50" r="8" fill="#ffd98a"/>',
  iron: '<path d="M26 92 V44 a24 24 0 0 1 48 0 v48z"/><circle cx="38" cy="44" r="5" fill="#ffffff" opacity=".7"/><circle cx="62" cy="44" r="5" fill="#ffffff" opacity=".7"/><path d="M26 68 h48" stroke="#ffffff" stroke-width="6" opacity=".5"/>',
  freeze: '<rect x="14" y="14" width="72" height="72" rx="12" opacity=".8"/><path d="M50 24 v52 M28 36 l44 28 M72 36 L28 64" stroke="#eafcff" stroke-width="7" stroke-linecap="round"/>',
  embershield: '<path d="M50 4 L88 16 V46 C88 72 70 88 50 98 C30 88 12 72 12 46 V16z"/><path d="M50 26 C56 38 66 42 66 56 a16 16 0 1 1 -32 0 C34 44 44 38 50 26Z" fill="#ffd98a"/>',
  transmute: '<circle cx="50" cy="50" r="38"/><path d="M50 24 v52 M36 36 a14 10 0 1 0 28 0 a14 10 0 1 1 -28 0" fill="none" stroke="#7a4a12" stroke-width="7" stroke-linecap="round"/>',
  cauldron: '<path d="M14 40 h72 a36 30 0 0 1 -72 0Z"/><ellipse cx="50" cy="40" rx="36" ry="9" fill="#a7f3d0"/><circle cx="38" cy="34" r="6" fill="#a7f3d0"/><circle cx="60" cy="30" r="8" fill="#a7f3d0"/><path d="M28 84 l-6 10 M72 84 l6 10" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',
  step: '<path d="M20 84 C34 60 44 44 62 30 l10 12 C58 56 46 70 34 90z"/><path opacity=".55" d="M8 62 C18 46 28 34 42 24 l8 10 C38 44 28 56 18 70z"/><circle cx="80" cy="20" r="7" fill="#fff3c4"/>',
  stoke: '<path d="M16 88 L70 34 M26 96 L82 48" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M62 8 C68 20 80 24 80 38 a15 15 0 1 1 -30 0 C50 26 56 20 62 8Z" fill="#ffd98a"/>',
  permafrost: '<path d="M10 88 L34 34 L48 60 L62 22 L90 88z"/><path opacity=".6" fill="#eafcff" d="M62 22 L72 46 L62 54 L52 46z M34 34 L42 52 L34 58 L26 52z"/>',
  blood: '<path d="M50 4 C62 28 82 42 82 64 a32 32 0 1 1 -64 0 C18 42 38 28 50 4Z"/><path opacity=".5" fill="#ffffff" d="M36 58 a14 14 0 0 0 12 20 a18 18 0 0 1 -12-20Z"/>',
  clock: '<circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="33" fill="#fdf6e3"/><path d="M50 50 V28 M50 50 L66 60" stroke="#334155" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="50" r="5" fill="#334155"/>',
  coat: '<path d="M36 10 L14 30 L28 44 V90 h44 V44 L86 30 L64 10 a14 14 0 0 1 -28 0Z"/><path opacity=".45" fill="#ffffff" d="M50 26 L62 90 H38z"/>',
  elixir: '<path d="M40 4 h20 v18 l16 24 a28 28 0 1 1 -52 0 l16-24z"/><path fill="#f9a8d4" opacity=".85" d="M28 62 a22 22 0 0 0 44 0z"/><path d="M50 34 l3 8 8 1 -6 6 2 8 -7-4 -7 4 2-8 -6-6 8-1z" fill="#fff3c4"/>',
  ashphoenix: '<path d="M50 34 C36 12 16 10 8 24 C20 26 24 34 22 44 C32 40 40 44 44 54 L36 86 L50 70 L64 86 L56 54 C60 44 68 40 78 44 C76 34 80 26 92 24 C84 10 64 12 50 34Z" opacity=".9"/><circle cx="50" cy="46" r="6" fill="#ffffff"/>',
  furnace: '<rect x="16" y="18" width="68" height="74" rx="8"/><rect x="34" y="44" width="32" height="34" rx="14" fill="#2b1608"/><path d="M50 48 C55 57 62 60 62 69 a12 12 0 1 1 -24 0 C38 61 45 57 50 48Z" fill="#ffb03a"/><rect x="42" y="4" width="16" height="16" rx="3"/>',
  aura: '<circle cx="50" cy="50" r="16"/><path d="M50 6 v14 M50 80 v14 M6 50 h14 M80 50 h14 M18 18 l10 10 M72 72 l10 10 M82 18 L72 28 M28 72 L18 82" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',
  heart: '<path d="M50 88 C20 62 10 44 10 30 a20 20 0 0 1 40-6 a20 20 0 0 1 40 6 c0 14-10 32-40 58Z"/><path opacity=".5" fill="#ffffff" d="M28 26 a10 10 0 0 1 12 6 a14 14 0 0 0 -12-6Z"/>',
  mind: '<path d="M50 14 a30 26 0 0 1 30 26 a24 24 0 0 1 -12 22 v14 H32 V62 a24 24 0 0 1 -12-22 a30 26 0 0 1 30-26Z"/><path d="M50 20 v52" stroke="#ffffff" stroke-width="5" opacity=".55"/>',
  skin: '<path d="M30 92 V40 a20 20 0 0 1 40 0 v52z"/><path opacity=".5" d="M30 58 h40 M30 76 h40" stroke="#ffffff" stroke-width="6"/>',
  rage: '<path d="M50 4 C56 20 74 28 74 52 a24 24 0 1 1 -48 0 C26 34 40 26 44 14 C46 22 49 25 52 26 C49 18 48 10 50 4Z"/><circle cx="40" cy="56" r="4" fill="#2b1608"/><circle cx="60" cy="56" r="4" fill="#2b1608"/><path d="M38 70 q12 8 24 0" stroke="#2b1608" stroke-width="5" fill="none" stroke-linecap="round"/>',
  core: '<path d="M50 4 L86 28 V72 L50 96 L14 72 V28z"/><path fill="#eafcff" d="M50 26 L68 40 V64 L50 78 L32 64 V40z"/>',
  loop: '<path d="M78 34 a32 32 0 1 0 6 26" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"/><path d="M88 8 l0 28 -26-6z"/><circle cx="50" cy="52" r="10"/>',
  ashcrown: '<path d="M10 78 L16 34 L38 56 L50 22 L62 56 L84 34 L90 78z" opacity=".85"/><rect x="10" y="80" width="80" height="10" rx="4"/><circle cx="50" cy="64" r="6" fill="#ffd98a"/>',
  motion: '<circle cx="34" cy="34" r="20"/><circle cx="68" cy="68" r="20" opacity=".7"/><path d="M48 44 L60 56" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>',
  winterheart: '<path d="M50 88 C20 62 10 44 10 30 a20 20 0 0 1 40-6 a20 20 0 0 1 40 6 c0 14-10 32-40 58Z"/><path d="M50 34 v30 M36 44 l28 16 M64 44 L36 60" stroke="#eafcff" stroke-width="5" stroke-linecap="round"/>',
  livingflame: '<path d="M50 4 C58 24 80 34 80 60 a30 30 0 1 1 -60 0 C20 40 34 28 40 16 C42 27 46 31 50 33 C46 22 47 12 50 4Z"/><circle cx="40" cy="60" r="4.5" fill="#2b1608"/><circle cx="60" cy="60" r="4.5" fill="#2b1608"/><path d="M40 74 q10 7 20 0" stroke="#2b1608" stroke-width="5" fill="none" stroke-linecap="round"/>',
  compass: '<circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="32" fill="#fdf6e3"/><path d="M50 24 L60 50 L50 76 L40 50z" fill="#e5484d"/><path d="M24 50 h52" stroke="#334155" stroke-width="5"/>',
  sun: '<circle cx="50" cy="50" r="24"/><path d="M50 4 v14 M50 82 v14 M4 50 h14 M82 50 h14 M16 16 l10 10 M74 74 l10 10 M84 16 L74 26 M26 74 L16 84" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>',
  kettle: '<path d="M26 42 h48 v34 a14 14 0 0 1 -14 14 H40 a14 14 0 0 1 -14-14z"/><path d="M74 50 L92 38 l6 10 -20 12z M26 54 L10 46 l4-10 14 8z"/><path d="M38 34 a12 10 0 0 1 24 0" fill="none" stroke="currentColor" stroke-width="7"/>',
  tongs: '<path d="M34 8 L46 62 L34 92 M66 8 L54 62 L66 92" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="58" r="8"/>',
  brain: '<path d="M50 16 a26 22 0 0 1 26 22 a20 20 0 0 1 -10 18 v16 H34 V56 a20 20 0 0 1 -10-18 a26 22 0 0 1 26-22Z"/><circle cx="50" cy="46" r="9" fill="#fff3c4"/>',
  lens: '<circle cx="42" cy="42" r="30"/><circle cx="42" cy="42" r="20" fill="#bfe9ff" opacity=".8"/><path d="M64 64 L90 90" stroke="currentColor" stroke-width="11" stroke-linecap="round"/>',
  haggle: '<path d="M50 14 a28 28 0 0 1 28 28 c0 14 5 22 9 27 H13 c4-5 9-13 9-27 a28 28 0 0 1 28-28Z"/><circle cx="50" cy="82" r="8"/><path d="M28 26 a26 26 0 0 1 14-10" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>',
  ironheart: '<path d="M50 88 C20 62 10 44 10 30 a20 20 0 0 1 40-6 a20 20 0 0 1 40 6 c0 14-10 32-40 58Z"/><path d="M34 34 h32 M50 24 v34" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity=".65"/>',
  flask: '<path d="M40 6 h20 v16 l14 22 a26 26 0 1 1 -48 0 l14-22z"/><path opacity=".55" fill="#ffffff" d="M28 62 a22 22 0 0 0 44 0z"/>',
  swords: '<path d="M18 12 L70 64 M82 12 L30 64" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M62 76 l14 14 M38 76 L24 90" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>',
  skull: '<path d="M50 6 a34 30 0 0 1 34 30 c0 14-7 20-14 24 v16 H30 V60 C23 56 16 50 16 36 a34 30 0 0 1 34-30Z"/><circle cx="36" cy="42" r="8" fill="#1c2433"/><circle cx="64" cy="42" r="8" fill="#1c2433"/><path d="M50 54 l-5 10 h10z" fill="#1c2433"/>',
  campfire: '<path d="M20 86 L80 66 M20 66 L80 86" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><path d="M50 8 C57 24 72 32 72 50 a22 22 0 1 1 -44 0 C28 34 42 26 46 15 C48 23 51 26 54 27 C51 20 50 13 50 8Z" fill="#ffb03a"/>',
  shop: '<path d="M14 38 L22 14 h56 l8 24 a12 12 0 0 1 -24 0 a12 12 0 0 1 -24 0 a12 12 0 0 1 -24 0Z"/><path d="M22 56 v34 h56 V56" fill="none" stroke="currentColor" stroke-width="8"/><rect x="40" y="66" width="20" height="24"/>',
  mystery: '<path d="M34 34 a17 17 0 1 1 24 15 c-6 3-8 7-8 13" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round"/><circle cx="50" cy="84" r="8"/>',
  chest: '<rect x="10" y="38" width="80" height="48" rx="7"/><path d="M10 44 a40 26 0 0 1 80 0z"/><rect x="42" y="42" width="16" height="22" rx="4" fill="#ffd98a"/><path d="M10 58 h80" stroke="#00000055" stroke-width="6"/>',
  book: '<path d="M50 24 C38 14 20 12 10 16 V84 C20 80 38 82 50 90 C62 82 80 80 90 84 V16 C80 12 62 14 50 24Z"/><path d="M50 24 v66" stroke="#00000044" stroke-width="6"/>',
  moth: '<ellipse cx="30" cy="38" rx="24" ry="16" transform="rotate(-28 30 38)"/><ellipse cx="70" cy="38" rx="24" ry="16" transform="rotate(28 70 38)"/><ellipse cx="50" cy="56" rx="11" ry="30"/><circle cx="50" cy="24" r="10"/><path d="M44 16 C36 6 28 4 20 6 M56 16 C64 6 72 4 80 6" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/>',
  coin: '<circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="29" fill="none" stroke="#7a4a12" stroke-width="6"/><path d="M50 32 v36 M38 42 a12 9 0 1 0 24 0 a12 9 0 1 1 -24 0" fill="none" stroke="#7a4a12" stroke-width="6" stroke-linecap="round"/>',
  deck: '<rect x="24" y="10" width="52" height="76" rx="8" transform="rotate(6 50 50)"/><rect x="24" y="10" width="52" height="76" rx="8" transform="rotate(-6 50 50)" opacity=".75"/><path d="M50 32 C54 41 61 44 61 53 a11 11 0 1 1 -22 0 C39 45 46 41 50 32Z" fill="#ffd98a"/>',
  energy: '<path d="M56 2 L18 56 h24 L34 98 L82 40 H54z"/>',
  attack: '<path d="M16 84 L72 28 M62 14 l24 24 -12 4 -16-16z M24 64 l12 12 -14 8z"/>',
  defend: '<path d="M50 4 L88 16 V46 C88 72 70 88 50 98 C30 88 12 72 12 46 V16z"/>',
  buff: '<path d="M50 6 L82 44 H62 v50 H38 V44 H18z"/>',
  curse: '<path d="M50 4 C62 28 82 42 82 64 a32 32 0 1 1 -64 0 C18 42 38 28 50 4Z"/><circle cx="40" cy="62" r="5" fill="#1c2433"/><circle cx="60" cy="62" r="5" fill="#1c2433"/>',
};

export function icon(name, cls = '') {
  const body = P[name] || P.flame;
  return `<svg class="icon ${cls}" viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor">${body}</g></svg>`;
}

export function backdropSVG() {
  let windows = '';
  for (let i = 0; i < 7; i++) {
    const x = 70 + i * 175, h = 150 + (i % 3) * 55;
    windows += `<path d="M${x} 470 v-${h} a42 42 0 0 1 84 0 v${h}z" fill="#0d2b33" stroke="#1e4a52" stroke-width="5"/>
      <path d="M${x + 42} ${470 - h - 40} v${h + 40} M${x} ${400 - h / 2} h84" stroke="#1e4a52" stroke-width="4"/>
      <circle cx="${x + 42}" cy="${430 - h / 2}" r="13" fill="#ffb03a" opacity="${0.16 + (i % 3) * 0.1}"/>`;
  }
  let gears = '';
  for (const [cx, cy, r, o] of [[150, 150, 105, .16], [1140, 120, 130, .13], [640, 66, 74, .1], [1010, 300, 62, .1]]) {
    let teeth = '';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      teeth += `<rect x="${cx + Math.cos(a) * r - 11}" y="${cy + Math.sin(a) * r - 11}" width="22" height="22" rx="5" transform="rotate(${i * 30} ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r})"/>`;
    }
    gears += `<g fill="#f5b83d" opacity="${o}">${teeth}<circle cx="${cx}" cy="${cy}" r="${r}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.42}" fill="#08161d"/></g>`;
  }
  return `<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#07131c"/><stop offset=".55" stop-color="#0b2530"/><stop offset="1" stop-color="#173a38"/>
      </linearGradient>
      <radialGradient id="glow" cx=".5" cy=".72" r=".75">
        <stop offset="0" stop-color="#ff9a3c" stop-opacity=".34"/><stop offset=".55" stop-color="#ff7a29" stop-opacity=".1"/><stop offset="1" stop-color="#ff7a29" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1280" height="720" fill="url(#sky)"/>
    <circle cx="640" cy="210" r="168" fill="none" stroke="#f5b83d" stroke-width="7" opacity=".2"/>
    <circle cx="640" cy="210" r="140" fill="#0a2029" opacity=".75"/>
    <path d="M640 210 V108 M640 210 L724 252" stroke="#f5b83d" stroke-width="10" stroke-linecap="round" opacity=".32"/>
    <circle cx="640" cy="210" r="13" fill="#f5b83d" opacity=".7"/>
    ${gears}${windows}
    <path d="M0 560 L1280 500 V720 H0Z" fill="#0a1d24"/>
    <path d="M0 560 L1280 500" stroke="#2a5a5e" stroke-width="5"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 160} 720 L${330 + i * 78} 528" stroke="#12333c" stroke-width="5"/>`).join('')}
    <rect width="1280" height="720" fill="url(#glow)"/>
  </svg>`;
}

export function heroSVG() {
  return `<svg viewBox="0 0 220 280" aria-hidden="true">
    <defs><linearGradient id="cloak" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2a9d8f"/><stop offset="1" stop-color="#14555a"/></linearGradient></defs>
    <ellipse cx="110" cy="262" rx="72" ry="14" fill="#000" opacity=".35"/>
    <path d="M110 34 C66 44 52 96 58 150 L40 258 C76 272 144 272 180 258 L162 150 C168 96 154 44 110 34Z" fill="url(#cloak)"/>
    <path d="M110 34 C84 42 72 76 76 118 L110 96 L144 118 C148 76 136 42 110 34Z" fill="#0f3d42"/>
    <circle cx="110" cy="88" r="34" fill="#ffd9b3"/>
    <path d="M76 84 a34 34 0 0 1 68 0 l-8-26 a30 24 0 0 0 -52 0z" fill="#5b3a24"/>
    <circle cx="97" cy="90" r="4.5" fill="#263238"/><circle cx="123" cy="90" r="4.5" fill="#263238"/>
    <path d="M98 108 q12 8 24 0" stroke="#a85b3a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="84" cy="102" r="6" fill="#ffb59a" opacity=".8"/><circle cx="136" cy="102" r="6" fill="#ffb59a" opacity=".8"/>
    <path d="M72 128 q38 20 76 0 l-6 26 q-32 14-64 0z" fill="#f5b83d"/>
    <path d="M58 150 C34 176 30 210 44 232 l26-8 C60 202 62 178 72 160z" fill="#1d7a72"/>
    <path d="M162 150 C190 168 200 196 192 222 l-28-6 C170 194 164 172 152 158z" fill="#1d7a72"/>
    <g><rect x="176" y="196" width="16" height="20" rx="4" fill="#8a5a2b"/>
    <path d="M178 216 h12 l10 16 a20 20 0 1 1 -32 0z" fill="#ffb03a"/>
    <circle cx="184" cy="242" r="17" fill="#ffcf7a" opacity=".55"/><circle cx="178" cy="238" r="4" fill="#fff3c4"/></g>
    <rect x="76" y="176" width="68" height="16" rx="7" fill="#6b4423"/>
    <rect x="100" y="174" width="20" height="20" rx="4" fill="#f5b83d"/>
    <path d="M84 192 l-6 52 M136 192 l6 52" stroke="#0f3d42" stroke-width="7" opacity=".5"/>
    <circle cx="82" cy="160" r="9" fill="#7dd3c8"/><circle cx="138" cy="160" r="9" fill="#e5484d"/>
  </svg>`;
}

const BODIES = {
  imp: (c, d) => `<path d="M110 52 C70 52 48 92 52 140 C40 190 66 238 110 238 C154 238 180 190 168 140 C172 92 150 52 110 52Z" fill="${c}"/>
    <path d="M66 62 C48 36 30 30 16 40 C30 48 40 62 46 78z M154 62 C172 36 190 30 204 40 C190 48 180 62 174 78z" fill="${d}"/>
    <path d="M58 196 q52 26 104 0 l-8 34 q-44 18-88 0z" fill="${d}" opacity=".55"/>`,
  hound: (c, d) => `<path d="M36 210 C30 150 62 108 110 104 C158 108 190 150 184 210 L168 244 H52z" fill="${c}"/>
    <path d="M58 118 L38 58 L88 92z M162 118 L182 58 L132 92z" fill="${d}"/>
    <ellipse cx="110" cy="176" rx="42" ry="32" fill="${d}"/><circle cx="110" cy="162" r="12" fill="#241016"/>
    <path d="M84 196 l8 18 10-16 M136 196 l-8 18 -10-16" fill="#fff8e6"/>`,
  wraith: (c, d) => `<path d="M110 30 C66 34 48 82 56 138 L42 246 L76 218 L96 250 L116 216 L140 248 L156 214 L180 242 L164 136 C172 80 154 34 110 30Z" fill="${c}" opacity=".94"/>
    <rect x="88" y="150" width="44" height="58" rx="9" fill="#2b1c08" stroke="${d}" stroke-width="6"/>
    <circle cx="110" cy="179" r="16" fill="#ffd98a"/><path d="M110 150 v-16 M96 134 h28" stroke="${d}" stroke-width="7" stroke-linecap="round"/>`,
  golem: (c, d) => `<path d="M52 84 L84 48 H140 L172 88 L182 238 H38z" fill="${c}"/>
    <path d="M52 84 L22 150 L44 238 L66 150z M172 88 L202 152 L180 238 L156 148z" fill="${d}"/>
    <path d="M70 150 h80 M84 196 h56" stroke="#ffb03a" stroke-width="7" stroke-linecap="round" opacity=".8"/>
    <circle cx="110" cy="176" r="15" fill="#ffb03a"/>`,
  serpent: (c, d) => `<path d="M56 246 C40 190 96 186 84 140 C74 100 130 96 124 58 L168 30 C186 78 140 104 152 142 C164 182 110 196 128 246z" fill="${c}"/>
    <path d="M124 58 L196 44 L172 86 L138 92z" fill="${d}"/><path d="M176 78 l22 8 -20 8z" fill="#e5484d"/>
    <path d="M70 214 q34-16 66 0 M76 168 q30-14 58 0" stroke="#ffffff" stroke-width="6" fill="none" opacity=".35"/>`,
  ringer: (c, d) => `<path d="M110 74 C72 78 56 118 62 168 L48 246 H172 L158 168 C164 118 148 78 110 74Z" fill="${c}"/>
    <path d="M110 8 a42 42 0 0 1 42 42 c0 12 4 18 8 23 H60 c4-5 8-11 8-23 a42 42 0 0 1 42-42Z" fill="${d}"/>
    <circle cx="110" cy="86" r="10" fill="#2b1c08"/>`,
  knight: (c, d) => `<path d="M64 92 h92 l14 146 H50z" fill="${c}"/>
    <path d="M74 92 V52 a36 36 0 0 1 72 0 v40z" fill="${d}"/>
    <path d="M110 16 C96 2 76 2 66 14 C82 16 92 26 96 40z" fill="#e5484d"/>
    <rect x="82" y="66" width="56" height="10" rx="5" fill="#ffb03a"/>
    <path d="M110 118 v92 M74 150 h72" stroke="#ffb03a" stroke-width="7" opacity=".75"/>
    <path d="M176 120 L206 60 l12 6 -26 66z" fill="#cfd8dc"/>`,
  moth: (c, d) => `<ellipse cx="52" cy="112" rx="52" ry="82" transform="rotate(-24 52 112)" fill="${c}"/>
    <ellipse cx="168" cy="112" rx="52" ry="82" transform="rotate(24 168 112)" fill="${c}"/>
    <circle cx="48" cy="96" r="17" fill="${d}"/><circle cx="172" cy="96" r="17" fill="${d}"/>
    <ellipse cx="110" cy="150" rx="34" ry="92" fill="${d}"/>
    <path d="M96 66 C78 34 56 24 34 28 M124 66 C142 34 164 24 186 28" stroke="${d}" stroke-width="8" fill="none" stroke-linecap="round"/>`,
  king: (c, d) => `<path d="M110 66 C58 74 40 132 48 196 L34 262 H186 L172 196 C180 132 162 74 110 66Z" fill="${c}"/>
    <path d="M52 78 L62 18 L92 52 L110 8 L128 52 L158 18 L168 78z" fill="#f5b83d"/>
    <circle cx="110" cy="60" r="11" fill="#e5484d"/><circle cx="72" cy="66" r="8" fill="#7dd3c8"/><circle cx="148" cy="66" r="8" fill="#7dd3c8"/>
    <path d="M64 168 q46 26 92 0 l-6 44 q-40 20-80 0z" fill="${d}"/>
    <circle cx="110" cy="196" r="19" fill="#ffd98a"/>
    <path d="M170 138 L198 58 l14 6 -24 82z" fill="#cfd8dc"/>
    <circle cx="176" cy="142" r="11" fill="${d}"/>`,
};

export function enemySVG(def, uid) {
  const c = `url(#body-${uid})`;
  const d = `hsl(${def.hue} 66% 28%)`;
  const big = def.id === 'ember-king';
  const eyes = def.body === 'hound'
    ? '<circle cx="76" cy="130" r="8" fill="#ffd98a"/><circle cx="144" cy="130" r="8" fill="#ffd98a"/>'
    : `<circle cx="86" cy="${big ? 118 : 112}" r="9" fill="#ffe9a8"/><circle cx="134" cy="${big ? 118 : 112}" r="9" fill="#ffe9a8"/>
       <circle cx="86" cy="${big ? 118 : 112}" r="4" fill="#2b1608"/><circle cx="134" cy="${big ? 118 : 112}" r="4" fill="#2b1608"/>`;
  const mouth = ['imp', 'wraith', 'king'].includes(def.body)
    ? `<path d="M84 ${big ? 146 : 142} q26 16 52 0" stroke="#2b1608" stroke-width="7" fill="none" stroke-linecap="round"/>
       <path d="M94 ${big ? 150 : 146} l6 14 7-12 M122 ${big ? 150 : 146} l6 14 7-12" fill="#fff8e6"/>` : '';
  return `<svg viewBox="0 0 220 280" aria-hidden="true" data-uid="${uid}">
    <defs><linearGradient id="body-${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="hsl(${def.hue} 78% 58%)"/>
      <stop offset=".55" stop-color="hsl(${def.hue} 72% 44%)"/>
      <stop offset="1" stop-color="hsl(${def.hue} 68% 30%)"/>
    </linearGradient></defs>
    <ellipse cx="110" cy="262" rx="76" ry="14" fill="#000" opacity=".38"/>
    ${BODIES[def.body](c, d)}
    <ellipse cx="80" cy="92" rx="26" ry="44" fill="#ffffff" opacity=".14" transform="rotate(-14 80 92)"/>
    ${eyes}${mouth}
  </svg>`;
}
