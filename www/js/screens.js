'use strict';
/* ===== Layar: Beranda, Peta, Taman Bermain, Koleksi, Rumah ===== */

function greeting() {
  const h = new Date().getHours();
  const p = h < 11 ? 'pagi' : h < 15 ? 'siang' : h < 18 ? 'sore' : 'malam';
  return pick(['Tik-tok, ayo main!', 'Selamat ' + p + '!', 'Yuk belajar jam!', 'Aku Tik-Tok!']);
}

function renderHome() {
  el('s-home').innerHTML =
    '<div class="deco sun"></div>' +
    '<div class="deco cloud" style="left:6px;top:110px"></div>' +
    '<div class="deco cloud" style="right:-6px;top:215px;animation-delay:-3s"></div>' +
    '<div class="row between" style="position:relative;z-index:3">' + starsBadge() +
    '<button class="icon-btn" data-act="settings" aria-label="Pengaturan">' + icon('sun') + '</button></div>' +
    '<h1 class="logo">Jam Ceria</h1>' +
    '<p class="tagline">Petualangan Waktu Tik-Tok</p>' +
    '<div class="hero"><div class="bubble up" id="homeBubble">' + greeting() + '</div>' +
    '<div class="cat-hero" id="homeCat" data-act="pet" role="button" aria-label="Sentuh Tik-Tok">' + catSVG('normal') + '</div></div>' +
    '<div class="hills"><i></i><i></i></div>' +
    '<div class="home-bottom"><button class="btn btn-big" data-act="go-hub">' + icon('play') + ' MAIN</button>' +
    '<div class="trio">' +
    '<button class="btn tile" data-act="go-play">' + icon('gamepad') + 'Taman Bermain</button>' +
    '<button class="btn tile" data-act="go-stickers">' + icon('star') + 'Koleksi</button>' +
    '<button class="btn tile" data-act="go-house">' + icon('house') + 'Rumah Tik-Tok</button>' +
    '</div></div>';
}

function levelUnlocked(id) {
  return id === 1 || !!(state.levels[id - 1] && state.levels[id - 1].stars >= 1);
}
function levelDone(id) {
  return !!(state.levels[id] && state.levels[id].stars >= 1);
}
function currentLevelId() {
  for (let i = 0; i < LEVELS.length; i++) {
    if (levelUnlocked(LEVELS[i].id) && !levelDone(LEVELS[i].id)) return LEVELS[i].id;
  }
  return LEVELS.length;
}

const MAP_STEP = 100;
const MAP_DECOR = ['🌳', '🌴', '🌵', '🌲', '🌸', '⛰️', '🏝️', '🍄', '🌻', '🦋'];
function mapPos(i) {
  return { x: 50 + 27 * Math.sin(i * 1.05 + 0.6), y: (LEVELS.length - 1 - i) * MAP_STEP + 80 };
}

function renderMap() {
  const cur = currentLevelId();
  const d = daily();
  const H = (LEVELS.length - 1) * MAP_STEP + 190;
  let dots = '', nodes = '', decor = '', catPos = '';
  for (let k = 0; k < 10; k++) decor += '<span class="decor" style="left:' + (k % 2 ? 86 : 3) + '%;top:' + (90 + k * 178) + 'px">' + MAP_DECOR[k] + '</span>';
  for (let i = 0; i < LEVELS.length - 1; i++) {
    const a = mapPos(i), b = mapPos(i + 1);
    for (let t = 1; t <= 5; t++) {
      const f = t / 6;
      dots += '<i class="dot" style="left:' + (a.x + (b.x - a.x) * f).toFixed(1) + '%;top:' + (a.y + (b.y - a.y) * f).toFixed(0) + 'px"></i>';
    }
  }
  LEVELS.forEach((L, i) => {
    const pos = mapPos(i);
    const done = levelDone(L.id), open = levelUnlocked(L.id), isCur = L.id === cur;
    let cls = 'node';
    if (done) cls += ' done'; else if (isCur) cls += ' cur'; else cls += ' locked';
    if (L.boss) cls += ' boss';
    const inner = open ? String(L.id) : icon(L.boss ? 'cloud' : 'lock');
    let st = '';
    if (done) {
      const n = state.levels[L.id].stars;
      st = '<div class="nstars">' + [0, 1, 2].map((k) => bigStar(k < n, false).replace('class="bstar"', '')).join('') + '</div>';
    }
    nodes += '<button class="' + cls + '" style="left:' + pos.x.toFixed(1) + '%;top:' + pos.y + 'px" data-act="level" data-id="' + L.id + '" aria-label="Level ' + L.id + ': ' + L.name + (open ? '' : ' (terkunci)') + '">' +
      st + inner + '<span class="nlabel">' + L.name + '</span></button>';
    if (isCur) catPos = '<div class="map-cat" style="left:' + (pos.x < 50 ? pos.x + 21 : pos.x - 21).toFixed(1) + '%;top:' + (pos.y + 6) + 'px">' + catSVG('normal') + '</div>';
  });
  const doneCount = MISSIONS.filter((m) => d.done[m.id]).length;
  const nextM = MISSIONS.find((m) => !d.done[m.id]);
  const mText = nextM ? nextM.text : 'Semua misi selesai. Hebat!';
  const mVal = nextM ? Math.min(d[nextM.key], nextM.target) : 1;
  const mMax = nextM ? nextM.target : 1;
  el('s-map').innerHTML =
    '<div class="top sticky"><button class="icon-btn" data-act="go-hub" aria-label="Kembali">' + icon('back') + '</button>' +
    '<h2>Pulau Jam</h2>' + starsBadge() + '</div>' +
    '<div class="card mission"><div class="mh"><span>Misi Hari Ini</span><span>' + doneCount + ' dari ' + MISSIONS.length + ' selesai</span></div>' +
    '<div class="mt">' + mText + '</div>' +
    '<div class="bar"><div class="track"><div class="fill" style="width:' + Math.round((mVal / mMax) * 100) + '%"></div></div><b>' + mVal + '/' + mMax + '</b></div></div>' +
    '<div class="map-wrap map-long" style="height:' + H + 'px"><div class="island"></div>' + decor + dots + nodes + catPos + '</div>';
}
function scrollMapToCurrent() {
  const s = el('s-map'), n = s.querySelector('.node.cur') || s.querySelector('.node.done:last-of-type');
  if (n && n.offsetParent) s.scrollTop = Math.max(0, n.offsetTop + n.offsetParent.offsetTop - s.clientHeight / 2);
}

function hubCard(act, icoBg, ico, title, desc, done, total) {
  return '<button class="hubcard" data-act="' + act + '"><div class="hi" style="background:' + icoBg + '">' + ico + '</div>' +
    '<div class="hinfo"><b>' + title + '</b><span>' + desc + '</span>' +
    '<div class="bar"><div class="track"><div class="fill" style="width:' + Math.round(done / total * 100) + '%"></div></div><b>' + done + '/' + total + '</b></div></div></button>';
}
function renderHub() {
  el('s-hub').innerHTML =
    '<div class="top"><button class="icon-btn" data-act="go-home" aria-label="Kembali">' + icon('back') + '</button>' +
    '<h2>Petualangan</h2>' + starsBadge() + '</div>' +
    '<div class="hubcards">' +
    hubCard('go-map', 'var(--green)', '🏝️', 'Pulau Jam', 'Belajar membaca jam di 20 tempat seru', countDone(state.levels), LEVELS.length) +
    hubCard('go-stories', 'var(--yellow)', '📖', 'Cerita Waktu', '20 cerita Tik-Tok dengan pesan baik', countDone(state.story), STORIES.length) +
    hubCard('go-puzzles', 'var(--pink)', '🧩', 'Puzzle Jam', '20 puzzle: susun, urutkan, dan geser', countDone(state.puzzle), PUZZLES.length) +
    '</div><div class="hello"><div class="peek">' + catSVG('happy') + '</div><div class="bubble left">Mau petualangan yang mana hari ini?</div></div>';
}

function renderPlay() {
  el('s-play').innerHTML =
    '<div class="top"><button class="icon-btn" data-act="go-home" aria-label="Kembali">' + icon('back') + '</button>' +
    '<h2>Taman Bermain</h2>' + starsBadge() + '</div>' +
    '<div class="gcards">' +
    '<button class="gcard" data-act="game" data-g="atur"><div class="gi" style="background:var(--yellow)">⏰</div><div><b>Atur Jam</b><span>Putar jarum jam sesuai waktu yang diminta.</span></div></button>' +
    '<button class="gcard" data-act="game" data-g="kilat"><div class="gi" style="background:var(--orange)">⚡</div><div><b>Kilat Jam</b><span>Baca jam secepat kilat dalam 45 detik.</span></div></button>' +
    '<button class="gcard" data-act="game" data-g="memori"><div class="gi" style="background:var(--green)">🃏</div><div><b>Pasangan Jam</b><span>Cocokkan jam analog dengan jam digital.</span></div></button>' +
    '</div>' +
    '<div class="hello"><div class="peek">' + catSVG('normal') + '</div><div class="bubble left">Main game dapat bintang untuk misi harian!</div></div>';
}

let stickerTab = 'L';
function renderStickers() {
  const g = STICKER_GROUPS.find((x) => x.key === stickerTab) || STICKER_GROUPS[0];
  const tabs = STICKER_GROUPS.map((x) => {
    let have = 0;
    for (let i = 1; i <= x.count(); i++) if (hasSticker(x.key + i)) have++;
    return '<button class="tab' + (x.key === g.key ? ' on' : '') + '" data-act="sticker-tab" data-k="' + x.key + '">' + x.label + '<small>' + have + '/' + x.count() + '</small></button>';
  }).join('');
  let items = '';
  for (let i = 1; i <= g.count(); i++) {
    const id = g.key + i, got = hasSticker(id), info = stickerInfo(id);
    items += '<button class="sitem" data-act="sticker" data-id="' + id + '">' + stickerHTML(info, got) + '<span>' + (got ? info.name : '???') + '</span></button>';
  }
  el('s-stickers').innerHTML =
    '<div class="top"><button class="icon-btn" data-act="go-home" aria-label="Kembali">' + icon('back') + '</button>' +
    '<h2>Koleksi Stiker</h2>' + starsBadge() + '</div>' +
    '<div class="coll-count">' + state.stickers.length + ' dari ' + totalStickerCount() + ' stiker</div>' +
    '<div class="tabs">' + tabs + '</div>' +
    '<div class="sgrid">' + items + '</div>' +
    '<div class="hello"><div class="peek">' + catSVG(state.stickers.length ? 'happy' : 'normal') + '</div><div class="bubble left">Selesaikan tantangan untuk dapat stiker baru!</div></div>';
}

const FACTS = [
  '1 jam ada 60 menit.', '1 hari ada 24 jam.', 'Jarum pendek menunjukkan jam, jarum panjang menunjukkan menit.',
  'Setengah jam itu 30 menit.', 'Seperempat jam itu 15 menit.', 'Jam 12 siang disebut 12 PM, jam 12 malam disebut 12 AM.',
  'Jam 15:00 sama dengan jam 3 sore.', 'Satu putaran jarum panjang berarti 1 jam.'
];

function renderHouse() {
  let shop = '';
  ACCESSORIES.forEach((a) => {
    const owned = state.owned.indexOf(a.id) >= 0;
    const on = state.acc === a.id;
    const sub = on ? 'Dipakai' : owned ? 'Pakai' : icon('star') + a.price;
    shop += '<button class="shopi' + (on ? ' on' : '') + '" data-act="acc" data-id="' + a.id + '"><span class="em">' + a.emoji + '</span>' + a.name + '<small>' + sub + '</small></button>';
  });
  el('s-house').innerHTML =
    '<div class="top"><button class="icon-btn" data-act="go-home" aria-label="Kembali">' + icon('back') + '</button>' +
    '<h2>Rumah Tik-Tok</h2>' + starsBadge() + '</div>' +
    '<div class="room" id="room"><div class="win"></div><div class="rug"></div>' +
    '<div class="pet" data-act="pet-house" role="button" aria-label="Elus Tik-Tok">' + catSVG('happy') + '</div></div>' +
    '<div class="fact card" style="margin-top:16px"><b>Tahukah kamu?</b><br>' + pick(FACTS) + '</div>' +
    '<div class="shop">' + shop + '</div>';
}

function openSettings() {
  const t = (on, label) => '<button class="btn ' + (on ? 'btn-yellow' : '') + '" data-act="toggle-%K%">' + label + (on ? ': Nyala' : ': Mati') + '</button>';
  openModal(
    '<h2>Pengaturan</h2>' +
    t(state.music, '🎵 Musik').replace('%K%', 'music') +
    t(state.sound, '🔊 Efek suara').replace('%K%', 'sound') +
    t(state.voice, '🗣️ Suara pembaca').replace('%K%', 'voice') +
    '<button class="btn" data-act="reset-ask">Mulai dari awal</button>' +
    '<button class="btn btn-green" data-act="closeModal">Tutup</button>'
  );
}
function openResetConfirm() {
  openModal(
    '<h2>Mulai dari awal?</h2><p>Semua bintang, stiker, dan level akan dihapus. Minta izin orang tua dulu ya.</p>' +
    '<button class="btn" style="background:var(--red);color:#fff" data-act="reset-yes">Ya, hapus</button>' +
    '<button class="btn btn-green" data-act="closeModal">Batal</button>'
  );
}

/* Tabel pembanding 12 jam dan 24 jam */
function openTable() {
  let am = '', pm = '';
  for (let h = 0; h < 24; h++) {
    const h12 = h % 12 || 12;
    const row = '<span>' + h12 + (h < 12 ? ' AM' : ' PM') + '</span><b>' + pad(h) + ':00</b>';
    if (h < 12) am += row; else pm += row;
  }
  openModal(
    '<h2>12 jam dan 24 jam</h2><p>Sebelum tengah hari memakai AM. Setelah tengah hari memakai PM. Di jam 24 jam, tambah 12 untuk PM.</p>' +
    '<div class="tbl"><div><h3>Pagi (AM)</h3>' + am + '</div><div><h3>Siang-malam (PM)</h3>' + pm + '</div></div>' +
    '<button class="btn btn-green" data-act="closeModal">Tutup</button>'
  );
}
