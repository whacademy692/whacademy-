// Neon Racer: the game. Thin pack on top of the shared engine (loop, renderer, input, audio, physics, FX, perf,
// rules, progression, adapter). Questions come from window.WHA_ADV_QUESTIONS (array or fn(cls)) or the dummy set.
import { GameLoop } from '../engine/core/loop.js';
import { Renderer } from '../engine/core/renderer.js';
import { Input } from '../engine/core/input.js';
import { Sfx } from '../engine/core/audio.js';
import { Spring, Body, ParticlePool } from '../engine/core/physics.js';
import { Fx, Trail } from '../engine/core/fx.js';
import { PerfManager, QUALITY } from '../engine/core/perf.js';
import { RunRules, POWERUPS } from '../engine/rules/rules.js';
import { normalizeAll, QuestionPool } from '../engine/mcq/adapter.js';
import { DUMMY_RAW } from '../engine/mcq/dummy.js';
import { loadBankQuestions } from '../engine/mcq/bank.js';
import { setMath, fitQuestionUi } from '../engine/ui/mathtext.js';
import { TRACKS, rankName, rankColor, rankOfLevel, rankFloor, rankLast, difficultyMix, blockPosition, pickTier, levelTarget, rankCount } from '../engine/progression/ranks.js';
import { rankIdx, placementNextTier, placementLevel, PLACEMENT_QUESTIONS } from '../engine/progression/progression.js';
import { ProfileStore, memoryStorage } from '../engine/ui/store.js';
import { GameServer, findStudentToken, answersFromLog } from '../engine/net/server.js';
import { sanitizeSettings, timeMultiplier, graphicsLevel, laneColors } from '../engine/ui/settings.js';
import { badgeSVG } from '../engine/ui/badge.js';
import { themeForRank, baseSpeed } from './themes.js';
import { icon } from '../engine/ui/icons.js';
import { PAINTS, GLOWS, TRAILS, resolveGarage, isUnlocked, needRank, coinsForRun } from './garage.js';
import { geom as sceneGeom, CAR_K, CAR_MIN_K, CAR_MAX_K, GATE_K0, GATE_COLORS } from './scene.js';
import { drawRacerScene, crashPose, PLACES } from './world.js';
import { CARS } from './cars.js';
import { RunSaver, studentOf, packRules, unpackRules } from '../engine/ui/resume.js';
import { loadPrefs, savePrefs, touchButtonsOn } from '../engine/ui/prefs.js';

const $ = (id) => document.getElementById(id);
const qs = new URLSearchParams(location.search);
const DEV = qs.get('dev') === '1';
const LETTER = ['A', 'B', 'C', 'D'];
const PU_LABEL = { fifty: ['fifty', '50:50'], freeze: ['snow', 'Freeze'], heal: ['heart', 'Heal'], skip: ['skip', 'Skip'] };
const clampN = (x, a, b) => Math.max(a, Math.min(b, x));
const ENV_KEY = 'wha_adv_env';          // day / night is a per-device look, kept locally (not part of the server profile)
let env = 'day'; try { env = localStorage.getItem(ENV_KEY) === 'night' ? 'night' : 'day'; } catch (e) { /* blocked */ }

// ---------- state ----------
// LOCAL = sandbox (no server): ?dev=1 or ?local=1, progress kept in this browser only.
// Otherwise the game runs against the backend: the student's real class, Max-plan check and progress all come from the server.
const LOCAL = DEV || qs.get('local') === '1';
const safeStorages = () => { const a = []; try { a.push(localStorage); } catch (e) { /* blocked */ } try { a.push(sessionStorage); } catch (e) { /* blocked */ } return a; };
const server = LOCAL ? null : new GameServer({ game: 'racer', getToken: () => findStudentToken(safeStorages()) });
const store = new ProfileStore(LOCAL ? {} : { storage: memoryStorage() });
if (LOCAL && qs.get('class')) store.setClass(Number(qs.get('class')));
let nick = '', hydrated = false, ticket = null, snapshot = null, starting = false, resultNote = '', syncTimer = 0;
const clone = (x) => JSON.parse(JSON.stringify(x));
const saver = new RunSaver('racer', studentOf(server ? findStudentToken(safeStorages()) : null));
let startedAt = 0, ending = false;
let settings = store.profile.settings;
const prefs = loadPrefs();                 // device-only options: engine / ambient sound, on-screen buttons, car, scenery, headlights
const LIGHTS_UNLOCK = 4;                   // headlights unlock rank (20-rank scale)
let curScreen = 'home', backTo = 'home', coachNext = null, ctlOn = false;
let phase = 'menu';          // menu | ask | result | rankup | pause | over
let phaseT = 0;
let rules = null, run = null, pool = null, q = null, lastResult = null, score = 0;
let scroll = 0, boost = 0, rush = 0, gateK0 = 0, lightning = 0, lightningT = 3;

// ---------- engine ----------
const canvas = $('cv');
const R = new Renderer(canvas, { dprCap: QUALITY[1].dpr });
const fx = new Fx({ reduceMotion: false });
const sfx = new Sfx();
const parts = new ParticlePool(QUALITY[1].particles);
const trail = new Trail(16);
const car = { x: new Spring(1, 120, 15), body: new Body(0, 0), lane: 1, z: CAR_K, go: false, damage: 0, crashT: 9, crashDir: 1 };
const held = { up: false, down: false };
const smoke = [];
let contacted = true, lockZ = CAR_K, smokeT = 0;
car.body.drag = 0.9; car.body.angDrag = 2.2;
const perf = new PerfManager({ auto: true, level: 1, onChange: applyQuality });
let loop;

// Scene state handed to drawScene each frame.
const S = { t: 0, scroll: 0, env, place: prefs.place, headlights: false, preset: perf.preset, theme: themeForRank(0), lanes: laneColors(settings), letters: LETTER, colorBlind: false, reduceMotion: false, flash: 0,
  car: { x: 1, lane: 1, z: CAR_K, bx: 0, by: 0, rot: 0, sq: 0, model: 'street', damage: 0 }, trail, parts, smoke, boost: 0, gates: null, think: null,
  garage: resolveGarage(store.profile.garage, 0) };

function applyQuality(c) {
  const p = (c && c.preset) || perf.preset;
  R.setDprCap(p.dpr); R.glowOn = p.glow; parts.resize(p.particles); fx.shakeScale = p.shake; S.preset = p;
  if (loop) loop.renderEvery = perf.fallback30 ? 2 : 1;
}
function setEnv(e, save = true) {
  env = e === 'night' ? 'night' : 'day'; S.env = env;
  document.body.dataset.env = env;
  document.documentElement.style.setProperty('--g1', GATE_COLORS[env][0]); document.documentElement.style.setProperty('--g2', GATE_COLORS[env][1]);
  if (save) { try { localStorage.setItem(ENV_KEY, env); } catch (err) { /* blocked */ } }
  sfx.ambience(env);
  for (const id of ['env-quick', 'env-hud']) { const q = $(id); if (q) { q.innerHTML = icon(env === 'day' ? 'sun' : 'moon', { size: id === 'env-hud' ? 18 : 20 }); q.setAttribute('aria-label', env === 'day' ? 'Day scenery (tap for night)' : 'Night scenery (tap for day)'); } }
}
function applySettings() {
  settings = store.profile.settings = sanitizeSettings(store.profile.settings);
  document.body.classList.remove('ts-s', 'ts-l'); if (settings.textSize !== 'm') document.body.classList.add('ts-' + settings.textSize);
  document.body.classList.toggle('lefty', settings.leftHanded);
  document.body.classList.toggle('rm', settings.reduceMotion);
  sfx.setMuted(!settings.sound); sfx.setVolume(settings.volume); sfx.ambience(env);
  input.haptics = settings.vibration; input.o.swipe = settings.swipe;
  fx.reduceMotion = settings.reduceMotion || matchMedia('(prefers-reduced-motion: reduce)').matches;
  S.lanes = laneColors(settings); S.colorBlind = settings.colorBlind; S.reduceMotion = fx.reduceMotion;
  const gl = graphicsLevel(settings);
  if (gl === null) perf.setAuto(true); else { perf.setAuto(false); perf.setFallback30(false, 'manual'); perf.setLevel(gl); applyQuality({ preset: perf.preset }); }
  store.save();
  applyPrefs();
  if (server && hydrated) scheduleSync();
}
const track = () => TRACKS[store.profile.track];
const curRank = () => rankIdx(store.prog);
const maxRank = () => rankOfLevel(track(), store.prog.maxLevel || store.prog.level);
const total = () => rankCount(track());
/** Device options -> engine. Locked choices (car, scenery, headlights) quietly fall back to the default until the rank is reached. */
function applyPrefs() {
  const mr = maxRank(), tt = total();
  const okId = (list, id) => { const it = list.find((x) => x.id === id); return it && isUnlocked(it, mr, tt) ? it.id : list[0].id; };
  S.place = okId(PLACES, prefs.place); S.car.model = okId(CARS, prefs.car);
  S.headlights = !!prefs.lights && isUnlocked({ unlockRank: LIGHTS_UNLOCK }, mr, tt);
  sfx.setEngineOn(prefs.engine); sfx.setAmbientOn(prefs.ambient);
}
const ctlWanted = () => touchButtonsOn(prefs) && phase === 'ask';

// ---------- run ----------
let rawCache = null, bankP = null;
/** Questions for this class: a host-provided set (tests) or the real banks. Resolves to a raw array. */
function rawQuestions(cls) {
  const p = window.WHA_ADV_QUESTIONS;
  if (typeof p === 'function') return p(cls);
  if (Array.isArray(p)) return p;
  return rawCache || DUMMY_RAW;
}
async function ensureQuestions() {
  if (window.WHA_ADV_QUESTIONS) return true;
  if (rawCache) return true;
  try {
    bankP = bankP || loadBankQuestions(store.profile.cls);
    if (!rawCache) toast('Loading questions…', '#7fd6ff', 1500);
    rawCache = await bankP; return true;
  } catch (e) { bankP = null; toast(e && e.noBank ? e.message : 'Could not load questions. Check your connection and try again.', '#ff4d6d', 3500); return false; }
}
const preloadBank = () => { if (!bankP && !window.WHA_ADV_QUESTIONS) { bankP = loadBankQuestions(store.profile.cls); bankP.then((r) => { rawCache = r; }).catch(() => { bankP = null; }); } };
async function startRun(mode) {
  sfx.unlock();
  if (!prefs.coach.racer) { showCoach(() => startRun(mode)); return; }
  if (!(await ensureQuestions())) return;
  if (server) {
    if (starting) return;
    starting = true;
    try {
      const r = await server.startRun(mode);
      ticket = r; snapshot = clone(r.state); store.setProg(clone(r.state));
    } catch (e) { starting = false; failMsg(e); return; }
    starting = false;
  }
  beginRun(mode);
}
function beginRun(mode) {
  startedAt = Date.now(); ending = false;
  pool = new QuestionPool(normalizeAll(rawQuestions(store.profile.cls)));
  if (!pool.size) { toast('No questions available', '#ff4d6d'); return; }
  const prog = store.prog;
  run = { mode, history: [], rankUps: 0, hits: 0, asked: 0, gateFailed: false, startLevel: prog.level, startRank: rankIdx(prog), pendingRankUp: null, events: [] };
  lastHearts = null;
  rules = new RunRules({ trackId: store.profile.track, prog, mode: mode === 'ranked' ? 'ranked' : 'practice', timeMult: timeMultiplier(settings) });
  score = 0; boost = 0; lastResult = null;
  parts.clear(); smoke.length = 0;
  car.lane = 1; car.x.snap(1); car.z = CAR_K; car.go = false; car.damage = 0; contacted = true;
  car.crashT = 9; applyPrefs();
  S.garage = resolveGarage(store.profile.garage, maxRank(), total());
  showScreen(null); $('hud').classList.add('on');
  for (const e of rules.progEvents) if (e.type === 'gateStart') toast(`RANK GATE · ${e.need} to pass`, '#ffc83d');
  nextQuestion();
}
function pickNextTier() {
  if (run.mode === 'placement') return placementNextTier(run.history);
  const t = track(), prog = store.prog, r = rules.rank;
  const pos = rules.inGate ? 1 : blockPosition(t, prog.level);
  return pickTier(difficultyMix(r, pos), Math.random());
}
function nextQuestion() {
  if (run.mode === 'placement' && run.asked >= PLACEMENT_QUESTIONS) return endRun();
  q = pool.next(pickNextTier());
  if (!q) return endRun();
  run.asked++;
  rules.present(q);
  phase = 'ask'; phaseT = 0; rush = 0; car.go = false;
  G.k = GATE_K0; G.pass = 0; G.result = null;
  renderQuestion();
  persist();
}
function renderQuestion() {
  setMath($('q'), q.stem);
  const t = rules.timeTotalMs / 1000, tier = q.tier === 'E' ? 'Easy' : q.tier === 'M' ? 'Medium' : 'Hard';
  const where = run.mode === 'placement' ? `Placement ${run.asked}/${PLACEMENT_QUESTIONS}`
    : rules.inGate ? `GATE ${rules.gate.done}/${rules.gate.need} · ${rules.gate.wrong}/3 wrong`
    : run.mode === 'practice' ? 'Practice' : `bar ${Math.round(store.prog.meter)}/${Math.round(levelTarget(track(), store.prog.level))}`;
  $('meta').innerHTML = `<span>${q.subject && q.subject !== 'Mixed' ? q.subject + ' · ' : ''}${tier}${q.calc ? ' · calc' : ''}</span><span>${t.toFixed(0)} s</span><span>${where}</span>`;
  const box = $('opts'); box.innerHTML = '';
  q.options.forEach((o, i) => {
    const b = document.createElement('button');
    b.className = 'opt'; b.dataset.i = i;
    b.innerHTML = `<b>${LETTER[i]}</b><span></span>`; setMath(b.lastChild, o);
    b.onclick = () => { sfx.unlock(); choose(i); };
    box.appendChild(b);
  });
  fitQuestionUi($('q'), box);
  renderPowerups(); setHud(); persist();
}
function renderPowerups() {
  const box = $('pw'); box.innerHTML = '';
  if (run.mode === 'placement') return;
  for (const p of POWERUPS) {
    const b = document.createElement('button'), c = rules.canUse(p);
    b.innerHTML = `${icon(PU_LABEL[p][0], { size: 18 })}<span>${PU_LABEL[p][1]}</span><em>×${rules.charges[p]}</em>`;
    b.disabled = !c.ok || phase !== 'ask'; b.title = c.reason || '';
    b.onclick = () => { sfx.unlock(); usePower(p); };
    box.appendChild(b);
  }
}
function usePower(name) {
  if (phase !== 'ask' || run.mode === 'placement') return;
  const u = rules.usePowerup(name);
  if (!u.ok) return;
  sfx.play(name === 'freeze' ? 'freeze' : name === 'heal' ? 'heart' : 'tap');
  input.vibrate(10);
  if (name === 'fifty') document.querySelectorAll('.opt').forEach((b) => { if (u.hidden.includes(+b.dataset.i)) b.classList.add('hide'); });
  if (name === 'freeze') { fx.flash('#7fd6ff', 0.25); toast(`FREEZE +${u.extraMs / 1000}s`, '#7fd6ff'); }
  if (name === 'heal') car.damage = Math.max(0, car.damage - 1);
  if (name === 'skip') { nextQuestion(); return; }
  renderPowerups(); setHud(); persist();
}
function choose(i) {
  if (phase !== 'ask' || !rules.q || rules.hidden.includes(i)) return;
  car.lane = i; car.x.target = i;
  lock(i);
}
function lock(lane) {
  const res = rules.answer(lane);
  if (!res) return;
  lastResult = res; phase = 'result'; phaseT = 0; rush = 0; gateK0 = G.k; lockZ = car.z; contacted = false; car.go = false;
  if (run.mode === 'placement') run.history.push({ tier: q.tier, correct: res.correct });
  document.querySelectorAll('.opt').forEach((b) => { b.disabled = true; if (+b.dataset.i === res.correctIndex) b.classList.add('good'); else if (+b.dataset.i === lane) b.classList.add('bad'); });
  for (const e of res.events) {
    run.events.push(e);
    if (e.type === 'rankUp') { run.rankUps++; run.pendingRankUp = e.rank; sfx.play('rankup'); fx.flash('#ffc83d', 0.4); }
    else if (e.type === 'gateStart') toast(`RANK GATE · ${e.need} to pass`, '#ffc83d');
    else if (e.type === 'levelUp') toast('LEVEL ' + e.level, '#19e6c1');
    else if (e.type === 'levelDown') toast('Level ' + e.level, '#ff9d3d');
    else if (e.type === 'gateFail') { run.gateFailed = true; toast('GATE FAILED', '#ff4d6d'); }
    else if (e.type === 'comeback') toast('COMEBACK BOOST ×10', '#ffc83d');
    else if (e.type === 'streakTier') sfx.play('boost');
  }
  if (res.healed) { sfx.play('heart'); toast(`+1 ${icon('heart', { size: 30 })}`, '#ff4d6d'); car.damage = Math.max(0, car.damage - 1); }
  score = rules.score;
  persist();
  G.result = { correct: res.correctIndex, picked: lane };
  setHud();
}
// The moment the car meets the gate (a beat after the answer is locked): green pass-through or a crash.
function contactFx() {
  const res = lastResult; if (!res) return;
  const sc = S.car.scale || 1, cx = S.car.sx || R.w / 2, cy = (S.car.sy || R.h * 0.7) - 24 * sc;
  if (res.correct) {
    sfx.play('correct'); sfx.play('whoosh'); boost = 1; fx.flash('#3dffa0', 0.16); input.vibrate(15);
    parts.burst(cx, cy, 38, 260, 0.8, 3.2, 140, 0);
    toast(res.streak >= 3 ? `CLEAN PASS ×${res.streak}` : 'CLEAN PASS', '#3dffa0');
  } else {
    const lane = G.result ? G.result.picked : car.lane;
    sfx.play(res.timeout ? 'wrong' : 'crash'); input.vibrate([40, 30, 60]);
    fx.shake(0.9); fx.slowmo(0.45, 0.26); fx.flash('#ff4d6d', 0.35);
    car.crashT = 0; car.crashDir = lane < 2 ? 1 : -1;                     // knocked back toward the middle of the road
    car.damage = Math.min(run.mode === 'practice' ? 2 : 3, car.damage + 1);
    parts.burst(cx, cy, 46, 320, 0.9, 3.6, 25, 240); parts.burst(cx, cy, 24, 200, 0.7, 3, 0, 160);
    for (let i = 0; i < 9; i++) smoke.push({ x: cx + (Math.random() - 0.5) * 30 * sc, y: cy + (Math.random() - 0.3) * 16 * sc, r: 5 + Math.random() * 6, a: 0.7, vx: (Math.random() - 0.5) * 60, vy: -40 - Math.random() * 40, fire: i < 3 });
    toast(run.mode === 'ranked' ? `CRASH  −1 ${icon('heart', { size: 30 })}` : 'CRASH', '#ff4d6d');
  }
}
// ---------- continue an unfinished run ----------
function persist() {
  if (!rules || !run || !pool || phase === 'menu' || phase === 'over') return;
  saver.save({ startedAt, ended: ending, cls: store.profile.cls, ticket, start: snapshot, prog: store.prog, run, rules: packRules(rules), used: [...pool.used], lane: car.lane, damage: car.damage });
}
async function restoreRun() {
  const d = saver.load();
  if (!d) return;
  if (d.cls !== store.profile.cls || !!d.ticket !== !!server) { saver.clear(); return; }
  if (!(await ensureQuestions())) return;                    // offline: the saved run stays for the next try
  beginRun(d.run.mode);
  if (!rules) return;
  startedAt = d.startedAt; ticket = d.ticket; snapshot = d.start;
  Object.assign(store.prog, d.prog);
  unpackRules(rules, d.rules);
  run = d.run; score = d.rules.score; pool.used = new Set(d.used);
  car.lane = d.lane; car.x.snap(d.lane); car.damage = d.damage;
  lastResult = null; q = rules.q; phaseT = 0;
  if (d.ended || rules.over || (!q && run.mode === 'placement' && run.asked >= PLACEMENT_QUESTIONS)) { endRun(); return; }
  if (!q) nextQuestion();                                    // the last answer was already counted
  else {
    phase = 'ask';
    G.k = GATE_K0; G.pass = 0; G.result = null; rush = 0; car.go = false;
    renderQuestion();
    document.querySelectorAll('.opt').forEach((b) => { if (rules.hidden.includes(+b.dataset.i)) b.classList.add('hide'); });
  }
  persist();
  showPause();                                               // the clock waits until the student taps Resume
}
setInterval(persist, 1000);
addEventListener('pagehide', persist);
document.addEventListener('visibilitychange', persist);

async function endRun() {
  if (!rules) return;
  ending = true; persist();
  const rep = rules.over && lastResult && lastResult.report ? lastResult.report : rules.finish();
  phase = 'over'; $('hud').classList.remove('on');
  sfx.play('gameover');
  const wasGateRun = run.gateFailed;
  let placed = null, coins = 0;
  resultNote = '';
  if (!server) {
    saver.clear();
    if (run.mode === 'placement') {
      placed = placementLevel(run.history);
      const prog = store.prog;
      if (prog.answers === 0) { prog.level = placed; prog.maxLevel = placed; prog.meter = 0; }
      store.profile.placementDone = true;
    }
    coins = run.mode === 'placement' ? 0 : coinsForRun({ correct: rep.correct, rankUps: run.rankUps });
    store.recordRun(rep, coins);
    store.save();
    showResult(rep, coins, wasGateRun, placed);
    return;
  }
  // Server mode: the server replays the answer log and decides level / rank / coins. Its answer wins.
  const answers = answersFromLog(rep.log);
  const restore = () => { if (snapshot) store.setProg(clone(snapshot)); run.rankUps = 0; };
  if (!answers.length) { saver.clear(); restore(); showResult(rep, 0, wasGateRun, null); return; }
  showMsg('Saving your run…', '', null);
  const extra = { trafficHits: run.hits, healsUsed: Math.max(0, 1 - (rules.charges.heal || 0)), score: Math.round(score) };
  try {
    let res = null;
    for (let attempt = 0; attempt < 3 && !res; attempt++) {
      try { res = await server.submitRun(ticket, answers, extra); }
      catch (e) { if (!e.network || attempt === 2) throw e; await new Promise((r) => setTimeout(r, 900 * (attempt + 1))); }
    }
    saver.clear();                                           // the server has answered for this run
    if (res.accepted) {
      store.setProg(clone(res.state));
      run.rankUps = (res.events || []).filter((e) => e.type === 'rankUp').length;
      rep.events = res.events || [];
      coins = res.coins || 0;
      store.recordRun(rep, 0);
      store.profile.coins = res.coinsTotal != null ? res.coinsTotal : store.profile.coins + coins;
      if (run.mode === 'placement') { placed = res.level; store.profile.placementDone = true; }
      if (res.flags && res.flags.length) resultNote = '';
    } else {
      restore(); coins = 0;
      resultNote = 'This run could not be saved, so your progress was not changed.';
      if (res.state) store.setProg(clone(res.state));
    }
  } catch (e) {
    if (!e.network) saver.clear();                           // no connection: it is sent again next time the game opens
    restore(); coins = 0;
    resultNote = e.auth ? 'Your session ended. Please log in again; this run was not saved.' : (e.network ? 'No connection. Open the game again later to save this run.' : 'This run could not be saved, so your progress was not changed.');
    try { hydrate(await server.profile()); } catch (e2) { /* keep the restored state */ }
  }
  showResult(rep, coins, wasGateRun, placed);
}

// ---------- screens ----------
const SCREENS = ['home', 'settings', 'garage', 'pause', 'rankup', 'result', 'msg', 'coach'];
function showScreen(name) {
  curScreen = name;
  for (const s of SCREENS) $('s-' + s).classList.toggle('show', s === name);
  $('nav-btn').hidden = !(name === 'home' || name === 'pause' || name === 'result' || name === 'msg');   // menu is reachable between runs, not mid-run
  if (name !== 'home' && name !== 'pause' && name !== 'result' && name !== 'msg') closeNav();
}

function renderHome() {
  preloadBank();
  const p = store.profile, prog = store.prog, t = track(), r = rankIdx(prog);
  $('cls-wrap').hidden = !DEV;                                   // class picker is a test tool; the dashboard will pass the student's real class
  $('cls-row').innerHTML = '';
  for (let c = 6; c <= 12; c++) {
    const b = document.createElement('button'); b.textContent = c; b.className = c === p.cls ? 'on' : '';
    b.setAttribute('aria-label', 'Class ' + c); b.onclick = () => { store.setClass(c); renderHome(); };
    $('cls-row').appendChild(b);
  }
  $('ladder-name').textContent = `Class ${p.cls} · ${t.id === 'middle' ? 'Middle' : 'Senior'} ladder (${t.maxLevel} levels, ${rankCount(t)} ranks)`;
  $('theme-name').textContent = themeForRank(r).name;
  $('h-nick').textContent = nick ? 'Player: ' + nick : '';
  $('home-badge').innerHTML = badgeSVG(r, { size: 84 });
  $('h-rank').textContent = rankName(r); $('h-rank').style.color = rankColor(r); $('h-lvl').textContent = prog.level;
  const full = prog.gatePending || prog.gateActive;
  $('h-bar').style.transform = `scaleX(${full ? 1 : Math.min(1, prog.meter / levelTarget(t, prog.level))})`;
  $('h-bar').style.background = full ? 'linear-gradient(90deg,#ffc83d,#ff3fb4)' : '';
  $('h-barlabel').textContent = full ? 'Rank Gate ready' : `${Math.round(prog.meter)} / ${Math.round(levelTarget(t, prog.level))} XP`;
  $('h-coins').textContent = p.coins; $('h-bs').textContent = p.stats.bestStreak;
  $('h-acc').textContent = p.stats.answers ? Math.round(100 * p.stats.correct / p.stats.answers) + '%' : '–';
  $('b-ranked').textContent = full ? 'Retry Rank Gate' : 'Ranked Run'; $('b-ranked').classList.toggle('gate', !!full);
  $('b-placement').style.display = !p.placementDone && prog.answers === 0 ? '' : 'none';
  S.theme = themeForRank(r);
}
function renderSettings() {
  const tg = $('set-toggles'); tg.innerHTML = '';
  const defs = [['sound', 'Sound'], ['vibration', 'Vibration'], ['swipe', 'Swipe steering'], ['leftHanded', 'Left-handed layout'], ['extraTime', 'Extra reading time (×1.5)'], ['colorBlind', 'Colour-blind mode'], ['reduceMotion', 'Reduce motion']];
  for (const [k, label] of defs) {
    const d = document.createElement('div'); d.className = 'toggle'; d.innerHTML = `<span>${label}</span><button class="${settings[k] ? 'on' : ''}">${settings[k] ? 'On' : 'Off'}</button>`;
    d.lastChild.onclick = () => { store.profile.settings[k] = !settings[k]; applySettings(); renderSettings(); if (k === 'sound' && settings.sound) { sfx.unlock(); sfx.play('correct'); } };
    tg.appendChild(d);
  }
  const mk = (id, list, key) => { const row = $(id); row.innerHTML = ''; for (const [v, label] of list) { const b = document.createElement('button'); b.textContent = label; b.className = settings[key] === v ? 'on' : ''; b.onclick = () => { store.profile.settings[key] = v; applySettings(); renderSettings(); }; row.appendChild(b); } };
  const se = $('set-env'); se.innerHTML = '';
  for (const [v, label, ic] of [['day', 'Day', 'sun'], ['night', 'Night', 'moon']]) {
    const b = document.createElement('button'); b.innerHTML = `${icon(ic, { size: 18 })}<span>${label}</span>`; b.className = env === v ? 'on' : '';
    b.onclick = () => { sfx.unlock(); setEnv(v); renderSettings(); }; se.appendChild(b);
  }
  mk('set-graphics', [['auto', 'Auto'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']], 'graphics');
  mk('set-text', [['s', 'Small'], ['m', 'Normal'], ['l', 'Large']], 'textSize');
  const sp = $('set-prefs'); sp.innerHTML = '';
  for (const [k, label] of [['engine', 'Car engine sound'], ['ambient', 'Birds and night ambience']]) {
    const d = document.createElement('div'); d.className = 'toggle'; d.innerHTML = `<span>${label}</span><button class="${prefs[k] ? 'on' : ''}">${prefs[k] ? 'On' : 'Off'}</button>`;
    d.lastChild.onclick = () => { prefs[k] = !prefs[k]; savePrefs(prefs); applyPrefs(); renderSettings(); };
    sp.appendChild(d);
  }
  const sc = $('set-ctl'); sc.innerHTML = '';
  for (const [v, label] of [[null, 'Auto'], [true, 'Always show'], [false, 'Hide']]) {
    const b = document.createElement('button'); b.textContent = label; b.className = prefs.touchButtons === v ? 'on' : '';
    b.onclick = () => { prefs.touchButtons = v; savePrefs(prefs); renderSettings(); }; sc.appendChild(b);
  }
  $('dev').hidden = !DEV;
  const t = track(); $('dev-rank').max = t.starts.length - 1; $('dev-rank').value = rankIdx(store.prog); $('dev-rank-name').textContent = rankName(+$('dev-rank').value);
}
function renderGarage() {
  const mr = maxRank(), tt = total(), cur = resolveGarage(store.profile.garage, mr, tt);
  const fill = (id, list, key, swatch) => {
    const row = $(id); row.innerHTML = '';
    for (const it of list) {
      const b = document.createElement('button'), ok = isUnlocked(it, mr, tt);
      b.innerHTML = (swatch ? `<span class="sw ${cur[key].id === it.id ? 'pick' : ''}" style="background:${it.color}"></span>` : '') + it.name + (ok ? '' : ` ${icon('lock', { size: 14 })} ${rankName(needRank(it, tt))}`);
      b.className = cur[key].id === it.id ? 'on' : ''; b.disabled = !ok;
      b.onclick = () => { store.profile.garage[key] = it.id; store.save(); if (server && hydrated) scheduleSync(); S.garage = resolveGarage(store.profile.garage, mr, tt); renderGarage(); };
      row.appendChild(b);
    }
  };
  fill('g-paint', PAINTS, 'paint', true); fill('g-glow', GLOWS, 'glow', false); fill('g-trail', TRAILS, 'trail', false);
  // device-only choices: car body, scenery, headlights
  const pick = (id, noteId, list, key) => {
    const row = $(id); row.innerHTML = '';
    const curId = key === 'car' ? S.car.model : S.place;
    for (const it of list) {
      const ok = isUnlocked(it, mr, tt), b = document.createElement('button');
      b.textContent = it.name; if (!ok) b.insertAdjacentHTML('beforeend', ` ${icon('lock', { size: 14 })} ${rankName(needRank(it, tt))}`);
      b.className = curId === it.id ? 'on' : ''; b.disabled = !ok;
      b.onclick = () => { prefs[key] = it.id; savePrefs(prefs); applyPrefs(); renderGarage(); };
      row.appendChild(b);
    }
    const it = list.find((x) => x.id === curId); $(noteId).textContent = it ? it.blurb : '';
  };
  pick('g-car', 'g-car-note', CARS, 'car'); pick('g-place', 'g-place-note', PLACES, 'place');
  const lr = $('g-lights'); lr.innerHTML = ''; const lok = isUnlocked({ unlockRank: LIGHTS_UNLOCK }, mr, tt);
  for (const [v, label] of [[false, 'Off'], [true, 'Beams']]) {
    const b = document.createElement('button'); b.textContent = label; b.className = (prefs.lights && lok) === v ? 'on' : ''; b.disabled = v && !lok;
    if (v && !lok) b.insertAdjacentHTML('beforeend', ` ${icon('lock', { size: 14 })} ${rankName(needRank({ unlockRank: LIGHTS_UNLOCK }, tt))}`);
    b.onclick = () => { prefs.lights = v; savePrefs(prefs); applyPrefs(); renderGarage(); }; lr.appendChild(b);
  }
  S.garage = cur;
}
function showRankUp(rankIdx0) {
  phase = 'rankup'; $('toast').style.opacity = 0;
  $('ru-badge').innerHTML = badgeSVG(rankIdx0, { size: 150 });
  $('ru-name').textContent = rankName(rankIdx0); $('ru-name').style.color = rankColor(rankIdx0);
  $('ru-theme').textContent = 'New track: ' + themeForRank(rankIdx0).name;
  const tt = total(), news = [];
  for (const [list, kind] of [[CARS, 'car'], [PLACES, 'scenery'], [PAINTS, 'paint'], [GLOWS, 'underglow'], [TRAILS, 'trail']]) for (const it of list) if (it.unlockRank > 0 && needRank(it, tt) === rankIdx0) news.push(`${it.name} ${kind}`);
  if (needRank({ unlockRank: LIGHTS_UNLOCK }, tt) === rankIdx0) news.push('Headlights');
  $('ru-unlock').textContent = news.length ? 'Unlocked in the Garage: ' + news.join(', ') : '';
  showScreen('rankup');
}
function showResult(rep, coins, gateFailed, placed) {
  $('toast').style.opacity = 0;
  const prog = store.prog, t = track();
  const title = run.mode === 'placement' ? 'Placement complete' : run.mode === 'practice' ? 'Practice finished' : gateFailed ? 'RANK GATE FAILED' : rep.wrongs.length && rules.hearts <= 0 ? 'GAME OVER' : 'Run finished';
  const el = $('r-title'); el.textContent = title; el.style.color = /FAILED|OVER/.test(title) ? 'var(--red)' : 'var(--teal)';
  const ban = $('r-banners'); ban.innerHTML = '';
  const add = (txt, col) => { const d = document.createElement('div'); d.className = 'card'; d.style.cssText = `border-color:${col};color:${col};margin-bottom:8px;font-weight:700`; d.textContent = txt; ban.appendChild(d); };
  if (resultNote) add(resultNote, '#ff9d3d');
  if (placed) add(`Placed at Level ${placed} · ${rankName(rankOfLevel(t, placed))}`, '#19e6c1');
  if (run.rankUps) add(`Rank up ×${run.rankUps}! Now ${rankName(rankIdx(prog))}`, '#ffc83d');
  if (gateFailed) add('Bar stays full. Retry the Rank Gate any time.', '#ff9d3d');
  for (const e of rep.events || []) {
    if (e.type === 'demotionWarning') add('Warning: one more low-accuracy run on this floor level and you drop a rank.', '#ff9d3d');
    if (e.type === 'rankDown') add('Rank dropped. Comeback boost is on for your next 10 correct answers.', '#ff4d6d');
  }
  const acc = rep.answered ? Math.round(100 * rep.accuracy) : 0;
  $('r-stats').innerHTML = [['Correct', `${rep.correct}/${rep.answered} (${acc}%)`], ['Score', rep.score], ['Best streak', rep.maxStreak], ['Level', `${run.startLevel} to ${prog.level}`], ['Coins earned', `${icon('coin', { size: 16 })} ${coins}`]]
    .map(([k, v]) => `<div class="kv"><span>${k}</span><b>${v}</b></div>`).join('');
  const w = $('r-wrongs'); w.innerHTML = '';
  if (rep.wrongs.length) { const h = document.createElement('h3'); h.textContent = 'Review your mistakes'; w.appendChild(h); }
  for (const x of rep.wrongs) {
    const d = document.createElement('div'); d.className = 'wr';
    d.innerHTML = '<strong></strong><small>Your answer: <span class="no"></span></small><small>Correct: <span class="ok"></span></small><small class="ex"></small>';
    setMath(d.querySelector('strong'), x.stem);
    setMath(d.querySelector('.no'), x.picked === null ? '— (time ran out)' : x.options[x.picked]);
    setMath(d.querySelector('.ok'), x.options[x.correct]); setMath(d.querySelector('.ex'), x.explanation);
    w.appendChild(d);
  }
  $('r-again').textContent = run.mode === 'ranked' && prog.gatePending ? 'Retry Rank Gate' : 'Play again';
  showScreen('result');
}

function setHud() {
  const h = rules.hearts;
  $('hearts').innerHTML = [0, 1, 2].map((i) => `<span class="hh ${i < h ? '' : 'off'}">${icon(i < h ? 'heart' : 'heartOutline', { size: 34 })}</span>`).join('');
  if (lastHearts !== null && h < lastHearts) { const hb = $('hearts'); hb.classList.remove('hit'); void hb.offsetWidth; hb.classList.add('hit'); }
  lastHearts = h;
  const r = rules.rank;
  $('rank').textContent = rankName(r); $('rank').style.color = rankColor(r);
  $('lvl').textContent = rules.prog.level; $('stv').textContent = rules.streak; $('score').textContent = Math.round(score);
  const t = track(), full = rules.inGate || run.mode !== 'ranked';
  $('barfill').style.transform = `scaleX(${full ? 1 : Math.min(1, store.prog.meter / levelTarget(t, store.prog.level))})`;
  $('barfill').style.background = rules.inGate ? 'linear-gradient(90deg,#ffc83d,#ff3fb4)' : run.mode !== 'ranked' ? '#2a2f66' : '';
  S.theme = themeForRank(r);
}
let lastHearts = null, toastTimer = 0;
function toast(txt, col, ms = 900) { const t = $('toast'); t.innerHTML = txt; t.style.color = col; t.style.opacity = 1; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.style.opacity = 0; }, ms); }

function showPause() { if (phase !== 'ask' && phase !== 'result') return; prevPhase = phase; phase = 'pause'; loop.pause(); showScreen('pause'); }
let prevPhase = 'ask';
function resume() { showScreen(null); phase = prevPhase; loop.resume(); }

// ---------- input ----------
const input = new Input(canvas, (it) => {
  sfx.unlock();
  if (it.type === 'pause') { if (phase === 'pause') resume(); else showPause(); return; }
  if (phase !== 'ask') return;
  if (it.type === 'lane') choose(it.index);
  else if (it.type === 'left') steer(-1);
  else if (it.type === 'right') steer(1);
  else if (it.type === 'confirm') lock(car.lane);
  else if (it.type === 'forward') { car.go = true; sfx.play('tap'); }
  else if (it.type === 'power') usePower(it.name);
}, { halves: true, swipe: true, vertical: true, width: () => R.w });
// PC: hold ArrowUp / W to drive the car up the road toward the gates, ArrowDown to come back. (Touch: left/right as before; swipe up drives to the gate.)
addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { held.up = true; if (phase === 'ask') e.preventDefault(); }
  else if (e.key === 'ArrowDown') { held.down = true; if (phase === 'ask') e.preventDefault(); }
});
addEventListener('keyup', (e) => {
  if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') held.up = false;
  else if (e.key === 'ArrowDown') held.down = false;
});
addEventListener('blur', () => { held.up = held.down = false; });
function steer(d) { car.lane = Math.max(0, Math.min(3, car.lane + d)); car.x.target = car.lane; sfx.play('tap'); input.vibrate(8); }

// ---------- loop ----------
const G = { k: GATE_K0, hidden: [], result: null, pass: 0 };
function updateSmoke(dt) {
  smokeT -= dt;
  if (car.damage > 0 && smokeT <= 0 && S.car.sx && (phase === 'ask' || phase === 'result')) {
    const sc = S.car.scale || 1;
    smokeT = car.damage >= 3 ? 0.06 : car.damage === 2 ? 0.14 : 0.32;
    smoke.push({ x: S.car.sx + (Math.random() - 0.5) * 14 * sc, y: S.car.sy - 30 * sc, r: 3 + Math.random() * 3, a: 0.5, vx: (Math.random() - 0.5) * 16, vy: -26 - Math.random() * 22, fire: car.damage >= 3 && Math.random() < 0.25 });
  }
  for (const p of smoke) { p.x += p.vx * dt; p.y += p.vy * dt; p.r += 13 * dt; p.a -= (p.fire ? 1.6 : 0.65) * dt; }
  for (let i = smoke.length - 1; i >= 0; i--) if (smoke[i].a <= 0) smoke.splice(i, 1);
  if (smoke.length > 70) smoke.splice(0, smoke.length - 70);
}
function update(dt, realDt) {
  scroll += (baseSpeed(S.theme ? curRankLive() : 0) + boost * 2.2) * dt;
  boost = Math.max(0, boost - realDt * 0.9);
  car.x.step(dt); car.crashT += realDt;          // the crash jolt runs on real time (not slow-mo) so the car is straight again within ~0.6 s
  parts.step(dt); fx.update(realDt); updateSmoke(dt);
  S.t = fx.t; S.scroll = scroll; S.boost = boost;
  lightningT -= realDt; if (lightningT < 0) { lightning = 1; lightningT = 2 + Math.random() * 5; } lightning = Math.max(0, lightning - realDt * 3); S.flash = lightning;
  if (phase === 'ask' && rules) {
    // The gates drift toward the car slowly; the player may also drive up to them (PC: hold Up or W; touch: swipe up).
    G.k = GATE_K0 + (CAR_K - GATE_K0) * (1 - rules.thinkFraction); G.pass = 0; G.result = null;
    const drive = (held.up || car.go ? 1 : 0) - (held.down ? 1 : 0);
    if (drive) car.z = clampN(car.z - drive * (car.go ? 0.75 : 0.36) * realDt, CAR_MIN_K, CAR_MAX_K);
    if (G.k >= car.z - 0.016 || rules.timeLeftMs - realDt * 1000 <= 0) lock(car.lane);       // reached the gate (or time ran out): the lane you are in is locked
    else {
      rules.tick(realDt * 1000);
      if (rules.timeLeftMs < 4000 && !rules.frozen && Math.floor(rules.timeLeftMs / 1000) !== Math.floor((rules.timeLeftMs + realDt * 1000) / 1000)) sfx.play('tick');
    }
  } else if (phase === 'result') {
    phaseT += realDt;
    const RD = 0.28;                                                     // beat for the gate to reach the car after a tap/lock
    if (!contacted && phaseT >= RD) { contacted = true; contactFx(); }
    G.k = phaseT < RD ? gateK0 + (lockZ - gateK0) * (phaseT / RD) : lockZ + (1.2 - lockZ) * Math.pow(Math.min(1, (phaseT - RD) / 0.95), 2);
    G.pass = Math.max(0, Math.min(1, (phaseT - RD) / 0.7));
    car.z += (CAR_K - car.z) * Math.min(1, 1.6 * realDt);                // settle back to the normal row between questions
    if (phaseT > (lastResult && lastResult.gameOver ? 1.5 : 1.15)) {
      if (lastResult.gameOver || (run.mode === 'placement' && run.asked >= PLACEMENT_QUESTIONS)) endRun();
      else if (run.pendingRankUp !== null) { const r = run.pendingRankUp; run.pendingRankUp = null; showRankUp(r); }
      else nextQuestion();
    }
  }
  loop.timeScale = (phase === 'ask' && rules ? rules.timeScale : 1) * fx.slow;
  // Engine hum: only while driving (a question is up or the result is playing); it dies on a crash and idles when the world is slowed.
  if ((phase === 'ask' || phase === 'result') && rules) {
    const crashed = phase === 'result' && lastResult && !lastResult.correct;
    const spd = Math.min(1, (baseSpeed(S.theme ? curRankLive() : 0) / 3) * 0.55 + boost * 0.35 + (held.up || car.go ? 0.25 : 0) + (phase === 'ask' ? 0.15 : 0));
    sfx.engine(crashed ? (phaseT < 0.4 ? 0.2 : 0) : Math.max(0.12, spd * (rules.timeScale < 1 && phase === 'ask' ? 0.8 : 1)));
  }
}
const curRankLive = () => (rules && (phase === 'ask' || phase === 'result') ? rules.rank : curRank());

function render(alpha, realDt) {
  if (realDt) perf.frame(realDt * 1000);
  const cp = crashPose(car.crashT, car.crashDir);
  S.car.x = car.x.x; S.car.lane = car.lane; S.car.z = car.z; S.car.damage = car.damage; S.car.bx = cp.bx; S.car.by = 0; S.car.rot = cp.rot; S.car.sq = cp.sq;
  const cw = ctlWanted(); if (cw !== ctlOn) { ctlOn = cw; $('ctl').hidden = !cw; }
  S.smoke = smoke;
  if (rules && phase !== 'menu' && phase !== 'over' && (rules.q || phase === 'result')) {
    G.hidden = rules.hidden;
    S.gates = G;
    S.think = phase === 'ask' ? { frac: rules.thinkFraction, leftMs: rules.timeLeftMs, frozen: rules.frozen } : null;
  } else { S.gates = null; S.think = null; }
  R.begin(fx); drawRacerScene(R, S); R.end(fx);
  if (++frameN % 20 === 0 && !$('fps').hidden) $('fps').textContent = `${perf.fps.toFixed(0)} fps · ${perf.preset.name}`;
}
let frameN = 0;

// ---------- dashboard menu (three lines): the student can leave for any dashboard tab ----------
const NAV_LINKS = [['Dashboard', 'dashboard.html', 'home'], ['Chapters', 'games.html', 'list'], ['Animations', 'animations.html', 'play'], ['Boss Battle', 'boss-battle.html', 'shield'],
  ['Badges', 'badges.html', 'medal'], ['Revision', 'revision.html', 'target'], ['Ranks', 'leaderboard.html', 'trophy'], ['Advanced Games', 'advanced-games.html', 'bolt'],
  ['Advanced Ranks', 'advanced-ranks.html', 'star'], ['Support & Rechecking', 'rechecking.html', 'flag'], ['My Progress', 'progress.html', 'gauge'], ['Guide', 'guide.html', 'check'],
  ['Fee', 'fee.html', 'coin'], ['Profile', 'profile.html', 'user'], ['Upgrade Plan', 'upgrade.html', 'up']];
const leaveOk = () => phase !== 'pause' || !run || confirm('Leave now? You can continue this run when you come back.');   // only a paused run can be abandoned from the menu
function buildNav() {
  const box = $('nav-list'); box.innerHTML = '';
  const sec = (t) => { const h = document.createElement('div'); h.className = 'navsec'; h.textContent = t; box.appendChild(h); };
  sec('Advanced games');
  for (const [label, href, ic, here] of [['Neon Racer', 'racer.html', 'car', true], ['Auto Defense', '../defense/defense.html', 'shield', false]]) {
    const a = document.createElement('a'); a.href = href; a.className = 'navitem' + (here ? ' here' : '');
    a.innerHTML = `${icon(ic, { size: 20 })}<span></span>${here ? '<em>playing</em>' : ''}`; a.children[1].textContent = label;
    a.onclick = (e) => { if (here) { e.preventDefault(); closeNav(); } else if (!leaveOk()) e.preventDefault(); };
    box.appendChild(a);
  }
  for (const [label, ic, fn] of [['Settings', 'sliders', () => openSettings()], ['Garage', 'car', () => openGarage()], ['How to play', 'help', () => showCoach(null)]]) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'navitem'; b.innerHTML = `${icon(ic, { size: 20 })}<span></span>`; b.lastChild.textContent = label;
    b.onclick = () => { closeNav(); fn(); }; box.appendChild(b);
  }
  sec('Dashboard');
  for (const [label, href, ic] of NAV_LINKS) {
    const a = document.createElement('a'); a.href = '../../' + href; a.className = 'navitem';
    a.innerHTML = `${icon(ic, { size: 20 })}<span></span>`; a.lastChild.textContent = label;
    a.onclick = (e) => { if (!leaveOk()) e.preventDefault(); };
    box.appendChild(a);
  }
}
function openSettings() { backTo = (curScreen === 'pause' || curScreen === 'result') ? curScreen : 'home'; renderSettings(); showScreen('settings'); }
function openGarage() { backTo = (curScreen === 'pause' || curScreen === 'result') ? curScreen : 'home'; renderGarage(); showScreen('garage'); }
const backFromSub = () => { const t = backTo || 'home'; backTo = 'home'; showScreen(t); if (t === 'home') renderHome(); };
// "How to play" card: shown once before the first run on a device, and any time from Settings / the menu
function renderCoach() {
  $('co-l').innerHTML = icon('left', { size: 18 }); $('co-r').innerHTML = icon('right', { size: 18 }); $('co-go').innerHTML = icon('go', { size: 18 });
  const on = touchButtonsOn(prefs), b = $('co-btns'); b.textContent = on ? 'On' : 'Off'; b.className = on ? 'on' : '';
}
function showCoach(next) { coachNext = next || null; backTo = (curScreen === 'coach' ? 'home' : curScreen); renderCoach(); showScreen('coach'); }
function openNav() { $('nav-drawer').classList.add('open'); }
function closeNav() { $('nav-drawer').classList.remove('open'); }
$('nav-btn').onclick = openNav; $('nav-close').onclick = closeNav; $('nav-shade').onclick = closeNav;
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeNav(); });
buildNav();
document.querySelectorAll('[data-i]').forEach((el) => { el.innerHTML = icon(el.dataset.i, { size: +el.dataset.s || 18 }); });
const flipEnv = () => { sfx.unlock(); setEnv(env === 'day' ? 'night' : 'day'); };
$('env-quick').onclick = flipEnv; $('env-hud').onclick = flipEnv;
document.addEventListener('keydown', (e) => { if ((e.key === 'n' || e.key === 'N') && !e.ctrlKey && !e.metaKey && !e.altKey) flipEnv(); });
setEnv(env, false);

// ---------- wiring ----------
$('b-ranked').onclick = () => startRun('ranked');
$('b-practice').onclick = () => startRun('practice');
$('b-placement').onclick = () => startRun('placement');
$('b-settings').onclick = () => openSettings();
$('set-back').onclick = backFromSub;
$('b-garage').onclick = () => openGarage();
$('g-back').onclick = backFromSub;
$('b-how').onclick = () => showCoach(null); $('set-how').onclick = () => showCoach(null);
$('p-settings').onclick = () => openSettings();
$('p-switch').onclick = () => { if (leaveOk()) location.href = '../defense/defense.html'; };
$('b-switch').onclick = (e) => { if (!leaveOk()) e.preventDefault(); }; $('r-switch').onclick = (e) => { if (!leaveOk()) e.preventDefault(); };
$('co-go-btn').onclick = () => { prefs.coach.racer = true; savePrefs(prefs); if (coachNext) { const n = coachNext; coachNext = null; n(); } else backFromSub(); };
$('co-btns').onclick = () => { prefs.touchButtons = !touchButtonsOn(prefs); savePrefs(prefs); renderCoach(); };
// on-screen steering buttons (shown during a question when enabled; Settings > On-screen buttons)
const press = (id, fn) => { $(id).addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); sfx.unlock(); if (phase === 'ask') fn(); }); };
press('ctl-l', () => steer(-1)); press('ctl-r', () => steer(1)); press('ctl-go', () => { car.go = true; sfx.play('tap'); input.vibrate(8); });
$('ctl-l').innerHTML = icon('left', { size: 30 }); $('ctl-r').innerHTML = icon('right', { size: 30 }); $('ctl-go').innerHTML = `${icon('go', { size: 26 })}<span>GO</span>`;
$('b-switch').innerHTML = `${icon('swap', { size: 18 })}<span>Switch to Auto Defense</span>`; $('r-switch').innerHTML = `${icon('swap', { size: 18 })}<span>Switch to Auto Defense</span>`; $('p-switch').innerHTML = `${icon('swap', { size: 18 })}<span>Switch to Auto Defense</span>`;
$('b-how').innerHTML = `${icon('help', { size: 18 })}<span>How to play</span>`; $('set-how').innerHTML = `${icon('help', { size: 20 })}<span>How to play</span>`;
$('pause-btn').onclick = () => showPause();
$('p-resume').onclick = resume;
$('p-quit').onclick = () => { showScreen(null); loop.resume(); phase = prevPhase; endRun(); };
$('ru-go').onclick = () => { showScreen(null); phase = 'result'; phaseT = 99; };
$('r-again').onclick = () => startRun(run.mode === 'placement' ? 'ranked' : run.mode);
$('r-home').onclick = () => { phase = 'menu'; renderHome(); showScreen('home'); };
$('dev-rank').oninput = (e) => { const r = +e.target.value, t = track(); const p = store.prog; p.level = rankFloor(t, r); p.maxLevel = Math.max(p.maxLevel, p.level); p.meter = 0; p.gatePending = false; p.gateActive = false; $('dev-rank-name').textContent = rankName(r); store.save(); };
$('dev-gate').onclick = () => { const t = track(), p = store.prog, r = Math.min(rankIdx(p), rankCount(t) - 2); p.level = rankLast(t, r); p.maxLevel = Math.max(p.maxLevel, p.level); p.meter = levelTarget(t, p.level) - 1; p.gatePending = false; p.gateActive = false; store.save(); toast('Next correct answer starts the gate', '#ffc83d'); };
$('dev-reset').onclick = () => { store.reset(); applySettings(); renderSettings(); toast('Progress reset', '#ff9d3d'); };
if (qs.get('debug') === '1') $('fps').hidden = false;
addEventListener('resize', fit); addEventListener('orientationchange', fit);
document.addEventListener('visibilitychange', () => store.save());
function fit() { R.resize(innerWidth, innerHeight); }

// ---------- server mode ----------
function showMsg(title, text, label, onClick) {
  $('m-title').textContent = title; $('m-text').textContent = text || '';
  const b = $('m-btn'); b.style.display = label ? '' : 'none'; b.textContent = label || ''; b.onclick = onClick || null;
  showScreen('msg');
}
const LOGIN_URL = '../../login.html';
function failMsg(e) {
  if (e && (e.auth || e.noToken)) showMsg('Please log in', 'Open the game from your W.H. Academy dashboard, or log in first.', 'Go to login', () => { location.href = LOGIN_URL; });
  else if (e && e.network) toast(e.message, '#ff4d6d', 3500);
  else toast((e && e.message) || 'Something went wrong.', '#ff4d6d', 3500);
}
function hydrate(p) {
  store.setClass(p.classLevel);
  const g = p.games.racer;
  store.setProg(clone(g.state));
  const pf = store.profile;
  pf.coins = p.coins || 0; pf.placementDone = !!g.placementDone;
  pf.stats = { runs: g.runs, answers: g.totalAnswers, correct: g.totalCorrect, bestStreak: g.bestStreak, bestScore: g.bestScore };
  pf.settings = sanitizeSettings(p.settings); pf.garage = { ...pf.garage, ...p.garage };
  nick = p.nickname || '';
  hydrated = false; applySettings(); hydrated = true;
}
function scheduleSync() {
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => { server.saveSettings(store.profile.settings, store.profile.garage).catch(() => { /* retried on the next change */ }); }, 1200);
}
async function bootServer() {
  showMsg('Loading…', '', null);
  try {
    const p = await server.profile();
    if (!p.eligible) {
      showMsg(p.reason === 'class' ? 'Not available for your class' : 'Advanced Games are part of the Max plan',
        p.reason === 'class' ? 'Advanced Games are for Class 6 to 12.' : 'Ask W.H. Academy about upgrading to the Max plan to unlock Neon Racer and Auto Defense.', 'Back to dashboard', () => { location.href = '../../dashboard.html'; });
      return;
    }
    hydrate(p); renderHome(); showScreen('home');
    await restoreRun();
  } catch (e) {
    if (e.network) showMsg('Could not connect', e.message, 'Try again', () => bootServer());
    else failMsg(e);
  }
}

// ---------- boot ----------
fit(); applySettings(); applyQuality({ preset: perf.preset }); renderHome();
loop = new GameLoop({ update, render });
loop.autoPause(() => { if (phase === 'ask' || phase === 'result') showPause(); });
loop.start();
showScreen('home');
if (server) bootServer(); else restoreRun();

window.__racer = {
  get state() { return { phase, hearts: rules && rules.hearts, over: rules && rules.over, level: store.prog.level, meter: store.prog.meter, streak: rules ? rules.streak : 0, score, fps: perf.fps, quality: perf.preset.name, timeScale: loop.timeScale, qcorrect: q && q.correct, question: q ? { id: q.id, stem: q.stem, subject: q.subject, chapter: q.chapter, options: q.options } : null, inGate: rules && rules.inGate, cls: store.profile.cls, track: store.profile.track, rank: rankIdx(store.prog), asked: run && run.asked, hits: run && run.hits, env, carZ: car.z, damage: car.damage, gateK: G.k, mode: server ? 'server' : 'local', nick, coins: store.profile.coins }; },
  store, loop, perf, choose, startRun, setEnv, sfx, rules: () => rules, run: () => run, prefs, S, car, applyPrefs, crashPose,
};
