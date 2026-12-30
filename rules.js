// AD&D 2e tables and small helpers. Nothing here touches the screen or the network.

export const clean = v => String(v ?? '').replace(/[<>&"`]/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);
export const num = (v, d = 0) => { const n = Number(v); return v !== '' && v != null && Number.isFinite(n) ? n : d; };
export const int = (v, lo, hi, d) => Math.max(lo, Math.min(hi, Math.trunc(num(v, d))));
export const sg = n => (n < 0 ? '−' + -n : '+' + n);
let seq = 0;
export const uid = p => p + Date.now().toString(36) + (seq++).toString(36) + Math.floor(Math.random() * 1296).toString(36);
export const safeId = v => String(v ?? '').replace(/[^\w-]/g, '').slice(0, 80);

// ---------- dice ----------
export const die = n => 1 + Math.floor(Math.random() * n);
export function roll(expr) {                       // "2d6+1", "5", "d8-1", "2d6+1d4"
  const s = String(expr || '').toLowerCase().replace(/−/g, '-').replace(/\s/g, '');
  if (!/^[+-]?(\d*d(\d+|%)|\d+)([+-](\d*d(\d+|%)|\d+))*$/.test(s)) return null;
  let total = 0; const faces = [];
  for (const m of s.matchAll(/([+-]?)(?:(\d*)d(\d+|%)|(\d+))/g)) {
    const k = m[1] === '-' ? -1 : 1;
    if (m[4] !== undefined) { total += k * +m[4]; continue; }
    const n = Math.min(+(m[2] || 1), 100), side = m[3] === '%' ? 100 : Math.max(1, Math.min(+m[3], 1000));
    for (let i = 0; i < n; i++) { const f = die(side); faces.push(f); total += k * f; }
  }
  return { total, faces };
}
// Spell dice and durations may depend on caster level: {L} level, {2L} twice, {H} half (rounded up), {L10} level up to 10
export const byLevel = (s, L) => String(s ?? '').replace(/\{(2L|L10|L|H)\}/g, (_, k) => k === '2L' ? 2 * L : k === 'L10' ? Math.min(L, 10) : k === 'H' ? Math.min(5, Math.ceil(L / 2)) : L);

// ---------- abilities ----------
export const AB = [['str', 'Strength'], ['dex', 'Dexterity'], ['con', 'Constitution'], ['int', 'Intelligence'], ['wis', 'Wisdom'], ['cha', 'Charisma']];
export const EXC = { '': 'none', '01': '01 to 50', '51': '51 to 75', '76': '76 to 90', '91': '91 to 99', '00': '00' };
const strRow = (n, exc) => n >= 19 ? ({ 19: [3, 7], 20: [3, 8], 21: [4, 9], 22: [4, 10], 23: [5, 11], 24: [6, 12] }[n] || [7, 14]) : n === 18 ? ({ '01': [1, 3], 51: [2, 3], 76: [2, 4], 91: [2, 5], '00': [3, 6] }[exc] || [1, 2]) : n === 17 ? [1, 1] : n === 16 ? [0, 1] : n >= 8 ? [0, 0] : n >= 6 ? [-1, 0] : n >= 4 ? [-2, -1] : [-3, -1];
export const strHit = u => strRow(u.ab.str, isWarrior(u) ? u.exc : '')[0];
export const strDmg = u => strRow(u.ab.str, isWarrior(u) ? u.exc : '')[1];
export const dexHit = n => n >= 19 ? 3 : n >= 17 ? 2 : n === 16 ? 1 : n >= 6 ? 0 : n - 6;
export const dexAc = n => n >= 18 ? 4 : n >= 15 ? n - 14 : n >= 7 ? 0 : n - 7 < -4 ? -4 : n - 7;
export const wisSave = n => n >= 18 ? 4 : n >= 15 ? n - 14 : n >= 8 ? 0 : n >= 5 ? -1 : n === 4 ? -2 : -3;
export const conHp = (n, warrior) => n >= 17 ? (warrior ? Math.min(n - 14, 5) : 2) : n >= 15 ? n - 14 : n >= 7 ? 0 : n >= 4 ? -1 : -2;
export function gives(u, k) {
  const n = u.ab[k], out = [];
  if (k === 'str') { if (strHit(u)) out.push(sg(strHit(u)) + ' to hit'); if (strDmg(u)) out.push(sg(strDmg(u)) + ' damage'); }
  if (k === 'dex') { if (dexHit(n)) out.push(sg(dexHit(n)) + ' ranged'); if (dexAc(n)) out.push('AC ' + sg(-dexAc(n))); }
  if (k === 'con' && conHp(n, isWarrior(u))) out.push(sg(conHp(n, isWarrior(u))) + ' HP a level');
  if (k === 'wis' && wisSave(n)) out.push(sg(wisSave(n)) + ' spell saves');
  return out.join(', ') || 'No bonus';
}

// ---------- classes ----------
const X = (step, ...t) => ({ t, step });
export const CLASSES = {
  Fighter: { g: 'war', xp: X(250000, 0, 2000, 4000, 8000, 16000, 32000, 64000, 125000, 250000, 500000), pr: ['str'] },
  Paladin: { g: 'war', xp: X(300000, 0, 2250, 4500, 9000, 18000, 36000, 75000, 150000, 300000, 600000), pr: ['str', 'cha'] },
  Ranger: { g: 'war', xp: X(300000, 0, 2250, 4500, 9000, 18000, 36000, 75000, 150000, 300000, 600000), pr: ['str', 'dex', 'wis'] },
  Priest: { g: 'pri', xp: X(225000, 0, 1500, 3000, 6000, 13000, 27500, 55000, 110000, 225000, 450000), pr: ['wis'] },
  Druid: { g: 'pri', xp: X(750000, 0, 2000, 4000, 7500, 12500, 20000, 35000, 60000, 90000, 125000, 200000, 300000, 750000, 1500000), pr: ['wis', 'cha'] },
  Thief: { g: 'rog', xp: X(220000, 0, 1250, 2500, 5000, 10000, 20000, 40000, 70000, 110000, 160000, 220000), pr: ['dex'] },
  Bard: { g: 'rog', xp: X(220000, 0, 1250, 2500, 5000, 10000, 20000, 40000, 70000, 110000, 160000, 220000), pr: ['dex', 'cha'] },
  Wizard: { g: 'wiz', xp: X(375000, 0, 2500, 5000, 10000, 20000, 40000, 60000, 90000, 135000, 250000, 375000), pr: ['int'] }
};
export const nextXp = (c, l) => { const { t, step } = CLASSES[c].xp; return l < t.length ? t[l] : t[t.length - 1] + (l - t.length + 1) * step; };
export const isWarrior = u => (u.cls || []).some(c => CLASSES[c.c]?.g === 'war');
export const HITDIE = { war: [10, 9, 3], pri: [8, 9, 2], rog: [6, 10, 2], wiz: [4, 10, 1] }; // die, last level that rolls, then fixed
const thac0 = (g, l) => Math.max(1, g === 'war' ? 21 - l : g === 'pri' ? 20 - 2 * Math.floor((l - 1) / 3) : g === 'rog' ? 20 - Math.floor((l - 1) / 2) : 20 - Math.floor((l - 1) / 3));
export const SAVES = [['ppd', 'Poison, death'], ['rsw', 'Wands, staves'], ['pp', 'Petrify'], ['bw', 'Breath'], ['spl', 'Spells']];
const SV = {
  war: [[2, 14, 16, 15, 17, 17], [4, 13, 15, 14, 16, 16], [6, 11, 13, 12, 13, 14], [8, 10, 12, 11, 12, 13], [10, 8, 10, 9, 9, 11], [12, 7, 9, 8, 8, 10], [14, 5, 7, 6, 5, 8], [16, 4, 6, 5, 4, 7], [99, 3, 5, 4, 4, 6]],
  pri: [[3, 10, 14, 13, 16, 15], [6, 9, 13, 12, 15, 14], [9, 7, 11, 10, 13, 12], [12, 6, 10, 9, 12, 11], [15, 5, 9, 8, 11, 10], [18, 4, 8, 7, 10, 9], [99, 2, 6, 5, 8, 7]],
  rog: [[4, 13, 14, 12, 16, 15], [8, 12, 12, 11, 15, 13], [12, 11, 10, 10, 14, 11], [16, 10, 8, 9, 13, 9], [99, 9, 6, 8, 12, 7]],
  wiz: [[5, 14, 11, 13, 15, 12], [10, 13, 9, 11, 13, 10], [15, 11, 7, 9, 11, 8], [99, 10, 5, 7, 9, 6]]
};
const svRow = (g, l) => SV[g].find(r => l <= r[0]).slice(1);
export const saves = rows => Object.fromEntries(SAVES.map(([k], i) => [k, Math.min(...rows.map(r => r[i]))]));
export function classStats(u) {
  const cs = u.cls.filter(c => CLASSES[c.c]);
  if (!cs.length) return { th: 20, sv: { ppd: 16, rsw: 18, pp: 17, bw: 20, spl: 19 } };
  return { th: Math.min(...cs.map(c => thac0(CLASSES[c.c].g, c.l))), sv: saves(cs.map(c => svRow(CLASSES[c.c].g, c.l))) };
}
// House rule kept from the old Grimoire: 10% × (prime scores at 16+ ÷ all prime scores)
export function xpBonus(u) {
  const keys = [...new Set(u.cls.flatMap(c => CLASSES[c.c]?.pr || []))];
  return keys.length ? Math.floor(10 * keys.filter(k => u.ab[k] >= 16).length / keys.length) : 0;
}

// ---------- monsters ----------
export function hdParts(hd) { const s = String(hd || '1').trim(); if (/^(½|1\/2|0?\.5)/.test(s)) return { n: 0, p: 0 }; const m = s.match(/^(\d+)\s*([+-]\s*\d+)?/); return { n: m ? +m[1] : 1, p: m?.[2] ? +m[2].replace(/\s/g, '') : 0 }; }
export function monsterStats(hd) {
  const { n, p } = hdParts(hd), k = n + (p >= 3 ? 1 : 0), low = n < 1 || (n === 1 && p < 0);
  return { th: low ? 20 : Math.max(1, 19 - 2 * Math.floor((k - 1) / 2)), sv: low ? { ppd: 16, rsw: 18, pp: 17, bw: 20, spl: 19 } : saves([svRow('war', k)]) };
}
export const rollHd = hd => { const { n, p } = hdParts(hd); return Math.max(1, n < 1 ? die(4) : roll(n + 'd8').total + p); };
// name, hit dice, AC, attack, damage (a/b = several attacks), speed, morale, XP. From memory of the Monstrous Manual: every number can be edited.
export const MONSTERS = [
  ['Bandit', '1', 8, 'Short sword', '1d6', 3, 11, 15], ['Bugbear', '3+1', 5, 'Morning star', '2d4', 7, 11, 120], ['Carrion crawler', '3+1', 7, 'Tentacles', '1d2', 6, 14, 420],
  ['Dire wolf', '4+4', 6, 'Bite', '2d4', 6, 10, 270], ['Gargoyle', '4+4', 5, 'Claws, bite, horn', '1d3/1d3/1d6/1d4', 3, 11, 420], ['Gelatinous cube', '4', 8, 'Touch', '2d4', 6, 20, 650],
  ['Ghoul', '2', 6, 'Claws and bite', '1d3/1d3/1d6', 3, 12, 175], ['Giant rat', '1/2', 7, 'Bite', '1d3', 3, 7, 7], ['Giant spider', '4+4', 4, 'Bite', '1d8', 6, 13, 650],
  ['Giff', '4', 6, 'Heavy blade', '2d6', 6, 14, 175], ['Gnoll', '2', 5, 'Battle axe', '1d8', 7, 11, 35], ['Goblin', '1-1', 6, 'Short sword', '1d6', 3, 10, 15],
  ['Hill giant', '12+1', 3, 'Club', '2d6+7', 6, 14, 3000], ['Hobgoblin', '1+1', 5, 'Long sword', '1d8', 5, 11, 35], ['Kobold', '1/2', 7, 'Spear', '1d6', 6, 8, 7],
  ['Lizard man', '2+1', 5, 'Claws and bite', '1d2/1d2/1d6', 3, 14, 65], ['Mind flayer', '8+4', 5, 'Tentacle', '1d4/1d4/1d4/1d4', 3, 15, 9000], ['Minotaur', '6+3', 6, 'Axe', '1d8+2/2d4', 6, 17, 1400],
  ['Neogi', '5', 3, 'Claws and bite', '1d3/1d3/2d4', 3, 13, 975], ['Ogre', '4+1', 5, 'Club', '1d6+6', 6, 11, 270], ['Orc', '1', 6, 'Axe', '1d8', 5, 12, 15],
  ['Owlbear', '5+2', 5, 'Claws and bite', '1d6/1d6/2d6', 6, 13, 420], ['Pirate', '1', 8, 'Cutlass', '1d8', 5, 11, 15], ['Scavver', '2', 6, 'Bite', '1d6', 3, 9, 35],
  ['Skeleton', '1', 7, 'Rusty sword', '1d6', 5, 20, 65], ['Stirge', '1+1', 8, 'Bite', '1d3', 3, 8, 175], ['Troll', '6+6', 4, 'Claws and bite', '1d4+4/1d4+4/1d8+4', 6, 14, 1400],
  ['Umber hulk', '8+8', 2, 'Claws and bite', '3d4/3d4/1d10', 6, 14, 4000], ['Wight', '4+3', 5, 'Touch', '1d4', 3, 14, 1400], ['Wolf', '3', 7, 'Bite', '1d4+1', 3, 10, 120], ['Zombie', '2', 8, 'Slam', '1d8', 10, 20, 65]
].map(([name, hd, ac, wn, dice, spd, morale, xp]) => ({ name, hd, ac, wn, dice, spd, morale, xp, th: monsterStats(hd).th }));

// ---------- nonweapon proficiencies ----------
// name | slots | score | change to it | groups that learn it for the normal price
export const PROFS = `Agriculture|1|int|0|gen;Animal handling|1|wis|-1|gen;Animal training|1|wis|0|gen;Artistic ability|1|wis|0|gen;Blacksmithing|1|str|0|gen;Brewing|1|int|0|gen;Carpentry|1|str|0|gen;Cobbling|1|dex|0|gen;Cooking|1|int|0|gen;Dancing|1|dex|0|gen;Direction sense|1|wis|1|gen;Etiquette|1|cha|0|gen;Fire-building|1|wis|-1|gen;Fishing|1|wis|-1|gen;Heraldry|1|int|0|gen;Languages, modern|1|int|0|gen;Leatherworking|1|int|0|gen;Mining|2|wis|-3|gen;Pottery|1|dex|-2|gen;Riding, airborne|2|wis|-2|gen;Riding, land|1|wis|3|gen;Rope use|1|dex|0|gen;Seamanship|1|dex|1|gen;Seamstress or tailor|1|dex|-1|gen;Singing|1|cha|0|gen;Stonemasonry|1|str|-2|gen;Swimming|1|str|0|gen;Weather sense|1|wis|-1|gen;Weaving|1|int|-1|gen;Ancient history|1|int|-1|pri rog wiz;Astrology|2|int|0|pri wiz;Engineering|2|int|-3|pri wiz;Healing|2|wis|-2|pri;Herbalism|2|int|-2|pri wiz;Languages, ancient|1|int|0|pri wiz;Local history|1|cha|0|pri rog;Musical instrument|1|dex|-1|pri rog;Navigation|1|int|-2|pri war wiz;Reading and writing|1|int|1|pri wiz;Religion|1|wis|0|pri wiz;Spellcraft|1|int|-2|pri wiz;Appraising|1|int|0|rog;Blind-fighting|2|||rog war;Disguise|1|cha|-1|rog;Forgery|1|dex|-1|rog;Gaming|1|cha|0|rog war;Gem cutting|2|dex|-2|rog wiz;Juggling|1|dex|-1|rog;Jumping|1|str|0|rog;Reading lips|2|int|-2|rog;Set snares|1|dex|-1|rog war;Tightrope walking|1|dex|0|rog;Tumbling|1|dex|0|rog;Ventriloquism|1|int|-2|rog;Animal lore|1|int|0|war;Armorer|2|int|-2|war;Bowyer and fletcher|1|dex|-1|war;Charioteering|1|dex|2|war;Endurance|2|con|0|war;Hunting|1|wis|-1|war;Mountaineering|1|||war;Running|1|con|-6|war;Survival|2|int|0|war;Tracking|2|wis|0|war;Weaponsmithing|3|int|-3|war;Heraldry, space|1|int|0|gen;Navigation, wildspace|1|int|-2|pri wiz;Navigation, phlogiston|1|int|-2|pri wiz;Shipwright|1|dex|1|gen;Signaling|1|int|2|gen;Spacemanship|1|dex|1|gen;Zero-gravity combat|1|int|-2|war rog`
  .split(';').map(l => { const [n, s, a, m, g] = l.split('|'); return { n, s: +s, a, m: +m || 0, g: g.split(' ') }; }).sort((a, b) => a.n.localeCompare(b.n));
const LEARNS = { Fighter: 'war', Paladin: 'war pri', Ranger: 'war wiz', Priest: 'pri', Druid: 'pri war', Thief: 'rog', Bard: 'rog war wiz', Wizard: 'wiz' };
const PSLOT = { war: [3, 3], pri: [4, 3], rog: [3, 4], wiz: [4, 3] }; // at first level, then one more every so many levels
export const findProf = n => PROFS.find(p => p.n.toLowerCase() === String(n).trim().toLowerCase());
const ranger = (u, p) => (p.n === 'Tracking' ? u.cls.find(c => c.c === 'Ranger')?.l || 0 : 0); // rangers track for free, and better every three levels
export const profOwn = (u, p) => p.g.includes('gen') || u.cls.some(c => (LEARNS[c.c] || '').split(' ').some(g => p.g.includes(g)));
export const profCost = (u, n) => { const p = findProf(n); return !p ? 1 : ranger(u, p) ? 0 : p.s + (profOwn(u, p) ? 0 : 1); };
export const profNeed = (u, p) => (p.a ? u.ab[p.a] + p.m + Math.floor(ranger(u, p) / 3) : null);
export const profSlots = u => { if (!u.cls.length) return 0; const g = u.cls.map(c => [...PSLOT[CLASSES[c.c].g], c.l]), n = u.ab.int; return Math.max(...g.map(x => x[0])) + Math.max(...g.map(x => Math.floor(x[2] / x[1]))) + (n < 9 ? 1 : [2, 2, 2, 3, 3, 4, 4, 5, 6, 7, 8][Math.min(n, 19) - 9]); };
export const profLeft = u => profSlots(u) - u.prof.reduce((n, p) => n + p.s, 0);

// ---------- conditions ----------
export const CONDS = ['Blessed', 'Blinded', 'Prone', 'Held', 'Stunned', 'Asleep', 'Paralyzed', 'Charmed', 'Afraid', 'Poisoned', 'Hasted', 'Slowed', 'Burning', 'Casting'];
export const HELPLESS = ['Held', 'Stunned', 'Asleep', 'Paralyzed'];

// ---------- armor and weapons ----------
export const ARMOR = [['No armor', 10], ['Padded', 8], ['Leather', 8], ['Studded leather', 7], ['Ring mail', 7], ['Hide', 6], ['Scale mail', 6], ['Brigandine', 6], ['Chain mail', 5], ['Splint mail', 4], ['Banded mail', 4], ['Bronze plate', 4], ['Plate mail', 3], ['Field plate', 2], ['Full plate', 1]];
export const WEAPONS = [['Dagger', '1d4', 2], ['Short sword', '1d6', 3], ['Long sword', '1d8', 5], ['Bastard sword', '1d8', 6], ['Broad sword', '2d4', 5], ['Scimitar', '1d8', 5], ['Rapier', '1d6', 4], ['Two-handed sword', '1d10', 10], ['Hand axe', '1d6', 4], ['Battle axe', '1d8', 7], ['Mace', '1d6+1', 7], ['Morning star', '2d4', 7], ['Flail', '1d6+1', 7], ['War hammer', '1d4+1', 4], ['Club', '1d6', 4], ['Quarterstaff', '1d6', 4], ['Spear', '1d6', 6], ['Trident', '1d6+1', 7], ['Halberd', '1d10', 9], ['Javelin', '1d6', 4, 1], ['Short bow', '1d6', 7, 1], ['Long bow', '1d6', 8, 1], ['Light crossbow', '1d4', 7, 1], ['Heavy crossbow', '1d4+1', 10, 1], ['Sling', '1d4', 6, 1], ['Dart', '1d3', 2, 1]].map(([n, dice, spd, far]) => ({ n, dice, spd, far: !!far, hit: 0, dmg: 0 }));

// ---------- spells ----------
const W = ['1', '2', '21', '32', '421', '422', '4321', '4332', '43321', '44322', '44433', '444441', '555442', '5554421', '5555521', '55555321', '55555332', '555553321', '555553331', '555554332'];
const P = ['1', '2', '21', '32', '331', '332', '3321', '3332', '44321', '44332', '544321', '655322', '666422', '6665321', '6666421', '7776431', '7777532', '8888642', '9988642', '9998752'];
const SLOT = {
  Wizard: ['W', W], Priest: ['P', P], Druid: ['P', P],
  Bard: ['W', ['', '1', '2', '21', '31', '32', '321', '331', '332', '3321', '3331', '3332', '33321', '33331', '33332', '433321', '443331', '444332', '444432', '444443']],
  Paladin: ['P', ['', '', '', '', '', '', '', '', '1', '2', '21', '22', '221', '321', '3211', '3321', '3331', '3331', '3332', '3333']],
  Ranger: ['P', ['', '', '', '', '', '', '', '1', '2', '21', '22', '221', '321', '322', '332', '333', '333', '333', '333', '333']]
};
export function slots(u) {
  const out = {};
  for (const c of u.cls || []) {
    const d = SLOT[c.c]; if (!d) continue;
    let r = [...(d[1][Math.min(20, Math.max(1, c.l)) - 1] || '')].map(Number);
    if (c.c === 'Priest' || c.c === 'Druid') {
      const w = u.ab.wis;
      [[13, 0], [14, 0], [15, 1], [16, 1], [17, 2], [18, 3]].forEach(([n, i]) => { if (w >= n && r[i]) r[i]++; });
      r = r.slice(0, w >= 18 ? 7 : w >= 17 ? 6 : 5);
    }
    if (c.c === 'Wizard' && u.spec) r = r.map(n => n + 1);
    out[d[0]] = r.map((n, i) => n + (out[d[0]]?.[i] || 0));
  }
  return out;
}
export const casterLevel = (u, book) => Math.max(1, ...(u.cls || []).filter(c => SLOT[c.c]?.[0] === book).map(c => c.l));
// name | book+level | casting time | effect. Effects: heal X, dmg X, atk X, or a condition with its rounds; save = negates, half = halves.
const BOOK = `Armor|W1|10|;Burning Hands|W1|1|dmg 1d3+{2L} half;Charm Person|W1|1|Charmed save;Chill Touch|W1|1|atk 1d4;Color Spray|W1|1|Blinded 3 save;Detect Magic|W1|1|;Enlarge|W1|1|;Feather Fall|W1|1|;Grease|W1|1|Prone 1 save;Light|W1|1|Blinded save;Magic Missile|W1|1|dmg {H}d4+{H};Phantasmal Force|W1|1|;Shield|W1|1|;Shocking Grasp|W1|1|atk 1d8+{L};Sleep|W1|1|Asleep {L}0;Spider Climb|W1|1|;Blindness|W2|2|Blinded save;Blur|W2|2|;Detect Invisibility|W2|2|;Flaming Sphere|W2|2|dmg 2d4 save;Fog Cloud|W2|2|;Glitterdust|W2|2|Blinded 3 save;Hypnotic Pattern|W2|2|Stunned 2 save;Improved Phantasmal Force|W2|2|;Invisibility|W2|2|;Knock|W2|1|;Levitate|W2|2|;Melf's Acid Arrow|W2|2|atk 2d4;Mirror Image|W2|2|;Scare|W2|2|Afraid 3 save;Stinking Cloud|W2|2|Stunned 3 save;Web|W2|2|Held {2L} save;Blink|W3|1|;Dispel Magic|W3|3|;Fireball|W3|3|dmg {L10}d6 half;Fly|W3|3|;Haste|W3|3|Hasted {L};Hold Person|W3|3|Held {2L} save;Lightning Bolt|W3|3|dmg {L10}d6 half;Slow|W3|3|Slowed {L} save;Spectral Force|W3|3|;Suggestion|W3|3|Charmed save;Vampiric Touch|W3|3|atk {H}d6;Charm Monster|W4|4|Charmed save;Confusion|W4|4|Stunned {L} save;Dimension Door|W4|1|;Fear|W4|4|Afraid {L} save;Ice Storm|W4|4|dmg 3d10;Improved Invisibility|W4|4|;Phantasmal Killer|W4|4|;Polymorph Other|W4|4|;Stoneskin|W4|1|;Cone of Cold|W5|5|dmg {L10}d4+{L10} half;Hold Monster|W5|5|Held {L} save;Teleport|W5|2|;Bless|P1|10|Blessed 6;Command|P1|1|Prone 1;Cure Light Wounds|P1|5|heal 1d8;Detect Evil|P1|10|;Detect Magic|P1|10|;Entangle|P1|4|Held 10 save;Faerie Fire|P1|4|;Light|P1|4|Blinded save;Magical Stone|P1|4|;Protection from Evil|P1|4|;Remove Fear|P1|1|cure Afraid;Sanctuary|P1|4|;Aid|P2|5|Blessed 6;Barkskin|P2|5|;Chant|P2|10|Blessed 6;Flame Blade|P2|4|atk 1d4+4;Hold Person|P2|5|Held {2L} save;Resist Fire|P2|5|;Silence 15' Radius|P2|5|;Slow Poison|P2|1|cure Poisoned;Spiritual Hammer|P2|5|atk 1d4+1;Animate Dead|P3|10|;Cure Blindness or Deafness|P3|10|cure Blinded;Cure Disease|P3|10|;Dispel Magic|P3|6|;Prayer|P3|6|Blessed {L};Remove Curse|P3|6|;Cure Serious Wounds|P4|7|heal 2d8+1;Free Action|P4|7|cure Held;Neutralize Poison|P4|7|cure Poisoned;Cure Critical Wounds|P5|8|heal 3d8+3;Flame Strike|P5|8|dmg 6d8 half;Raise Dead|P5|10|`;
export function readFx(s) {                          // "dmg 3d6 half" → {k:'dmg',x:'3d6',sv:'half'}
  const w = String(s || '').trim().split(/\s+/).filter(Boolean); if (!w.length) return { k: '' };
  const sv = ['save', 'half'].includes(w.at(-1)) ? w.pop() : '';
  if (['heal', 'dmg', 'atk', 'cure'].includes(w[0])) return { k: w[0], x: w.slice(1).join(' '), sv };
  return { k: 'cond', x: w[0], r: w[1] || '', sv };
}
export const SPELLS = BOOK.split(';').map(l => { const [n, b, ct, fx] = l.split('|'); return { n, c: b[0], l: +b[1], ct: +ct, fx: readFx(fx) }; });
export const findSpell = (n, c) => { const k = s => s.toLowerCase().replace(/[^a-z]/g, ''); return SPELLS.find(s => k(s.n) === k(n) && s.c === c) || SPELLS.find(s => k(s.n) === k(n)); };
// What each spell does, in our own words, for the tooltips
const ABOUT = new Map(`Armor|A magic field gives the target AC 6. It ends after 8 points of damage plus 1 per caster level.
Burning Hands|A fan of flame from your fingertips burns everyone within 5 feet in front of you.
Charm Person|One person sees you as a trusted friend. They won't obey orders that would clearly get them killed.
Chill Touch|Your glowing hand drains life. A touch hurts and can cost the victim a point of Strength.
Color Spray|A fan of clashing colors stuns, blinds or knocks out up to six creatures in front of you.
Detect Magic|You see the glow of magic in front of you, and whether it is faint or strong.
Enlarge|One creature or object grows by 10% per caster level. Reversed, it shrinks.
Feather Fall|Falling creatures or objects drift down slowly and land unharmed. Fast enough to cast while falling.
Grease|Covers a 10-foot square in slippery grease. Anyone in it who fails a save slips and falls.
Light|Makes a 20-foot globe of light that you place on a spot or object. Cast at the eyes, it blinds.
Magic Missile|Darts of force that never miss. You get one more dart every two levels, up to five.
Phantasmal Force|A silent, moving picture of anything you can imagine. It lasts while you concentrate.
Shield|An invisible barrier in front of you: AC 2 against thrown weapons, 3 against missiles, 4 against the rest. Stops magic missiles.
Shocking Grasp|Your hand carries an electric charge that goes off on the next creature you touch.
Sleep|Puts 2d4 Hit Dice of weak creatures to sleep, with no save. Creatures above 4+3 Hit Dice are immune.
Spider Climb|The target climbs walls and hangs from ceilings, with bare hands and feet.
Blindness|The victim sees only a grey haze until you end it or it is dispelled.
Blur|Your outline wavers. The first attack against you is at -4, and later ones at -2.
Detect Invisibility|You see invisible, hidden, astral and ethereal things in the direction you look.
Flaming Sphere|A rolling ball of fire you steer up to 30 feet a round. It burns whatever it touches.
Fog Cloud|A bank of fog that blocks sight. You can shape it to look like a deadly gas cloud.
Glitterdust|Golden dust covers an area. It blinds creatures and makes invisible ones show up.
Hypnotic Pattern|Twisting colors hold up to 24 Hit Dice of creatures spellbound while they watch.
Improved Phantasmal Force|Like Phantasmal Force, but with small sounds, and it lasts 2 rounds after you stop concentrating.
Invisibility|The target vanishes from sight until it attacks, you end it, or a day passes.
Knock|Opens one stuck, locked, barred or magically held door, chest or shackle.
Levitate|Moves you, another creature or an object straight up or down, up to 20 feet a round.
Melf's Acid Arrow|A magic arrow of acid that keeps burning in later rounds. It lasts longer at higher levels.
Mirror Image|Makes several copies of you that move as you do. A hit on a copy destroys it, not you.
Scare|Creatures below 6 Hit Dice or level 6 tremble with fear and fight badly.
Stinking Cloud|A 20-foot cloud of sickening gas. Anyone inside who fails a save can't act.
Web|Sticky strands fill an area and trap everyone in it. The strands burn easily.
Blink|You jump at random to a spot 10 feet away each round, which makes you hard to hit.
Dispel Magic|Tries to end spells and magic effects in an area. Stronger casters are harder to undo.
Fireball|A burst of flame with a 20-foot radius. It fills the space it goes off in, so mind your friends.
Fly|The target flies at speed 18. How long it lasts is partly a DM secret.
Haste|Friends move and attack at double speed. Each one ages a year.
Hold Person|Freezes one to four people in place. They can see and hear, but can't move or speak.
Lightning Bolt|A bolt of lightning hits everyone in its path. It bounces back off solid walls.
Slow|Creatures move and attack at half speed, with -4 to hit and 4 worse armor class.
Spectral Force|A full illusion with sound, smell and heat. It lasts 3 rounds after you stop concentrating.
Suggestion|One creature follows a reasonable-sounding course of action that you put in a sentence or two.
Vampiric Touch|Your touch drains hit points from the victim and lends them to you for an hour.
Charm Monster|Like Charm Person, but it works on any living creature, or on several weak ones.
Confusion|Creatures act at random each round: wander off, stand still, or attack whoever is closest.
Dimension Door|You step at once to a spot up to 30 yards away per caster level.
Fear|A cone of terror. Those who fail a save run away and may drop what they hold.
Ice Storm|Great hailstones pound a 20-foot radius, with no save. Or choose sleet that blinds and makes the ground slippery.
Improved Invisibility|Like Invisibility, but the target can attack without appearing. Attacks against it are at -4.
Phantasmal Killer|The victim's worst nightmare, seen only by them. If they fail to disbelieve it and it hits, they die.
Polymorph Other|Turns a creature into another kind for good. The change itself can kill, and the mind may change too.
Stoneskin|Skin like stone ignores the next 1d4 attacks, plus one for every two caster levels.
Cone of Cold|A blast of deadly cold spreads from your hand, 5 feet long per caster level.
Hold Monster|Like Hold Person, but it works on one to four living creatures of any kind.
Teleport|Takes you at once to a place you know. If you don't know it well, you may land too high or too low.
Bless|Friends not yet in melee get +1 to attack rolls and to morale.
Command|One creature obeys a single word, such as halt, flee or drop, for one round.
Cure Light Wounds|Your touch heals a living creature. Reversed, it causes the same wounds.
Detect Evil|You sense evil coming from creatures, objects or places in a path in front of you.
Entangle|Plants in an area wrap around everyone there and hold them. Needs plants nearby.
Faerie Fire|A pale glow outlines creatures. Attacks against them get +2 in the dark, or +1 in twilight.
Magical Stone|Up to three pebbles become magic. Each hits for 1d4, or 2d4 against undead.
Protection from Evil|Evil attackers get -2 to hit the target, who gets +2 to saves. Summoned creatures can't touch them.
Remove Fear|Gives courage: +4 to saves against fear, and a new save for someone already afraid.
Sanctuary|Enemies must save to attack the target directly. It ends if the target attacks.
Aid|Like Bless for one creature, plus 1d8 extra hit points while it lasts.
Barkskin|Skin turns tough as bark: AC 6, and 1 better for every four caster levels.
Chant|While you keep chanting, your side gets +1 to attacks, damage and saves, and enemies get -1.
Flame Blade|A blade of fire appears in your hand. It does more to undead, and to things that burn easily.
Resist Fire|The target ignores normal heat, gets +3 to saves against fire, and takes half damage from it.
Silence 15' Radius|No sound at all within 15 feet. Nobody inside can speak or cast spells that need words.
Slow Poison|Holds back a poison for hours, giving time to find a cure.
Spiritual Hammer|A hammer of force strikes where you point it while you concentrate. Counts as a magic weapon.
Animate Dead|Raises bones or bodies as skeletons or zombies that obey simple orders.
Cure Blindness or Deafness|Your touch cures most blindness or deafness. It can't replace lost eyes or ears.
Cure Disease|Your touch cures most diseases. It doesn't stop the person catching them again.
Prayer|Your side gets +1 to attacks, damage and saves, and enemies get -1. No need to keep going, unlike Chant.
Remove Curse|Lifts a curse from a person, or frees them from a cursed item. The item stays cursed.
Cure Serious Wounds|A stronger healing touch. Reversed, it causes the same wounds.
Free Action|The target moves and fights normally under water and against webs, slow and hold spells.
Neutralize Poison|Makes the poison in a creature or object harmless.
Cure Critical Wounds|A powerful healing touch. Reversed, it causes the same wounds.
Flame Strike|A column of fire roars down from the sky onto one spot.
Raise Dead|Brings a dead human, dwarf, halfling, gnome or half-elf back, if their body survives the shock. They wake weak.`.split('\n').map(l => l.split('|')));
export const about = p => p.d || ABOUT.get(findSpell(p.n, p.c)?.n) || '';
export const spellSide = fx => ['heal', 'cure'].includes(fx.k) || ['Blessed', 'Hasted'].includes(fx.x) ? 'us' : fx.k ? 'foe' : '';
export function fxText(fx, L) {
  const x = byLevel(fx.x, L), r = byLevel(fx.r, L), sv = fx.sv === 'half' ? ', half if they save' : fx.sv ? ', none if they save' : '';
  if (fx.k === 'heal') return `Heals ${x}`; if (fx.k === 'dmg') return `${x} damage${sv}`; if (fx.k === 'atk') return `Attack for ${x}`; if (fx.k === 'cure') return `Ends ${x.toLowerCase()}`;
  if (fx.k === 'cond') return `${x}${r ? ` for ${r} round${r === '1' ? '' : 's'}` : ' until cured'}${sv}`;
  return 'The DM decides what it does';
}

// ---------- money ----------
export const COINS = [['pp', 500], ['gp', 100], ['ep', 50], ['sp', 10], ['cp', 1]];
export const purse = c => Object.fromEntries(COINS.map(([k]) => [k, int(c?.[k], 0, 1e9, 0)]));
export const worth = c => COINS.reduce((a, [k, v]) => a + (c[k] || 0) * v, 0);
export const coinText = c => COINS.filter(([k]) => c[k]).map(([k]) => `${c[k].toLocaleString()} ${k}`).join(', ') || 'no coins';
export function pay(c, cp) {                         // takes small coins first and gives change
  if (worth(c) < cp) return false;
  const up = [...COINS].reverse();
  for (const [k, v] of up) { const n = Math.min(c[k], Math.floor(cp / v)); c[k] -= n; cp -= n * v; }
  if (cp > 0) for (const [k, v] of up) if (c[k] > 0 && v > cp) { c[k]--; let back = v - cp; for (const [j, w] of [['gp', 100], ['sp', 10], ['cp', 1]]) { const n = Math.floor(back / w); c[j] += n; back -= n * w; } break; }
  return true;
}

// ---------- ships ----------
// Catapults follow Concordance of Arcane Space; ballistae come from fan conversions. name, hull damage, crew, rounds per shot, THAC0 (0 = the gunner's), critical on
export const GUNS = [['Light catapult', '1d2', 1, 2, 16, 20], ['Medium catapult', '2d2', 3, 2, 17, 19], ['Heavy catapult', '2d4', 5, 3, 18, 18], ['Medium ballista', '1d3', 2, 3, 0, 20], ['Heavy ballista', '1d4+2', 4, 4, 0, 19]].map(([n, dmg, crew, rof, th, crit]) => ({ n, dmg, crew, rof, th, crit }));
// Where a ship's weapon can point, and the sides that covers
export const SIDES = [['bow', 'Bow'], ['port', 'Port'], ['starboard', 'Starboard'], ['aft', 'Aft']];
export const ARCS = { 360: ['All around (360°)', ['bow', 'port', 'starboard', 'aft']], bow: ['Bow', ['bow']], aft: ['Aft', ['aft']], port: ['Port', ['port']], starboard: ['Starboard', ['starboard']], sides: ['Port and starboard', ['port', 'starboard']], front: ['Bow, port and starboard', ['bow', 'port', 'starboard']], rear: ['Aft, port and starboard', ['aft', 'port', 'starboard']] };
export const arcFrom = n => /360|turret|all.?around/i.test(n) ? '360' : /\b(aft|stern|rear)\b/i.test(n) ? 'aft' : /\bport\b/i.test(n) ? 'port' : /\bstarboard\b/i.test(n) ? 'starboard' : /\b(bow|fore|forward|front|ram)\b/i.test(n) ? 'bow' : '360';
export const bears = (g, side) => !side || ARCS[g.arc][1].includes(side);
export const JOBS = [['helm', 'Helm'], ['captain', 'Captain'], ['lookout', 'Lookout'], ['repairs', 'Repairs'], ['boarding', 'Boarding party']];
export const CREW = [['sailors', 'Sailors'], ['officers', 'Officers'], ['gunners', 'Gunners'], ['marines', 'Marines'], ['others', 'Passengers']];
export const MC = ['A', 'B', 'C', 'D', 'E', 'F'];
export const shipShape = s => { const p = s.max ? s.hull / s.max : 0; return p >= .75 ? { n: 'Sound', sr: 0, mc: 0 } : p >= .5 ? { n: 'Battered', sr: 1, mc: 0 } : p >= .25 ? { n: 'Crippled', sr: 1, mc: 1 } : { n: s.hull > 0 ? 'Breaking up' : 'Wrecked', sr: 2, mc: 2 }; };
