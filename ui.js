// The screens. Every screen is drawn from the state; every button runs one action from A, every field one path.
import * as R from './rules.js';
import * as G from './game.js';
import { net, BG, ls, commit, freeSpace, download, lastFile, replaceWith, copies, importRoom, unlock, startOver, bringBack, changeKey, handOver, ask, showToken, pickToken, lookAt, toggleFull, isFull, setSize, health, dmKey, start } from './net.js';

export const RELEASE = '1.1'; // shown at the top of every screen; keep manifest.json the same
const $ = s => document.querySelector(s), S = () => G.S, U = G.U;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const n0 = n => Number(n).toLocaleString('en-US');
const ui = { tab: 'fight', sel: '', who: '', tgt: [], many: false, cast: false, res: null, mod: 0, chk: null, dlg: null, spot: 'helm', shot: null, ship: '', find: '', enc: [], give: null, mode: 'split', cmode: 'split', msg: '', preview: '', ptab: 'me', as: '' };
const past = []; let typed = {}, tipOn = null, pressing = false, stale = false;

// ---------- building blocks ----------
const btn = (a, v, t, c = '', x = '') => `<button type="button" data-a="${a}" data-v="${esc(v)}" class="${c}" ${x}>${t}</button>`;
const on = (b, c = '') => `${c} ${b ? 'on' : ''}`;
const bar = (a, b, c = '') => `<div class="bar ${c}"><i style="width:${b ? Math.max(0, Math.min(100, a / b * 100)) : 0}%"></i></div>`;
const face = u => { const m = u.name.match(/\s(\d{1,2})$/); return `<span class="face ${u.side === 'foe' ? 'e' : ''}" ${u.img ? `style="background-image:url('${esc(encodeURI(decodeURI(u.img)).replace(/['()]/g, c => '%' + c.charCodeAt(0).toString(16)))}')"` : ''}>${u.img ? '' : esc(u.name[0].toUpperCase() + (m ? m[1] : ''))}</span>`; };
const field = (l, p, v, c = '', x = '') => `<label class="${c}">${l}<input data-p="${p}" value="${esc(v)}" ${typeof v === 'number' ? 'type="number"' : ''} ${x}></label>`;
const pick = (l, p, v, o, c = '') => `<label class="${c}">${l}<select data-p="${p}">${o.map(([k, t]) => `<option value="${esc(k)}" ${String(k) === String(v) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
const check = (l, p, v) => `<label class="ck"><input type="checkbox" data-p="${p}" ${v ? 'checked' : ''}>${l}</label>`;
const inp = (id, ph = '', x = '') => `<input id="${id}" value="${esc(typed[id] ?? '')}" placeholder="${ph}" ${x}>`;
const val = id => (typed[id] ?? $('#' + id)?.value ?? '').trim();
const clsText = u => (u.cls || []).map(c => `${c.c} ${c.l}`).join(', ');
const steps = (a, u) => `<div class="hp">${[-10, -5, -1, 1, 5, 10].map(n => btn(a, `${u.id}|${n}`, R.sg(n))).join('')}</div>`;

// ---------- top ----------
const TABS = { fight: 'Fight', party: 'Party', rewards: 'Rewards', ships: 'Ships', prep: 'Prepare', saves: 'Saves' };
const brand = `<b>Grimoire</b><span class="ver">Version ${RELEASE}</span>`;
function top() {
  if (!net.gm) return `${brand}<nav>${btn('ptab', 'me', 'My character', on(ui.ptab === 'me'))}${btn('ptab', 'ship', 'Ship', on(ui.ptab === 'ship'))}</nav><span class="sp"></span>${net.panel ? btn('size', '', 'Size', 'plain') : ''}${btn('dice', '', 'Dice', 'plain')}${btn('full', '', isFull() ? 'Back to the map' : 'Full screen')}`;
  return `${brand}<nav>${Object.entries(TABS).map(([k, t]) => btn('tab', k, t + (k === 'rewards' && S().pool ? ` (${n0(S().pool)})` : ''), on(ui.tab === k && !ui.preview), ui.tab === k ? 'aria-current="page"' : '')).join('')}</nav><span class="sp"></span>${net.panel ? btn('size', '', 'Size', 'plain') : ''}${btn('dice', '', 'Dice', 'plain')}${btn('undo', '', 'Undo', 'plain', past.length ? '' : 'disabled')}${btn('full', '', isFull() ? 'Back to the map' : 'Full screen')}`;
}
function note() {
  const l = [];
  if (ui.msg) l.push(`<span>${esc(ui.msg)}</span><span class="sp"></span>${btn('hush', '', 'OK', 'small')}`);
  if (net.gm && net.crowded) l.push(`<span>The old Grimoire’s data fills this room, so players can’t get updates yet. A copy of it stays in this browser.</span><span class="sp"></span>${btn('free', '', 'Clear the old data', 'small go')}`);
  else if (net.gm && net.save.err) l.push(`<span>Sharing problem: ${esc(net.save.err)}. Your game is safe in this browser.</span>`);
  return l.map(x => `<div>${x}</div>`).join('');
}

// ---------- first start ----------
function welcome() {
  const o = net.old;
  return `<div class="page"><div class="wrap" style="max-width:760px"><h1>Set up your Grimoire</h1>
  ${o ? `<div class="panel sec"><h2>Your old Grimoire is in this room</h2><p class="gap">${o.data ? `${o.n} characters and monsters${o.ship ? ', and your ship' : ''}. Everything comes over: levels, XP, gold, bags, spells, weapons and token links.` : 'It is sealed with the DM key from version 26. Find it there under Menu, DM key.'}</p>${o.vault ? `<div class="gap">${inp('oldkey', 'XXXX-XXXX-XXXX-XXXX-XXXX')}</div>` : ''}<div class="gap">${btn('importroom', '', 'Bring it over', 'go big')}</div></div>` : ''}
  <div class="panel sec"><h2>I have a file</h2><p class="gap">Choose a backup from the old Grimoire or a save from this one.</p><div class="gap">${btn('openfile', '', 'Choose file', o ? '' : 'go')}</div></div>
  <div class="panel sec"><h2>Start with an empty table</h2><p class="gap">Add your characters by hand.</p><div class="gap">${btn('empty', '', 'Start empty')}</div></div></div></div>`;
}
function locked() {
  const o = net.owner, page = h => `<div class="page"><div class="wrap" style="max-width:640px">${h}</div></div>`;
  if (net.kept) return page(`<h1>Another GM started a new game here</h1><p class="gap">Your game is safe. Bringing it back replaces the new one for everyone in the room.</p><div class="gap">${btn('bringback', '', 'Bring my game back', 'go big')}</div>`);
  return page(`<h1>${o ? `This is ${esc(o.name)}’s game` : 'This game needs its DM key'}</h1><p class="gap">You are a GM in this room, but the hidden monsters and numbers open only with this room’s DM key. ${o ? esc(o.name) : 'The DM'} finds it under Saves. You type it once.</p><div class="row gap">${inp('key', 'XXXX-XXXX-XXXX-XXXX-XXXX', 'style="flex:1" aria-label="DM key"')}${btn('unlock', '', 'Open', 'go')}</div>
  <div class="panel sec"><h3>Playing something else in this room?</h3><p class="gap">You can start a new game with the characters the players see. ${o ? `${esc(o.name)}’s` : 'The locked'} game is set aside, and its owner can bring it back.</p><div class="gap">${btn('sure', 'over', 'Start a new game here')}</div></div>`);
}

// ---------- fight ----------
const orderList = () => G.order().map(u => btn('sel', u.id, `<span class="n">${G.init(u) ?? '–'}</span>${face(u)}<span>${esc(u.name)}</span><span>${u.hidden ? '<span class="tag">Hidden</span>' : u.hp}</span>${bar(u.hp, u.max, u.side === 'foe' ? 'f' : '')}`, `u ${u.id === S().act ? 'now' : ''} ${u.id === ui.sel ? 'sel' : ''} ${S().done.includes(u.id) ? 'done' : ''} ${u.hp <= 0 ? 'dead' : ''}`)).join('');
const tile = (u, a = 'tgt') => btn(a, u.id, `<strong>${esc(u.name)}</strong><span class="dim">AC ${u.ac}, ${u.hp} of ${u.max} HP${u.hidden ? ', hidden' : ''}${u.cond.length ? '<br>' + esc(G.condText(u)) : ''}</span>${bar(u.hp, u.max, u.side === 'foe' ? 'f' : '')}`, `t ${u.side === 'us' ? 'pal' : ''} ${ui.tgt.includes(u.id) ? 'on' : ''}`, `aria-pressed="${ui.tgt.includes(u.id)}"`);
const targets = () => ui.tgt.map(U).filter(Boolean);
function spellBtn(a, p, ts, u) {
  const side = R.spellSide(p.fx), fit = !side || (ts.length && ts.every(t => t.side === (side === 'us' ? u.side : u.side === 'us' ? 'foe' : 'us'))), ok = G.ready(p) && fit;
  return btn(a, p.id, !G.ready(p) ? 'Used up' : fit ? 'Cast' : side === 'us' ? 'Pick an ally' : 'Pick an enemy', ok ? 'go' : '', ok ? '' : 'disabled');
}
const spellLine = (u, p) => `<span ${R.about(p) ? `class="tipped" tabindex="0" data-tip="${esc(R.about(p))}"` : ''}><strong>${esc(p.n)}</strong><p class="dim">${esc(R.fxText(p.fx, R.casterLevel(u, p.c)))}. ${p.mem - p.used} of ${p.mem} left</p></span>`;
function result(r) {
  if (r.hits.length) { const one = r.hits.length === 1; return `<div class="res"><h2>${esc(r.title)}</h2><p>${esc(r.dm)}</p>${one ? '' : r.hits.map(h => `<p>${esc(U(h.to)?.name)}: ${h.n}</p>`).join('')}<div class="row">${btn('apply', 1, `${one ? `Take ${r.hits[0].n} from ${esc(U(r.hits[0].to)?.name)}` : 'Apply to all'}<kbd>Enter</kbd>`, 'go big')}${btn('apply', .5, 'Half')}${btn('drop', '', 'Ignore')}</div></div>`; }
  return `<div class="res"><h2>${esc(r.title)}</h2><p>${esc(r.dm)}</p><div class="row">${btn('end', '', 'End turn<kbd>Space</kbd>', 'go big')}${btn('drop', '', r.skip ? 'Let them act anyway' : 'Do something else')}</div></div>`;
}
function fight() {
  const a = U(S().act), s = U(ui.sel) || a || S().units[0], ts = targets(), t = ts[0];
  let mid;
  if (!S().units.length) mid = `<h1>Nobody is here yet</h1><p class="gap dim">Add the characters first, then the monsters.</p><div class="row sec">${btn('addpc', 'pc', 'Add a character', 'go big')}${btn('tab', 'prep', 'Add monsters', 'big')}</div>`;
  else if (!S().on) mid = `<h1>Ready to fight?</h1><p class="gap dim">Tap anyone who is not taking part. Then start: initiative is rolled for everyone else.</p><div class="targets">${S().units.map(u => btn('out', u.id, `<strong>${esc(u.name)}</strong><span class="dim">${u.out ? 'Sitting out' : u.hidden ? 'In, hidden from players' : 'In the fight'}</span>`, `t pal ${u.out ? '' : 'on'}`, `aria-pressed="${!u.out}"`)).join('')}</div><div class="row">${btn('start', '', 'Start the fight', 'go big')}${btn('tab', 'prep', 'Add monsters', 'big')}</div>`;
  else if (!a) mid = `<h1>Everyone is down</h1><div class="row sec">${btn('dlg', 'endfight', 'End the fight', 'go big')}</div>`;
  else {
    const foes = G.order().filter(u => u.side !== a.side && u.hp > 0), pals = G.order().filter(u => u.side === a.side), w = G.wielded(a);
    mid = `<div class="row"><h1>${esc(a.name)}’s turn</h1><span class="sp"></span>${btn('dlg', 'endfight', 'End fight', 'small nar')}</div><p class="dim" style="margin:6px 0 18px">${[clsText(a), `${a.hp} of ${a.max} HP`, esc(G.condText(a))].filter(Boolean).join('. ')}</p>${ui.res ? result(ui.res) : `
    <div class="row"><h2>Choose a target</h2><span class="sp"></span>${btn('many', '', 'Several targets', on(ui.many, 'small'))}</div><div class="targets">${foes.map(u => tile(u)).join('') || '<p class="dim">No enemies are standing.</p>'}</div><h3>Or help an ally</h3><div class="targets">${pals.map(u => tile(u)).join('')}</div>
    ${ui.cast ? `<div class="row"><h2>Cast a spell</h2><span class="sp"></span>${btn('cast', '', 'Back to weapons', 'small')}</div>${a.spells.map(p => `<div class="li">${spellLine(a, p)}${spellBtn('spell', p, ts, a)}</div>`).join('')}` : `
    ${a.weps.length > 1 ? `<div class="chips" style="margin-bottom:14px">${a.weps.map(x => btn('wield', `${a.id}|${x.id}`, `${esc(x.n)}, ${esc(G.dmgText(a, x))}`, on(x.id === a.w))).join('')}</div>` : `<p class="dim" style="margin-bottom:12px">${esc(w.n)}, ${esc(G.dmgText(a, w))} damage</p>`}
    <div class="row">${btn('attack', '', ts.length === 1 ? `Attack ${esc(t.name)}<kbd>A</kbd>` : ts.length ? 'Attack needs one target' : 'Pick a target to attack', ts.length === 1 ? 'go big' : 'big', ts.length === 1 ? '' : 'disabled')}${a.spells?.length ? btn('cast', '', 'Cast a spell<kbd>C</kbd>', 'big') : ''}${btn('end', '', 'End turn<kbd>Space</kbd>', 'big plain')}</div>`}`}`;
  }
  const pend = S().hits.filter(h => U(h.to));
  return `<div class="fight"><div class="col order"><div class="hd" style="padding:0 8px 10px"><div class="row"><h2>${S().on ? 'Round ' + S().round : 'Turn order'}</h2><span class="sp"></span>${S().on ? btn('dlg', 'endfight', 'End fight', 'small') : ''}</div></div>${orderList()}<div class="hd gap">${btn('tab', 'prep', 'Add monsters', 'plain small')}</div></div>
  <div class="col">${pend.length ? `<div class="pend">${pend.map(h => `<div class="li"><span>${esc(h.by)} hit ${esc(U(h.to).name)} for <strong>${h.n}</strong></span>${btn('hit', `${h.id}|1`, 'Apply', 'go')}${btn('hit', `${h.id}|.5`, 'Half')}${btn('hit', `${h.id}|0`, 'Ignore')}</div>`).join('')}</div>` : ''}${mid}</div>
  <aside class="col side">${s ? inspector(s) : ''}<h3 class="sec">What happened</h3><div class="log gap">${S().log.slice(0, 8).map(l => `<p>${esc(l)}</p>`).join('')}</div></aside></div>`;
}
function inspector(s) {
  return `<div class="row"><h2 class="${s.side === 'foe' ? 'foe-t' : ''}">${esc(s.name)}</h2><span class="sp"></span>${btn('edit', s.id, 'Edit', 'small')}</div>
  <div class="st"><div><b>${s.ac}</b>AC</div><div><b>${s.th}</b>THAC0</div><div><b><input data-p="u.${s.id}.speed" type="number" value="${s.speed}" aria-label="Speed" style="font:inherit;text-align:center;padding:0;min-height:34px"></b>Speed</div><div><b>${G.init(s) ?? '–'}</b>Initiative</div></div>
  <h3>${s.hp} of ${s.max} hit points</h3>${bar(s.hp, s.max, s.side === 'foe' ? 'f' : '')}${steps('hp', s)}
  <div class="row gap">${btn('hide', s.id, s.hidden ? 'Show to players' : 'Hide from players', on(s.hidden, 'small'))}${s.kind === 'mon' ? btn('morale', s.id, 'Morale', 'small') : ''}${s.token ? btn('look', s.id, 'Find on map', 'small') : ''}${net.room ? btn('link', 'u|' + s.id, s.token ? 'Change token' : 'Link token', 'small') : ''}${s.kind === 'mon' ? btn('clone', s.id, 'One more', 'small') : ''}</div>
  <h3 class="sec">Conditions</h3><div class="row gap"><span class="dim">Rounds</span><input id="crounds" type="number" min="0" value="${esc(typed.crounds ?? '')}" placeholder="until removed" style="width:130px"></div><div class="chips">${R.CONDS.map(c => { const x = s.cond.find(i => i.n === c); return btn('cond', `${s.id}|${c}`, c + (x?.left ? ` ${x.left}` : ''), on(x, 'small'), `aria-pressed="${!!x}"`); }).join('')}</div>`;
}

// ---------- party ----------
function party() {
  const u = U(ui.who); if (u && u.kind !== 'mon') return sheet(u);
  const l = S().units.filter(x => x.kind !== 'mon');
  return `<div class="page"><div class="wrap"><div class="row"><h1>Party</h1><span class="sp"></span>${btn('addpc', 'pc', 'Add a character', 'go')}${btn('addpc', 'npc', 'Add an ally')}${btn('charin', '', 'Import a character')}</div><div class="heroes">${l.map(x => btn('who', x.id, `${face(x)}<strong>${esc(x.name)}</strong><span>${x.hp}/${x.max}</span><span class="dim">${esc(clsText(x) || 'No class')}${x.ownerName ? `. Played by ${esc(x.ownerName)}` : x.kind === 'npc' ? '. Ally' : ''}</span>${bar(x.hp, x.max)}<span>${n0(Math.floor(R.worth(x.coins) / 100))} gp${G.canLevel(x).length ? ' <span class="tag" style="color:var(--brass)">Can level up</span>' : ''}</span>`, 'hero')).join('') || '<p class="dim">No characters yet.</p>'}</div>
  <div class="panel sec" style="max-width:640px"><h2>What players may do</h2>${check('Change their own HP, spells, purse and ship station', 'o.edit', S().opts.edit)}${check('Damage from their hits applies by itself', 'o.auto', S().opts.auto)}${check('Bonus XP for prime scores of 16 or more', 'o.bonus', S().opts.bonus)}</div></div></div>`;
}
const weaponRows = u => `<div class="gear">${['Weapon', 'Damage', 'Speed', 'Hit +', 'Dmg +', 'Ranged', ''].map(h => `<span class="h">${h}</span>`).join('')}${u.weps.map(w => { const p = `u.${u.id}.weps.${w.id}.`; return `<span class="combo"><input data-p="${p}n" value="${esc(w.n)}" aria-label="Weapon"><select data-p="${p}n" aria-label="Choose a weapon"><option value="" selected disabled hidden></option>${R.WEAPONS.map(x => `<option value="${x.n}">${x.n}, ${x.dice}</option>`).join('')}</select></span><input data-p="${p}dice" value="${esc(w.dice)}" aria-label="Damage"><input data-p="${p}spd" type="number" value="${w.spd}" aria-label="Speed"><input data-p="${p}hit" type="number" value="${w.hit}" aria-label="Bonus to hit"><input data-p="${p}dmg" type="number" value="${w.dmg}" aria-label="Bonus damage"><label class="ck"><input type="checkbox" data-p="${p}far" ${w.far ? 'checked' : ''} aria-label="Ranged"></label>${btn('delw', `${u.id}|${w.id}`, '×', 'sq plain', `aria-label="Remove ${esc(w.n)}"`)}`; }).join('')}</div><div class="gap">${btn('addw', u.id, 'Add a weapon', 'small')}</div>`;
function spellBook(u, a = 'dm') {
  const sl = R.slots(u), books = [...new Set([...Object.keys(sl), ...u.spells.map(p => p.c)])]; if (!books.length) return '';
  const go = (op, v, t, c = 'sq', x = '') => btn(a === 'dm' ? 'sp' : 'psp', `${u.id}|${op}|${v}`, t, c, x);
  return books.map(b => { const lv = int(typed['sl' + b], 1, 9, 1); return `<h3 class="sec">${b === 'W' ? 'Wizard' : 'Priest'} spells</h3><p class="dim">${(sl[b] || []).map((n, i) => { const m = u.spells.filter(p => p.c === b && p.l === i + 1).reduce((s, p) => s + p.mem, 0); return `Level ${i + 1}: ${m} of ${n}${m > n ? ' (too many)' : ''}`; }).join('. ') || 'No spells at this level yet'}</p>
  ${u.spells.filter(p => p.c === b).sort((x, y) => x.l - y.l).map(p => `<div class="li">${spellLine(u, p)}${go('less', p.id, '−', 'sq', 'aria-label="Memorize one fewer"')}<b>${p.mem}</b>${go('more', p.id, '+', 'sq', 'aria-label="Memorize one more"')}${a === 'dm' ? btn('fx', `${u.id}|${p.id}`, 'Effect', 'small') : ''}</div>`).join('')}
  <div class="row gap"><select id="sl${b}" style="width:110px" aria-label="Spell level">${[1, 2, 3, 4, 5, 6, 7, 8, 9].slice(0, Math.max(1, sl[b]?.length || 9)).map(n => `<option value="${n}" ${n === lv ? 'selected' : ''}>Level ${n}</option>`).join('')}</select><span class="combo" style="flex:1"><input id="sn${b}" value="${esc(typed['sn' + b] ?? '')}" placeholder="Spell name" aria-label="Spell name"><select data-fill="sn${b}" aria-label="Choose a spell"><option value="" selected disabled hidden></option>${R.SPELLS.filter(s => s.c === b && s.l === lv).map(s => `<option title="${esc(R.about(s))}">${esc(s.n)}</option>`).join('')}</select></span>${go('add', b, 'Memorize', '')}</div>${typed['sn' + b] && R.about({ n: typed['sn' + b], c: b }) ? `<p class="gap">${esc(R.about({ n: typed['sn' + b], c: b }))}</p>` : ''}`; }).join('') + `<div class="row gap">${go('rest', '', 'Rest and regain all spells', '')}</div>`;
}
const int = (v, a, b, d) => R.int(v, a, b, d);
const bagRows = (u, id) => u.bag.map(i => `<div class="li"><span>${i.q > 1 ? i.q + ' × ' : ''}${esc(i.n)}${i.note ? `<p class="dim">${esc(i.note)}</p>` : ''}</span>${btn('bag', `${id}|${i.id}|-1`, '−', 'sq', 'aria-label="One fewer"')}${btn('bag', `${id}|${i.id}|1`, '+', 'sq', 'aria-label="One more"')}</div>`).join('') || '<p class="dim gap">The bag is empty.</p>';
const coinBox = (c, p) => `<div class="coins">${R.COINS.map(([k]) => `<label>${k}<input data-p="${p}.${k}" type="number" min="0" value="${c[k]}"></label>`).join('')}</div>`;
function sheet(u) {
  const p = `u.${u.id}.`, players = net.party.filter(x => !x.gm), own = [['', 'Nobody'], ...players.map(x => [x.id, x.name])]; if (u.owner && !players.some(x => x.id === u.owner)) own.push([u.owner, `${u.ownerName || 'Player'} (offline)`]);
  return `<div class="page"><div class="wrap"><div class="row">${btn('who', '', 'Back to the party')}<span class="sp"></span>${u.kind === 'pc' ? btn('see', u.id, `See ${esc(u.name)}’s player screen`) : ''}${net.room ? btn('link', 'u|' + u.id, u.token ? 'Change token' : 'Link token') : ''}${btn('charout', u.id, 'Export character')}${btn('sure', 'del|' + u.id, 'Remove', 'plain')}</div>
  <div class="row sec">${face(u)}<h1>${esc(u.name)}</h1></div><div class="two gap"><section>
  <div class="form">${field('Name', p + 'name', u.name, 'w2')}${pick('Played by', p + 'owner', u.owner, own, 'w2')}${field('Hit points', p + 'hp', u.hp)}${field('Maximum', p + 'max', u.max)}${field('Armor class', p + 'ac', u.ac)}${field('THAC0', p + 'th', u.th)}</div>
  <h2 class="sec">Class and experience</h2>${u.cls.map((c, i) => { const nx = R.nextXp(c.c, c.l); return `<div class="row gap" style="align-items:end"><div class="form" style="flex:1;margin:0">${pick('Class', `${p}cls.${i}.c`, c.c, Object.keys(R.CLASSES).map(k => [k, k]))}${field('Level', `${p}cls.${i}.l`, c.l)}${field('XP', `${p}cls.${i}.xp`, c.xp)}</div>${c.xp >= nx ? btn('level', `${u.id}|${i}`, 'Level up', 'go') : ''}${u.cls.length > 1 ? btn('delc', `${u.id}|${i}`, '×', 'sq plain', 'aria-label="Remove class"') : ''}</div><div class="gap">${bar(c.xp, nx, 'x')}<span class="dim">${n0(c.xp)} of ${n0(nx)} XP</span></div>`; }).join('')}<div class="row gap">${u.cls.length < 3 ? btn('addc', u.id, u.cls.length ? 'Add another class' : 'Add a class', 'small') : ''}${btn('calc', u.id, 'Work out THAC0 and saves from class', 'small')}${u.cls.some(c => c.c === 'Wizard') ? check('Specialist (one more spell per level)', p + 'spec', u.spec) : ''}</div>
  <h2 class="sec">Ability scores</h2><div class="form">${R.AB.map(([k, l]) => `<label>${l}<input data-p="${p}ab.${k}" type="number" value="${u.ab[k]}">${esc(R.gives(u, k))}</label>`).join('')}${u.ab.str === 18 && R.isWarrior(u) ? pick('Exceptional strength', p + 'exc', u.exc, Object.entries(R.EXC)) : ''}</div>
  <h2 class="sec">Saving throws</h2><div class="form">${R.SAVES.map(([k, l]) => field(l, `${p}sv.${k}`, u.sv[k])).join('')}</div></section>
  <section><h2>Weapons</h2>${weaponRows(u)}<p class="dim gap">Strength and Dexterity are added by themselves. Put magic and training under Hit + and Dmg +.</p>
  <h2 class="sec">Work out armor class</h2><div class="form"><label class="w2">Armor<select id="arm">${R.ARMOR.map(a => `<option value="${a[1]}" ${typed.arm === String(a[1]) ? 'selected' : ''}>${a[0]} (${a[1]})</option>`).join('')}</select></label><label>Shield +<input id="shd" type="number" value="${esc(typed.shd ?? 0)}"></label><label>Magic +<input id="mag" type="number" value="${esc(typed.mag ?? 0)}"></label></div><div class="gap">${btn('armor', u.id, 'Set armor class', 'small')} <span class="dim">Dexterity gives ${R.sg(-R.dexAc(u.ab.dex))}.</span></div>
  ${spellBook(u) ? `<h2 class="sec">Spells</h2>${spellBook(u)}` : ''}<h2 class="sec">Purse</h2>${coinBox(u.coins, p + 'coins')}<h2 class="sec">Bag</h2>${bagRows(u, u.id)}<div class="row gap">${inp('bagn', 'Item name', 'style="flex:1"')}${btn('bagadd', u.id, 'Add')}</div></section></div></div></div>`;
}

// ---------- rewards ----------
function rewards() {
  const who = S().units.filter(u => u.kind !== 'mon'); if (!ui.give) ui.give = who.filter(u => u.kind === 'pc').map(u => u.id);
  const ids = ui.give.filter(U), n = ids.length, xp = typed.xp !== undefined ? int(typed.xp, 0, 1e7, 0) : S().pool, up = who.filter(u => G.canLevel(u).length);
  const chips = who.map(u => btn('give', u.id, esc(u.name), on(ids.includes(u.id)), `aria-pressed="${ids.includes(u.id)}"`)).join('');
  return `<div class="page"><div class="wrap"><h1>Give rewards</h1><h3 class="sec">Who gets them?</h3><div class="chips">${chips || '<span class="dim">Add characters first.</span>'}</div>
  <div class="two sec"><section><div class="panel"><h2>Experience</h2><p class="gap">${S().pool ? `Defeated monsters are worth <strong>${n0(S().pool)} XP</strong>.` : 'No monster XP is waiting. Type an amount for a quest or good play.'}</p>
  <div class="row gap"><input id="xp" type="number" min="0" value="${typed.xp ?? S().pool}" aria-label="XP to give" style="width:150px"><div class="chips" style="margin:0">${btn('mode', 'split', 'Split it', on(ui.mode === 'split'))}${btn('mode', 'each', 'Each gets this', on(ui.mode === 'each'))}</div></div>
  <div class="gap">${btn('givexp', '', !n ? 'Choose who first' : !xp ? 'Type an amount' : `Give ${n0(ui.mode === 'each' ? xp : Math.floor(xp / n))} XP to each of ${n}`, 'go big', n && xp ? '' : 'disabled')}</div><p class="dim gap">Characters with several classes split their share between them.${S().opts.bonus ? ' Bonuses for high prime scores are added.' : ''}</p></div>
  ${up.length ? `<div class="panel sec"><h2>Ready to level up</h2>${up.map(u => G.canLevel(u).map(i => `<div class="li"><span>${esc(u.name)}: ${u.cls[i].c} ${u.cls[i].l} to ${u.cls[i].l + 1}</span>${btn('level', `${u.id}|${i}`, 'Level up', 'go')}</div>`).join('')).join('')}</div>` : ''}
  <div class="panel sec"><h2>Given so far</h2><div class="log gap">${S().gifts.map(g => `<p>${esc(g)}</p>`).join('') || '<p>Nothing yet.</p>'}</div></div></section>
  <section><div class="panel"><h2>Gold and coins</h2><div class="coins">${R.COINS.map(([k]) => `<label>${k}<input id="c_${k}" type="number" min="0" value="${esc(typed['c_' + k] ?? '')}" placeholder="0"></label>`).join('')}</div><div class="chips">${btn('cmode', 'split', 'Split it', on(ui.cmode === 'split'))}${btn('cmode', 'each', 'Each gets this', on(ui.cmode === 'each'))}${btn('cmode', 'pot', 'Into the party pot', on(ui.cmode === 'pot'))}</div><div class="gap">${btn('givegold', '', 'Give coins', 'go big')}</div></div>
  <div class="panel sec"><h2>Item</h2><div class="row gap">${inp('gi', 'Potion of healing', 'style="flex:1" aria-label="Item"')}<input id="gq" type="number" min="1" value="${esc(typed.gq ?? 1)}" style="width:80px" aria-label="How many"></div><div class="chips">${who.map(u => btn('giveitem', u.id, 'To ' + esc(u.name))).join('')}${btn('giveitem', 'pot', 'To the party pot')}</div></div>
  <div class="panel sec"><div class="row"><h2>Party pot</h2><span class="sp"></span>${btn('split', '', 'Split the coins', 'small', R.worth(S().pot.coins) && n ? '' : 'disabled')}</div>${coinBox(S().pot.coins, 'pot.coins')}${bagRows(S().pot, 'pot')}</div></section></div></div></div>`;
}

// ---------- ships ----------
// Weapons sit on the side they face; the first free place wins
const PLACES = { 360: [[385, 215], [115, 215], [385, 165], [385, 268]], bow: [[460, 178], [460, 262]], aft: [[115, 178], [115, 262]], port: [[300, 122], [205, 122], [390, 122]], starboard: [[300, 306], [205, 306], [390, 306]] };
const HOME = { sides: '360', front: 'bow', rear: 'aft' };
function spots(s) {
  const out = [['helm', 'Helm', 300, 215], ['captain', 'Captain', 210, 215]], free = ([x, y]) => out.every(o => Math.abs(o[2] - x) >= 75 || Math.abs(o[3] - y) >= 58);
  for (const g of [...s.guns].sort((a, b) => isRam(b) - isRam(a))) { const l = isRam(g) ? [[548, 215]] : [...PLACES[HOME[g.arc] || g.arc], ...Object.values(PLACES).flat()]; out.push(['gun:' + g.id, g.n, ...(l.find(free) || l[0]), g]); }
  return out;
}
const isRam = g => /\bram\b/i.test(g.n);
const fan = (g, x, y, on) => { const d = { bow: 0, starboard: 90, aft: 180, port: 270 }, r = 62, p = a => `${(x + r * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(y + r * Math.sin(a * Math.PI / 180)).toFixed(1)}`; return `<g class="fan ${on ? 'on' : ''}">${g.arc === '360' ? `<circle cx="${x}" cy="${y}" r="${r}"/>` : R.ARCS[g.arc][1].map(k => `<path d="M${x} ${y}L${p(d[k] - 45)}A${r} ${r} 0 0 1 ${p(d[k] + 45)}Z"/>`).join('')}</g>`; };
const EDGE = { port: [130, 26], starboard: [130, 392], bow: [600, 60], aft: [40, 150] };
const jobName = (s, j) => R.JOBS.find(x => x[0] === j)?.[1] || s.guns.find(g => 'gun:' + g.id === j)?.n || '';
const plan = (s, V, a, foe) => { const all = spots(s); return `<svg class="ship" viewBox="0 0 640 400" role="group" aria-label="Ship plan"><path d="M60 215Q70 145 190 140H400Q450 140 470 165L520 95Q590 80 590 130L575 215L590 300Q590 350 520 335L470 265Q450 290 400 290H190Q70 285 60 215Z" fill="#6b4a2d" stroke="#d6a66a" stroke-width="4"/><path d="M95 215Q105 165 195 162H400M95 215Q105 265 195 268H400M150 150V280M255 141V289M360 141V289M460 175V255" fill="none" stroke="#a87c4c" stroke-width="2"/><path d="M60 215L20 175V255ZM250 140L215 60H330L350 140ZM250 290L215 370H330L350 290Z" fill="#3f7f86" stroke="#86d3bb" stroke-width="2"/>${all.filter(x => x[4] && x[4].state !== 'destroyed').map(([k, , x, y, g]) => fan(g, x, y, ui.spot === k)).join('')}${R.SIDES.map(([k, n]) => `<text class="edge-t ${foe?.at === k ? 'here' : ''}" x="${EDGE[k][0]}" y="${EDGE[k][1]}">${foe?.at === k ? 'Enemy here' : n}</text>`).join('')}${all.map(([k, n, x, y, g]) => { const w = G.holder(s, k, V); return `<g class="spot ${w ? 'fill' : ''} ${ui.spot === k ? 'on' : ''} ${g?.state === 'destroyed' ? 'bad' : ''}" data-a="${a}" data-v="${k}" tabindex="0" role="button" aria-label="${esc(n)}: ${esc(w?.name || 'empty')}"><circle cx="${x}" cy="${y}" r="16"/><text x="${x}" y="${y - 23}">${esc(n.length > 17 ? n.slice(0, 16) + '…' : n)}</text><text class="who" x="${x}" y="${y + 35}">${esc(w?.name || 'Empty')}</text></g>`; }).join('')}</svg>`; };
const hullLine = (s, foe) => `<div class="row"><h2 class="${foe ? 'foe-t' : 'us-t'}">${esc(s.name)}</h2><span class="sp"></span><span class="big-n">${s.hull} of ${s.max}</span></div>${bar(s.hull, s.max, 'fat ' + (foe ? 'f' : ''))}`;
const arcs = Object.entries(R.ARCS).map(([k, v]) => [k, v[0]]).sort((a, b) => (b[0] === '360') - (a[0] === '360'));
function ships() {
  const s = S().ship; if (!s) return `<div class="page"><div class="wrap"><h1>No ship yet</h1><div class="row sec">${btn('newship', 'ham', 'Start with a hammership', 'go big')}${btn('newship', 'own', 'Start with an empty ship', 'big')}</div></div></div>`;
  const f = S().foes.find(x => x.id === S().aim) || S().foes[0], sail = G.sailing(s), folk = S().units.filter(u => u.side === 'us' && u.hp > 0), days = G.crewOn(s) ? Math.floor(s.food / G.crewOn(s)) : 0;
  const guns = (v, t, mine) => { const m = G.manned(v); return v.guns.map(g => { const by = mine && G.holder(v, 'gun:' + g.id), wait = g.ready > S().round, why = g.state === 'destroyed' ? 'Destroyed' : wait ? `Ready in round ${g.ready}` : !m[g.id] ? 'Needs gunners' : !t ? 'No target' : !R.bears(g, mine ? t.at : v.sees) ? `Can’t aim ${mine ? t.at : v.sees}` : ''; return `<div class="li"><span><strong>${esc(g.n)}</strong><p class="dim">${[by ? esc(by.name) : '', g.dmg ? g.dmg + ' hull damage' : 'No damage set', 'faces ' + R.ARCS[g.arc][0].toLowerCase()].filter(Boolean).join(', ')}</p></span>${wait ? btn('reload', `${v.id}|${g.id}`, 'Ready now', 'small plain') : ''}${btn('fire', `${v.id}|${g.id}`, why || (/\bram\b/i.test(g.n) ? 'Ram' : 'Fire'), why ? '' : 'go', why ? 'disabled' : '')}</div>`; }).join(''); };
  const nums = (v, k) => { const p = `s.${v.id}.`; return `<div class="form">${field('Name', p + 'name', v.name, 'w2')}${field('Hull', p + 'hull', v.hull)}${field('Maximum', p + 'max', v.max)}${field('Armor rating', p + 'ar', v.ar)}${pick('Maneuver class', p + 'mc', v.mc, R.MC.map(m => [m, m]))}${field(k ? 'Best ship rating' : 'Ship rating', p + 'sr', v.sr)}${k ? pick('Helm', p + 'helm', v.helm, [['Major', 'Major'], ['Minor', 'Minor'], ['Fixed', 'Not needed']]) + field('Rating + or −', p + 'srAdj', v.srAdj) + field('Major: level ÷', p + 'div.Major', v.div.Major) + field('Minor: level ÷', p + 'div.Minor', v.div.Minor) + field('Tons', p + 'tons', v.tons) : ''}${field('Gunners', p + 'crew.gunners', v.crew.gunners)}</div>${k ? check('Damage and missing crew slow the ship', p + 'pen', v.pen) : ''}
  <h3 class="sec">Weapons</h3>${v.guns.map(g => { const q = `${p}guns.${g.id}.`; return `<div class="form">${field('Name', q + 'n', g.n, 'w2')}${field('Hull damage', q + 'dmg', g.dmg)}${field('Crew', q + 'crew', g.crew)}${field('Rounds a shot', q + 'rof', g.rof)}${field('THAC0 (0: gunner’s)', q + 'th', g.th)}${field('Critical on', q + 'crit', g.crit)}${pick('Faces', q + 'arc', g.arc, arcs, 'w2')}${pick('State', q + 'state', g.state, [['ok', 'Working'], ['damaged', 'Damaged'], ['destroyed', 'Destroyed']])}<div style="align-self:end">${btn('delgun', `${v.id}|${g.id}`, 'Remove', 'small plain')}</div></div>`; }).join('')}<div class="chips">${R.GUNS.map(g => btn('addgun', `${v.id}|${g.n}`, '+ ' + g.n, 'small')).join('')}${btn('addgun', `${v.id}|Ram`, '+ Ram', 'small')}</div>`; };
  return `<div class="page"><div class="wrap"><div class="row"><h1>${S().on ? `Ship battle, round ${S().round}` : 'Ships'}</h1><span class="sp"></span>${btn('nextround', '', 'Next round')}</div><div class="two gap"><section>${hullLine(s)}<p class="dim">${sail.shape}. Armor rating ${s.ar}, maneuver class ${sail.mc}, ship rating ${sail.sr}. ${esc(sail.why)}${sail.short ? ' Too few sailors.' : ''}</p>${plan(s, S(), 'spot', f)}
  <h3>${esc(jobName(s, ui.spot) || 'Station')}: who is there?</h3><div class="chips">${folk.map(u => btn('man', u.id, esc(u.name), on(s.jobs[u.id] === ui.spot))).join('')}${ui.spot === 'boarding' ? '' : btn('man', '', 'Nobody')}</div>${(g => (g ? `<div class="row gap"><span>It faces</span><select data-p="s.${s.id}.guns.${g.id}.arc" aria-label="Weapon facing" style="width:auto;flex:0 1 260px">${arcs.map(([k, t]) => `<option value="${k}" ${k === g.arc ? 'selected' : ''}>${t}</option>`).join('')}</select></div>` : ''))(s.guns.find(g => 'gun:' + g.id === ui.spot))}<div class="chips">${R.JOBS.slice(2).map(([k, n]) => btn('spot', k, `${n}: ${esc(folk.filter(u => s.jobs[u.id] === k).map(u => u.name).join(', ') || 'nobody')}`, on(ui.spot === k, 'small'))).join('')}</div>
  ${sail.pilot?.spells?.some(G.ready) ? `<div class="pend gap"><div class="li"><span>Running the helm drains ${esc(sail.pilot.name)}’s spells for the day.</span>${btn('drain', sail.pilot.id, 'Drain them')}</div></div>` : ''}
  <div class="row sec"><input id="hulln" type="number" min="1" value="${esc(typed.hulln ?? 5)}" style="width:84px" aria-label="Hull points">${btn('hull', -1, 'Damage')}${btn('hull', 1, 'Repair')}${btn('crit', s.id, 'Critical hit')}${net.room ? btn('link', 's|' + s.id, s.token ? 'Change token' : 'Link token') : ''}</div>
  ${s.issues.length ? `<h3 class="sec">Broken</h3>${s.issues.map(i => `<div class="li"><span>${esc(i.t)}${i.k === 'fire' ? '<p class="dim">Burns 1d6 hull each round</p>' : ''}</span>${btn('fix', `${s.id}|${i.id}`, 'Repaired')}</div>`).join('')}` : ''}</section>
  <section>${f ? `${hullLine(f, 1)}<p class="dim">Armor rating ${f.ar}${f.hidden ? '. Hidden from players' : ''}</p><div class="chips">${S().foes.length > 1 ? S().foes.map(x => btn('aim', x.id, esc(x.name), on(x === f))).join('') : ''}${btn('hideship', f.id, f.hidden ? 'Show to players' : 'Hide', 'small')}${net.room ? btn('link', 's|' + f.id, f.token ? 'Change token' : 'Link token', 'small') : ''}${btn('sure', 'delship|' + f.id, 'Remove', 'small plain')}</div>` : '<h2>No enemy ship</h2>'}
  ${f ? [['at', 'Where is it from our ship?', f.at], ['sees', 'Where are we from it?', f.sees]].map(([k, t, v]) => `<div class="row gap"><span style="flex:1 1 190px">${t}</span>${R.SIDES.map(([d, n]) => btn('bear', `${f.id}|${k}|${d}`, n, on(v === d, 'small'), `aria-pressed="${v === d}"`)).join('')}</div>`).join('') : ''}
  ${ui.shot ? `<div class="res gap" role="status"><h2>${esc(ui.shot.title)}</h2><p>${esc(ui.shot.dm)}</p></div>` : ''}<h2 class="sec">Our weapons</h2>${guns(s, f, 1)}${f ? `<h2 class="sec">Their weapons</h2>${guns(f, s)}${f.issues.map(i => `<div class="li"><span>${esc(i.t)}</span>${btn('fix', `${f.id}|${i.id}`, 'Repaired')}</div>`).join('')}` : ''}
  <h3 class="sec">Add an enemy ship</h3><div class="row gap">${inp('fn', 'Name', 'style="flex:1"')}${btn('foe', 20, 'Small')}${btn('foe', 35, 'Medium')}${btn('foe', 60, 'Large')}</div></section></div>
  <details data-k="stores"><summary>Crew, food and hold</summary><p>Day ${s.day}. ${G.crewOn(s)} aboard${s.crewMax ? ` of ${s.crewMax}` : ''}. Food for ${days} days.</p><div class="form">${R.CREW.map(([k, n]) => field(n, `s.${s.id}.crew.${k}`, s.crew[k])).join('')}${field('Sailors needed', `s.${s.id}.crewMin`, s.crewMin)}${field('Most aboard', `s.${s.id}.crewMax`, s.crewMax)}${field('Food (person-days)', `s.${s.id}.food`, s.food)}${field('Ship’s gold', `s.${s.id}.gp`, s.gp)}${field('Food cost, gp a day', `s.${s.id}.foodGp`, s.foodGp, '', 'step="0.1"')}</div><div class="row gap">${btn('day', '', 'End the day', 'go')}${btn('food', 10, `Buy 10 days of food (${n0(Math.ceil(G.crewOn(s) * 10 * s.foodGp))} gp)`)}</div><h3 class="sec">Hold</h3>${bagRows({ bag: s.cargo }, 'hold')}<div class="row gap">${inp('cargo', 'Cargo', 'style="flex:1"')}${btn('cargoadd', '', 'Add')}</div></details>
  <details data-k="ours"><summary>Change our ship</summary>${nums(s, 1)}</details>${f ? `<details data-k="theirs"><summary>Change ${esc(f.name)}</summary>${nums(f)}</details>` : ''}
  <details data-k="fleet"><summary>Other ships we own</summary>${S().fleet.map(x => `<div class="li"><span>${esc(x.name)}, hull ${x.hull} of ${x.max}</span>${btn('sail', x.id, 'Sail this one')}${btn('sure', 'delship|' + x.id, 'Remove', 'plain')}</div>`).join('')}<div class="row gap">${btn('newship', 'ham', 'Add a hammership')}${btn('newship', 'own', 'Add an empty ship')}</div></details></div></div>`;
}

// ---------- prepare ----------
function prep() {
  const f = ui.find.toLowerCase(), l = G.allMonsters().filter(m => m.name.toLowerCase().includes(f)), xp = ui.enc.reduce((n, [k, c]) => n + (G.monster(k)?.xp || 0) * c, 0);
  return `<div class="page"><div class="wrap"><h1>Prepare a fight</h1><div class="two w sec"><section><div class="row"><input id="find" value="${esc(ui.find)}" placeholder="Find a monster" aria-label="Find a monster" style="flex:1">${btn('dlg', 'mon', 'New monster')}</div><div class="gap">${l.map(m => `<div class="li"><span><strong>${esc(m.name)}</strong><p class="dim">${esc(m.hd)} hit dice, AC ${m.ac}, THAC0 ${m.th}, ${esc(m.dice)} damage, ${n0(m.xp)} XP</p></span>${btn('monedit', m.name, 'Change', 'small plain')}${btn('enc', `${m.name}|1`, 'Add')}</div>`).join('') || '<p class="dim gap">No monster with that name. Make your own with New monster.</p>'}</div></section>
  <section class="first"><div class="panel"><h2>This fight</h2>${ui.enc.map(([k, c]) => `<div class="li"><strong>${esc(k)}</strong>${btn('enc', `${k}|-1`, '−', 'sq', 'aria-label="One fewer"')}<b>${c}</b>${btn('enc', `${k}|1`, '+', 'sq', 'aria-label="One more"')}</div>`).join('') || '<p class="dim gap">Add monsters from the list.</p>'}
  <p class="gap">${xp ? `${n0(xp)} XP in total. They arrive hidden, with rolled hit points.` : ''}</p><div class="gap">${btn('bring', '', 'Bring them into the fight', 'go big', ui.enc.length ? '' : 'disabled')}</div>${ui.enc.length ? `<div class="row gap">${inp('en', 'Name this fight', 'style="flex:1"')}${btn('encsave', '', 'Keep for later')}</div>` : ''}</div>
  <div class="panel sec"><h2>Kept for later</h2>${S().encs.map(e => `<div class="li"><span><strong>${esc(e.n)}</strong><p class="dim">${e.list.map(([k, c]) => `${c} ${esc(k)}`).join(', ')}</p></span>${btn('encload', e.id, 'Use')}${btn('encdel', e.id, '×', 'sq plain', 'aria-label="Remove"')}</div>`).join('') || '<p class="dim gap">Build a fight and keep it here before game night.</p>'}</div>
  ${net.room ? '<p class="dim gap">You can also right-click a token on the map and choose “Add to Grimoire”.</p>' : ''}</section></div></div></div>`;
}

// ---------- saves ----------
function keyPanel() {
  const o = net.owner, mine = !o || o.me, gms = [...new Map(net.party.filter(p => p.gm && p.id !== net.me.id).map(p => [p.id, p])).values()];
  return `<div class="panel sec"><h2>This room’s DM key</h2><p class="gap">${mine ? 'This is your game. It opens by itself on any computer where you use the same Owlbear account.' : `This is ${esc(o.name)}’s game. You are helping with its key.`}</p><p class="gap">Another GM needs the key to see the hidden part. It opens this room only. Don’t share it with players.</p>
  <div class="row gap">${ui.key ? `<strong style="user-select:all;font-size:20px">${esc(dmKey() || 'Make one change first')}</strong>` : btn('key', '', 'Show the key')}${mine ? btn('sure', 'newkey', 'Make a new key', 'plain') : ''}</div>
  ${mine && gms.length ? `<h3 class="sec">Give this game to another GM</h3><div class="chips">${gms.map(p => btn('sure', 'handover|' + p.id, esc(p.name))).join('')}</div>` : ''}</div>`;
}
function saves() {
  const f = lastFile(), c = copies(), when = t => new Date(t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  return `<div class="page"><div class="wrap"><h1>Saves</h1><p class="gap dim">Your game saves itself after every change${net.save.t && !net.save.err ? `. Last shared with the room at ${new Date(net.save.t).toLocaleTimeString()}` : ''}.</p><div class="two sec"><section>
  <div class="panel"><h2>Save file</h2><p class="gap">Keep one after each session. It holds everything: characters, XP, gold, monsters, ships and prepared fights.</p><p class="gap ${f && Date.now() - f < 14 * 864e5 ? 'dim' : ''}">${f ? `Last file: ${when(f)}.` : 'You have not saved a file yet.'}</p><div class="row gap">${btn('file', '', 'Download save file', 'go big')}${btn('openfile', '', 'Load a file', 'big')}</div></div>
  <div class="panel sec"><h2>Bring over the old Grimoire</h2><p class="gap">Load its backup file with “Load a file”, or read it straight from this room if the old extension was used here. This replaces what is in the Grimoire now, and a copy is kept first.</p>${net.old?.vault ? `<div class="gap">${inp('oldkey', 'DM key from version 26')}</div>` : ''}<div class="gap">${btn('sure', 'importroom', 'Import from this room', '', net.room ? '' : 'disabled')}</div></div></section>
  <section><div class="panel"><h2>Older copies</h2><p class="gap dim">Kept in this browser at the start of each session and before anything is replaced.</p>${c.map((x, i) => `<div class="li"><span>${when(x.t)}<p class="dim">${x.n} characters and monsters</p></span>${btn('sure', 'copy|' + i, 'Go back to this')}</div>`).join('') || '<p class="gap">No copies yet.</p>'}</div>
  ${net.room ? keyPanel() : ''}
  <div class="panel sec"><h2>Something not working?</h2><div class="gap">${btn('health', '', 'Check the connection')}</div>${ui.health ? ui.health.map(l => `<p class="gap">${esc(l)}</p>`).join('') : ''}</div></section></div></div></div>`;
}

// ---------- the player's screen ----------
function player() {
  const V = net.gm ? G.publicView() : net.V; if (!V) return `<div class="page"><div class="wrap"><h1>Waiting for the DM</h1><p class="gap">Your character shows up here when the DM opens the Grimoire.</p></div></div>`;
  const mine = net.gm ? V.units.filter(u => u.id === ui.preview) : V.units.filter(u => u.owner && u.owner === net.me.id && u.kind !== 'mon'), m = mine.find(u => u.id === ui.as) || mine[0];
  if (!net.gm && ui.ptab === 'ship') return pship(V, m);
  if (!m) return `<div class="page"><div class="wrap"><h1>No character yet</h1><p class="gap">Ask the DM to choose your name under Party, “Played by”.</p><div class="log sec">${V.pub.map(l => `<p>${esc(l)}</p>`).join('')}</div></div></div>`;
  const u = id => V.units.find(x => x.id === id), act = u(V.act), my = !V.on || V.act === m.id, ts = ui.tgt.map(u).filter(Boolean), can = my && !ui.pres && m.hp > 0, foes = V.units.filter(x => x.side === 'foe' && !x.out), pals = V.units.filter(x => x.side === 'us' && !x.out), seen = ls.get('seen') || [], news = V.news.filter(n => n.to === m.id && !seen.includes(n.id)), up = G.canLevel(m);
  const dis = b => (b && can ? '' : 'disabled'), one = ts.length === 1 && ts[0].side === 'foe' && ts[0].hp > 0;
  return `<div class="page"><div class="wrap">${net.gm ? `<div class="row dim" style="margin-bottom:14px">${btn('see', '', 'Back to the DM screen')}<span>This is ${esc(m.name)}’s own screen.</span></div>` : mine.length > 1 ? `<div class="chips" style="margin:0 0 14px">${mine.map(x => btn('as', x.id, esc(x.name), on(x === m))).join('')}</div>` : ''}
  ${news.length ? `<div class="news">${news.map(n => `<p>${esc(n.t)}</p>`).join('')}<div class="gap">${btn('seen', news.map(n => n.id).join(), 'Nice!', 'go small')}</div></div>` : ''}
  <div class="two"><section><div class="row">${face(m)}<h1>${esc(m.name)}</h1><span class="sp"></span><span class="big-n">${m.hp} of ${m.max}</span></div><p class="dim gap">${esc([clsText(m), G.condText(m)].filter(Boolean).join('. '))}</p><div class="gap">${bar(m.hp, m.max)}</div>${V.opts.edit ? steps('php', m) : ''}
  <div class="st"><div><b>${m.ac}</b>AC</div><div><b>${m.th}</b>THAC0</div><div><b>${m.speed}</b>Speed</div><div><b>${G.init(m) ?? '–'}</b>Initiative</div></div>
  <div class="row sec"><h2>Tap to roll</h2><span class="sp"></span><span class="dim">Bonus</span>${btn('mod', -1, '−', 'sq', 'aria-label="Lower"')}<b style="width:30px;text-align:center">${ui.mod ? R.sg(ui.mod) : 0}</b>${btn('mod', 1, '+', 'sq', 'aria-label="Raise"')}</div>
  ${ui.chk ? `<div class="res gap" role="status"><div class="row" style="margin:0;flex-wrap:nowrap"><span class="die">${ui.chk.r}</span><span><h2>${ui.chk.t}</h2><p>${ui.chk.s}</p></span></div></div>` : ''}
  <div class="ab">${R.AB.map(([k, n]) => btn('ab', `${m.id}|${k}`, `<b>${m.ab[k]}</b><strong>${n}</strong><span class="dim">${esc(R.gives(m, k))}</span>`)).join('')}</div><h3 class="sec">Saving throws</h3><div class="ab sv">${R.SAVES.map(([k, n]) => btn('sv', `${m.id}|${k}`, `<b>${m.sv[k]}</b><strong>${n}</strong>`)).join('')}</div>
  <h2 class="sec">Experience</h2>${m.cls.map((c, i) => `<div class="gap"><div class="row"><strong>${c.c} ${c.l}</strong><span class="sp"></span><span class="dim">${n0(c.xp)} of ${n0(R.nextXp(c.c, c.l))} XP</span></div>${bar(c.xp, R.nextXp(c.c, c.l), 'x')}${up.includes(i) ? '<p class="gap">You can level up. Ask the DM.</p>' : ''}</div>`).join('')}
  <h2 class="sec">Purse and bag</h2><p class="gap"><strong>${esc(R.coinText(m.coins))}</strong></p>${V.opts.edit ? `<div class="row gap"><input id="pgp" type="number" min="0" step="0.01" value="${esc(typed.pgp ?? '')}" placeholder="gp" style="width:96px" aria-label="Gold to spend">${inp('pwhy', 'On what?', 'style="flex:1"')}${btn('ppay', '', 'Spend')}</div>` : ''}${m.bag.map(i => `<div class="li"><span>${i.q > 1 ? i.q + ' × ' : ''}${esc(i.n)}${i.note ? `<p class="dim">${esc(i.note)}</p>` : ''}</span>${V.opts.edit ? btn('puse', i.id, 'Use one', 'small') : ''}</div>`).join('')}<div class="row sec">${btn('charout', m.id, 'Download my character', 'small')}<span class="dim">A file you can bring into another game.</span></div></section>
  <section class="first"><div class="turn ${V.on && V.act === m.id ? '' : 'no'}">${!V.on ? 'No fight right now' : V.act === m.id ? 'It’s your turn' : `Waiting for ${act ? esc(act.name) : 'something unseen'}`}</div>
  ${ui.pres ? `<div class="res gap" role="status"><h2>${esc(ui.pres.title)}</h2><p>${esc(ui.pres.pub)}</p><div class="row">${V.on ? btn('pend', '', 'End my turn', 'go big') : ''}${btn('pagain', '', V.on ? 'Do something else' : 'OK')}</div></div>` : ''}
  <div class="row sec"><h2>Who?</h2><span class="sp"></span>${m.spells.length ? btn('many', '', 'Several targets', on(ui.many, 'small')) : ''}</div><div class="targets">${foes.map(x => btn('tgt', x.id, `<strong>${esc(x.name)}</strong><span class="dim">${G.word(x)}${x.cond.length ? '<br>' + esc(G.condText(x)) : ''}</span>`, `t ${ui.tgt.includes(x.id) ? 'on' : ''}`, x.hp > 0 ? '' : 'disabled')).join('') || '<p class="dim">No enemies in sight.</p>'}</div><div class="chips" style="margin:0 0 20px">${pals.map(x => btn('tgt', x.id, x.id === m.id ? 'Myself' : esc(x.name), on(ui.tgt.includes(x.id)))).join('')}</div>
  <h2>With what?</h2>${m.weps.map(w => { const h = G.hitMod(m, w); return `<div class="li"><span><strong>${esc(w.n)}</strong><p class="dim">${esc(G.dmgText(m, w))} damage${h ? `, ${R.sg(h)} to hit` : ''}, speed ${w.spd}</p></span>${btn('phit', w.id, one || !can ? 'Attack' : 'Pick an enemy', one && can ? 'go' : '', dis(one))}</div>`; }).join('')}
  ${m.spells.map(p => `<div class="li">${spellLine(m, p)}${can ? spellBtn('pcast', p, ts, m) : btn('x', '', 'Cast', '', 'disabled')}</div>`).join('')}
  ${V.opts.edit && Object.keys(R.slots(m)).length ? `<details data-k="prep"><summary>Prepare spells</summary>${spellBook(m, 'p')}</details>` : ''}
  <h3 class="sec">What happened</h3><div class="log gap">${V.pub.slice(0, 7).map(l => `<p>${esc(l)}</p>`).join('')}</div></section></div></div></div>`;
}
function pship(V, m) {
  const s = V.ship; if (!s) return `<div class="page"><div class="wrap"><h1>No ship yet</h1></div></div>`; const k = G.sailing(s, V);
  return `<div class="page"><div class="wrap"><div class="two"><section>${hullLine(s)}<p class="dim">${k.shape}. Armor rating ${s.ar}, maneuver class ${k.mc}, ship rating ${k.sr}. ${esc(k.why)}</p>${plan(s, V, 'pjob', V.foes.find(f => f.at))}${m && V.opts.edit ? `<h3>My station: ${esc(jobName(s, s.jobs[m.id]) || 'none')}</h3><p class="dim">Tap a place on the ship, or:</p><div class="chips">${R.JOBS.slice(2).map(([j, n]) => btn('pjob', j, n, on(s.jobs[m.id] === j))).join('')}${btn('pjob', '', 'Leave my station')}</div>` : ''}</section>
  <section>${V.foes.map(f => `<h2 class="foe-t">${esc(f.name)}</h2>${bar(f.hull, f.max, 'fat f')}<p class="dim" style="margin-bottom:14px">${R.shipShape(f).n}${f.at ? `. Off our ${f.at === 'aft' ? 'stern' : f.at === 'port' || f.at === 'starboard' ? f.at + ' side' : f.at}` : ''}</p>`).join('') || '<h2>No enemy ships in sight</h2>'}<h3 class="sec">Aboard</h3><p>${G.crewOn(s)} people, food for ${G.crewOn(s) ? Math.floor(s.food / G.crewOn(s)) : 0} days, ${n0(s.gp)} gp.</p><div class="log sec">${V.pub.slice(0, 7).map(l => `<p>${esc(l)}</p>`).join('')}</div></section></div></div></div>`;
}

// ---------- dialogs ----------
const SURE = { over: ['Start a new game in this room?', 'Everyone here will see the new game. The locked one is set aside, not deleted.', 'Start a new game'], newkey: ['Make a new key?', 'GMs you gave the old key to are locked out until you give them the new one. Your own computers keep working.', 'Make a new key'], handover: ['Give this game away?', 'It will open by itself for them on every computer. You keep access with the key you have.', 'Give it to them'], importroom: ['Import the old Grimoire?', 'It replaces what is here now. A copy is kept under Saves.', 'Import'], copy: ['Go back to this copy?', 'What you have now is kept as another copy.', 'Go back'], del: ['Remove this character?', 'You can bring them back with Undo until you close the Grimoire.', 'Remove'], delship: ['Remove this ship?', 'You can bring it back with Undo until you close the Grimoire.', 'Remove'] };
function dialog() {
  const d = ui.dlg; if (!d) return ''; const wrap = (h, c = '') => `<div class="box ${c}" role="dialog" aria-modal="true">${h}</div>`, shut = btn('shut', '', 'Close');
  if (d.k === 'sure') { const [t, p, b] = SURE[d.v.split('|')[0]]; return wrap(`<h2>${t}</h2><p class="gap">${p}</p><div class="row sec">${btn('yes', d.v, b, 'go')}${btn('shut', '', 'Cancel')}</div>`, 'thin'); }
  if (d.k === 'size') return wrap(`<h2>Window size</h2><p class="gap">Drag the right or bottom edge of the window, or choose a size. It is remembered.</p><div class="chips">${[['460x680', 'Small'], ['760x780', 'Medium'], ['1100x860', 'Large'], ['9999x9999', 'As big as it goes']].map(([v, t]) => btn('size', v, t)).join('')}</div><div class="row sec">${shut}</div>`, 'thin');
  if (d.k === 'endfight') { const dead = S().units.filter(u => u.kind === 'mon' && u.side === 'foe' && u.hp <= 0).length; return wrap(`<h2>End the fight?</h2><p class="gap">${dead} monster${dead === 1 ? '' : 's'} defeated. ${n0(S().pool)} XP to hand out.</p><div class="row sec">${btn('endfight', 'go', 'End it and give rewards', 'go')}${btn('endfight', '', 'Just end it')}${btn('shut', '', 'Keep fighting')}</div>`, 'thin'); }
  if (d.k === 'dice') return wrap(`<div class="row"><h2>Dice</h2><span class="sp"></span>${shut}</div><div class="dice">${[4, 6, 8, 10, 12, 20, 100].map(n => btn('die', n, 'd' + n)).join('')}${btn('die', '', 'Clear')}</div><div class="row">${inp('dx', '2d6+3', 'style="flex:1" aria-label="Dice to roll"')}${btn('rolldice', '', 'Roll', 'go')}</div>${net.gm ? `<label class="ck"><input type="checkbox" id="dsecret" ${typed.dsecret ? 'checked' : ''}>Only I see it</label>` : ''}${d.r ? `<div class="res gap" role="status"><div class="row" style="margin:0"><span class="die">${d.r.total}</span><span><h2>${esc(d.x)}</h2><p>${d.r.faces.join(', ')}</p></span></div></div>` : ''}`, 'thin');
  if (d.k === 'edit') { const u = U(d.id); if (!u) return ''; const p = `u.${u.id}.`; return wrap(`<div class="row"><h2>${esc(u.name)}</h2><span class="sp"></span>${btn('sure', 'del|' + u.id, 'Remove', 'plain')}${btn('shut', '', 'Done', 'go')}</div><div class="form">${field('Name', p + 'name', u.name, 'w2')}${field('Hit points', p + 'hp', u.hp)}${field('Maximum', p + 'max', u.max)}${field('Armor class', p + 'ac', u.ac)}${field('THAC0', p + 'th', u.th)}${field('Hit dice', p + 'hd', u.hd)}${field('Morale', p + 'morale', u.morale)}${field('XP', p + 'xp', u.xp)}${field('Save vs spells', p + 'sv.spl', u.sv.spl)}${pick('Fights for', p + 'side', u.side, [['foe', 'The enemy'], ['us', 'The party']])}</div><h3 class="sec">Attacks</h3>${weaponRows(u)}<p class="dim gap">Several attacks a round: 1d4/1d4/1d8</p>`); }
  if (d.k === 'mon') { const m = d.m || { name: '', hd: '1', ac: 7, th: '', wn: 'Attack', dice: '1d6', spd: 5, morale: 11, xp: 15 }, x = (l, k, c = '') => `<label class="${c}">${l}<input id="m_${k}" value="${esc(typed['m_' + k] ?? m[k])}"></label>`; return wrap(`<h2>${d.m ? 'Change ' + esc(m.name) : 'New monster'}</h2><div class="form">${x('Name', 'name', 'w2')}${x('Hit dice', 'hd')}${x('Armor class', 'ac')}${x('THAC0 (empty: from hit dice)', 'th')}${x('Attack', 'wn', 'w2')}${x('Damage', 'dice')}${x('Speed', 'spd')}${x('Morale', 'morale')}${x('XP', 'xp')}</div><p class="dim gap">Several attacks a round: 1d4/1d4/1d8</p><div class="row sec">${btn('monsave', '', 'Keep monster', 'go')}${btn('shut', '', 'Cancel')}${d.own ? `<span class="sp"></span>${btn('mondel', m.name, 'Remove mine', 'plain')}` : ''}</div>`); }
  if (d.k === 'fx') { const u = U(d.id), s = u?.spells.find(x => x.id === d.s); if (!s) return ''; const p = `u.${u.id}.spells.${s.id}.`; return wrap(`<div class="row"><h2>${esc(s.n)}</h2><span class="sp"></span>${btn('shut', '', 'Done', 'go')}</div><p class="gap">Now: ${esc(R.fxText(s.fx, R.casterLevel(u, s.c)))}.</p><div class="form">${pick('What it does', p + 'fx.k', s.fx.k, [['', 'Nothing automatic'], ['dmg', 'Damage'], ['atk', 'Needs an attack roll'], ['heal', 'Heals'], ['cond', 'Gives a condition'], ['cure', 'Ends a condition']], 'w2')}${['cond', 'cure'].includes(s.fx.k) ? pick('Condition', p + 'fx.x', s.fx.x, [['', 'Choose'], ...R.CONDS.map(c => [c, c])]) : s.fx.k ? field('Dice', p + 'fx.x', s.fx.x) : ''}${s.fx.k === 'cond' ? field('Rounds', p + 'fx.r', s.fx.r) : ''}${['dmg', 'cond'].includes(s.fx.k) ? pick('Saving throw', p + 'fx.sv', s.fx.sv, [['', 'None'], ['save', 'Avoids it'], ['half', 'Half damage']]) : ''}${field('Casting time', p + 'ct', s.ct)}${field('Spell level', p + 'l', s.l)}</div><div class="form" style="grid-template-columns:1fr">${field('Description', p + 'd', R.about(s), '', 'maxlength="200"')}</div><p class="dim gap">For dice that grow with level, write {L} for the caster’s level: {L}d6. Leave Rounds empty for “until cured”.</p>`); }
  return '';
}

// ---------- drawing ----------
const isPlayer = () => !net.gm || ui.preview;
let drawing = false;
function draw() {                                   // replacing a half-edited field can fire 'change' again, so never draw inside a draw
  if (BG || !net.ready) return; if (pressing || drawing) { stale = true; return; }
  edges(); drawing = true; stale = false; try { paint(); } finally { drawing = false; } if (tipOn && !tipOn.isConnected) hideTip(); if (stale && !pressing) draw();
}
function paint() {
  const f = document.activeElement, key = f?.closest('[data-p]') ? ['p', f.dataset.p] : f?.dataset?.a ? ['a', f.dataset.a, f.dataset.v] : f?.id ? ['id', f.id] : null, live = f?.matches('input') ? { v: f.value, a: f.type === 'text' || f.type === 'search' ? [f.selectionStart, f.selectionEnd] : null } : null;
  const view = isPlayer() ? 'player' + ui.ptab : ui.tab + ui.who, same = $('#app').dataset.view === view, tops = [...document.querySelectorAll('.col,.page,.box')].map(e => e.scrollTop), open = [...document.querySelectorAll('details[open]')].map(e => e.dataset.k);
  $('#top').innerHTML = top(); $('#note').innerHTML = note();
  $('#app').innerHTML = net.gm && net.locked ? locked() : net.gm && net.fresh ? welcome() : isPlayer() ? player() : { fight, party, rewards, ships, prep, saves }[ui.tab]();
  $('#dlg').innerHTML = dialog(); $('#app').dataset.view = view;
  if (same) { document.querySelectorAll('details').forEach(e => { if (open.includes(e.dataset.k)) e.open = true; }); document.querySelectorAll('.col,.page,.box').forEach((e, i) => { e.scrollTop = tops[i] || 0; }); }
  const now = $('.order .now'); if (now && innerWidth <= 1000) now.parentElement.scrollLeft = now.offsetLeft - 16; else now?.scrollIntoView({ block: 'nearest' });
  if (key) { const q = key[0] === 'p' ? `[data-p="${CSS.escape(key[1])}"]` : key[0] === 'id' ? '#' + CSS.escape(key[1]) : `[data-a="${key[1]}"][data-v="${CSS.escape(key[2] ?? '')}"]`, e = $(q); if (e) { if (live && e.matches('input') && e.type !== 'checkbox') { e.value = live.v; } e.focus({ preventScroll: true }); if (live?.a) try { e.setSelectionRange(...live.a); } catch { /* number */ } } }
}
const before = () => { past.push(JSON.stringify(G.S)); if (past.length > 40) past.shift(); };
const forget = (...k) => { if (k.length) k.forEach(x => delete typed[x]); else typed = {}; };
const tellMe = m => { ui.msg = m; };

// Paths such as u.<id>.weps.<id>.dice lead to one value in the state
function setPath(p, v) {
  const k = p.split('.'), kind = k.shift(); let root, o, fix;
  if (kind === 'u') { root = o = U(k.shift()); fix = () => { const i = S().units.indexOf(root); S().units[i] = G.unit(root); }; }
  else if (kind === 's') { const id = k.shift(), at = [['ship'], ['fleet'], ['foes']].flat().map(l => l === 'ship' ? (S().ship?.id === id ? [S(), 'ship'] : null) : (i => (i < 0 ? null : [S()[l], i]))(S()[l].findIndex(x => x.id === id))).find(Boolean); if (!at) return; root = o = at[0][at[1]]; fix = () => { at[0][at[1]] = G.shipOf(root); }; }
  else if (kind === 'o') { S().opts[k[0]] = !!v; return; } else if (kind === 'pot') { S().pot.coins[k[1]] = int(v, 0, 1e9, 0); return; }
  if (!o) return; const last = k.pop(); for (const s of k) o = Array.isArray(o) ? o.find(x => x.id === s) || o[+s] : o[s]; if (!o) return;
  if (typeof o[last] === 'number') { if (v === '' || !Number.isFinite(+v)) return; v = +v; }
  if (last === 'hp' && root === o) { G.harm(o, o.hp - v, 1); o.hp = Math.max(0, v); } else o[last] = v;
  if (last === 'owner') root.ownerName = net.party.find(x => x.id === v)?.name || (v ? root.ownerName : '');
  if (last === 'n' && k.at(-2) === 'weps') { const w = R.WEAPONS.find(w => w.n.toLowerCase() === String(v).toLowerCase()); if (w) Object.assign(o, { n: w.n, dice: w.dice, spd: w.spd, far: w.far }); }
  if (last === 'speed' && root === o && S().on) G.say(`${root.name}’s speed is now ${root.speed}.`, '');
  if (fix) fix();
}

// ---------- actions ----------
const two = v => String(v).split('|');
const shipById = id => [S().ship, ...S().foes, ...S().fleet].find(s => s?.id === id);
const bagOf = id => (id === 'pot' ? S().pot : id === 'hold' ? { get bag() { return S().ship.cargo; }, set bag(v) { S().ship.cargo = v; } } : U(id));
const after = r => { ui.res = r; ui.tgt = []; ui.many = false; ui.cast = false; if (S().act) ui.sel = S().act; };
const VIEW = { // only change what is on screen
  tab: v => { ui.tab = v; ui.preview = ''; ui.who = ''; if (v === 'rewards') { ui.give = null; } }, ptab: v => { ui.ptab = v; }, as: v => { ui.as = v; }, sel: v => { ui.sel = v; }, hush: () => { ui.msg = ''; }, many: () => { ui.many = !ui.many; ui.tgt = ui.tgt.slice(0, 1); }, cast: () => { ui.cast = !ui.cast; }, drop: () => { ui.res = null; },
  tgt: v => { ui.tgt = ui.tgt.includes(v) ? ui.tgt.filter(x => x !== v) : ui.many ? [...ui.tgt, v] : [v]; if (!isPlayer()) ui.sel = v; }, who: v => { ui.who = v; forget(); }, edit: v => { if (U(v).kind === 'mon') ui.dlg = { k: 'edit', id: v }; else { ui.tab = 'party'; ui.who = v; } }, dlg: v => { ui.dlg = { k: v }; }, dice: () => { ui.dlg = { k: 'dice' }; }, size: v => { if (!v) { ui.dlg = { k: 'size' }; return; } ui.dlg = null; return setSize(...v.split('x').map(Number), true); }, shut: () => { ui.dlg = null; }, sure: v => { ui.dlg = { k: 'sure', v }; },
  fx: v => { const [id, s] = two(v); ui.dlg = { k: 'fx', id, s }; }, give: v => { ui.give = ui.give.includes(v) ? ui.give.filter(x => x !== v) : [...ui.give, v]; }, mode: v => { ui.mode = v; }, cmode: v => { ui.cmode = v; }, spot: v => { ui.spot = v; }, see: v => { ui.preview = v; ui.pres = null; ui.tgt = []; }, mod: v => { ui.mod = int(ui.mod + +v, -10, 10, 0); }, pagain: () => { ui.pres = null; },
  seen: v => { ls.set('seen', [...v.split(','), ...(ls.get('seen') || [])].slice(0, 60)); }, key: () => { ui.key = 1; }, health: async () => { ui.health = await health(); }, file: () => { download(); }, openfile: () => openFile(), charin: () => openFile(true), charout: v => saveChar(v), full: () => toggleFull(), free: () => freeSpace(), look: v => { lookAt(U(v)); },
  enc: v => { const [k, n] = two(v), e = ui.enc.find(x => x[0] === k); if (e) { e[1] += +n; ui.enc = ui.enc.filter(x => x[1] > 0); } else if (+n > 0) ui.enc.push([k, 1]); }, encload: v => { ui.enc = S().encs.find(e => e.id === v).list.map(x => [...x]); }, monedit: v => { forget(); ui.dlg = { k: 'mon', m: G.monster(v), own: S().lib.some(m => m.name === v) }; },
  die: v => { const x = val('dx'); typed.dx = !v ? '' : x ? (m => m ? x.slice(0, m.index) + `${+(m[1] || 1) + 1}d${v}` : `${x}+1d${v}`)(x.match(new RegExp(`(\\d*)d${v}$`))) : '1d' + v; ui.dlg.r = null; },
  undo: () => { const s = past.pop(); if (!s) return; const seenAt = S().savedAt; G.setS({ ...JSON.parse(s), savedAt: seenAt }); ui.res = null; commit(); [...S().units, ...S().foes].forEach(x => x.token && showToken(x)); },
  unlock: async () => { try { await unlock(val('key')); forget(); } catch { tellMe('That key does not open this game.'); } }, bringback: async () => { await bringBack(); tellMe('Your game is back.'); }, empty: () => { commit(); ui.tab = 'party'; },
  importroom: async () => { try { const s = await importRoom(val('oldkey')); forget(); tellMe(`Brought over ${s.units.length} characters and monsters${s.ship ? ' and your ship' : ''}. Remove the old extension from the room when you are happy.`); ui.tab = 'party'; } catch (e) { tellMe(e.message); } },
  yes: async v => { ui.dlg = null; const [k, id] = two(v); if (k === 'over') { await startOver(); ui.tab = 'party'; } else if (k === 'newkey') { await changeKey(); ui.key = 1; tellMe('This room has a new key.'); } else if (k === 'handover') tellMe(`This game now belongs to ${await handOver(id)}.`); else if (k === 'importroom') await VIEW.importroom(); else if (k === 'copy') { await replaceWith(copies()[+id].s); tellMe('You are back at that copy.'); } else run(k, id); },
  ab: v => { const [id, k] = two(v), m = me(id), r = R.die(20), n = m.ab[k] + ui.mod, g = r <= n && r < 20, l = R.AB.find(a => a[0] === k)[1]; ui.chk = { r, t: `${l}: ${g ? 'success' : 'failed'}`, s: `Needed ${n} or less${ui.mod ? ` (${m.ab[k]} ${R.sg(ui.mod)})` : ''}.` }; shout(m, `${m.name} rolls ${r} for ${l}, needs ${n} or less: ${g ? 'success' : 'failed'}.`); ui.mod = 0; },
  sv: v => { const [id, k] = two(v), m = me(id), r = R.die(20), b = k === 'spl' ? R.wisSave(m.ab.wis) : 0, n = r + b + ui.mod, g = r > 1 && n >= m.sv[k], l = R.SAVES.find(a => a[0] === k)[1]; ui.chk = { r, t: `${l}: ${g ? 'saved' : 'failed'}`, s: `${b || ui.mod ? `${r}${b ? ` ${R.sg(b)} (Wisdom)` : ''}${ui.mod ? ` ${R.sg(ui.mod)}` : ''} = ${n}. ` : ''}Needed ${m.sv[k]} or more.` }; shout(m, `${m.name} rolls ${n} to save against ${l.toLowerCase()}, needs ${m.sv[k]}: ${g ? 'saved' : 'failed'}.`); ui.mod = 0; },
  rolldice: () => { const x = val('dx'), r = R.roll(x); if (!r) { tellMe('Write dice like 2d6+3.'); return; } ui.dlg = { k: 'dice', r, x }; const l = who => `${who} rolls ${x}: ${r.total}.`; if (net.gm) { G.say(l('The DM'), typed.dsecret ? '' : undefined); commit(); } else { const m = net.V?.units.find(u => u.owner === net.me.id); if (m) shout(m, l(m.name)); } },
  phit: v => asPlayer('attack', { w: v, t: ui.tgt[0] }), pcast: v => asPlayer('cast', { s: v, ts: ui.tgt }), pend: () => asPlayer('end'), php: v => { const [id, n] = two(v); return asPlayer('hp', { n: +n }, id); }, puse: v => asPlayer('use', { i: v }), pjob: v => asPlayer('job', { j: v }), ppay: async () => { const r = await asPlayer('pay', { gp: val('pgp'), why: val('pwhy') }); if (r?.ok) forget('pgp', 'pwhy'); },
  psp: v => { const [id, op, x] = two(v); const s = me(id).spells.find(p => p.id === x), r = op === 'add' ? asPlayer('mem', { n: val('sn' + x), c: x, l: int(val('sl' + x), 1, 9, 1) }, id) : op === 'rest' ? asPlayer('rest', {}, id) : op === 'more' ? asPlayer('mem', { n: s.n, c: s.c, l: s.l }, id) : asPlayer('unmem', { s: x }, id); if (op === 'add') forget('sn' + x); return r; }
};
const me = id => (net.gm ? U(id) : net.V.units.find(u => u.id === id));
const shout = (m, t) => { if (net.gm) { G.say(t); commit(); } else ask(m.id, 'said', { t }); };
async function asPlayer(op, a, id) {
  const mine = net.gm ? U(ui.preview) : (net.V?.units.filter(u => u.owner === net.me.id) || []), m = net.gm ? mine : mine.find(u => u.id === (id || ui.as)) || mine[0]; if (!m) return;
  let r; if (net.gm) { before(); r = G.playerAct(m, op, a); if (r.ok) commit(); else past.pop(); } else { document.body.style.cursor = 'progress'; r = await ask(m.id, op, a); document.body.style.cursor = ''; }
  if (!r.ok) tellMe(r.why); else if (r.res) { ui.pres = r.res; ui.tgt = []; ui.many = false; } if (r.ok && op === 'end') ui.pres = null; return r;
}
const ACT = { // change the game
  start: () => after(G.startFight()), end: () => after(G.endTurn()), out: v => { const u = U(v); u.out = !u.out; }, endfight: v => { G.endFight(true); ui.dlg = null; ui.res = null; if (v) { ui.tab = 'rewards'; ui.give = null; forget('xp'); } },
  attack: () => { const a = U(S().act), t = targets(); if (a && t.length === 1) ui.res = G.attack(a, G.wielded(a), t[0]); }, wield: v => { const [u, w] = two(v); G.wield(U(u), w); }, spell: v => { const a = U(S().act), p = a.spells.find(x => x.id === v); if (p && G.ready(p)) { ui.res = G.cast(a, p, targets()); ui.cast = false; } },
  apply: k => { const h = ui.res.hits; G.applyHits(h, +k); ui.res = { title: 'Done', dm: h.map(x => U(x.to)).filter(Boolean).map(t => `${t.name} has ${t.hp} hit points left.`).join(' '), hits: [] }; }, hit: v => { const [id, k] = two(v), h = S().hits.find(x => x.id === id); S().hits = S().hits.filter(x => x !== h); if (h && +k) G.applyHits([h], +k); },
  hp: v => { const [id, n] = two(v); G.harm(U(id), -n); }, cond: v => { const [id, c] = two(v), u = U(id); if (G.has(u, c)) G.dropCond(u, c); else G.setCond(u, c, int(val('crounds'), 0, 999, 0)); forget('crounds'); }, hide: v => { const u = U(v); u.hidden = !u.hidden; showToken(u); if (!u.hidden && u.side === 'foe') G.say(`${u.name} appears!`); }, morale: v => { ui.res = null; const r = G.morale(U(v)); tellMe(`${r.title}. ${r.dm}`); },
  clone: v => { const u = U(v), m = { name: u.name.replace(/ \d+$/, ''), hd: u.hd, ac: u.ac, th: u.th, wn: u.weps[0].n, dice: u.weps[0].dice, spd: u.weps[0].spd, morale: u.morale, xp: u.xp }; const [x] = G.addMonsters(m, 1, { hidden: u.hidden }); x.weps = u.weps.map(w => ({ ...w })); x.w = u.w; ui.sel = x.id; }, link: async v => { const [k, id] = two(v); try { const t = await pickToken(), x = k === 'u' ? U(id) : shipById(id); x.token = t.token; if (k === 'u' && t.img) x.img = t.img; if (x !== S().ship) x.hidden = t.hidden; tellMe(`${x.name} is linked.`); } catch (e) { tellMe(e.message); } },
  charadd: d => { const { u, fresh } = G.addChar(G.readChar(d)); ui.tab = 'party'; ui.who = u.id; ui.dlg = null; tellMe(fresh ? `${u.name} joined the party. Choose who plays them under “Played by”.` : `${u.name}’s sheet was updated from the file. Player and token stay the same.`); },
  addpc: k => { const cls = [{ c: 'Fighter', l: 1, xp: 0 }], u = G.unit({ kind: k, name: k === 'pc' ? 'New character' : 'New ally', hp: 8, max: 8, cls, ...R.classStats({ cls }), weps: [R.WEAPONS[2]], speed: 5 }); S().units.push(u); ui.tab = 'party'; ui.who = u.id; }, del: v => { S().units = S().units.filter(u => u.id !== v); if (S().act === v) { S().act = ''; if (S().on) after(G.endTurn()); } if (S().ship) delete S().ship.jobs[v]; ui.who = ''; ui.dlg = null; },
  addw: v => U(v).weps.push(G.unit({ weps: [{ n: 'New weapon', dice: '1d6' }] }).weps[0]), delw: v => { const [id, w] = two(v), u = U(id); u.weps = u.weps.filter(x => x.id !== w); S().units[S().units.indexOf(u)] = G.unit(u); }, addc: v => U(v).cls.push({ c: U(v).cls.some(c => c.c === 'Fighter') ? 'Priest' : 'Fighter', l: 1, xp: 0 }), delc: v => { const [id, i] = two(v); U(id).cls.splice(+i, 1); }, calc: v => Object.assign(U(v), R.classStats(U(v))), level: v => { const [id, i] = two(v); tellMe(G.levelUp(U(id), +i)); },
  armor: v => { const u = U(v); u.ac = int(val('arm') || 10, 0, 10, 10) - int(val('shd'), 0, 9, 0) - int(val('mag'), 0, 20, 0) - R.dexAc(u.ab.dex); tellMe(`${u.name}’s armor class is now ${u.ac}.`); }, bag: v => { const [id, i, n] = two(v), o = bagOf(id), x = o.bag.find(y => y.id === i); if (x && (x.q += +n) <= 0) o.bag = o.bag.filter(y => y !== x); }, bagadd: v => { const n = R.clean(val('bagn')); if (n) U(v).bag.push({ id: R.uid('i'), n, q: 1, w: 0, note: '' }); forget('bagn'); },
  sp: v => { const [id, op, x] = two(v), u = U(id), p = u.spells.find(s => s.id === x); if (op === 'add') { G.memorize(u, val('sn' + x), x, int(val('sl' + x), 1, 9, 1)); forget('sn' + x); } else if (op === 'rest') G.rest(u); else if (op === 'more') p.mem++; else if (--p.mem <= 0) u.spells = u.spells.filter(s => s !== p); else p.used = Math.min(p.used, p.mem); }, drain: v => { const u = U(v); u.spells.forEach(p => { p.used = p.mem; }); G.say(`The helm drains ${u.name}’s spells.`); },
  givexp: () => { const x = int(val('xp') || S().pool, 0, 1e7, 0), pool = x === S().pool && ui.mode === 'split'; if (G.giveXp(ui.give, x, ui.mode === 'each', pool ? 'Monster XP' : 'XP') && pool) S().pool = 0; forget('xp'); }, givegold: () => { const c = Object.fromEntries(R.COINS.map(([k]) => [k, val('c_' + k)])), l = G.giveCoins(ui.give, c, ui.cmode); tellMe(l || 'Type how many coins, and choose who gets them.'); if (l) forget(...R.COINS.map(([k]) => 'c_' + k)); }, giveitem: v => { const l = G.giveItem(v, val('gi'), int(val('gq'), 1, 9999, 1)); tellMe(l || 'Type the item’s name first.'); if (l) forget('gi', 'gq'); }, split: () => { G.splitPot(ui.give); },
  bring: () => { const made = ui.enc.flatMap(([k, c]) => (G.monster(k) ? G.addMonsters(G.monster(k), c) : [])); G.say(`${made.length} monsters are waiting, hidden from players.`, ''); ui.enc = []; ui.tab = 'fight'; }, encsave: () => { S().encs.unshift({ id: R.uid('e'), n: R.clean(val('en')) || 'Encounter', list: ui.enc.map(x => [...x]) }); forget('en'); }, encdel: v => { S().encs = S().encs.filter(e => e.id !== v); },
  monsave: () => { const g = k => typed['m_' + k] ?? $('#m_' + k).value, m = G.monsterEntry({ name: g('name'), hd: g('hd'), ac: g('ac'), wn: g('wn'), dice: g('dice'), spd: g('spd'), morale: g('morale'), xp: g('xp'), th: g('th') === '' ? undefined : g('th') }); S().lib = S().lib.filter(x => x.name.toLowerCase() !== m.name.toLowerCase()); S().lib.push(m); ui.dlg = null; ui.find = m.name; forget(); }, mondel: v => { S().lib = S().lib.filter(m => m.name !== v); ui.dlg = null; },
  newship: k => { const s = k === 'ham' ? G.hammership() : G.shipOf({ name: 'Our ship', helm: 'Major' }); if (S().ship) S().fleet.push(s); else S().ship = s; }, sail: v => { const i = S().fleet.findIndex(s => s.id === v), s = S().fleet[i]; S().fleet[i] = S().ship; S().ship = s; }, delship: v => { S().foes = S().foes.filter(s => s.id !== v); S().fleet = S().fleet.filter(s => s.id !== v); }, foe: n => { const s = G.foeShip(R.clean(val('fn')) || 'Enemy ship', +n); S().foes.push(s); S().aim = s.id; forget('fn'); }, aim: v => { S().aim = v; }, hideship: v => { const s = shipById(v); s.hidden = !s.hidden; showToken(s); if (!s.hidden) G.say(`${s.name} comes into view!`); },
  man: v => { const s = S().ship; if (v) G.takeJob(s, v, s.jobs[v] === ui.spot ? '' : ui.spot); else { const h = G.holder(s, ui.spot); if (h) G.takeJob(s, h.id, ''); } }, fire: v => { const [a, b] = two(v), s = shipById(a), t = s === S().ship ? S().foes.find(x => x.id === S().aim) || S().foes[0] : S().ship; ui.shot = G.fire(s, s.guns.find(g => g.id === b), t); }, reload: v => { const [a, b] = two(v); shipById(a).guns.find(g => g.id === b).ready = 0; }, fix: v => { const [a, b] = two(v); G.fixIssue(shipById(a), b); }, crit: v => { ui.shot = { title: 'Critical hit', dm: G.critical(shipById(v)) }; G.say(ui.shot.dm); }, hull: d => { const s = S().ship, n = int(val('hulln'), 1, 9999, 5) * +d; s.hull = int(s.hull + n, 0, s.max, 0); G.say(`${s.name} ${n < 0 ? 'takes' : 'repairs'} ${Math.abs(n)} hull.`); },
  nextround: () => { ui.shot = null; if (S().on) { G.newRound(); S().done = []; after(null); S().act = (G.order().find(u => u.hp > 0) || {}).id || ''; ui.sel = S().act; } else G.newRound(); }, day: () => { tellMe(G.endDay(S().ship)); }, food: d => { const s = S().ship, n = G.crewOn(s) * +d, c = Math.ceil(n * s.foodGp); if (s.gp < c) { tellMe(`The ship has ${n0(s.gp)} gp and needs ${n0(c)}.`); return; } s.gp -= c; s.food += n; G.say(`Bought ${d} days of food for ${n0(c)} gp.`); }, cargoadd: () => { const n = R.clean(val('cargo')); if (n) S().ship.cargo.push({ id: R.uid('i'), n, q: 1, w: 0, note: '' }); forget('cargo'); },
  bear: v => { const [id, k, d] = two(v), s = shipById(id); s[k] = s[k] === d ? '' : d; }, addgun: v => { const [id, n] = two(v), s = shipById(id); s.guns.push(G.gun(R.GUNS.find(g => g.n === n) || { n })); }, delgun: v => { const [id, g] = two(v), s = shipById(id); s.guns = s.guns.filter(x => x.id !== g); }
};
async function run(a, v) {
  if (a !== 'die') ui.msg = '';
  try { if (VIEW[a]) await VIEW[a](v); else if (ACT[a] && net.gm && !net.locked) { before(); const was = past.at(-1); await ACT[a](v); if (JSON.stringify(G.S) === was) past.pop(); else commit(); } } catch (e) { console.error(e); tellMe('That did not work: ' + e.message); }
  draw();
}
function openFile(char) {
  const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
  i.onchange = async () => {
    try {
      const d = JSON.parse(await i.files[0].text());
      if (char || G.isCharFile(d)) { if (!net.gm || net.locked) throw new Error('Only the DM can bring a character into the game.'); await run('charadd', d); return; }
      const s = await replaceWith(d); ui.res = null; ui.who = ''; ui.tab = 'party'; tellMe(`Loaded ${s.units.length} characters and monsters${s.ship ? ' and your ship' : ''}.`);
    } catch (e) { tellMe(e instanceof SyntaxError ? 'This file is not a Grimoire file.' : e.message); }
    draw();
  }; i.click();
}
function saveChar(id) {
  const u = net.gm ? U(id) : net.V?.units.find(x => x.id === id); if (!u) return;
  const a = document.createElement('a'), name = u.name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'character';
  a.href = URL.createObjectURL(new Blob([JSON.stringify(G.charFile(u), null, 1)], { type: 'application/json' })); a.download = `${name}.grimoire-character.json`;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); tellMe(`Saved ${u.name} to a file.`);
}

// ---------- dragging the window's edges ----------
function edges() {
  if (BG || !net.panel || $('.edge')) return;
  for (const [c, dx, dy] of [['er', 1, 0], ['eb', 0, 1], ['ec', 1, 1]]) {
    const e = document.createElement('div'); e.className = 'edge ' + c; document.body.append(e);
    let from = null, want = null, busy = false;
    const go = async last => { if (busy || !want) return; busy = true; while (want) { const w = want; want = null; await setSize(...w, last || !from); } busy = false; };
    e.addEventListener('pointerdown', v => { e.setPointerCapture(v.pointerId); from = [v.screenX, v.screenY, innerWidth, innerHeight]; v.preventDefault(); });
    e.addEventListener('pointermove', v => { if (!from) return; want = [from[2] + dx * (v.screenX - from[0]), from[3] + dy * (v.screenY - from[1])]; go(); });
    const stop = v => { if (!from) return; want = [from[2] + dx * (v.screenX - from[0]), from[3] + dy * (v.screenY - from[1])]; from = null; go(true); };
    e.addEventListener('pointerup', stop); e.addEventListener('pointercancel', () => { from = null; });
  }
}

// ---------- listening ----------
addEventListener('pointerdown', () => { pressing = true; }, true);
const lift = () => setTimeout(() => { pressing = false; if (stale) draw(); }, 0); addEventListener('pointerup', lift, true); addEventListener('pointercancel', lift, true);
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); pressing = false; if (b && !b.disabled) run(b.dataset.a, b.dataset.v); });
document.addEventListener('input', e => { const t = e.target; if (t.dataset.fill) { typed[t.dataset.fill] = t.value; draw(); return; } if (t.dataset.p || !t.id) return; if (t.id === 'find') { ui.find = t.value; draw(); return; } typed[t.id] = t.type === 'checkbox' ? t.checked : t.value; if (t.id === 'xp' || t.tagName === 'SELECT') draw(); });
document.addEventListener('change', e => { const t = e.target; if (!t.dataset.p || !net.gm) return; before(); setPath(t.dataset.p, t.type === 'checkbox' ? t.checked : t.value); if (JSON.stringify(G.S) === past.at(-1)) past.pop(); else commit(); if (document.activeElement === t) t.blur(); draw(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') hideTip();
  if (e.key === 'Escape' && ui.dlg) { ui.dlg = null; draw(); return; }
  if (e.target.matches('.spot') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); run(e.target.dataset.a, e.target.dataset.v); return; }
  if (e.key === 'Enter' && e.target.id === 'dx') { run('rolldice'); return; }
  if (e.target.matches('input,select,summary') || e.ctrlKey || e.metaKey || e.altKey || ui.dlg || isPlayer() || ui.tab !== 'fight' || !S().on) return;
  if (e.target.matches('button') && (e.key === 'Enter' || e.key === ' ')) return;
  const k = e.key.toLowerCase(), r = ui.res;
  if (k === ' ' && !r?.hits.length) { e.preventDefault(); run('end'); } else if (k === 'enter' && r?.hits.length) { e.preventDefault(); run('apply', 1); } else if (k === 'a' && !r && ui.tgt.length === 1) run('attack'); else if (k === 'c' && !r && U(S().act)?.spells?.length) run('cast');
});
document.addEventListener('fullscreenchange', draw);

// Tooltips: hover, keyboard focus, or a tap on a touch screen. Kept inside the window, because the panel can be small.
function hideTip() { $('#tip').hidden = true; tipOn?.removeAttribute('aria-describedby'); tipOn = null; }
function showTip(e) {
  if (e === tipOn) return; hideTip(); tipOn = e; const t = $('#tip'); t.textContent = e.dataset.tip; t.hidden = false; e.setAttribute('aria-describedby', 'tip');
  const r = e.getBoundingClientRect(), b = t.getBoundingClientRect(), up = r.top - b.height - 6;
  t.style.left = Math.max(8, Math.min(r.left, innerWidth - b.width - 8)) + 'px'; t.style.top = (up >= 8 ? up : Math.min(r.bottom + 6, innerHeight - b.height - 8)) + 'px';
}
const tipOf = e => e.target.closest?.('[data-tip]');
document.addEventListener('pointerover', e => { if (e.pointerType === 'touch') return; const t = tipOf(e); if (t) showTip(t); else if (tipOn) hideTip(); });
document.documentElement.addEventListener('pointerleave', hideTip);
document.addEventListener('focusin', e => { const t = tipOf(e); if (t) showTip(t); }); document.addEventListener('focusout', hideTip);
document.addEventListener('click', e => { const t = tipOf(e); if (t) showTip(t); else hideTip(); }); document.addEventListener('scroll', hideTip, true);
start({
  draw, before, status: () => { if (!BG && net.ready) $('#note').innerHTML = note(); }, fail: m => { net.ready = true; tellMe(m); draw(); },
  tokens: l => { before(); const names = l.map(t => { const have = S().units.find(u => !u.token && u.name.toLowerCase() === t.name.toLowerCase()); if (have) { Object.assign(have, { token: t.token, img: t.img || have.img, hidden: t.hidden }); return have.name; } const base = t.name.replace(/\s*\d+$/, ''), m = G.monster(base) || G.allMonsters().find(x => base.toLowerCase().includes(x.name.toLowerCase())) || { ...G.monster('Orc'), name: base }; const [u] = G.addMonsters(m, 1, { name: base, ...t }); ui.sel = u.id; return u.name; }); ui.tab = 'fight'; ui.preview = ''; tellMe(`Added ${names.join(', ')}. Check the numbers with Edit.`); commit(); draw(); }
});
