'use strict';
/* ===== Audio: musik latar, efek suara, narator ===== */
function getCtx() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = audioCtx || new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  } catch (e) { return null; }
}
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

/* ---- Efek suara tambahan ---- */
let noiseBuf = null;
function noiseBurst(delay, dur, freq, vol) {
  if (!state.sound) return;
  const c = getCtx();
  if (!c) return;
  try {
    if (!noiseBuf) {
      noiseBuf = c.createBuffer(1, c.sampleRate * 0.5, c.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const src = c.createBufferSource();
    const f = c.createBiquadFilter();
    const g = c.createGain();
    const t = c.currentTime + delay;
    src.buffer = noiseBuf;
    f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.8;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(c.destination);
    src.start(t); src.stop(t + dur + 0.02);
  } catch (e) { /* abaikan */ }
}
Object.assign(sfx, {
  star(i) { tone(660 + i * 220, 0.25, 'sine', 0, 0.16); tone(990 + i * 330, 0.3, 'triangle', 0.08, 0.1); },
  flip() { tone(400, 0.05, 'square', 0, 0.05); tone(620, 0.07, 'square', 0.04, 0.05); },
  swap() { tone(300, 0.08, 'triangle', 0, 0.12); tone(450, 0.1, 'triangle', 0.06, 0.12); },
  slide() { noiseBurst(0, 0.12, 900, 0.18); },
  pop() { tone(880, 0.06, 'sine', 0, 0.14); },
  page() { noiseBurst(0, 0.15, 2500, 0.12); },
  tick() { tone(1400, 0.03, 'square', 0, 0.04); },
  clap() { for (let i = 0; i < 9; i++) noiseBurst(i * 0.11 + Math.random() * 0.05, 0.08, 1800 + Math.random() * 1200, 0.22); },
  meow() {
    if (!state.sound) return;
    const c = getCtx();
    if (!c) return;
    try {
      const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime;
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(520, t);
      o.frequency.linearRampToValueAtTime(880, t + 0.12);
      o.frequency.linearRampToValueAtTime(560, t + 0.4);
      f.type = 'lowpass'; f.frequency.value = 1800;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.14, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      o.connect(f); f.connect(g); g.connect(c.destination);
      o.start(t); o.stop(t + 0.5);
    } catch (e) { /* abaikan */ }
  },
  fanfare() {
    [523, 523, 523, 659, 784, 1047].forEach((f, i) => tone(f, i === 5 ? 0.5 : 0.14, 'triangle', i * 0.13, 0.14));
    tone(262, 0.8, 'sine', 0, 0.1);
  },
  sticker() { [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.18, 'sine', i * 0.09, 0.14)); }
});

/* ---- Musik latar (pola dimainkan oleh WebAudio) ---- */
const TRACKS = {
  happy: {
    bpm: 124, wave: 'triangle', vol: 0.07, drums: true,
    mel: [72, 76, 79, 76, 72, 76, 79, 0, 74, 77, 81, 77, 74, 77, 81, 0, 76, 79, 83, 79, 76, 79, 83, 0, 79, 76, 74, 72, 74, 76, 72, 0],
    bass: [48, 0, 55, 0, 48, 0, 55, 0, 53, 0, 60, 0, 53, 0, 60, 0, 55, 0, 62, 0, 55, 0, 62, 0, 48, 0, 55, 0, 48, 0, 55, 0]
  },
  calm: {
    bpm: 92, wave: 'sine', vol: 0.06, drums: false, ticktock: true,
    mel: [72, 0, 76, 0, 79, 0, 76, 0, 71, 0, 74, 0, 79, 0, 74, 0, 69, 0, 72, 0, 76, 0, 72, 0, 67, 0, 71, 0, 74, 0, 0, 0],
    bass: [48, 0, 0, 0, 55, 0, 0, 0, 47, 0, 0, 0, 55, 0, 0, 0, 45, 0, 0, 0, 52, 0, 0, 0, 43, 0, 0, 0, 50, 0, 0, 0]
  },
  story: {
    bpm: 72, wave: 'sine', vol: 0.06, drums: false,
    mel: [67, 0, 72, 0, 76, 0, 72, 0, 69, 0, 74, 0, 77, 0, 74, 0, 71, 0, 74, 0, 79, 0, 74, 0, 72, 0, 0, 0, 0, 0, 0, 0],
    bass: [48, 0, 0, 0, 0, 0, 0, 0, 53, 0, 0, 0, 0, 0, 0, 0, 55, 0, 0, 0, 0, 0, 0, 0, 48, 0, 0, 0, 0, 0, 0, 0]
  }
};
const SCREEN_TRACK = {
  home: 'happy', hub: 'happy', map: 'happy', play: 'happy', game: 'happy', stickers: 'happy', result: 'happy',
  stories: 'story', story: 'story', puzzles: 'happy', puzzle: 'calm', house: 'calm', quiz: 'calm'
};
const M = { iv: null, track: null, step: 0, next: 0, gain: null, duck: false };

function musicNote(freq, t, dur, type, vol) {
  const c = audioCtx;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(M.gain);
  o.start(t); o.stop(t + dur + 0.03);
}
function musicStep(tr, step, t, spb) {
  const m = tr.mel[step % tr.mel.length], b = tr.bass[step % tr.bass.length];
  if (m) musicNote(mtof(m), t, spb * 1.7, tr.wave, tr.vol);
  if (b) musicNote(mtof(b - 12), t, spb * 3, 'sine', tr.vol * 1.4);
  if (tr.drums) {
    if (step % 4 === 0) musicNote(70, t, 0.12, 'sine', 0.12);
    if (step % 2 === 1) musicNote(3200, t, 0.03, 'square', 0.012);
  }
  if (tr.ticktock && step % 4 === 0) musicNote(step % 8 === 0 ? 1500 : 1100, t, 0.04, 'square', 0.025);
}
function musicTick() {
  const c = audioCtx, tr = TRACKS[M.track];
  if (!c || !tr || !state.music) return;
  const spb = 60 / tr.bpm / 2;
  if (M.next < c.currentTime) M.next = c.currentTime + 0.05;
  while (M.next < c.currentTime + 0.3) {
    musicStep(tr, M.step, M.next, spb);
    M.next += spb;
    M.step = (M.step + 1) % 64;
  }
}
function startMusic(track) {
  if (!state.music) return;
  const c = getCtx();
  if (!c) return;
  if (!M.gain) {
    M.gain = c.createGain();
    M.gain.gain.value = 0.9;
    M.gain.connect(c.destination);
  }
  if (track && track !== M.track) { M.track = track; M.step = 0; M.next = c.currentTime + 0.05; }
  if (!M.track) M.track = 'happy';
  if (!M.iv) M.iv = setInterval(musicTick, 80);
}
function stopMusic() {
  if (M.iv) { clearInterval(M.iv); M.iv = null; }
}
function onScreenChange(name) {
  const tr = SCREEN_TRACK[name] || 'happy';
  if (state.music && audioCtx) startMusic(tr); else M.track = tr;
}
function duckMusic(on) {
  if (M.gain && audioCtx) M.gain.gain.setTargetAtTime(on ? 0.3 : 0.9, audioCtx.currentTime, 0.1);
}
/* browser baru boleh bunyi setelah pengguna menyentuh layar */
function unlockAudio() {
  if (state.music) startMusic(SCREEN_TRACK[currentScreen] || 'happy'); else getCtx();
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { stopMusic(); stopSpeech(); } else if (state.music && audioCtx) startMusic();
});

/* ---- Narator (suara bawaan browser) ---- */
function stopSpeech() {
  try { if (window.AndroidTTS) window.AndroidTTS.stop(); } catch (e) { /* abaikan */ }
  try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) { /* abaikan */ }
  duckMusic(false);
}
function speak(text) {
  if (!state.voice || !text) return;
  /* di aplikasi Android: pakai TextToSpeech bawaan HP */
  if (window.AndroidTTS) {
    try {
      const clean = String(text).replace(/<[^>]*>/g, ' ').replace(/…/g, ' ... ');
      window.AndroidTTS.speak(clean);
      duckMusic(true);
      setTimeout(() => duckMusic(false), Math.min(12000, 700 + clean.length * 75));
    } catch (e) { /* abaikan */ }
    return;
  }
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]*>/g, ' ').replace(/…/g, ' ... '));
    u.lang = 'id-ID'; u.rate = 0.92; u.pitch = 1.2;
    u.onstart = () => duckMusic(true);
    u.onend = () => duckMusic(false);
    u.onerror = () => duckMusic(false);
    window.speechSynthesis.speak(u);
  } catch (e) { /* abaikan */ }
}
