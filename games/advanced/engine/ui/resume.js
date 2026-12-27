// Keeps an unfinished run in this browser so a refresh (or a closed tab) continues from the same question, with the same
// time left, hearts and power-ups. One saved run per game and per student. The server accepts a run for 3 hours after it
// started, so an older one is dropped.
import { jwtPayload } from '../net/server.js';

export const KEEP_MS = 2.8 * 60 * 60 * 1000;
const RULE_KEYS = ['hearts', 'charges', 'over', 'hidden', 'frozen', 'timeLeftMs', 'timeTotalMs', 'askedAtMs', 'score', 'correctCount', 'answered', 'skipped', 'log', 'wrongs', 'elapsedMs', 'maxStreak', 'q'];

export function studentOf(token) {
  const p = token ? jwtPayload(token) : null;
  return (p && p.sub) ? String(p.sub) : 'local';
}

export class RunSaver {
  constructor(game, sid, storage) {
    this.key = 'wha:adv:run:' + game + ':' + sid;
    try { this.storage = storage || localStorage; } catch (e) { this.storage = null; }
  }
  save(data) {
    try { this.storage.setItem(this.key, JSON.stringify(data)); } catch (e) { /* storage full or blocked: play on */ }
  }
  load(now = Date.now()) {
    try {
      const d = JSON.parse(this.storage.getItem(this.key) || 'null');
      if (d && d.run && d.rules && d.prog && now - d.startedAt < KEEP_MS) return d;
    } catch (e) { /* damaged */ }
    this.clear();
    return null;
  }
  clear() {
    try { this.storage.removeItem(this.key); } catch (e) { /* ignore */ }
  }
}

export function packRules(rules) {
  const out = { prog: rules.prog };
  for (const k of RULE_KEYS) out[k] = rules[k];
  return out;
}
/** ProgState objects are changed in place, so the game and its rules keep sharing one object. */
export function unpackRules(rules, saved) {
  Object.assign(rules.prog, saved.prog);
  for (const k of RULE_KEYS) rules[k] = saved[k];
}
