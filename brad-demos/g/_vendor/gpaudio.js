// gpaudio: shared soft-palette synth sfx for every gp2d game. Cherie's arcade audio law (Dec 8, 2026): one
// relaxing sound family everywhere — soft sine/triangle pops, wooden taps, glass chimes, all notes drawn from
// the C-major / A-minor pentatonic scale (C D E G A), low volume, no harsh transients, no voices, no per-game
// music (the hub page owns one continuous ambient bed). Each game gets a tonal centre from the same scale,
// hashed from its folder id, so games sound like siblings, never strangers. Every call is logged to
// window.__events as {t,type,pitch}; `gamepress drive` rebuilds the audio offline from that log.
import { castSfx } from './gpcast.js';
export const events = (window.__events = window.__events || []);

// ------------------------------------------------------------ shared mute (one pref for the whole origin:
// the hub writes it, every game reads it; the hub also posts {gp:'mute'} for live toggles)
const MUTE_KEY = 'gp-muted';
let muted = false;
try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch {}
export const isMuted = () => muted;
export const setMuted = m => { muted = !!m; try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch {} };
try { addEventListener('message', e => { if (e.data && e.data.gp === 'mute') setMuted(!!e.data.muted); }); } catch {}

// ------------------------------------------------------------ per-game root note (pentatonic family)
// The game folder id (…/g/<id>/index.html) hashes to one of the five scale degrees; melodic presets are
// transposed by that ratio so each game sits on its own note of the same scale. Bass/texture layers stay put.
const PENTA = [0, 2, 4, 7, 9]; // semitone offsets of C D E G A above C
const gameId = (() => { try { const s = location.pathname.split('/').filter(Boolean); const last = s[s.length - 1]; return (last && !/\.html?$/i.test(last)) ? last : (s[s.length - 2] || ''); } catch { return ''; } })();
let _hash = 0; for (const ch of gameId) _hash = (_hash * 31 + ch.charCodeAt(0)) >>> 0;
let rootRatio = 2 ** (PENTA[_hash % 5] / 12);
export const setSfxRoot = deg => { rootRatio = 2 ** (PENTA[((deg % 5) + 5) % 5] / 12); };
export const sfxRoot = () => rootRatio;
// Snap an arbitrary frequency to the nearest pentatonic note (keeps playTone/startBgm in the family too).
const snapPenta = f => { if (!(f > 0)) return f; const st = 12 * Math.log2(f / 261.63); const oct = Math.floor(st / 12); const deg = st - oct * 12; let best = PENTA[0], bd = 1e9; for (const p of [...PENTA, 12]) { const d = Math.abs(deg - p); if (d < bd) { bd = d; best = p; } } return 261.63 * 2 ** ((oct * 12 + best) / 12); };

/** layer = [wave, f0, f1, dur, vol, delay]; wave 'noise' = filtered noise burst.
 *  All presets re-voiced soft: sine/triangle only (noise kept only as a whisper of texture, lowpassed and
 *  quiet), frequencies on the pentatonic scale, gentle attack so nothing clicks or bites. */
const L = {
  jump: [['sine', 392, 659, .13, .16], ['triangle', 784, 1047, .09, .07]],
  coin: [['sine', 1319, 1319, .07, .15], ['sine', 1760, 1760, .2, .15, .06], ['triangle', 2093, 2093, .1, .05, .06]],
  hit: [['sine', 220, 110, .1, .2], ['triangle', 330, 165, .08, .09]],
  boom: [['sine', 98, 49, .38, .26], ['sine', 147, 73, .3, .13], ['noise', 420, 110, .26, .05]],
  shoot: [['triangle', 880, 587, .07, .09], ['sine', 1319, 880, .05, .05]],
  laser: [['sine', 1568, 784, .12, .09], ['sine', 2093, 1047, .08, .045]],
  pop: [['sine', 523, 784, .055, .17], ['triangle', 1047, 1568, .045, .07]],
  ding: [['sine', 1319, 1319, .32, .13], ['sine', 1568, 1568, .22, .05]],
  click: [['triangle', 1047, 1047, .028, .13], ['sine', 587, 587, .04, .07], ['noise', 2000, 2000, .014, .035]],
  merge: [['sine', 523, 784, .15, .15], ['triangle', 1047, 1047, .13, .09, .05], ['sine', 1319, 1319, .18, .07, .1]],
  powerup: [['sine', 523, 523, .09, .13], ['sine', 659, 659, .09, .13, .06], ['sine', 784, 784, .09, .13, .12], ['sine', 1047, 1047, .26, .14, .18]],
  thud: [['sine', 131, 65, .17, .28], ['noise', 320, 95, .09, .045]],
  step: [['triangle', 262, 196, .045, .06], ['noise', 520, 520, .03, .025]],
  whoosh: [['noise', 480, 1560, .24, .07], ['triangle', 262, 131, .19, .04]],
  meow: [['sine', 880, 587, .26, .07], ['sine', 1175, 784, .2, .04, .02]],
  bark: [['triangle', 294, 196, .09, .11], ['noise', 900, 300, .06, .04]],
  groan: [['sine', 147, 98, .42, .11], ['sine', 110, 73, .42, .09]],
  win: [['triangle', 523, 523, .16, .15], ['triangle', 659, 659, .16, .15, .11], ['triangle', 784, 784, .16, .15, .22], ['triangle', 1047, 1047, .34, .16, .33], ['sine', 1568, 1568, .4, .05, .33]],
  lose: [['sine', 440, 440, .22, .13], ['sine', 330, 330, .22, .13, .18], ['sine', 262, 262, .44, .13, .36]],
  tick: [['sine', 1568, 1568, .022, .055]],
  squelch: [['noise', 820, 210, .13, .07], ['sine', 330, 110, .11, .09]],
  clack: [['triangle', 1319, 1319, .022, .15], ['noise', 2300, 2300, .014, .045]],
  bubble: [['sine', 440, 880, .075, .13], ['sine', 1760, 1760, .035, .045, .04]],
  chime: [['sine', 1047, 1047, .38, .11], ['sine', 1319, 1319, .32, .08, .04], ['sine', 1568, 1568, .46, .08, .08]],
  glassCrack: [['noise', 2500, 1200, .08, .05], ['sine', 1568, 1175, .055, .05]],
  nearMiss: [['sine', 196, 147, .16, .13], ['noise', 520, 210, .13, .035]],
  fever: [['sine', 523, 523, .08, .11], ['sine', 587, 587, .08, .11, .06], ['sine', 659, 659, .08, .11, .12], ['sine', 784, 784, .2, .12, .18], ['triangle', 1568, 1568, .22, .05, .18]],
  zoom: [['noise', 420, 2300, .3, .06], ['sine', 262, 523, .26, .05]],
  snap: [['triangle', 1568, 1568, .02, .13], ['sine', 784, 659, .05, .09], ['noise', 1800, 1800, .018, .035]],
};
// Melodic presets are transposed to the game's root note; percussive/bass ones stay anchored.
const MELODIC = new Set(['jump', 'coin', 'pop', 'ding', 'merge', 'powerup', 'win', 'lose', 'chime', 'bubble', 'fever', 'meow', 'snap']);
const SFX_VOL = 0.6; // global softness: every layer plays at 60% of its authored level
let ac, master;
function ctx() {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  if (!master) { master = ac.createGain(); master.gain.value = .9; master.connect(ac.destination); }
  return ac;
}
let nbuf;
export function sfx(type, { pitch = 1, vol = 1 } = {}) {
  castSfx(type);
  events.push({ t: +(performance.now() / 1000).toFixed(2), type, pitch: +pitch.toFixed(3) });
  if (muted) return;
  try {
    ctx();
    if (!nbuf) { nbuf = ac.createBuffer(1, ac.sampleRate * .5, ac.sampleRate); const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const t0 = ac.currentTime, root = MELODIC.has(type) ? rootRatio : 1;
    for (const [w, f0, f1, dur, v, delay = 0] of L[type] || L.pop) {
      const g = ac.createGain(); g.connect(master); const t = t0 + delay, peak = Math.max(.0002, v * vol * SFX_VOL);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + .008); g.gain.exponentialRampToValueAtTime(.001, t + dur + .02);
      if (w === 'noise') { const s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = nbuf; f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(f0 * pitch, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, f1 * pitch), t + dur); s.connect(f); f.connect(g); s.start(t); s.stop(t + dur + .05); }
      else { const o = ac.createOscillator(); o.type = w; o.frequency.setValueAtTime(f0 * pitch * root, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1 * pitch * root), t + dur); o.connect(g); o.start(t); o.stop(t + dur + .05); }
    }
  } catch {}
}
export const comboPitch = n => 2 ** (Math.min(Math.max(n, 0), 12) / 12);

export function resumeAudio() {
  try {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
    ctx();
    if (ac.state === 'suspended') ac.resume();
  } catch {}
}

export function playTone(freq, { type = 'sine', dur = 0.2, vol = 0.25, decay = true } = {}) {
  if (muted) return;
  try {
    resumeAudio();
    const t0 = ac.currentTime;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(snapPenta(freq), t0);
    g.gain.setValueAtTime(.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(.0002, vol * .6), t0 + .01);
    if (decay) g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    else g.gain.setValueAtTime(vol * .6, t0 + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  } catch {}
}

export function playChord(freqs, { dur = 0.6, vol = 0.2, type = 'triangle' } = {}) {
  if (!Array.isArray(freqs)) freqs = [freqs];
  freqs.forEach(f => playTone(f, { dur, vol: vol / freqs.length, type }));
}

let activeBgm = null;
export function startBgm({ bpm = 128, pattern = [261.63, 293.66, 329.63, 392.00], vol = 0.15 } = {}) {
  stopBgm();
  if (muted) return;
  resumeAudio();
  let step = 0;
  const interval = (60 / bpm) * 1000 * 0.5;
  activeBgm = setInterval(() => {
    if (muted) return;
    const freq = pattern[step % pattern.length];
    if (freq > 0) playTone(freq, { type: 'sine', dur: 0.18, vol });
    step++;
  }, interval);
}

export function stopBgm() {
  if (activeBgm) {
    clearInterval(activeBgm);
    activeBgm = null;
  }
}
