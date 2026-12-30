// The game itself: the state, what can happen in it, and turning old files into it. No screen, no network.
import * as R from './rules.js';
const { clean, num, int, uid, safeId, die, roll, sg } = R;

export const VERSION = 30;
export let S = blank();
export const setS = d => { S = d; };
export function blank() {
  return { app: 'grimoire', v: VERSION, savedAt: 0, on: false, round: 1, act: '', done: [], units: [], hits: [], pool: 0, pot: { coins: R.purse(), bag: [] }, opts: { auto: true, edit: true, bonus: true },
    ship: null, fleet: [], foes: [], aim: '', lib: [], encs: [], log: [], pub: [], news: [], gifts: [] };
}

// ---------- making and checking things ----------
const arr = a => (Array.isArray(a) ? a : []);
const weapon = w => ({ id: safeId(w.id) || uid('w'), n: clean(w.n) || 'Weapon', dice: clean(w.dice) || '1d6', spd: int(w.spd, 0, 30, 5), far: !!w.far, ...(w.far && w.thr && { thr: true }), hit: int(w.hit, -20, 20, 0), dmg: int(w.dmg, -20, 30, 0) });
// Effects saved before the numbers were checked against the book are replaced, unless the DM had changed them
const WAS = { 'Burning Hands': '1d3+{2L}|', 'Color Spray': 'Blinded|3', Glitterdust: 'Blinded|3', Scare: 'Afraid|3', 'Stinking Cloud': 'Stunned|3', Haste: 'Hasted|{L}', Slow: 'Slowed|{L}', 'Vampiric Touch': '{H}d6|', Confusion: 'Stunned|{L}', 'Cone of Cold': '{L10}d4+{L10}|', Aid: 'Blessed|6', 'Spiritual Hammer': '1d4+1|' };
const spell = s => spellOf(WAS[s.n] && `${s.fx?.x}|${s.fx?.r || ''}` === WAS[s.n] ? { ...s, fx: R.findSpell(s.n, s.c).fx } : s);
const spellOf = s => ({ id: safeId(s.id) || uid('s'), n: clean(s.n) || 'Spell', c: s.c === 'P' ? 'P' : 'W', l: int(s.l, 1, 9, 1), ct: int(s.ct, 0, 99, 1), mem: int(s.mem, 0, 20, 1), used: int(s.used, 0, 20, 0), ...(s.d && { d: String(s.d).trim().slice(0, 200) }), fx: { k: ['heal', 'dmg', 'atk', 'cure', 'cond'].includes(s.fx?.k) ? s.fx.k : '', x: clean(s.fx?.x), r: clean(s.fx?.r), sv: ['save', 'half'].includes(s.fx?.sv) ? s.fx.sv : '' } });
// a: the score it uses ('' = no roll). m: change to that score. s: slots spent on it
const prof = p => ({ n: clean(p.n) || 'Proficiency', a: R.AB.some(x => x[0] === p.a) ? p.a : '', m: int(p.m, -20, 20, 0), s: int(p.s, 0, 20, 1) });
const item = i => ({ id: safeId(i.id) || uid('i'), n: clean(i.n) || 'Item', q: int(i.q, 1, 99999, 1), w: Math.max(0, num(i.w)), note: clean(i.note) });
export function unit(u) {
  const mon = u.kind === 'mon', o = {
    id: safeId(u.id) || uid('u'), kind: mon ? 'mon' : u.kind === 'npc' ? 'npc' : 'pc', side: mon ? (u.side === 'us' ? 'us' : 'foe') : u.side === 'foe' ? 'foe' : 'us', name: clean(u.name) || 'Unnamed',
    img: /^https:\/\/[^\s"'<>\\]+$/.test(u.img || '') ? u.img : '', token: String(u.token || '').slice(0, 80), hidden: !!u.hidden, out: !!u.out,
    max: int(u.max, 1, 9999, 1), ac: int(u.ac, -20, 20, 10), th: int(u.th, -10, 25, 20), roll: int(u.roll, 0, 10, 0), speed: int(u.speed, 0, 99, 5),
    cond: arr(u.cond).map(c => ({ n: clean(c.n), left: int(c.left, 0, 9999, 0) })).filter(c => c.n), weps: arr(u.weps).slice(0, 12).map(weapon), sv: Object.fromEntries(R.SAVES.map(([k]) => [k, int(u.sv?.[k], 1, 25, 16)]))
  };
  o.hp = int(u.hp, 0, 9999, o.max);
  if (!o.weps.length) o.weps = [weapon({ n: 'Fists', dice: '1d2', spd: 1 })];
  o.w = o.weps.some(w => w.id === u.w) ? u.w : o.weps[0].id;
  if (mon) return Object.assign(o, { hd: clean(u.hd) || '1', morale: int(u.morale, 2, 20, 11), xp: int(u.xp, 0, 1e7, 0), paid: !!u.paid });
  return Object.assign(o, {
    cls: arr(u.cls).filter(c => R.CLASSES[c.c]).slice(0, 3).map(c => ({ c: c.c, l: int(c.l, 1, 30, 1), xp: int(c.xp, 0, 1e9, 0) })), ab: Object.fromEntries(R.AB.map(([k]) => [k, int(u.ab?.[k], 1, 25, 10)])), exc: R.EXC[u.exc] ? u.exc : '',
    spec: !!u.spec, spells: arr(u.spells).slice(0, 80).map(spell), prof: arr(u.prof).slice(0, 40).map(prof), coins: R.purse(u.coins), bag: arr(u.bag).slice(0, 200).map(item), owner: String(u.owner || '').slice(0, 80), ownerName: clean(u.ownerName)
  });
}
const side = v => (R.SIDES.some(x => x[0] === v) ? v : '');   // at: where this enemy lies from our ship; sees: where we lie from it
export function shipOf(s) {
  if (!s) return null;
  const o = { id: safeId(s.id) || uid('v'), name: clean(s.name) || 'Ship', type: clean(s.type), at: side(s.at), sees: side(s.sees), tons: int(s.tons, 0, 9999, 20), max: int(s.max, 1, 9999, 20), ar: int(s.ar, -20, 20, 7), mc: R.MC.includes(s.mc) ? s.mc : 'D', sr: int(s.sr, 0, 20, 3), srAdj: int(s.srAdj, -20, 20, 0),
    helm: ['Major', 'Minor', 'Fixed'].includes(s.helm) ? s.helm : 'Major', helmOk: s.helmOk !== false, div: { Major: int(s.div?.Major, 1, 20, 2), Minor: int(s.div?.Minor, 1, 20, 3) }, mcHit: int(s.mcHit, 0, 9, 0), pen: s.pen !== false,
    crewMin: int(s.crewMin, 0, 9999, 0), crewMax: int(s.crewMax, 0, 9999, 0), crew: Object.fromEntries(R.CREW.map(([k]) => [k, int(s.crew?.[k], 0, 9999, 0)])), food: int(s.food, 0, 1e7, 0), foodGp: Math.max(0, num(s.foodGp, .5)), day: int(s.day, 1, 99999, 1),
    gp: Math.max(0, num(s.gp)), hold: int(s.hold, 0, 9999, 0), cargo: arr(s.cargo).slice(0, 200).map(item), jobs: {}, token: String(s.token || '').slice(0, 80), hidden: !!s.hidden,
    issues: arr(s.issues).slice(0, 60).map(i => ({ id: safeId(i.id) || uid('x'), t: clean(i.t), k: clean(i.k), ok: !!i.ok })), guns: arr(s.guns).slice(0, 20).map(gun) };
  o.hull = int(s.hull, 0, 9999, o.max);
  for (const [k, v] of Object.entries(s.jobs || {})) if (R.JOBS.some(j => j[0] === v) || o.guns.some(g => 'gun:' + g.id === v)) o.jobs[safeId(k)] = v;
  return o;
}
export const gun = g => ({ id: safeId(g.id) || uid('g'), n: clean(g.n) || 'Weapon', dmg: clean(g.dmg), crew: int(g.crew, 0, 99, 0), rof: int(g.rof, 1, 20, 1), th: int(g.th, 0, 25, 0), crit: int(g.crit, 2, 20, 20), arc: R.ARCS[g.arc] ? String(g.arc) : R.arcFrom(clean(g.n)), state: ['ok', 'damaged', 'destroyed'].includes(g.state) ? g.state : 'ok', ready: int(g.ready, 0, 1e6, 0) });
export function hammership() {
  const g = n => ({ ...R.GUNS.find(x => x.n === n) });
  return shipOf({ name: 'The Hammership', type: 'Hammership', tons: 60, max: 60, ar: 6, mc: 'D', sr: 3, crewMin: 24, crewMax: 60, crew: { sailors: 24, officers: 2, gunners: 14 }, food: 400, hold: 30, guns: [g('Heavy catapult'), g('Heavy catapult'), g('Heavy ballista'), { n: 'Blunt ram' }] });
}
// Any state from a file, the room or this browser passes through here
export function tidy(d) {
  const b = blank(), text = a => arr(a).slice(0, 40).map(t => String(t).slice(0, 300));
  return Object.assign(b, {
    savedAt: num(d.savedAt), on: !!d.on, round: int(d.round, 1, 99999, 1), act: safeId(d.act), done: arr(d.done).map(safeId), units: arr(d.units).map(unit), hits: arr(d.hits).slice(0, 20).map(h => ({ id: safeId(h.id), by: clean(h.by), to: safeId(h.to), n: int(h.n, 0, 9999, 0) })),
    pool: int(d.pool, 0, 1e9, 0), pot: { coins: R.purse(d.pot?.coins), bag: arr(d.pot?.bag).map(item) }, opts: { auto: d.opts?.auto !== false, edit: d.opts?.edit !== false, bonus: d.opts?.bonus !== false },
    ship: shipOf(d.ship), fleet: arr(d.fleet).map(shipOf).filter(Boolean), foes: arr(d.foes).map(shipOf).filter(Boolean), aim: safeId(d.aim),
    lib: arr(d.lib).slice(0, 300).map(monsterEntry), encs: arr(d.encs).slice(0, 100).map(e => ({ id: safeId(e.id) || uid('e'), n: clean(e.n) || 'Encounter', list: arr(e.list).map(x => [clean(x[0]), int(x[1], 1, 40, 1)]) })),
    log: text(d.log), pub: text(d.pub), gifts: text(d.gifts), news: arr(d.news).slice(0, 12).map(n => ({ id: safeId(n.id), to: safeId(n.to), t: String(n.t).slice(0, 300) }))
  });
}
export const monsterEntry = m => { const hd = clean(m.hd) || '1'; return { name: clean(m.name) || 'Monster', hd, ac: int(m.ac, -20, 20, 7), wn: clean(m.wn) || 'Attack', dice: clean(m.dice) || '1d6', spd: int(m.spd, 0, 30, 3), morale: int(m.morale, 2, 20, 11), xp: int(m.xp, 0, 1e7, 15), th: int(m.th, -10, 25, R.monsterStats(hd).th) }; };

// ---------- finding things ----------
export const U = id => S.units.find(u => u.id === id);
export const init = u => (u.roll ? u.roll + u.speed : null);
export const order = () => S.units.filter(u => !u.out).map((u, i) => [u, i]).sort((a, b) => (init(a[0]) ?? 99) - (init(b[0]) ?? 99) || a[1] - b[1]).map(x => x[0]);
export const has = (u, c) => u.cond.some(x => x.n === c);
export const helpless = u => u.cond.find(c => R.HELPLESS.includes(c.n));
export const condText = u => u.cond.map(c => c.n + (c.left ? ` (${c.left})` : '')).join(', ');
export const word = u => { const p = u.hp / u.max; return p <= 0 ? 'Down' : p < .25 ? 'Nearly dead' : p < .5 ? 'Badly hurt' : p < .75 ? 'Hurt' : p < 1 ? 'Scratched' : 'Unhurt'; };
export const wielded = u => u.weps.find(w => w.id === u.w) || u.weps[0];
export const hitMod = (u, w) => w.hit + (u.ab ? (w.far ? R.dexHit(u.ab.dex) : 0) + (w.far && !w.thr ? 0 : R.strHit(u)) : 0); // thrown weapons use Strength and Dexterity
export const dmgMod = (u, w) => w.dmg + (u.ab && (!w.far || w.thr) ? R.strDmg(u) : 0);
export const dmgText = (u, w) => w.dice.split('/').map(d => { const m = d.match(/^(.*?)([+-]\d+)?$/), k = num(m[2]) + dmgMod(u, w); return m[1] + (k ? sg(k) : ''); }).join(' / ');
export const pcs = () => S.units.filter(u => u.kind === 'pc');

// ---------- the story so far ----------
// t is for the DM. p is what the table may read: the same text by default, '' for nothing.
export function say(t, p = t) { S.log.unshift(t); S.log.length = Math.min(S.log.length, 40); if (p) { S.pub.unshift(p); S.pub.length = Math.min(S.pub.length, 12); } }
export function tell(to, t) { S.news.unshift({ id: uid('n'), to, t }); S.news.length = Math.min(S.news.length, 12); }
const secret = (...us) => us.some(u => u?.hidden);

// ---------- hurting, healing, conditions ----------
export function harm(u, n, quiet) {
  const was = u.hp; u.hp = Math.max(0, Math.min(Math.max(u.max, u.hp), u.hp - n));
  if (u.kind === 'mon' && u.side === 'foe') {
    if (u.hp === 0 && !u.paid) { u.paid = true; S.pool += u.xp; }
    if (u.hp > 0 && u.paid) { u.paid = false; S.pool = Math.max(0, S.pool - u.xp); }
  }
  if (quiet || was === u.hp) return;
  const down = u.hp === 0 ? ' and is down' : '', t = n > 0 ? `${u.name} takes ${n} damage${down}.` : `${u.name} heals ${u.hp - was}.`;
  say(t, secret(u) ? '' : u.side === 'foe' && n < 0 ? `${u.name} heals.` : t);
}
export function setCond(u, n, left = 0) { u.cond = u.cond.filter(c => c.n !== n); u.cond.push({ n, left }); }
export const dropCond = (u, n) => { u.cond = u.cond.filter(c => c.n !== n); };

// ---------- attacks and spells ----------
// Every result: title, dm (all numbers), pub (no enemy numbers), hits [{to, n}] still to be applied
export function attack(a, w, t, spellDice) {
  const mods = [], add = (n, l) => { if (n) mods.push([n, l]); };
  if (!spellDice) { add(hitMod(a, w), w.far ? 'aim' : 'skill'); if (w.id !== a.w) wield(a, w.id); }
  if (has(a, 'Blessed')) add(1, 'blessed'); if (has(a, 'Blinded')) add(-4, 'can’t see');
  if (has(t, 'Blinded')) add(4, 'target can’t see'); if (has(t, 'Prone')) add(4, 'target prone');
  const sure = helpless(t), need = a.th - t.ac, plus = mods.reduce((n, m) => n + m[0], 0), dice = (spellDice || w.dice).split('/');
  let total = 0, landed = 0; const rolls = [];
  for (const d of dice) {
    const r = die(20), hit = sure || r === 20 || (r > 1 && r + plus >= need);
    if (hit) { landed++; total += Math.max(1, (roll(d)?.total ?? 1) + (spellDice ? 0 : dmgMod(a, w))); }
    rolls.push(sure ? '' : `${r}${plus ? ` ${sg(plus)} = ${r + plus}` : ''}${dice.length > 1 ? (hit ? ' hit' : ' miss') : ''}`);
  }
  const how = sure ? `${t.name} is ${sure.n.toLowerCase()} and can’t defend.` : `Rolled ${rolls.join(', ')}${mods.length ? ` (${mods.map(m => `${sg(m[0])} ${m[1]}`).join(', ')})` : ''}.`;
  const title = landed ? `Hit for ${total}` : 'Miss', wn = spellDice ? w.n : w.n.toLowerCase();
  const line = `${a.name} ${landed ? `hits ${t.name} for ${total}` : `misses ${t.name}`} (${wn}).`;
  say(line, secret(a, t) ? '' : line);
  return { title, dm: `${how}${sure ? '' : ` Needed ${need}.`}`, pub: how, hits: landed ? [{ to: t.id, n: total }] : [] };
}
export function wield(u, id) { const w = u.weps.find(x => x.id === id); if (!w) return; u.w = id; u.speed = w.spd; }
export const ready = p => p.mem - p.used > 0;
export function cast(a, p, ts) {
  const L = R.casterLevel(a, p.c), fx = p.fx, x = R.byLevel(fx.x, L), left = int(roll(R.byLevel(fx.r, L))?.total, 0, 9999, 0);
  p.used++; dropCond(a, 'Casting');
  const names = ts.map(t => t.name).join(', '), line = `${a.name} casts ${p.n}${names ? ` on ${names}` : ''}.`;
  say(line, secret(a, ...ts) ? '' : line);
  if (fx.k === 'atk' && ts[0]) return attack(a, { n: p.n }, ts[0], x);
  const dm = [], pub = [], hits = []; let title = `${p.n} cast`;
  const base = fx.k === 'dmg' ? Math.max(0, roll(x)?.total ?? 0) : 0;
  for (const t of ts) {
    let saved = false;
    if (fx.sv) {
      const r = die(20), b = t.ab ? R.wisSave(t.ab.wis) : 0, n = t.sv.spl; saved = r > 1 && r + b >= n;
      dm.push(`${t.name} ${saved ? 'saves' : 'fails the save'} (${r}${b ? sg(b) : ''} against ${n}).`); pub.push(`${t.name} ${saved ? 'makes the save' : 'fails the save'}.`);
    }
    if (fx.k === 'dmg') { const n = saved ? (fx.sv === 'half' ? Math.floor(base / 2) : 0) : base; if (n) hits.push({ to: t.id, n }); }
    else if (fx.k === 'heal') { const n = Math.min(roll(x)?.total ?? 0, t.max - t.hp); if (n > 0) harm(t, -n, 1); dm.push(`${t.name} heals ${n}, now ${t.hp} of ${t.max}.`); pub.push(`${t.name} heals ${n}.`); title = `Healed ${n}`; }
    else if (fx.k === 'cure') { dropCond(t, x); const l = `${t.name} is no longer ${x.toLowerCase()}.`; dm.push(l); pub.push(l); }
    else if (fx.k === 'cond' && !saved) { setCond(t, x, left); const l = `${t.name} is ${x.toLowerCase()}${left ? ` for ${left} round${left > 1 ? 's' : ''}` : ''}.`; dm.push(l); pub.push(l); say(l, secret(t) ? '' : l); }
    if (saved && fx.sv === 'save') title = `${t.name} resisted`;
  }
  if (fx.k === 'dmg') title = hits.length ? `${base} damage` : title;
  if (fx.k === 'cond' && pub.some(l => / is /.test(l))) title = ts.length > 1 ? `${p.n} takes hold` : `${ts[0].name} is ${x.toLowerCase()}`;
  return { title, dm: dm.join(' ') || R.fxText(fx, L) + '.', pub: pub.join(' ') || 'Cast.', hits };
}
export function applyHits(hits, k = 1) { for (const h of hits) { const t = U(h.to); if (t) harm(t, Math.floor(h.n * k)); } }

// ---------- turns ----------
export function startFight() {
  S.on = true; S.round = 1; S.done = []; for (const u of S.units) if (!u.out) { u.speed = wielded(u).spd; u.roll = die(10); }
  for (const s of [S.ship, ...S.foes]) s?.guns.forEach(g => { g.ready = 0; });
  S.act = ''; say('The fight begins.'); return next();
}
function next() {
  const live = () => order().find(u => u.hp > 0 && !S.done.includes(u.id));
  let n = live();
  if (!n && order().some(u => u.hp > 0)) { newRound(); n = live(); }
  S.act = n ? n.id : '';
  const h = n && helpless(n);
  return h ? { title: `${n.name} is ${h.n.toLowerCase()}`, dm: 'They lose this turn.', pub: 'You lose this turn.', hits: [], skip: true } : null;
}
export function endTurn() { if (S.act) S.done.push(S.act); return next(); }
export function newRound() {
  S.round++; S.done = []; say(`Round ${S.round}.`);
  for (const u of S.units) for (const c of [...u.cond]) if (c.left && --c.left <= 0) { dropCond(u, c.n); const l = `${u.name} is no longer ${c.n.toLowerCase()}.`; say(l, secret(u) ? '' : l); }
  for (const s of [S.ship, ...S.foes].filter(Boolean)) { const n = s.issues.filter(i => i.k === 'fire' && !i.ok).length; if (n && s.hull) { const d = roll(n + 'd6').total; s.hull = Math.max(0, s.hull - d); const l = `Fire burns ${d} hull off ${s.name}.`; say(l, s.hidden ? '' : l); } }
}
export function endFight(clear) {
  S.on = false; S.act = ''; S.done = []; S.round = 1; S.hits = [];
  if (clear) S.units = S.units.filter(u => u.kind !== 'mon' || u.side === 'us' || u.hp > 0);
  for (const u of S.units) { u.roll = 0; u.cond = u.cond.filter(c => !c.left); }
  say('The fight is over.');
}
export function morale(u) { const r = die(10) + die(10), ok = r <= u.morale; say(`${u.name} ${ok ? 'holds' : 'breaks and flees'} (morale ${u.morale}, rolled ${r}).`, ok || u.hidden ? '' : `${u.name} breaks and flees!`); return { title: ok ? `${u.name} holds` : `${u.name} flees`, dm: `Morale ${u.morale}, rolled ${r} on 2d10.`, hits: [] }; }

// ---------- monsters and encounters ----------
export const allMonsters = () => [...S.lib, ...R.MONSTERS.filter(m => !S.lib.some(x => x.name.toLowerCase() === m.name.toLowerCase()))].sort((a, b) => a.name.localeCompare(b.name));
export const monster = n => allMonsters().find(m => m.name.toLowerCase() === String(n).toLowerCase());
export function addMonsters(m, n = 1, o = {}) {
  const made = [];
  for (let i = 0; i < n; i++) {
    let name = o.name || m.name;
    const taken = new Set(S.units.map(u => u.name));
    if (n > 1 || taken.has(name)) { let k = 1; while (taken.has(`${name} ${k}`)) k++; name += ' ' + k; }
    const hp = R.rollHd(m.hd), w = uid('w');
    const u = unit({ kind: 'mon', name, hd: m.hd, max: hp, hp, ac: m.ac, th: m.th, sv: R.monsterStats(m.hd).sv, morale: m.morale, xp: m.xp, weps: [{ id: w, n: m.wn, dice: m.dice, spd: m.spd }], w, speed: m.spd, hidden: o.hidden !== false, token: o.token, img: o.img, roll: S.on ? die(10) : 0 });
    S.units.push(u); made.push(u);
  }
  return made;
}

// ---------- rewards ----------
export function giveXp(ids, amount, each, why = 'XP') {
  const who = ids.map(U).filter(u => u?.cls?.length); if (!who.length || amount <= 0) return null;
  const share = each ? amount : Math.floor(amount / who.length), out = [];
  for (const u of who) {
    const b = S.opts.bonus ? R.xpBonus(u) : 0, got = Math.floor(share * (100 + b) / 100), per = Math.floor(got / u.cls.length);
    u.cls.forEach(c => { c.xp += per; });
    const up = u.cls.filter(c => c.xp >= R.nextXp(c.c, c.l)).map(c => c.c);
    tell(u.id, `You gained ${got.toLocaleString()} XP${b ? ` (includes +${b}%)` : ''}${u.cls.length > 1 ? `, ${per.toLocaleString()} in each class` : ''}.${up.length ? ' You can level up: ' + up.join(', ') + '!' : ''}`);
    out.push(`${u.name} ${got.toLocaleString()}`);
  }
  const line = `${why}: ${out.join(', ')} XP.`; gift(line); return line;
}
function gift(l) { S.gifts.unshift(l); S.gifts.length = Math.min(S.gifts.length, 20); say(l); }
export function giveCoins(ids, coins, mode) {        // mode: split, each, pot
  const c = R.purse(coins); if (!R.worth(c)) return null;
  if (mode === 'pot') { for (const [k] of R.COINS) S.pot.coins[k] += c[k]; const l = `${R.coinText(c)} into the party pot.`; gift(l); return l; }
  const who = ids.map(U).filter(Boolean); if (!who.length) return null;
  const share = {}, rest = {};
  for (const [k] of R.COINS) { share[k] = mode === 'each' ? c[k] : Math.floor(c[k] / who.length); rest[k] = mode === 'each' ? 0 : c[k] - share[k] * who.length; }
  if (R.worth(share)) for (const u of who) { for (const [k] of R.COINS) u.coins[k] += share[k]; tell(u.id, `You got ${R.coinText(share)}.`); }
  for (const [k] of R.COINS) S.pot.coins[k] += rest[k];
  const l = `${R.worth(share) ? `${R.coinText(share)} each to ${who.map(u => u.name).join(', ')}` : 'Too little to split'}${R.worth(rest) ? `; ${R.coinText(rest)} into the party pot` : ''}.`; gift(l); return l;
}
export function splitPot(ids) { const c = { ...S.pot.coins }; if (!R.worth(c) || !ids.length) return null; S.pot.coins = R.purse(); return giveCoins(ids, c, 'split'); }
export function giveItem(id, n, q = 1, w = 0) {
  const to = id === 'pot' ? S.pot : U(id); n = clean(n); if (!to || !n) return null;
  const ex = to.bag.find(i => i.n.toLowerCase() === n.toLowerCase()); if (ex) ex.q += q; else to.bag.push(item({ n, q, w }));
  const t = (q > 1 ? q + ' × ' : '') + n; if (id !== 'pot') tell(id, `You got ${t}.`);
  const l = `${t} to ${id === 'pot' ? 'the party pot' : to.name}.`; gift(l); return l;
}
export function levelUp(u, i) {
  const c = u.cls[i]; if (!c) return null; c.l++;
  const [hd, last, flat] = R.HITDIE[R.CLASSES[c.c].g], rolls = c.l <= last, con = rolls ? R.conHp(u.ab.con, R.isWarrior(u)) : 0, r = rolls ? die(hd) : flat;
  const gain = Math.max(1, Math.floor(Math.max(1, r + con) / u.cls.length)), st = R.classStats(u);
  u.max += gain; u.hp += gain; u.th = Math.min(u.th, st.th); for (const [k] of R.SAVES) u.sv[k] = Math.min(u.sv[k], st.sv[k]);
  const l = `${u.name} is now ${c.c} level ${c.l} and gains ${gain} HP.`; say(l); tell(u.id, l); return l;
}
export const canLevel = u => (u.cls || []).map((c, i) => (c.xp >= R.nextXp(c.c, c.l) ? i : -1)).filter(i => i >= 0);

// ---------- ships ----------
export const crewOn = s => R.CREW.reduce((n, [k]) => n + s.crew[k], 0);
export const jobOf = (s, id) => s?.jobs[id] || '';
export const holder = (s, job, V = S) => V.units.find(u => s.jobs[u.id] === job);
export function takeJob(s, id, job) { if (!s) return; delete s.jobs[id]; if (!job) return; if (job !== 'boarding') for (const k in s.jobs) if (s.jobs[k] === job) delete s.jobs[k]; s.jobs[id] = job; }
export function sailing(s, V = S) {
  const p = holder(s, 'helm', V), lv = p?.cls ? Math.max(0, ...p.cls.filter(c => ['wiz', 'pri'].includes(R.CLASSES[c.c].g)).map(c => c.l)) : 0;
  const st = R.shipShape(s), short = s.crew.sailors + s.crew.officers < s.crewMin && s.helm !== 'Fixed';
  const base = s.helm === 'Fixed' ? s.sr : Math.min(s.sr, Math.floor(lv / s.div[s.helm]));
  const why = !s.helmOk ? 'The helm is out. The ship drifts.' : s.helm === 'Fixed' ? '' : !p ? 'Nobody is at the helm.' : !lv ? `${p.name} has no wizard or priest levels, so the helm won’t answer.` : `${p.name}, level ${lv}, ${s.helm.toLowerCase()} helm.`;
  return { sr: s.helmOk ? Math.max(0, base + s.srAdj - (s.pen ? st.sr + (short ? 1 : 0) : 0)) : 0, mc: s.helmOk ? R.MC[Math.min(5, R.MC.indexOf(s.mc) + s.mcHit + (s.pen ? st.mc : 0))] : 'none', shape: st.n, short, why, pilot: p };
}
export function manned(s) { let free = s.crew.gunners; const out = {}; for (const g of s.guns) { const need = Math.max(0, g.crew - (holder(s, 'gun:' + g.id) ? 1 : 0)); out[g.id] = g.state !== 'destroyed' && free >= need; if (out[g.id]) free -= need; } return out; }
const isRam = g => /\bram\b/i.test(g.n);
export function fire(s, g, t) {
  const by = holder(s, isRam(g) ? 'helm' : 'gun:' + g.id), th = Math.min(g.th || 20, by?.th ?? 20), r = die(20), need = th - t.ar, hit = r === 20 || (r > 1 && r >= need);
  if (g.rof > 1) g.ready = S.round + g.rof;
  let n = 0, crit = '';
  if (hit) { n = roll(g.dmg)?.total ?? 0; t.hull = Math.max(0, t.hull - n); if (r >= g.crit) crit = critical(t); }
  const l = `${s.name}’s ${g.n.toLowerCase()} ${hit ? `hits ${t.name}${n ? ` for ${n} hull` : ''}` : `misses ${t.name}`}.${crit ? ' Critical! ' + crit : ''}`;
  say(l, s.hidden || t.hidden ? '' : l);
  return { title: hit ? (n ? `Hit for ${n} hull` : 'Hit') : 'Miss', dm: `Rolled ${r}, needed ${need}.${crit ? ' Critical! ' + crit : hit && !n ? ' This weapon has no hull damage set, so take it off by hand.' : ''}` };
}
export function critical(s) {
  const bad = (t, k = '') => s.issues.push({ id: uid('x'), t, k, ok: false }), r = die(10), up = s.guns.filter(g => g.state !== 'destroyed'), g = up[Math.floor(Math.random() * up.length)];
  const more = d => { const n = roll(d).total; s.hull = Math.max(0, s.hull - n); return n; };
  if (r === 1) { s.helmOk = false; bad('Helm knocked out', 'helm'); return 'The helm is knocked out.'; }
  if (r === 2 && g) { g.state = 'destroyed'; bad(g.n + ' destroyed', 'gun:' + g.id); return `The ${g.n.toLowerCase()} is destroyed.`; }
  if (r === 3 && g) { g.ready = S.round + 3; return `The ${g.n.toLowerCase()} is jammed for 3 rounds.`; }
  if (r === 4 || r === 5) { bad('Fire on deck', 'fire'); return 'Fire breaks out on deck.'; }
  if (r === 6) { let n = roll('2d6').total; const lost = n; for (const [k] of R.CREW) { const d = Math.min(n, s.crew[k]); s.crew[k] -= d; n -= d; } return `${lost - n} crew are lost.`; }
  if (r === 7) { s.mcHit++; bad('Steering damaged', 'mc'); return 'The steering is damaged.'; }
  if (r === 8) return `The hull is breached for ${more('2d6')} more.`;
  if (r === 9) { const n = Math.min(s.food, crewOn(s) * 2); s.food -= n; return 'Supplies are ruined: two days of food are gone.'; }
  return 'Only a glancing blow.';
}
export function fixIssue(s, id) {
  const i = s.issues.find(x => x.id === id); if (!i) return; s.issues = s.issues.filter(x => x !== i);
  if (i.k === 'helm') s.helmOk = true; if (i.k === 'mc') s.mcHit = Math.max(0, s.mcHit - 1); if (i.k.startsWith('gun:')) { const g = s.guns.find(x => 'gun:' + x.id === i.k); if (g) g.state = 'ok'; }
  say(`Repaired: ${i.t}.`, s === S.ship ? `Repaired: ${i.t}.` : '');
}
export function foeShip(name, tons) {
  const g = n => ({ ...R.GUNS.find(x => x.n === n) });
  return shipOf({ name, tons, max: tons, ar: 7, mc: tons > 45 ? 'D' : 'C', sr: 3, helm: 'Fixed', crewMin: Math.round(tons / 3), crewMax: tons, crew: { sailors: Math.round(tons / 3), gunners: 12, marines: Math.round(tons / 5) }, hidden: true, guns: tons > 45 ? [g('Heavy catapult'), g('Medium ballista'), g('Medium ballista')] : tons > 25 ? [g('Medium catapult'), g('Medium ballista')] : [g('Light catapult')] });
}
export function endDay(s) { const n = crewOn(s), ate = Math.min(n, s.food); s.day++; s.food -= ate; const d = n ? Math.floor(s.food / n) : 0, l = `Day ${s.day} aboard ${s.name}. ${ate < n ? `${n - ate} people went hungry!` : `${d} days of food left.`}`; say(l); return l; }

// ---------- what players receive ----------
const band = (a, b) => { const p = b ? a / b : 0; return p <= 0 ? 0 : p < .25 ? 15 : p < .5 ? 40 : p < .75 ? 70 : p < 1 ? 90 : 100; };
export function publicView(s = S) {
  const act = s.units.find(u => u.id === s.act);
  return { v: VERSION, on: s.on, round: s.round, act: act?.hidden ? '?' : s.act, opts: s.opts, pub: s.pub, news: s.news, pot: s.pot, done: s.done,
    units: s.units.filter(u => !u.hidden).map(u => u.side === 'foe' ? { id: u.id, kind: 'mon', side: 'foe', name: u.name, img: u.img, token: u.token, cond: u.cond, out: u.out, roll: u.roll, speed: u.speed, hp: band(u.hp, u.max), max: 100 } : u),
    ship: s.ship && { ...s.ship }, foes: s.foes.filter(f => !f.hidden).map(f => ({ id: f.id, name: f.name, token: f.token, at: f.at, hull: band(f.hull, f.max), max: 100 })) };
}

// ---------- what a player may do; the DM's copy decides ----------
export function playerAct(u, op, a = {}) {
  const no = why => ({ ok: false, why }), edit = S.opts.edit;
  const visible = ids => arr(ids).slice(0, 20).map(U).filter(t => t && !t.hidden);
  if (op === 'attack' || op === 'cast') {
    if (S.on && S.act !== u.id) return no('It isn’t your turn yet.');
    if (helpless(u)) return no(`You are ${helpless(u).n.toLowerCase()}.`);
    let r;
    if (op === 'attack') { const w = u.weps.find(x => x.id === a.w), t = visible([a.t])[0]; if (!w || !t) return no('That target is gone.'); r = attack(u, w, t); }
    else { const p = u.spells.find(x => x.id === a.s); if (!p || !ready(p)) return no('That spell is used up.'); r = cast(u, p, visible(a.ts)); }
    if (r.hits.length) {
      if (S.opts.auto) { applyHits(r.hits); r.pub += ' ' + r.hits.map(h => { const t = U(h.to); return `${t.name}: ${word(t).toLowerCase()}.`; }).join(' '); }
      else { for (const h of r.hits) S.hits.push({ id: uid('h'), by: u.name, to: h.to, n: h.n }); r.pub += ' The DM will apply it.'; }
    }
    return { ok: true, res: { title: r.title, pub: r.pub } };
  }
  if (op === 'end') { if (S.act !== u.id) return no('It isn’t your turn.'); endTurn(); return { ok: true }; }
  if (op === 'said') { say(clean(a.t)); return { ok: true }; }
  if (!edit) return no('The DM keeps track of this.');
  if (op === 'hp') { harm(u, -int(a.n, -999, 999, 0)); return { ok: true }; }
  if (op === 'wield') { wield(u, a.w); return { ok: true }; }
  if (op === 'job') { if (!S.ship) return no('There is no ship yet.'); const j = String(a.j || ''); if (j && !R.JOBS.some(x => x[0] === j) && !S.ship.guns.some(g => 'gun:' + g.id === j)) return no('No such station.'); takeJob(S.ship, u.id, j); return { ok: true }; }
  if (op === 'pay') { const n = Math.round(num(a.gp) * 100); if (n <= 0) return no('Type how much gold first.'); if (!R.pay(u.coins, n)) return no('You don’t have that much.'); say(`${u.name} spends ${a.gp} gp${a.why ? ' on ' + clean(a.why) : ''}.`); return { ok: true }; }
  if (op === 'use') { const i = u.bag.find(x => x.id === a.i); if (!i) return no('You don’t have that.'); if (--i.q <= 0) u.bag = u.bag.filter(x => x !== i); say(`${u.name} uses ${i.n}.`); return { ok: true }; }
  if (op === 'mem') { memorize(u, a.n, a.c, a.l); return { ok: true }; }
  if (op === 'unmem') { const p = u.spells.find(x => x.id === a.s); if (p && --p.mem <= 0) u.spells = u.spells.filter(x => x !== p); else if (p) p.used = Math.min(p.used, p.mem); return { ok: true }; }
  if (op === 'prof') {
    if (a.less !== undefined) { lessProf(u, int(a.less, 0, 99, 99)); return { ok: true }; }
    const n = clean(a.n), cost = u.prof.some(p => p.n.toLowerCase() === n.toLowerCase()) ? 1 : R.profCost(u, n), left = R.profLeft(u);
    if (!n) return no('Choose a proficiency first.'); if (cost > left) return no(`${n} costs ${cost} slot${cost > 1 ? 's' : ''}, and you have ${Math.max(0, left)} left.`);
    addProf(u, n); return { ok: true };
  }
  if (op === 'rest') { rest(u); return { ok: true }; }
  return no('Unknown action.');
}
// Taking a proficiency again spends one more slot and makes its roll 1 easier
export function addProf(u, n) {
  n = clean(n); if (!n) return; const ex = u.prof.find(p => p.n.toLowerCase() === n.toLowerCase()); if (ex) { ex.s++; ex.m++; return; }
  const b = R.findProf(n); if (u.prof.length < 40) u.prof.push(prof({ n: b?.n || n, a: b ? b.a : 'int', m: b?.m, s: R.profCost(u, n) }));
}
export function lessProf(u, i) { const p = u.prof[i]; if (!p) return; if (p.s > R.profCost(u, p.n)) { p.s--; p.m--; } else u.prof.splice(i, 1); }
export function memorize(u, n, c, l) {
  n = clean(n); if (!n) return; c = c === 'P' ? 'P' : 'W';
  const ex = u.spells.find(p => p.n.toLowerCase() === n.toLowerCase() && p.c === c); if (ex) { ex.mem++; return; }
  const b = R.findSpell(n, c); u.spells.push(spell({ n: b?.n || n, c, l: b?.c === c ? b.l : l, ct: b?.ct ?? l, mem: 1, fx: b?.fx }));
}
export function rest(u) { u.spells.forEach(p => { p.used = 0; }); say(`${u.name} rests and regains all spells.`); }

// ---------- files from the old Grimoire (every version up to 26) ----------
export function fromOld(d) {
  const old = arr(d.entities), out = blank(), plain = s => clean(String(s).replace(/[^\p{L}\p{N} '’-]/gu, ''));
  out.units = old.map(e => {
    const mon = e.type === 'enemy', o = { id: e.id, name: e.name, kind: mon ? 'mon' : e.type === 'npc' ? 'npc' : 'pc', img: e.img, token: e.tokenId, hidden: e.hidden, hp: e.hp, max: e.maxHp, ac: e.ac, th: e.thac0, speed: e.weaponSpeed, roll: 0, cond: arr(e.statuses).map(s => ({ n: plain(s), left: e.timers?.[s] })) };
    if (mon) return unit({ ...o, hd: e.hd, morale: e.morale, xp: e.monsterXp, paid: e.defeated, sv: R.monsterStats(e.hd).sv, weps: [{ n: 'Attack', dice: e.weaponDice, spd: e.weaponSpeed, hit: e.toHitMod, dmg: e.dmgMod }] });
    const cls = [[e.class1, e.lvl1, e.xp1], [e.class2, e.lvl2, e.xp2]].filter(c => R.CLASSES[c[0]]).map(([c, l, xp]) => ({ c, l, xp }));
    const u = unit({ ...o, cls, ab: e, exc: num(e.str) === 18 ? e.exceptionalStr : '', sv: e.saves || R.classStats({ cls }).sv, coins: e.coins, bag: arr(e.bag).map(i => ({ n: i.name, q: i.qty, w: i.wt, note: i.note })), owner: e.ownerId, ownerName: e.ownerName, spec: e.spells?.spec,
      spells: arr(e.spells?.list).map(s => ({ ...s, ct: parseInt(s.ct, 10) || 10, fx: R.findSpell(s.n, s.c)?.fx })) });
    // Old bonuses were typed in as totals; take out what Strength or Dexterity now adds by itself, so the sums stay the same
    const g = e.gear, sum = k => arr(g?.misc).reduce((n, m) => n + num(m[k]), 0);
    const far = n => /bow|sling|dart|javelin/i.test(n || ''), fit = (w, hit, dmg) => { w.hit = hit - (w.far ? R.dexHit(u.ab.dex) : R.strHit(u)); w.dmg = dmg - (w.far ? 0 : R.strDmg(u)); return w; };
    u.weps = arr(g?.wpn).length ? g.wpn.map(w => fit(weapon({ id: w.id, n: w.name, dice: w.dice, spd: w.spd, far: far(w.name) }), num(g.hitBase) + num(w.hit) + sum('hit'), num(g.dmgBase) + num(w.dmg) + sum('dmg')))
      : [fit(weapon({ n: 'Weapon', dice: e.weaponDice, spd: e.weaponSpeed }), num(e.toHitMod), num(e.dmgMod))];
    u.w = u.weps.some(w => w.id === g?.wield) ? g.wield : u.weps[0].id;
    for (const n of [g?.armor && g.armor.name + (g.aMag ? ' +' + g.aMag : ''), g?.shield && g.shield + (g.sMag ? ' +' + g.sMag : ''), ...arr(g?.misc).map(m => m.name)].filter(Boolean)) u.bag.push(item({ n, note: 'Worn (already counted in AC)' }));
    return u;
  });
  const vessel = s => s && shipOf({ ...s, max: s.hullMax, token: s.tokenId, div: { Major: s.divMajor, Minor: s.divMinor }, pen: s.penalties, crew: s.crewRoles || { sailors: s.crew }, food: s.rations ?? num(s.food) * num(s.crew), hold: s.cargoMax,
    cargo: arr(s.cargo).filter(c => c.kind !== 'weapon').map(c => ({ n: c.name, q: c.qty, w: num(c.tons) * 2000, note: c.eff ? 'Upgrade (already counted)' : '' })), issues: arr(s.issues).filter(i => !i.fixed).map(i => ({ t: i.text, k: String(i.kind || '').replace('weapon:', 'gun:') })),
    guns: arr(s.weapons).map(w => { const p = R.GUNS.find(x => String(w.name).toLowerCase().startsWith(x.n.toLowerCase())); return { ...(w.dmg ? {} : p), id: w.id, n: w.name, ...(w.dmg && { dmg: w.dmg }), crew: w.crew || p?.crew || 0, rof: w.rof || p?.rof, th: w.thac0 || p?.th, crit: w.crit || p?.crit, state: w.state }; }),
    jobs: { ...(s.pilotId && s.pilotId !== '__manual' && { [s.pilotId]: 'helm' }), ...Object.fromEntries(Object.entries(s.stations || {}).filter(([, v]) => R.JOBS.some(j => j[0] === v))), ...Object.fromEntries(arr(s.weapons).filter(w => w.gunnerId).map(w => [w.gunnerId, 'gun:' + w.id])) } });
  out.ship = vessel(d.ship); out.fleet = arr(d.shipBench).map(vessel); out.foes = arr(d.foes).map(vessel); out.aim = safeId(d.foeTargetId) || out.foes[0]?.id || '';
  out.pool = d.combatXpPool; out.pot = { coins: d.partyPot?.coins, bag: arr(d.partyPot?.bag).map(i => ({ n: i.name, q: i.qty, w: i.wt, note: i.note })) };
  if (d.opts) out.opts.edit = d.opts.playerEdit !== false;
  return tidy(out);
}
// ---------- one character in a file of its own, to carry between rooms and games ----------
export const CHAR_APP = 'grimoire-character';
export const isCharFile = d => d?.app === CHAR_APP || (!Array.isArray(d?.units) && !Array.isArray(d?.entities) && !!d?.name && (Array.isArray(d?.cls) || !!d?.ab));
export function charFile(u) {
  const c = JSON.parse(JSON.stringify(u)); for (const k of ['token', 'owner', 'ownerName', 'roll', 'out', 'hidden']) delete c[k];
  return { app: CHAR_APP, v: VERSION, savedAt: Date.now(), unit: c };
}
export function readChar(d) {
  const c = d?.app === CHAR_APP ? d.unit : d; if (!c || typeof c !== 'object' || !clean(c.name)) throw new Error('This file is not a Grimoire character.');
  const u = unit({ ...c, id: '', kind: c.kind === 'npc' ? 'npc' : 'pc', side: 'us', token: '', owner: '', ownerName: '', roll: 0, out: false, hidden: false,
    spells: arr(c.spells).map(p => { const b = R.findSpell(clean(p.n), p.c === 'P' ? 'P' : 'W'); return { ...p, l: p.l ?? b?.l, ct: p.ct ?? b?.ct, fx: p.fx?.k ? p.fx : b?.fx }; }) });
  if (!c.th && !c.sv && u.cls.length) Object.assign(u, R.classStats(u));
  u.speed = wielded(u).spd;
  return u;
}
// A character with the same name is updated in place: it keeps its place, its player and its token
export function addChar(u) {
  const ex = S.units.find(x => x.kind !== 'mon' && x.name.toLowerCase() === u.name.toLowerCase());
  if (!ex) { S.units.push(u); say(`${u.name} joins the party.`); return { u, fresh: true }; }
  const i = S.units.indexOf(ex), n = unit({ ...u, id: ex.id, kind: ex.kind, owner: ex.owner, ownerName: ex.ownerName, token: ex.token, img: u.img || ex.img });
  S.units[i] = n; say(`${n.name}’s sheet is updated from a file.`); return { u: n, fresh: false };
}
export function readSave(d) {
  if (d?.app === 'grimoire' && Array.isArray(d.units)) return tidy(d);
  if (Array.isArray(d?.entities)) return fromOld(d);
  if (isCharFile(d)) throw new Error('This is a character file. Open Party and use “Import a character”.');
  throw new Error('This file is not a Grimoire save.');
}
