'use strict';
/* ===== Katalog stiker: Pulau (L), Cerita (S), Puzzle (P), Spesial (A) ===== */
const countDone = (obj) => Object.keys(obj || {}).filter((k) => obj[k] && obj[k].stars >= 1).length;
const countPerfect = () => [state.levels, state.story, state.puzzle].reduce((n, o) =>
  n + Object.keys(o || {}).filter((k) => o[k] && o[k].stars >= 3).length, 0);

const ACH = [
  { id: 'A1', emoji: '🌟', name: 'Bintang Pertama', desc: 'Selesaikan 1 level di Pulau Jam', test: () => countDone(state.levels) >= 1 },
  { id: 'A2', emoji: '💰', name: 'Kolektor Bintang', desc: 'Kumpulkan 150 bintang', test: () => (state.totalStars || 0) >= 150 },
  { id: 'A3', emoji: '📖', name: 'Pembaca Cerita', desc: 'Selesaikan 1 cerita', test: () => countDone(state.story) >= 1 },
  { id: 'A4', emoji: '🧩', name: 'Ahli Puzzle', desc: 'Selesaikan 1 puzzle', test: () => countDone(state.puzzle) >= 1 },
  { id: 'A5', emoji: '⚡', name: 'Secepat Kilat', desc: 'Dapat 10 jawaban di Kilat Jam', test: () => state.bestKilat >= 10 },
  { id: 'A6', emoji: '🃏', name: 'Ingatan Super', desc: 'Menangkan Pasangan Jam dengan 3 bintang', test: () => !!(state.flags && state.flags.memori3) },
  { id: 'A7', emoji: '🎩', name: 'Tik-Tok Gaya', desc: 'Punya 3 aksesori', test: () => state.owned.length >= 4 },
  { id: 'A8', emoji: '🎯', name: 'Misi Lengkap', desc: 'Selesaikan 3 misi harian dalam sehari', test: () => !!(state.flags && state.flags.allMissions) },
  { id: 'A9', emoji: '🏝️', name: 'Raja Pulau Jam', desc: 'Selesaikan 20 level Pulau Jam', test: () => countDone(state.levels) >= 20 },
  { id: 'A10', emoji: '📚', name: 'Raja Cerita', desc: 'Selesaikan 20 cerita', test: () => countDone(state.story) >= 20 },
  { id: 'A11', emoji: '🧠', name: 'Raja Puzzle', desc: 'Selesaikan 20 puzzle', test: () => countDone(state.puzzle) >= 20 },
  { id: 'A12', emoji: '💎', name: 'Serba Sempurna', desc: 'Dapat 3 bintang di 10 tantangan', test: () => countPerfect() >= 10 }
];

const STICKER_GROUPS = [
  { key: 'L', label: 'Pulau', count: () => LEVELS.length },
  { key: 'S', label: 'Cerita', count: () => STORIES.length },
  { key: 'P', label: 'Puzzle', count: () => PUZZLES.length },
  { key: 'A', label: 'Spesial', count: () => ACH.length }
];

function stickerInfo(id) {
  const g = id.charAt(0), n = Number(id.slice(1));
  if (g === 'L' && LEVELS[n - 1]) return { id: id, name: LEVELS[n - 1].sticker, emoji: LEVELS[n - 1].emoji, hint: 'Selesaikan level ' + n + ' di Pulau Jam' };
  if (g === 'S' && STORIES[n - 1]) return { id: id, name: STORIES[n - 1].sticker[0], emoji: STORIES[n - 1].sticker[1], hint: 'Selesaikan cerita bab ' + n };
  if (g === 'P' && PUZZLES[n - 1]) return { id: id, name: PUZZLES[n - 1].sticker[0], emoji: PUZZLES[n - 1].sticker[1], hint: 'Selesaikan puzzle level ' + n };
  const a = ACH.find((x) => x.id === id);
  return a ? { id: id, name: a.name, emoji: a.emoji, hint: a.desc } : { id: id, name: '?', emoji: '❓', hint: '' };
}
const hasSticker = (id) => state.stickers.indexOf(id) >= 0;
function giveSticker(id) {
  if (hasSticker(id)) return false;
  state.stickers.push(id);
  save();
  return true;
}
function checkAchievements() {
  const got = ACH.filter((a) => !hasSticker(a.id) && a.test());
  got.forEach((a) => state.stickers.push(a.id));
  if (got.length) {
    save();
    setTimeout(() => { sfx.sticker(); toast('Stiker spesial: ' + got[0].name + '!'); }, 900);
  }
  return got;
}
function totalStickerCount() {
  return STICKER_GROUPS.reduce((n, g) => n + g.count(), 0);
}
