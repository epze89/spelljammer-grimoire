// Saving, sharing with the table, and drawing badges on the map.
// The DM's full data stays in the DM's browser and, sealed with the DM key, in the room.
// Players receive only G.publicView(). Several windows of one person stay in step through a BroadcastChannel;
// one of them (the leader) writes to the room and answers players.
import * as G from './game.js';

const APP = 'com.grimoire30/', PUB = APP + 'pub', VAULT = APP + 'vault', ASK = APP + 'ask', ANSWER = APP + 'answer', BADGE = APP + 'badge', OWN = APP + 'own', KEPT = APP + 'kept';
const OLD = 'com.add2e.grimoire/', OLD_STATE = OLD + 'state', OLD_VAULT = OLD + 'vault2', OLD_PUB = OLD + 'pub2', OLD_BADGE = OLD + 'badge';
const LIMIT = 16000;
const q = new URLSearchParams(location.search);
export const BG = q.has('bg'), FULL = q.has('full');
export const net = { ready: false, panel: false, room: false, gm: true, me: { id: '', name: '' }, party: [], V: null, locked: false, owner: null, kept: null, fresh: false, old: null, crowded: false, helper: false, save: { t: 0, err: '', kb: 0 }, storage: true };

let OBR, B, room = 'solo', bus, leader = false, painter = false, pubT = 0, hooks = {}, connection = '';
const me = Math.random().toString(36).slice(2);

// ---------- this browser ----------
export const ls = {
  get(k) { try { return JSON.parse(localStorage.getItem('grim30_' + k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem('grim30_' + k, JSON.stringify(v)); return true; } catch { net.storage = false; return false; } },
  del(k) { try { localStorage.removeItem('grim30_' + k); } catch { /* storage is off */ } }
};

// ---------- packing and sealing ----------
const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const pipe = async (u, T, k) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new T(k))).arrayBuffer());
const zip = async o => { const u = new TextEncoder().encode(JSON.stringify(o)); return window.CompressionStream ? { z: 1, u: await pipe(u, CompressionStream, 'gzip') } : { z: 0, u }; };
const unzip = async (u, z) => JSON.parse(new TextDecoder().decode(z ? await pipe(u, DecompressionStream, 'gzip') : u));
const plainKey = k => String(k || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), sha = t => crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
const aes = async k => crypto.subtle.importKey('raw', await sha('grimoire:' + plainKey(k)), 'AES-GCM', false, ['encrypt', 'decrypt']);
async function seal(o, t, k) { const { z, u } = await zip(o), iv = crypto.getRandomValues(new Uint8Array(12)); return { t, z, i: b64(iv), d: b64(new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await aes(k), u))) }; }
const unseal = async (v, k) => unzip(new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(v.i) }, await aes(k), unb64(v.d))), v.z);

// ---------- whose game is it ----------
// Every room has its own DM key. OWN holds it for the owner's Owlbear account, so the owner's other computers open by themselves;
// any other GM has to type it. This keeps the hidden part off everyone's screen. It is not proof against someone who
// takes the room's data apart by hand, because Owlbear gives an extension no storage that only one account can read.
const K = n => (room === 'solo' ? `${n}_solo` : `${n}_${room}_${net.me.id}`);
let memKey = '', claim = false;
export const dmKey = () => ls.get(K('key')) || memKey;
const setKey = k => { memKey = k; ls.set(K('key'), k); };
const newKey = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return [...crypto.getRandomValues(new Uint8Array(20))].map((x, i) => (i && i % 4 === 0 ? '-' : '') + A[x % 32]).join(''); };
const print = async k => b64(new Uint8Array(await sha('print:' + plainKey(k)))).slice(0, 10);
const lockFor = id => `owner ${room} ${id}`;
const ownerTag = async (k, id, name) => ({ id, n: G.unit({ name }).name, f: await print(k), w: await seal({ k }, 0, lockFor(id)) });
const keyOf = async o => { if (o?.id !== net.me.id) return ''; try { return (await unseal(o.w, lockFor(o.id))).k; } catch { return ''; } };
const seeOwner = m => { const o = m[OWN]; net.owner = o ? { id: o.id, name: G.unit({ name: o.n }).name, me: o.id === net.me.id } : null; };
// Tries every key this person may have. A game from before each room had its own key is opened with the old shared one and claimed.
async function openWith(v, o) {
  if (!v) return null;
  for (const [k, old] of [[await keyOf(o)], [dmKey()], [o ? '' : ls.get('key'), true]]) if (k) try { return { d: await unseal(v, k), k, old: !!old }; } catch { /* next key */ }
  return null;
}
async function openRoom(m) { seeOwner(m); const r = await openWith(m[VAULT], m[OWN]); if (r?.old) claim = true; else if (r) setKey(r.k); return r?.d || null; }
async function lockOut(m) { net.locked = true; net.fresh = false; const r = m[KEPT] && await openWith(m[KEPT].v, m[KEPT].o); net.kept = r ? { d: r.d, k: r.k } : null; if (m[PUB]) net.V = await readPub(m[PUB]); presence(); }
function moveOldNames() { for (const n of ['s', 'key', 'copies', 'filed', 'old']) { const v = ls.get(`${n}_${room}`); if (v == null) continue; if (ls.get(K(n)) == null) ls.set(K(n), v); ls.del(`${n}_${room}`); } }
export async function changeKey() {                  // GMs who were let in before need the new one
  const k = newKey(); G.S.savedAt = Math.max(Date.now(), G.S.savedAt + 1);
  await OBR.room.setMetadata({ [OWN]: await ownerTag(k, net.me.id, net.me.name), [VAULT]: await seal(G.S, G.S.savedAt, k) });
  setKey(k); ls.set(K('s'), G.S); post({ k: 'state', s: JSON.stringify(G.S) });
}
export async function handOver(id) { const p = net.party.find(x => x.id === id && x.gm); if (!p) throw new Error('That GM is not in the room any more.'); await OBR.room.setMetadata({ [OWN]: await ownerTag(dmKey(), p.id, p.name) }); net.owner = { id: p.id, name: p.name, me: false }; return p.name; }
async function takeOver() {                          // a new game in a room whose game is locked; the locked one is set aside
  const m = await OBR.room.getMetadata(), k = newKey(), up = { [OWN]: await ownerTag(k, net.me.id, net.me.name) };
  if (m[VAULT] && !m[KEPT]) up[KEPT] = { v: m[VAULT], o: m[OWN] || null };
  try { await OBR.room.setMetadata(up); } catch { throw new Error('This room has no space to set the other game aside, so nothing was changed. Use another Owlbear room for a new game.'); }
  setKey(k); claim = false; net.locked = false; net.kept = null; net.owner = { id: net.me.id, name: net.me.name, me: true };
}
export async function bringBack() {
  const { d, k } = net.kept, mine = ls.get(K('s'));
  await OBR.room.setMetadata({ [OWN]: await ownerTag(k, net.me.id, net.me.name), [KEPT]: null });
  setKey(k); G.setS(G.tidy(mine && mine.savedAt > d.savedAt ? mine : d)); net.kept = null; net.locked = false; net.owner = { id: net.me.id, name: net.me.name, me: true }; commit();
}

// With two DMs in the room, one Grimoire answers the players: the owner's, or else the first connection
let shown = null;
function presence() { if (!leader || !net.gm || !net.room) return; const v = !net.locked && !net.fresh; if (v === shown) return; shown = v; OBR.player.setMetadata({ [APP + 'dm']: v || undefined }).catch(() => {}); }
const answers = () => { const rank = (id, c) => (id === net.owner?.id ? '0' : '1') + c, mine = rank(net.me.id, connection); return !net.party.some(p => p.gm && p.dm && rank(p.id, p.conn) < mine); };

// ---------- saving ----------
let timer, watch, busy = false, again = false;
const post = m => { try { bus?.postMessage({ ...m, from: me }); } catch { /* closing */ } };
export function commit() {
  if (!net.gm || net.locked) return;
  net.fresh = false;
  G.S.savedAt = Math.max(Date.now(), G.S.savedAt + 1);
  ls.set(K('s'), G.S);
  if (!net.room) return;
  post({ k: 'state', s: JSON.stringify(G.S) }); paintSoon(); iconBadge(); presence();
  if (leader) soon(); else { clearTimeout(watch); const t = G.S.savedAt; watch = setTimeout(() => net.save.t < t && flush(), 4000); }
}
const soon = () => { clearTimeout(timer); timer = setTimeout(flush, 300); };
async function flush() {
  if (!net.room || !net.gm || net.locked || net.fresh) return;
  if (busy) { again = true; return; }
  busy = true; const t = G.S.savedAt;
  try {
    const m = await OBR.room.getMetadata(), own = m[OWN], up = {}; let k = dmKey();
    if (own?.id === net.me.id) { k = await keyOf(own) || k; setKey(k); }
    else if (own && (!k || own.f !== await print(k))) { await lockOut(m); post({ k: 'lock' }); busy = false; hooks.draw(); return; } // someone else's game now: never write over it
    else if (!own && (claim || !m[VAULT] || !k)) { k = newKey(); up[OWN] = await ownerTag(k, net.me.id, net.me.name); }
    const { z, u } = await zip(G.publicView()); up[PUB] = { t, z, d: b64(u) }; up[VAULT] = await seal(G.S, t, k);
    const others = JSON.stringify({ ...m, [PUB]: 0, [VAULT]: 0 }).length, mine = JSON.stringify(up).length;
    net.save.kb = mine / 1024; net.crowded = others + mine > LIMIT && [OLD_STATE, OLD_VAULT, OLD_PUB].some(k => m[k]);
    if (net.crowded) throw new Error('the old Grimoire’s data fills the room');
    let full = others + mine > 16300; // Owlbear's limit; players come first, the sealed copy waits
    if (!full) try { await OBR.room.setMetadata(up); } catch { full = true; }
    if (full) await OBR.room.setMetadata({ [PUB]: up[PUB] }); else if (up[OWN]) { setKey(k); claim = false; seeOwner(up); }
    net.save.err = full ? 'the room’s 16 KB are full, so the copy for other computers is out of date. Download a save file, and remove old items or extensions' : '';
  } catch (e) { net.save.err = e?.message || String(e); }
  net.save.t = t; busy = false; post({ k: 'saved', v: net.save, crowded: net.crowded }); hooks.status?.();
  if (again) { again = false; soon(); }
}
export const saveNow = () => { if (leader) { clearTimeout(timer); return flush(); } };
addEventListener('pagehide', () => { if (timer && leader) flush(); });

// Removes the old extension's data from the room. A copy stays in this browser.
export async function freeSpace() {
  const m = await OBR.room.getMetadata(), keys = [OLD_STATE, OLD_VAULT, OLD_PUB].filter(k => m[k]);
  if (m[OLD_STATE]) ls.set(K('old'), m[OLD_STATE]);
  await OBR.room.setMetadata(Object.fromEntries(keys.map(k => [k, undefined])));
  const n = await OBR.room.getMetadata(), left = keys.filter(k => n[k]); if (left.length) await OBR.room.setMetadata(Object.fromEntries(left.map(k => [k, null])));
  net.crowded = false; await flush();
}

// ---------- save files and older copies ----------
export function download() {
  const a = document.createElement('a'), d = new Date(), p = n => String(n).padStart(2, '0');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(G.S)], { type: 'application/json' }));
  a.download = `grimoire-save-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.json`;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); ls.set(K('filed'), Date.now());
}
export const lastFile = () => ls.get(K('filed'));
export async function replaceWith(d) { const s = G.readSave(d); if (net.locked) await takeOver(); keep(true); G.setS({ ...s, savedAt: G.S.savedAt }); net.locked = false; commit(); return s; }
export function keep(force) {                        // up to 5 copies: one per session, and one before anything is replaced
  if (!G.S.units.length && !G.S.ship) return;
  const l = ls.get(K('copies')) || []; if (!force && l[0] && Date.now() - l[0].t < 4 * 3600e3) return;
  l.unshift({ t: Date.now(), s: JSON.parse(JSON.stringify(G.S)) }); ls.set(K('copies'), l.slice(0, 5));
}
export const copies = () => (ls.get(K('copies')) || []).map(c => ({ t: c.t, n: c.s.units.length, s: c.s }));

// ---------- the old Grimoire in this room ----------
async function findOld(m) {
  const s = m[OLD_STATE];
  net.old = s?.entities?.length ? { data: s, n: s.entities.length, ship: !!s.ship } : m[OLD_VAULT] ? { vault: m[OLD_VAULT] } : null;
}
export async function importRoom(key) {
  if (net.room) await findOld(await OBR.room.getMetadata());
  if (!net.old) throw new Error('No data from the old Grimoire was found in this room.');
  let d = net.old.data;
  if (!d) { try { d = await unseal(net.old.vault, key || ''); } catch { throw new Error('That key does not open the old Grimoire’s data.'); } }
  ls.set(K('old'), d); return replaceWith(d);
}
export async function unlock(key) {
  const m = await OBR.room.getMetadata(), d = await unseal(m[VAULT], key); setKey(key.trim().toUpperCase()); seeOwner(m);
  G.setS(G.tidy(d)); net.locked = false; ls.set(K('s'), G.S); post({ k: 'state', s: JSON.stringify(G.S) }); paintSoon();
}
export async function startOver() { const V = net.V; await takeOver(); G.setS(G.tidy({ ...G.blank(), units: (V?.units || []).filter(u => u.side === 'us'), ship: V?.ship, pot: V?.pot })); commit(); }

// ---------- players ask, the DM's copy answers ----------
const waiting = {};
export function ask(id, op, a) {
  return new Promise(done => {
    const r = me + Math.random().toString(36).slice(2, 8); waiting[r] = done;
    OBR.broadcast.sendMessage(ASK, { r, id, op, a }).catch(() => {});
    setTimeout(() => { if (waiting[r]) { delete waiting[r]; done({ ok: false, why: 'The DM’s Grimoire didn’t answer. Ask the DM to open it.' }); } }, 3500);
  });
}
async function onAsk(ev) {
  const m = ev.data; if (!net.gm || !leader || net.locked || !m || typeof m !== 'object') return;
  const who = () => net.party.find(p => p.conn === ev.connectionId); if (!who()) await loadParty();
  const u = G.U(m.id); let out;
  if (!answers()) return;
  if (!who() || !u || u.owner !== who().id) out = { ok: false, why: 'That character isn’t linked to you. Ask the DM.' };
  else { hooks.before?.(); try { out = G.playerAct(u, m.op, m.a); } catch (e) { console.warn(e); out = { ok: false, why: 'Something went wrong on the DM’s side.' }; } if (out.ok) { commit(); hooks.draw(); } }
  OBR.broadcast.sendMessage(ANSWER, { r: m.r, ...out }).catch(() => {});
}
async function loadParty() { try { setParty(await OBR.party.getPlayers()); } catch { /* offline */ } }
const setParty = l => { net.party = l.map(p => ({ id: p.id, conn: p.connectionId, name: G.unit({ name: p.name }).name, gm: p.role === 'GM', dm: !!p.metadata?.[APP + 'dm'] })); };

// ---------- map tokens ----------
export async function showToken(x) { if (net.room && x.token) try { await OBR.scene.items.updateItems([x.token], l => { for (const i of l) i.visible = !x.hidden; }); } catch { /* no scene */ } }
export async function pickToken() {
  if (!net.room) throw new Error('Tokens can be linked inside an Owlbear room.');
  const s = await OBR.player.getSelection(); if (!s?.length) throw new Error('Select the token on the map first, then press this again.');
  const i = (await OBR.scene.items.getItems([s[0]]))[0]; return { token: s[0], img: i?.image?.url || '', hidden: i ? !i.visible : false };
}
export async function lookAt(x) { if (!net.room || !x?.token) return; try { const b = await OBR.scene.items.getItemBounds([x.token]), p = Math.max(b.width, b.height) * 2; await OBR.viewport.animateToBounds({ ...b, min: { x: b.min.x - p, y: b.min.y - p }, max: { x: b.max.x + p, y: b.max.y + p }, width: b.width + 2 * p, height: b.height + 2 * p }); } catch { /* token gone */ } }
export async function toggleFull() {
  if (!net.room) return document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  if (FULL) { saveNow(); await OBR.modal.close(APP + 'full'); return; }
  saveNow(); await OBR.modal.open({ id: APP + 'full', url: location.origin + location.pathname + '?full=1', fullScreen: true }); try { await OBR.action.close(); } catch { /* fine */ }
}
// The small panel: any size between a phone and the whole map, remembered in this browser
let room4 = null;
export async function setSize(w, h, keepIt) {
  try {
    if (!room4) { const [a, b] = await Promise.all([OBR.viewport.getWidth(), OBR.viewport.getHeight()]).catch(() => []); room4 = [a > 400 ? a - 20 : screen.availWidth - 40, b > 400 ? b - 90 : screen.availHeight - 200]; setTimeout(() => { room4 = null; }, 5000); }
    w = Math.round(Math.max(340, Math.min(room4[0], w))); h = Math.round(Math.max(360, Math.min(room4[1], h)));
    if (keepIt) ls.set('size', [w, h]);
    await Promise.all([OBR.action.setWidth(w), OBR.action.setHeight(h)]);
  } catch (e) { console.warn('Panel size:', e); }
}
export const isFull = () => FULL || !!document.fullscreenElement;
function iconBadge() { if (leader && net.gm) try { OBR.action.setBadgeText(G.S.hits.length ? String(G.S.hits.length) : undefined); } catch { /* old Owlbear */ } }

// Badges are local items: each screen draws only what its owner may know
let pt, painting = false, repaint = false, swept = false;
function paintSoon() { if (painter) { clearTimeout(pt); pt = setTimeout(paint, 120); } }
function badges() {
  const V = net.gm ? G.S : net.V, out = []; if (!V) return out;
  for (const u of V.units) if (u.token && !u.out) { const blind = !net.gm && u.side === 'foe'; out.push({ token: u.token, kind: blind ? 'blind' : u.side, p: Math.max(0, Math.min(1, u.hp / u.max)), hp: u.hp <= 0 ? 'Down' : blind ? '' : `${u.hp}/${u.max}`, tl: blind ? '' : String(u.th), tr: blind ? '' : String(u.ac), br: u.roll ? String(u.roll + u.speed) : '' }); }
  const ship = (s, foe) => { if (!s?.token) return; const blind = foe && !net.gm, f = blind ? null : G.sailing(s, V); out.push({ token: s.token, kind: blind ? 'blind' : 'ship', p: Math.max(0, Math.min(1, s.hull / s.max)), hp: blind ? '' : `${s.hull}/${s.max}`, tl: f ? 'SR ' + f.sr : '', tr: blind ? '' : 'AR ' + s.ar, br: '' }); };
  ship(V.ship); V.foes.forEach(f => ship(f, true)); return out;
}
async function paint() {
  if (painting) { repaint = true; return; } painting = true;
  try {
    if (await OBR.scene.isReady()) {
      if (net.gm && leader && !swept) { const o = await OBR.scene.items.getItems(i => i.metadata?.[OLD_BADGE]); if (o.length) await OBR.scene.items.deleteItems(o.map(i => i.id)); swept = true; }
      const L = OBR.scene.local, want = badges(), toks = want.length ? await OBR.scene.items.getItems(want.map(b => b.token)) : [], have = await L.getItems(i => i.metadata?.[BADGE]), dpi = await OBR.scene.grid.getDpi(), keepIds = new Set(), add = [];
      for (const b of want) {
        const t = toks.find(i => i.id === b.token); if (!t?.image) continue;
        const k = dpi / t.grid.dpi, w = Math.abs(t.image.width * k * t.scale.x), h = Math.abs(t.image.height * k * t.scale.y), fx = t.grid.offset.x / t.image.width, fy = t.grid.offset.y / t.image.height;
        const x = t.position.x - (t.scale.x < 0 ? 1 - fx : fx) * w, y = t.position.y - (t.scale.y < 0 ? 1 - fy : fy) * h, sig = JSON.stringify([Math.round(w), Math.round(h), t.layer, t.zIndex, b]);
        const mine = have.filter(i => i.metadata[BADGE].t === t.id);
        if (mine.length && mine.every(i => i.metadata[BADGE].sig === sig)) { mine.forEach(i => keepIds.add(i.id)); continue; }
        add.push(...draw(t, b, x, y, w, h, sig));
      }
      const del = have.filter(i => !keepIds.has(i.id)).map(i => i.id);
      if (add.length) await L.addItems(add); if (del.length) await L.deleteItems(del);
    }
  } catch (e) { console.warn('Badges:', e); }
  painting = false; if (repaint) { repaint = false; paintSoon(); }
}
function draw(t, b, x, y, w, h, sig) {
  const bar = h / 6, r = w / 3.4, top = y + h - bar * 1.15, out = [], INK = '#0b1233';
  const fin = (i, z) => i.attachedTo(t.id).layer(t.layer).locked(true).disableHit(true).disableAttachmentBehavior(['ROTATION']).visible(true).zIndex(t.zIndex + z).name('Grimoire badge').metadata({ [BADGE]: { t: t.id, sig } }).build();
  const box = (bx, by, bw, bh, c, o, z) => out.push(fin(B.buildShape().shapeType('RECTANGLE').width(bw).height(bh).fillColor(c).fillOpacity(o).strokeWidth(0).strokeOpacity(0).position({ x: bx, y: by }), z));
  const text = (s, bx, by, bw, bh, c) => s && out.push(fin(B.buildText().textType('PLAIN').width(bw).height(bh).position({ x: bx, y: by }).plainText(s).textAlign('CENTER').textAlignVertical('MIDDLE').fontWeight(700).fillColor(c).strokeColor(INK).strokeWidth(2).fontSize(bh * .78).lineHeight(1), 4));
  const tag = (s, bx, by, c) => { if (!s) return; box(bx, by, r, bar * 1.1, c, .95, 2); text(s, bx, by, r, bar * 1.1, '#fff'); };
  box(x, top, w, bar, INK, .85, 1); if (b.p > 0) box(x + w * .015, top + bar * .1, w * .97 * b.p, bar * .8, b.kind === 'us' || b.kind === 'ship' ? '#3f9f86' : '#c9503f', 1, 2);
  text(b.hp, x, top, w, bar, '#fff'); tag(b.tl, x, top - bar * 1.2, '#2b6f9e'); tag(b.tr, x + w - r, top - bar * 1.2, '#59686b'); tag(b.br, x + w - r, y, '#9a6a10');
  return out;
}

// ---------- start ----------
async function boot(m) {
  const mine = ls.get(K('s')), v = m[VAULT]; await findOld(m);
  if (v) {
    const d = await openRoom(m);
    if (d && v.t >= (mine?.savedAt || 0)) G.setS(G.tidy(d));
    else if (mine && (d || (!m[OWN] && mine.savedAt >= v.t))) G.setS(G.tidy(mine));
    else { await lockOut(m); return; }
  } else if (mine) G.setS(G.tidy(mine)); else { net.fresh = true; return; }
  keep(); net.save.t = v && m[OWN] && G.S.savedAt <= v.t ? G.S.savedAt : 0;
}
async function readPub(p) { const d = await unzip(unb64(p.d), p.z); return { ...G.tidy(d), act: d.act, on: d.on }; }
export async function start(h) {
  hooks = h; const framed = window.self !== window.top, solo = () => { const d = ls.get('s_solo'); if (d) G.setS(G.tidy(d)); else net.fresh = true; net.ready = true; h.draw(); };
  if (!framed && !q.has('obrref')) return solo();
  try { B = await import('https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@3.1.0/+esm'); } catch { try { B = await import('https://esm.sh/@owlbear-rodeo/sdk@3.1.0'); } catch { h.fail?.('Could not load Owlbear’s toolkit. Check your connection and reload.'); return; } }
  OBR = B.default; if (!OBR.isAvailable) return solo();
  OBR.onReady(async () => {
    room = G.S && String(OBR.room.id).replace(/[^\w-]/g, ''); net.room = true; net.me.id = OBR.player.id;
    const [role, name, conn] = await Promise.all([OBR.player.getRole(), OBR.player.getName(), OBR.player.getConnectionId()]); net.gm = role === 'GM'; net.me.name = name; connection = conn; if (net.gm) moveOldNames();
    const base = `grim30_${room}_${net.me.id}`;
    if (window.BroadcastChannel) {
      bus = new BroadcastChannel(base);
      bus.onmessage = e => {
        const d = e.data; if (d.from === me) return;
        if (d.k === 'state' && net.gm) { const s = JSON.parse(d.s); if (s.savedAt <= G.S.savedAt) return; h.before?.(); G.setS(s); net.locked = net.fresh = false; presence(); h.draw(); paintSoon(); iconBadge(); if (leader) soon(); }
        if (d.k === 'lock' && !net.locked) OBR.room.getMetadata().then(lockOut).then(h.draw);
        if (d.k === 'hello') { if (BG) post({ k: 'bg' }); if (net.gm && !net.locked && !net.fresh && net.ready) post({ k: 'state', s: JSON.stringify(G.S) }); if (leader) post({ k: 'saved', v: net.save, crowded: net.crowded }); }
        if (d.k === 'bg') net.helper = true;
        if (d.k === 'saved') { net.save = d.v; net.crowded = d.crowded; h.status?.(); }
        if (d.k === 'add' && !BG) takeAdd();
      };
    }
    await loadParty();
    const m = await OBR.room.getMetadata();
    try { if (net.gm) await boot(m); else if (m[PUB]) { net.V = await readPub(m[PUB]); pubT = m[PUB].t; } } catch (e) { console.warn(e); h.fail?.('Could not read this room’s data: ' + e.message); net.locked = net.gm; }
    OBR.broadcast.onMessage(ASK, onAsk);
    OBR.broadcast.onMessage(ANSWER, e => { const d = e.data; if (d && waiting[d.r]) { waiting[d.r](d); delete waiting[d.r]; } });
    OBR.room.onMetadataChange(async m => {
      try {
        if (net.gm) {
          const v = m[VAULT], o = m[OWN]; if (!v) return; seeOwner(m);
          if (!net.locked && o && o.id !== net.me.id && o.f !== await print(dmKey())) { await lockOut(m); h.draw(); return; }
          if (!net.locked && v.t <= G.S.savedAt) return;
          const d = await openRoom(m); if (!d) { if (net.locked || net.fresh) { await lockOut(m); h.draw(); } return; } if (!net.locked && v.t <= G.S.savedAt) return;
          if (!net.locked && !net.fresh) h.before?.(); G.setS(G.tidy(d)); net.locked = net.fresh = false; ls.set(K('s'), G.S); presence();
        }
        else { const p = m[PUB]; if (!p || p.t <= pubT) return; pubT = p.t; const V = await readPub(p); if (p.t < pubT) return; const was = net.V?.act, u = V.units.find(x => x.id === V.act); net.V = V; if (painter && u && was !== V.act && u.owner === net.me.id) OBR.notification.show(`Your turn, ${u.name}!`, 'INFO'); }
        h.draw(); paintSoon();
      } catch (e) { console.warn('Room update:', e); }
    });
    OBR.player.onChange(p => { net.me.name = p.name; if ((p.role === 'GM') !== net.gm) location.reload(); });
    OBR.party.onChange(p => { setParty(p); if (net.gm) h.draw(); });
    OBR.scene.onReadyChange(r => { swept = false; if (r) paintSoon(); });
    OBR.scene.items.onChange(items => {              // hiding a token with Owlbear's own controls hides it here too
      paintSoon(); if (!net.gm || !leader || net.locked || net.fresh) return; let ch = false;
      for (const x of [...G.S.units, ...G.S.foes]) { const i = x.token && items.find(t => t.id === x.token); if (i && !!x.hidden === i.visible) { x.hidden = !i.visible; ch = true; } }
      if (ch) { commit(); h.draw(); }
    });
    const lead = () => { leader = true; iconBadge(); presence(); if (net.gm && net.save.t < G.S.savedAt) soon(); }, brush = () => { painter = true; if (net.gm) menu(); paintSoon(); };
    if (navigator.locks && bus) { const hold = f => () => { f(); return new Promise(() => {}); }; navigator.locks.request(base + '_lead', hold(lead)).catch(lead); navigator.locks.request(base + '_' + conn, hold(brush)).catch(brush); } else { lead(); brush(); }
    net.ready = true; post({ k: 'hello' }); if (BG) post({ k: 'bg' });
    if (!BG && !FULL) { net.panel = true; const z = ls.get('size') || [760, 780]; await setSize(...z); }
    h.draw(); if (!BG) takeAdd();
  });
}
function menu() {
  OBR.contextMenu.create({ id: APP + 'add', icons: [{ icon: location.origin + location.pathname.replace(/[^/]*$/, '') + 'icon-mark.svg', label: 'Add to Grimoire', filter: { roles: ['GM'], every: [{ key: 'layer', value: 'CHARACTER' }] } }],
    onClick(c) { ls.set('add', { t: Date.now(), l: c.items.map(i => ({ token: i.id, name: String(i.text?.plainText || i.name || 'Monster').split('\n')[0].slice(0, 60), img: i.image?.url || '', hidden: !i.visible })) }); if (!BG) takeAdd(); post({ k: 'add' }); if (!FULL) try { OBR.action.open(); } catch { /* fine */ } } });
}
function takeAdd() { const a = ls.get('add'); if (!a || !net.gm) return; ls.del('add'); if (Date.now() - a.t < 15000) hooks.tokens?.(a.l); }
export async function health() {
  const l = [`Version ${G.VERSION}`, net.room ? 'Connected to Owlbear' : 'Running outside Owlbear'];
  if (net.room) { const m = await OBR.room.getMetadata(); l.push(`Background helper: ${net.helper ? 'running' : 'not running, so keep this panel open'}`, `Players online: ${net.party.filter(p => !p.gm).map(p => p.name).join(', ') || 'none'}`, `Room storage used: ${(JSON.stringify(m).length / 1024).toFixed(1)} of 16 KB`); }
  l.push(net.storage ? 'Browser storage: working' : 'Browser storage: blocked. Download a save file after each session.'); return l;
}
