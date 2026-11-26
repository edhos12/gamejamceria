'use strict';
/* ===== Helper umum ===== */
const el = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, '0');
const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ===== Data level Pulau Jam (20 level) ===== */
const LEVELS = [
  { id: 1, name: 'Taman Tepat', sticker: 'Jam Matahari', emoji: '☀️' },
  { id: 2, name: 'Kebun Setengah', sticker: 'Jam Bunga', emoji: '🌻' },
  { id: 3, name: 'Pasar Seperempat', sticker: 'Jam Roket', emoji: '🚀' },
  { id: 4, name: 'Bukit Lima-Lima', sticker: 'Jam Gunung', emoji: '⛰️' },
  { id: 5, name: 'Hutan Menit Penuh', sticker: 'Jam Hutan', emoji: '🌲' },
  { id: 6, name: 'Kota Pagi-Malam', sticker: 'Jam Bulan', emoji: '🌙' },
  { id: 7, name: 'Menara Raja Macet', sticker: 'Jam Mahkota', emoji: '👑', boss: true },
  { id: 8, name: 'Pantai Pagi-Sore', sticker: 'Jam Kerang', emoji: '🐚' },
  { id: 9, name: 'Pelabuhan Lama', sticker: 'Jam Jangkar', emoji: '⚓' },
  { id: 10, name: 'Gua Menit', sticker: 'Jam Kelelawar', emoji: '🦇' },
  { id: 11, name: 'Danau Lewat-Kurang', sticker: 'Jam Angsa', emoji: '🦢' },
  { id: 12, name: 'Padang Maju-Mundur', sticker: 'Jam Gandum', emoji: '🌾' },
  { id: 13, name: 'Ladang Durasi', sticker: 'Jam Traktor', emoji: '🚜' },
  { id: 14, name: 'Pulau Jam Pasir', sticker: 'Jam Pasir', emoji: '⏳' },
  { id: 15, name: 'Stasiun Jadwal', sticker: 'Jam Kereta', emoji: '🚂' },
  { id: 16, name: 'Bandara 24 Jam', sticker: 'Jam Pesawat', emoji: '✈️' },
  { id: 17, name: 'Laut Kalender', sticker: 'Jam Paus', emoji: '🐳' },
  { id: 18, name: 'Gurun Cepat', sticker: 'Jam Kaktus', emoji: '🌵' },
  { id: 19, name: 'Kastil Detik', sticker: 'Jam Kastil', emoji: '🏰' },
  { id: 20, name: 'Istana Waktu', sticker: 'Jam Juara', emoji: '🏆', boss: true }
];

const MISSIONS = [
  { id: 'ans', key: 'ans', target: 5, text: 'Benarkan 5 jawaban' },
  { id: 'lvl', key: 'lvl', target: 1, text: 'Selesaikan 1 level' },
  { id: 'game', key: 'game', target: 1, text: 'Main 1 game di Taman Bermain' }
];

const ACCESSORIES = [
  { id: 'none', name: 'Polos', emoji: '🐱', price: 0 },
  { id: 'party', name: 'Topi Pesta', emoji: '🎉', price: 20 },
  { id: 'glasses', name: 'Kacamata', emoji: '🕶️', price: 30 },
  { id: 'bow', name: 'Dasi Kupu', emoji: '🎀', price: 25 },
  { id: 'crown', name: 'Mahkota', emoji: '👑', price: 60 }
];

/* ===== Penyimpanan ===== */
const SAVE_KEY = 'jamCeria.v1';
function defaultState() {
  return {
    stars: 0, totalStars: 0, levels: {}, story: {}, puzzle: {}, stickers: [], owned: ['none'], acc: 'none',
    sound: true, music: true, voice: true, daily: null, bestKilat: 0, flags: {}
  };
}
function loadState() {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && typeof s === 'object') {
        const st = Object.assign(defaultState(), s);
        st.stickers = (st.stickers || []).map((x) => (typeof x === 'number' ? 'L' + x : x));
        if (!st.totalStars) st.totalStars = st.stars || 0;
        return st;
      }
    }
  } catch (e) { /* abaikan, pakai data baru */ }
  return defaultState();
}
let state = loadState();
function save() {
  try { window.localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { /* abaikan */ }
}
function resetState() {
  state = defaultState();
  save();
}
function addStars(n) {
  state.stars += n;
  state.totalStars = (state.totalStars || 0) + n;
}

/* ===== Misi harian ===== */
function todayKey() {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}
function daily() {
  if (!state.daily || state.daily.date !== todayKey()) {
    state.daily = { date: todayKey(), ans: 0, lvl: 0, game: 0, done: {} };
    save();
  }
  return state.daily;
}
function bump(key, n) {
  const d = daily();
  d[key] = (d[key] || 0) + (n === undefined ? 1 : n);
  MISSIONS.forEach((m) => {
    if (!d.done[m.id] && d[m.key] >= m.target) {
      d.done[m.id] = true;
      addStars(10);
      toast('Misi selesai! +10 bintang');
    }
  });
  if (MISSIONS.every((m) => d.done[m.id])) { state.flags = state.flags || {}; state.flags.allMissions = true; }
  save();
}

/* ===== Timer yang dibersihkan saat pindah layar ===== */
const timeouts = [];
const intervals = [];
function later(fn, ms) { timeouts.push(setTimeout(fn, ms)); }
function clearTimers() {
  timeouts.splice(0).forEach(clearTimeout);
  intervals.splice(0).forEach(clearInterval);
}

/* ===== Pindah layar ===== */
let currentScreen = 'home';
function show(name) {
  clearTimers();
  document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === 's-' + name));
  const s = el('s-' + name);
  if (s) s.scrollTop = 0;
  currentScreen = name;
  if (typeof stopSpeech === 'function') stopSpeech();
  if (typeof onScreenChange === 'function') onScreenChange(name);
}

/* ===== Toast & modal ===== */
let toastTimer = null;
function toast(msg) {
  const t = el('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}
function openModal(html) {
  el('modal').innerHTML = '<div class="modal-back" data-act="backdrop"><div class="modal">' + html + '</div></div>';
}
function closeModal() { el('modal').innerHTML = ''; }

/* ===== Suara (WebAudio, tanpa file) ===== */
let audioCtx = null;
function tone(freq, dur, type, delay, vol) {
  if (!state.sound) return;
  try {
    if (!getCtx()) return;
    const t = audioCtx.currentTime + (delay || 0);
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol || 0.15, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  } catch (e) { /* suara tidak wajib */ }
}
const sfx = {
  tap() { tone(520, 0.07, 'sine', 0, 0.1); },
  ok() { tone(660, 0.12, 'sine', 0, 0.15); tone(880, 0.2, 'sine', 0.1, 0.15); },
  bad() { tone(240, 0.28, 'triangle', 0, 0.15); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'sine', i * 0.12, 0.15)); },
  buy() { tone(784, 0.1, 'square', 0, 0.06); tone(1175, 0.18, 'square', 0.09, 0.06); }
};

/* ===== Format waktu ===== */
const wh = (x) => ((((x - 1) % 12) + 12) % 12) + 1;           // 1..12
const keyRead = (h, m) => pad(wh(h)) + ':' + pad(m);           // 03:30
const fmt24 = (h, m) => pad(h) + ':' + pad(m);                 // 15:00
const fmt12 = (h24, m) => (h24 % 12 || 12) + ':' + pad(m) + ' ' + (h24 < 12 ? 'AM' : 'PM');
function normT(h, m) {                                          // tambah menit, hasil 1..12 : 0..59
  const hh = h + Math.floor(m / 60);
  return [wh(hh), ((m % 60) + 60) % 60];
}
function periodOf(h24) {
  if (h24 === 0) return 'malam';
  if (h24 < 4) return 'dini hari';
  if (h24 < 6) return 'subuh';
  if (h24 < 11) return 'pagi';
  if (h24 < 15) return 'siang';
  if (h24 < 18) return 'sore';
  return 'malam';
}
