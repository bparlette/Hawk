// Cat Arcade hub audio — Cherie's arcade audio law (Dec 8, 2026): ONE continuous ambient bed owned by this
// page, plus soft matching sounds. The bed starts on the first tap and never stops or restarts across the
// grid, the hero picker, or the whole 30-game rotation — games come and go underneath it. Everything is
// synthesized WebAudio (no audio files, no voices): slow warm pads in the C-major / A-minor pentatonic
// family (C D E G A — the same scale the games' shared gpaudio kit plays), low volume, no harsh transients.
// Per-game action/score/win/lose sounds live in ../_vendor/gpaudio.js and are voiced from the same palette.
const MUTE_KEY = 'gp-muted'; // shared with gpaudio: hub writes it, game iframes read it at load
const BED_GAIN = 0.16;        // soothing bed level (spec: 0.12–0.18)
const CHORDS = [              // Am7 · C6 · Em11 · G9 — every note from {C, D, E, G, A}
  [110.00, 220.00, 261.63, 329.63],
  [130.81, 196.00, 329.63, 440.00],
  [164.81, 196.00, 293.66, 440.00],
  [98.00, 196.00, 220.00, 293.66],
];
const SPARKLE = [1046.50, 1174.66, 1318.51, 1567.98, 1760.00];
const CHORD_LEN = 7;          // seconds per chord; a new one starts every 6 s so they crossfade

export function initArcadeAudio({ onMute } = {}) {
  let ac = null, bedGain = null, kitGain = null, bedTimer = 0, nextAt = 0, chordIdx = 0, chordsPlayed = 0, started = false;
  let muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch {}

  function ensureCtx() {
    if (ac) return ac;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 760; lp.Q.value = .3;
    bedGain = ac.createGain(); bedGain.gain.value = muted ? 0 : BED_GAIN;
    lp.connect(bedGain); bedGain.connect(ac.destination); bedGain._lp = lp;
    kitGain = ac.createGain(); kitGain.gain.value = muted ? 0 : .9; kitGain.connect(ac.destination);
    return ac;
  }
  function padNote(freq, t, dur) {
    const g = ac.createGain(), peak = .13 + Math.random() * .03;
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 2.8);
    g.gain.setValueAtTime(peak, t + dur - 2.2);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur + .6);
    for (const [type, det] of [['sine', 0], ['triangle', 4]]) {
      const o = ac.createOscillator(); o.type = type; o.frequency.value = freq; o.detune.value = det;
      const og = ac.createGain(); og.gain.value = type === 'sine' ? .8 : .3;
      o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + .7);
    }
    g.connect(bedGain._lp);
  }
  function sparkleNote(t) {
    const f = SPARKLE[Math.floor(Math.random() * SPARKLE.length)];
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.02, t + .05); g.gain.exponentialRampToValueAtTime(.0001, t + 1.5);
    o.connect(g); g.connect(bedGain._lp); o.start(t); o.stop(t + 1.6);
  }
  function scheduleChord(t) {
    for (const f of CHORDS[chordIdx % CHORDS.length]) padNote(f, t, CHORD_LEN);
    if (Math.random() < .5) sparkleNote(t + 1 + Math.random() * 3.5);
    chordIdx++; chordsPlayed++;
  }
  function startBed() {
    if (started) return; started = true;
    nextAt = ac.currentTime + .1; scheduleChord(nextAt); nextAt += CHORD_LEN - 1;
    bedTimer = setInterval(() => { if (ac.state !== 'running') return; while (nextAt < ac.currentTime + 2.5) { scheduleChord(nextAt); nextAt += CHORD_LEN - 1; } }, 900);
  }
  /** First-gesture unlock (iOS-safe): create/resume the context, play a silent buffer, start the bed. */
  function unlock() {
    try {
      ensureCtx();
      const b = ac.createBuffer(1, 1, ac.sampleRate), s = ac.createBufferSource();
      s.buffer = b; s.connect(ac.destination); s.start(0);
      if (ac.state === 'suspended') ac.resume();
      startBed();
    } catch {}
  }
  function resume() { try { if (ac && ac.state === 'suspended') ac.resume(); } catch {} }
  // ---------------------------------------------------------- hub kit: same palette as the games' gpaudio
  function tone(freq, { type = 'sine', dur = .15, vol = .1, delay = 0, slide = 0 } = {}) {
    if (!ac || muted) return;
    try {
      const t = ac.currentTime + delay, g = ac.createGain(), o = ac.createOscillator();
      o.type = type; o.frequency.setValueAtTime(freq, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, vol), t + .008); g.gain.exponentialRampToValueAtTime(.001, t + dur + .02);
      o.connect(g); g.connect(kitGain); o.start(t); o.stop(t + dur + .05);
    } catch {}
  }
  const api = {
    unlock, resume,
    get muted() { return muted; },
    setMuted(m) {
      muted = !!m;
      try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch {}
      if (ac) { const t = ac.currentTime; bedGain.gain.cancelScheduledValues(t); bedGain.gain.setTargetAtTime(muted ? 0 : BED_GAIN, t, .12); kitGain.gain.setTargetAtTime(muted ? 0 : .9, t, .05); }
      try { onMute && onMute(muted); } catch {}
    },
    tap() { tone(1047, { type: 'triangle', dur: .03, vol: .1 }); tone(587, { dur: .045, vol: .06 }); },
    pick() { tone(523, { dur: .06, vol: .11, slide: 784 }); tone(1319, { dur: .05, vol: .045, delay: .03 }); },
    start() { tone(330, { dur: .13, vol: .09 }); tone(392, { dur: .16, vol: .09, delay: .09 }); },
    sparkle() { [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((f, i) => tone(f, { dur: .2, vol: .085, delay: i * .07 })); },
    state() { return { started, chords: chordsPlayed, muted, ctx: ac ? ac.state : 'none', bedGain: bedGain ? +bedGain.gain.value.toFixed(3) : 0 }; },
  };
  try { window.__arcadeAudio = api; } catch {}
  return api;
}
