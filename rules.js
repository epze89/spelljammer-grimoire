// AD&D 2e tables and small helpers. Nothing here touches the screen or the network.
import { SPELL_TEXT } from './spells.js';
import { MONSTER_TEXT } from './monsters.js';
import { SHIP_TEXT } from './ships.js';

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
// Spell dice and durations may depend on caster level: {L} level, {2L} twice, {H} half (rounded up), {L10} level up to 10, {V} half (rounded down) up to 6, {S} one per six levels up to 3
const LV = { L: L => L, '2L': L => 2 * L, '2L20': L => Math.min(20, 2 * L), L10: L => Math.min(L, 10), L12: L => Math.min(L, 12), H: L => Math.min(5, Math.ceil(L / 2)), V: L => Math.max(1, Math.min(6, Math.floor(L / 2))), S: L => Math.min(3, Math.ceil(L / 6)) };
export const byLevel = (s, L) => String(s ?? '').replace(/\{(2L20|2L|L10|L12|L|H|V|S)\}/g, (_, k) => LV[k](L));

// ---------- abilities ----------
export const AB = [['str', 'Strength'], ['dex', 'Dexterity'], ['con', 'Constitution'], ['int', 'Intelligence'], ['wis', 'Wisdom'], ['cha', 'Charisma']];
export const EXC = { '': 'none', '01': '01 to 50', '51': '51 to 75', '76': '76 to 90', '91': '91 to 99', '00': '00' };
const strRow = (n, exc) => n >= 19 ? ({ 19: [3, 7], 20: [3, 8], 21: [4, 9], 22: [4, 10], 23: [5, 11], 24: [6, 12] }[n] || [7, 14]) : n === 18 ? ({ '01': [1, 3], 51: [2, 3], 76: [2, 4], 91: [2, 5], '00': [3, 6] }[exc] || [1, 2]) : n === 17 ? [1, 1] : n === 16 ? [0, 1] : n >= 8 ? [0, 0] : n >= 6 ? [-1, 0] : n >= 4 ? [-2, -1] : [-3, -1];
export const strHit = u => strRow(u.ab.str, isWarrior(u) ? u.exc : '')[0];
export const strDmg = u => strRow(u.ab.str, isWarrior(u) ? u.exc : '')[1];
export const dexHit = n => n >= 24 ? 5 : n >= 21 ? 4 : n >= 19 ? 3 : n >= 17 ? 2 : n === 16 ? 1 : n >= 6 ? 0 : n - 6;
export const dexAc = n => n >= 24 ? 6 : n >= 21 ? 5 : n >= 18 ? 4 : n >= 15 ? n - 14 : n >= 7 ? 0 : Math.max(-5, n - 7);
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
  Druid: { g: 'pri', xp: X(500000, 0, 2000, 4000, 7500, 12500, 20000, 35000, 60000, 90000, 125000, 200000, 300000, 750000, 1500000, 3000000, 3500000), pr: ['wis', 'cha'] },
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
export const MONSTERS = MONSTER_TEXT.split('\n').map(l => { const [name, hd, ac, wn, dice, spd, morale, xp, th] = l.split('|'); return { name, hd, ac: +ac, wn, dice, spd: +spd, morale: +morale, xp: +xp, th: +th }; });

// ---------- nonweapon proficiencies ----------
// name | slots | score | change to it | groups that learn it for the normal price
export const PROFS = `Agriculture|1|int|0|gen;Animal handling|1|wis|-1|gen;Animal training|1|wis|0|gen;Artistic ability|1|wis|0|gen;Blacksmithing|1|str|0|gen;Brewing|1|int|0|gen;Carpentry|1|str|0|gen;Cobbling|1|dex|0|gen;Cooking|1|int|0|gen;Dancing|1|dex|0|gen;Direction sense|1|wis|1|gen;Etiquette|1|cha|0|gen;Fire-building|1|wis|-1|gen;Fishing|1|wis|-1|gen;Heraldry|1|int|0|gen;Languages, modern|1|int|0|gen;Leatherworking|1|int|0|gen;Mining|2|wis|-3|gen;Pottery|1|dex|-2|gen;Riding, airborne|2|wis|-2|gen;Riding, land|1|wis|3|gen;Rope use|1|dex|0|gen;Seamanship|1|dex|1|gen;Seamstress or tailor|1|dex|-1|gen;Singing|1|cha|0|gen;Stonemasonry|1|str|-2|gen;Swimming|1|str|0|gen;Weather sense|1|wis|-1|gen;Weaving|1|int|-1|gen;Ancient history|1|int|-1|pri rog wiz;Astrology|2|int|0|pri wiz;Engineering|2|int|-3|pri wiz;Healing|2|wis|-2|pri;Herbalism|2|int|-2|pri wiz;Languages, ancient|1|int|0|pri wiz;Local history|1|cha|0|pri rog;Musical instrument|1|dex|-1|pri rog;Navigation|1|int|-2|pri war wiz;Reading and writing|1|int|1|pri wiz;Religion|1|wis|0|pri wiz;Spellcraft|1|int|-2|pri wiz;Appraising|1|int|0|rog;Blind-fighting|2|||rog war;Disguise|1|cha|-1|rog;Forgery|1|dex|-1|rog;Gaming|1|cha|0|rog war;Gem cutting|2|dex|-2|rog wiz;Juggling|1|dex|-1|rog;Jumping|1|str|0|rog;Reading lips|2|int|-2|rog;Set snares|1|dex|-1|rog war;Tightrope walking|1|dex|0|rog;Tumbling|1|dex|0|rog;Ventriloquism|1|int|-2|rog;Animal lore|1|int|0|war;Armorer|2|int|-2|war;Bowyer and fletcher|1|dex|-1|war;Charioteering|1|dex|2|war;Endurance|2|con|0|war;Hunting|1|wis|-1|war;Mountaineering|1|||war;Running|1|con|-6|war;Survival|2|int|0|war;Tracking|2|wis|0|war;Weaponsmithing|3|int|-3|war;Heraldry, space|1|int|0|gen;Navigation, wildspace|1|int|-2|pri wiz;Navigation, phlogiston|1|int|-2|pri wiz;Shipwright|1|dex|1|gen;Signaling|1|int|2|gen;Spacemanship|1|dex|1|gen;Zero-gravity combat|1|int|-2|war rog;Astronomy|2|int|0|gen;Balance|1|dex|-2|gen;Carpentry, spelljamming|1|str|0|gen;Fire control|1|wis|0|gen;Freefall|1|dex|-2|gen;Languages, space|1|int|0|gen;Leadership|2|cha|-2|gen;Planetology|1|int|0|gen;Sail manipulation|1|||gen;Semaphore|1|int|0|gen;Slow breathing|1|con|-5|gen;Spelljamming history|1|int|-1|gen;Survival, wildspace|2|wis|-3|gen;Weapon loader, ballista|1|||gen;Weapon loader, catapult|1|||gen;Weapon loader, jettison|1|||gen`
  .split(';').map(l => { const [n, s, a, m, g] = l.split('|'); return { n, s: +s, a, m: +m || 0, g: g.split(' ') }; }).sort((a, b) => a.n.localeCompare(b.n));
const LEARNS = { Fighter: 'war', Paladin: 'war pri', Ranger: 'war wiz', Priest: 'pri', Druid: 'pri war', Thief: 'rog', Bard: 'rog war wiz', Wizard: 'wiz' };
const PSLOT = { war: [3, 3], pri: [4, 3], rog: [3, 4], wiz: [4, 3] }; // at first level, then one more every so many levels
export const findProf = n => PROFS.find(p => p.n.toLowerCase() === String(n).trim().toLowerCase());
const ranger = (u, p) => (p.n === 'Tracking' ? u.cls.find(c => c.c === 'Ranger')?.l || 0 : 0); // rangers track for free, and better every three levels
export const profOwn = (u, p) => p.g.includes('gen') || u.cls.some(c => (LEARNS[c.c] || '').split(' ').some(g => p.g.includes(g)));
const bardic = (u, p) => ['Local history', 'Singing', 'Musical instrument', 'Reading and writing'].includes(p.n) && u.cls.some(c => c.c === 'Bard'); // bards know these for free
export const profCost = (u, n) => { const p = findProf(n); return !p ? 1 : ranger(u, p) || bardic(u, p) ? 0 : p.s + (profOwn(u, p) ? 0 : 1); };
export const profNeed = (u, p) => (p.a ? u.ab[p.a] + p.m + Math.floor(ranger(u, p) / 3) : null);
export const profSlots = u => { if (!u.cls.length) return 0; const g = u.cls.map(c => [...PSLOT[CLASSES[c.c].g], c.l]), n = u.ab.int; return Math.max(...g.map(x => x[0])) + Math.max(...g.map(x => Math.floor(x[2] / x[1]))) + (n < 2 ? 0 : n < 9 ? 1 : [2, 2, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20][Math.min(n, 25) - 9]); };
export const profLeft = u => profSlots(u) - u.prof.reduce((n, p) => n + p.s, 0);

// ---------- conditions ----------
export const CONDS = ['Blessed', 'Blinded', 'Prone', 'Held', 'Stunned', 'Asleep', 'Paralyzed', 'Charmed', 'Afraid', 'Poisoned', 'Hasted', 'Slowed', 'Burning', 'Casting'];
export const HELPLESS = ['Held', 'Stunned', 'Asleep', 'Paralyzed'];

// ---------- armor and weapons ----------
export const ARMOR = [['No armor', 10], ['Padded', 8], ['Leather', 8], ['Studded leather', 7], ['Ring mail', 7], ['Hide', 6], ['Scale mail', 6], ['Brigandine', 6], ['Chain mail', 5], ['Splint mail', 4], ['Banded mail', 4], ['Bronze plate', 4], ['Plate mail', 3], ['Field plate', 2], ['Full plate', 1]];
// name | damage | speed | f = shot, t = thrown (adds Strength as well as Dexterity)
export const WEAPONS = `Dagger|1d4|2|
Dagger, thrown|1d4|2|t
Knife|1d3|2|
Knife, thrown|1d3|2|t
Short sword|1d6|3|
Long sword|1d8|5|
Broad sword|2d4|5|
Bastard sword|1d8|6|
Bastard sword, two hands|2d4|8|
Two-handed sword|1d10|10|
Scimitar|1d8|5|
Khopesh|2d4|9|
Hand axe|1d6|4|
Hand axe, thrown|1d6|4|t
Battle axe|1d8|7|
Mace|1d6+1|7|
Horseman's mace|1d6|6|
Morning star|2d4|7|
Flail|1d6+1|7|
Horseman's flail|1d4+1|6|
War hammer|1d4+1|4|
War hammer, thrown|1d4+1|4|t
Footman's pick|1d6+1|7|
Horseman's pick|1d4+1|5|
Club|1d6|4|
Club, thrown|1d6|4|t
Quarterstaff|1d6|4|
Sickle|1d4+1|4|
Whip|1d2|8|
Scourge|1d4|5|
Spear|1d6|6|
Spear, thrown|1d6|6|t
Trident|1d6+1|7|
Harpoon|2d4|7|
Harpoon, thrown|2d4|7|t
Lance, heavy|1d8+1|8|
Lance, medium|1d6+1|7|
Lance, light|1d6|6|
Halberd|1d10|9|
Awl pike|1d6|13|
Bardiche|2d4|9|
Bec de corbin|1d8|9|
Bill-guisarme|2d4|10|
Fauchard|1d6|8|
Fauchard-fork|1d8|8|
Glaive|1d6|8|
Glaive-guisarme|2d4|9|
Guisarme|2d4|8|
Guisarme-voulge|2d4|10|
Hook fauchard|1d4|9|
Lucern hammer|2d4|9|
Military fork|1d8|7|
Partisan|1d6|9|
Ranseur|2d4|8|
Spetum|1d6+1|8|
Voulge|2d4|10|
Mancatcher|1d2|7|
Javelin|1d6|4|t
Dart|1d3|2|t
Sling|1d4+1|6|f
Staff sling|1d4+1|11|f
Short bow|1d6|7|f
Long bow|1d6|8|f
Long bow, sheaf arrows|1d8|8|f
Composite short bow|1d6|6|f
Composite long bow|1d6|7|f
Composite long bow, sheaf arrows|1d8|7|f
Hand crossbow|1d3|5|f
Light crossbow|1d4|7|f
Heavy crossbow|1d4+1|10|f
Blowgun, barbed darts|1d3|5|f
Arquebus|1d10|15|f
Cutlass|1d6+1|5|
Rapier|1d6|4|`.split('\n').map(l => { const [n, dice, spd, k] = l.split('|'); return { n, dice, spd: +spd, far: !!k, thr: k === 't', hit: 0, dmg: 0 }; });

// ---------- spells ----------
const W = ['1', '2', '21', '32', '421', '422', '4321', '4332', '43321', '44322', '44433', '444441', '555442', '5554421', '5555521', '55555321', '55555332', '555553321', '555553331', '555554332'];
const P = ['1', '2', '21', '32', '331', '332', '3321', '3332', '44321', '44332', '544321', '655322', '666422', '6665321', '6666421', '7776431', '7777532', '8888642', '9988642', '9998752'];
const SLOT = {
  Wizard: ['W', W], Priest: ['P', P], Druid: ['P', P],
  Bard: ['W', ['', '1', '2', '21', '31', '32', '321', '331', '332', '3321', '3331', '3332', '33321', '33331', '33332', '433321', '443331', '444332', '444432', '444443']],
  Paladin: ['P', ['', '', '', '', '', '', '', '', '1', '2', '21', '22', '221', '321', '3211', '3321', '3331', '3331', '3332', '3333']],
  Ranger: ['P', ['', '', '', '', '', '', '', '1', '2', '21', '22', '221', '321', '322', '332', '333', '333', '333', '333', '333']]
};
export const BONUS = [[13, 0], [14, 0], [15, 1], [16, 1], [17, 2], [18, 3], [19, 0, 2], [20, 1, 3], [21, 2, 4], [22, 3, 4], [23, 0, 5], [24, 4, 5], [25, 5, 6]]; // Wisdom, then the spell levels that get one more
export function slots(u) {
  const out = {};
  for (const c of u.cls || []) {
    const d = SLOT[c.c]; if (!d) continue;
    let r = [...(d[1][Math.min(20, Math.max(1, c.l)) - 1] || '')].map(Number);
    if (c.c === 'Priest' || c.c === 'Druid') {
      const w = u.ab.wis;
      BONUS.forEach(([n, ...l]) => l.forEach(i => { if (w >= n && r[i]) r[i]++; }));
      r = r.slice(0, w >= 18 ? 7 : w >= 17 ? 6 : 5);
    }
    if (c.c === 'Wizard' && u.spec) r = r.map(n => n + 1);
    const had = out[d[0]] || []; out[d[0]] = Array.from({ length: Math.max(r.length, had.length) }, (_, i) => (r[i] || 0) + (had[i] || 0));
  }
  return out;
}
// Paladins and rangers cast as priests of a lower level, up to 9
export const casterLevel = (u, book) => Math.max(1, ...(u.cls || []).filter(c => SLOT[c.c]?.[0] === book).map(c => (c.c === 'Paladin' ? Math.min(9, c.l - 8) : c.c === 'Ranger' ? Math.min(9, c.l - 7) : c.l)));
// Effects: Effects: heal X, dmg X, atk X, or a condition with its rounds; save = negates, half = halves.
export function readFx(s) {                          // "dmg 3d6 half" → {k:'dmg',x:'3d6',sv:'half'}
  const w = String(s || '').trim().split(/\s+/).filter(Boolean); if (!w.length) return { k: '' };
  const sv = ['save', 'half'].includes(w.at(-1)) ? w.pop() : '';
  if (['heal', 'dmg', 'atk', 'cure'].includes(w[0])) return { k: w[0], x: w.slice(1).join(' '), sv };
  return { k: 'cond', x: w[0], r: w[1] || '', sv };
}
const squash = s => String(s).toLowerCase().replace(/[^a-z]/g, '');
let shelf = ''; export const SPELLS = [];
for (const l of SPELL_TEXT.split('\n')) {
  if (l[0] === '#') { shelf = l; continue; }
  const [n, , ct, d, fx, cts, r, du, a, sv, co, rev] = l.split('|');
  SPELLS.push({ n, c: shelf[1], l: +shelf[2], ct: Math.min(+ct, 30), fx: readFx(fx), d, more: [`Range ${r}`, `lasts ${du}`, `area ${a}`, `save ${sv}`, cts && `casting time ${cts}`, co && co.replace(/(V|S|M)(?=.)/g, '$1, '), rev && 'reversible'].filter(Boolean).join('; ') + '.' });
}
const LOOK = new Map(SPELLS.map(s => [s.c + squash(s.n), s]));
export const findSpell = (n, c) => LOOK.get(c + squash(n)) || LOOK.get('W' + squash(n)) || LOOK.get('P' + squash(n));
export const about = p => { const s = findSpell(p.n, p.c); return p.d && p.d !== s?.d ? p.d : s ? `${s.d} ${s.more}` : ''; };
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
// The weapon table of the War Captain's Companion. code, name, hull damage, damage to people, range in hexes, crew, rounds per shot, THAC0, critical on (0 = never)
export const GUNS = [['lc', 'Light catapult', '1d2', '2d10', 5, 1, 2, 14, 20], ['mc', 'Medium catapult', '1d3+1', '3d10', 4, 3, 2, 15, 19], ['hc', 'Heavy catapult', '2d4', '3d10', 3, 5, 3, 16, 18], ['lb', 'Light ballista', '', '2d6', 6, 1, 2, 12, 0], ['mb', 'Medium ballista', '1d3', '3d6', 4, 2, 3, 14, 20], ['hb', 'Heavy ballista', '1d4+2', '3d10', 2, 4, 4, 17, 19], ['lj', 'Light jettison', '', '1d6', 3, 2, 2, 14, 0], ['mj', 'Medium jettison', '', '2d6', 2, 3, 3, 15, 0], ['hj', 'Heavy jettison', '', '3d6', 1, 4, 4, 16, 0], ['ld', 'Light dual ballista', '1d3', '3d6', 6, 2, 3, 16, 20], ['md', 'Medium dual ballista', '1d4', '2d10', 4, 3, 4, 14, 19], ['hd', 'Heavy dual ballista', '2d4', '4d10', 2, 5, 5, 12, 18], ['bo', 'Bombard', '1d6', '2d10', 2, 3, 3, 17, 20], ['GB', 'Great bombard', '3d12', '3d10', 4, 5, 3, 19, 19], ['gf', 'Greek fire projector', '1d3', '3d10', 1, 3, 4, 16, 18], ['gs', 'Gnomish sweeper', '', '1d8', 3, 3, 4, 16, 20], ['ac', 'Accelerator', '1d2', '1d10', 6, 1, 1, 15, 19], ['br', 'Blunt ram', '', '', 0, 0, 1, 0, 0], ['pr', 'Piercing ram', '', '', 0, 0, 1, 0, 0], ['gr', 'Grappling ram', '', '', 0, 0, 1, 0, 0]].map(([id, n, dmg, per, rng, crew, rof, th, crit]) => ({ id, n, dmg, per, rng, crew, rof, th, crit }));
export const OLDGUNS = { 'light catapult': 16, 'medium catapult': 17, 'heavy catapult': 18, 'medium ballista': 0, 'heavy ballista': 0 }; // THAC0s before version 1.4
// Where a ship's weapon can point, and the sides that covers
export const SIDES = [['bow', 'Bow'], ['port', 'Port'], ['starboard', 'Starboard'], ['aft', 'Aft']];
export const ARCS = { 360: ['All around (360°)', ['bow', 'port', 'starboard', 'aft']], bow: ['Bow', ['bow']], aft: ['Aft', ['aft']], port: ['Port', ['port']], starboard: ['Starboard', ['starboard']], sides: ['Port and starboard', ['port', 'starboard']], front: ['Bow, port and starboard', ['bow', 'port', 'starboard']], rear: ['Aft, port and starboard', ['aft', 'port', 'starboard']], fp: ['Bow and port', ['bow', 'port']], fs: ['Bow and starboard', ['bow', 'starboard']], ap: ['Aft and port', ['aft', 'port']], as: ['Aft and starboard', ['aft', 'starboard']] };
export const arcFrom = n => /360|turret|all.?around/i.test(n) ? '360' : /\b(aft|stern|rear)\b/i.test(n) ? 'aft' : /\bport\b/i.test(n) ? 'port' : /\bstarboard\b/i.test(n) ? 'starboard' : /\b(bow|fore|forward|front|ram)\b/i.test(n) ? 'bow' : '360';
export const bears = (g, side) => !side || ARCS[g.arc][1].includes(side);
export const JOBS = [['helm', 'Helm'], ['captain', 'Captain'], ['lookout', 'Lookout'], ['repairs', 'Repairs'], ['boarding', 'Boarding party']];
export const CREW = [['sailors', 'Sailors'], ['officers', 'Officers'], ['gunners', 'Gunners'], ['marines', 'Marines'], ['others', 'Passengers']];
export const MC = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];   // G only comes from damage
export const HULLS = { thick: ['Thick wood', 10], thin: ['Thin wood', 13], metal: ['Metal', 7], stone: ['Stone', 17], ceramic: ['Ceramic', 18], crystal: ['Crystal', 17], bone: ['Bone', 16], leather: ['Leather', 3] };   // save against a crushing blow
export const SHIPS = SHIP_TEXT.split('\n').map(l => { const [name, tons, max, crewMin, crewMax, mc, ar, saves, land, helm, adj, hold, gp, guns] = l.split('|'); return { name, tons: +tons, max: +max, crewMin: +crewMin, crewMax: +crewMax, mc, ar: +ar, saves, land, helm, adj: +adj, hold: +hold, gp: +gp, guns: guns.split(' ').filter(Boolean).flatMap(g => { const [, n, id, arc] = g.match(/^(\d+)(\w\w):(\w+)$/); return Array.from({ length: +n }, () => ({ ...GUNS.find(x => x.id === id), id: '', arc })); }) }; });
// Levels that count at a helm: every caster, once they have spells
export const helmLevel = u => Math.max(0, ...(u?.cls || []).map(c => (['wiz', 'pri'].includes(CLASSES[c.c].g) ? c.l : c.c === 'Paladin' ? c.l - 8 : c.c === 'Ranger' ? c.l - 7 : c.c === 'Bard' && c.l > 1 ? c.l : 0)));
export const shipShape = s => { const p = s.max ? s.hull / s.max : 0; return p >= .75 ? { n: 'Sound', sr: 0, mc: 0 } : p >= .5 ? { n: 'Battered', sr: 1, mc: 0 } : p >= .25 ? { n: 'Crippled', sr: 1, mc: 1 } : { n: s.hull > 0 ? 'Breaking up' : 'Wrecked', sr: 2, mc: 2 }; };
