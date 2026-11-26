'use strict';
/* ===== Ikon ===== */
const ICONS = {
  back: '<path d="M15 5l-7 7 7 7"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  bulb: '<path d="M9 18h6M10 21.5h4M12 2.5a6.5 6.5 0 0 0-4 11.6c.7.6 1 1.3 1 2.1V16h6v.2c0-.8.3-1.5 1-2.1A6.5 6.5 0 0 0 12 2.5z"/>',
  gamepad: '<rect x="2" y="7" width="20" height="11" rx="5.5"/><path d="M7 10v5M4.5 12.5h5"/><circle cx="16" cy="11.5" r="1.1" fill="currentColor"/><circle cx="18.6" cy="14" r="1.1" fill="currentColor"/>',
  home: '<path d="M3 11.5l9-8 9 8V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="currentColor"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.4-5.7M20 4v5h-5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  cloud: '<path d="M7 18a4 4 0 0 1-.6-7.9A5.5 5.5 0 0 1 17 8.7 4.7 4.7 0 0 1 17.5 18z" fill="currentColor"/>',
  star: '<path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/>',
  sticker: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M8 13l2.5 2.5L16 9"/>',
  house: '<path d="M3 11.5l9-8 9 8V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M10 21v-6h4v6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>'
};
function icon(name) {
  const fill = name === 'star' ? '#ffd93d' : name === 'play' ? 'currentColor' : 'none';
  return '<svg class="ic" viewBox="0 0 24 24" fill="' + fill + '" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
}
function bigStar(filled, mid) {
  return '<svg class="bstar' + (mid ? ' mid' : '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="' + (filled ? '#ffd93d' : '#ffffff') + '" stroke="#3d2b5c" stroke-width="1.7" stroke-linejoin="round"/></svg>';
}
function starsBadge() {
  return '<div class="pill" aria-label="Bintang kamu">' + icon('star') + '<b>' + state.stars + '</b></div>';
}

/* ===== Jam analog ===== */
function clockSVG(h, m, ring) {
  const ha = (h % 12) * 30 + m * 0.5;
  const ma = m * 6;
  let nums = '';
  for (let i = 1; i <= 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const x = (100 + Math.sin(a) * 66).toFixed(1);
    const y = (100 - Math.cos(a) * 66 + 7).toFixed(1);
    nums += '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="21" font-weight="800" fill="#3d2b5c" font-family="Baloo 2, Nunito, sans-serif">' + i + '</text>';
  }
  if (ring) {
    for (let i = 1; i <= 12; i++) {
      const a = (i * 30 * Math.PI) / 180;
      const x = (100 + Math.sin(a) * 41).toFixed(1), y = (100 - Math.cos(a) * 41 + 4).toFixed(1);
      nums += '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2f7fd8" font-family="Baloo 2, Nunito, sans-serif">' + (12 + i) + '</text>';
    }
  }
  let ticks = '';
  for (let i = 0; i < 60; i++) {
    const a = (i * 6 * Math.PI) / 180;
    const r1 = i % 5 === 0 ? 80 : 81;
    const x1 = (100 + Math.sin(a) * r1).toFixed(1), y1 = (100 - Math.cos(a) * r1).toFixed(1);
    const x2 = (100 + Math.sin(a) * 84).toFixed(1), y2 = (100 - Math.cos(a) * 84).toFixed(1);
    ticks += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#3d2b5c" stroke-width="' + (i % 5 === 0 ? 3 : 1.6) + '" stroke-linecap="round"/>';
  }
  return '<svg class="clock" viewBox="0 0 200 200" role="img" aria-label="Jam analog">' +
    '<circle cx="100" cy="100" r="94" fill="#ff9f43" stroke="#3d2b5c" stroke-width="5"/>' +
    '<circle cx="100" cy="100" r="85" fill="#fff4e0" stroke="#3d2b5c" stroke-width="3"/>' +
    ticks + nums +
    '<g transform="rotate(' + ha.toFixed(1) + ' 100 100)"><line x1="100" y1="100" x2="100" y2="' + (ring ? 68 : 64) + '" stroke="#3d2b5c" stroke-width="13" stroke-linecap="round"/><line x1="100" y1="100" x2="100" y2="' + (ring ? 68 : 64) + '" stroke="#ff9f43" stroke-width="6" stroke-linecap="round"/></g>' +
    '<g transform="rotate(' + ma.toFixed(1) + ' 100 100)"><line x1="100" y1="100" x2="100" y2="42" stroke="#3d2b5c" stroke-width="10" stroke-linecap="round"/><line x1="100" y1="100" x2="100" y2="42" stroke="#2f7fd8" stroke-width="4.5" stroke-linecap="round"/></g>' +
    '<circle cx="100" cy="100" r="9" fill="#ff9f43" stroke="#3d2b5c" stroke-width="4"/></svg>';
}

/* ===== Kucing Tik-Tok ===== */
function catSVG(mood, acc) {
  mood = mood || 'normal';
  if (acc === undefined) acc = state.acc;
  const ink = '#3d2b5c', or = '#ff9f43';
  let eyes, mouth, extra = '';
  if (mood === 'happy') {
    eyes = '<path d="M84 112 Q96 96 108 112" fill="none" stroke="' + ink + '" stroke-width="5" stroke-linecap="round"/><path d="M132 112 Q144 96 156 112" fill="none" stroke="' + ink + '" stroke-width="5" stroke-linecap="round"/>';
    mouth = '<path d="M104 128 Q120 156 136 128 Z" fill="#ff6b81" stroke="' + ink + '" stroke-width="4.5" stroke-linejoin="round"/>';
  } else if (mood === 'sad') {
    eyes = '<g class="eyes"><circle cx="96" cy="108" r="8" fill="' + ink + '"/><circle cx="99" cy="105" r="2.6" fill="#fff"/><circle cx="144" cy="108" r="8" fill="' + ink + '"/><circle cx="147" cy="105" r="2.6" fill="#fff"/></g>' +
      '<path d="M82 94 L106 98M158 94 L134 98" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/>';
    mouth = '<path d="M106 140 Q120 126 134 140" fill="none" stroke="' + ink + '" stroke-width="4.5" stroke-linecap="round"/>';
    extra = '<path d="M92 120 Q88 130 92 134 Q97 130 92 120z" fill="#7cc7ff" stroke="' + ink + '" stroke-width="2"/>';
  } else {
    eyes = '<g class="eyes"><circle cx="96" cy="106" r="8" fill="' + ink + '"/><circle cx="99" cy="103" r="2.6" fill="#fff"/><circle cx="144" cy="106" r="8" fill="' + ink + '"/><circle cx="147" cy="103" r="2.6" fill="#fff"/></g>';
    mouth = '<path d="M120 128 Q115 138 105 134 M120 128 Q125 138 135 134" fill="none" stroke="' + ink + '" stroke-width="4.5" stroke-linecap="round"/>';
  }
  let arms, wrist;
  if (mood === 'happy') {
    arms = '<path d="M72 176 Q36 166 34 120" fill="none" stroke="' + ink + '" stroke-width="34" stroke-linecap="round"/><path d="M168 176 Q204 166 206 120" fill="none" stroke="' + ink + '" stroke-width="34" stroke-linecap="round"/>' +
      '<path d="M72 176 Q36 166 34 120" fill="none" stroke="' + or + '" stroke-width="22" stroke-linecap="round"/><path d="M168 176 Q204 166 206 120" fill="none" stroke="' + or + '" stroke-width="22" stroke-linecap="round"/>';
    wrist = '<circle cx="36" cy="150" r="14" fill="#fff" stroke="' + ink + '" stroke-width="4.5"/><path d="M36 150V141M36 150l6 3" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>';
  } else {
    arms = '<ellipse cx="66" cy="184" rx="15" ry="24" fill="' + or + '" stroke="' + ink + '" stroke-width="6" transform="rotate(22 66 184)"/><ellipse cx="174" cy="186" rx="15" ry="24" fill="' + or + '" stroke="' + ink + '" stroke-width="6" transform="rotate(-22 174 186)"/>';
    wrist = '<circle cx="58" cy="204" r="15" fill="#fff" stroke="' + ink + '" stroke-width="4.5"/><path d="M58 204V195M58 204l6 3" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>';
  }
  let accSVG = '';
  if (acc === 'party') accSVG = '<path d="M98 58 L120 4 L142 58 Z" fill="#ff6b81" stroke="' + ink + '" stroke-width="5" stroke-linejoin="round"/><circle cx="120" cy="6" r="7" fill="#ffd93d" stroke="' + ink + '" stroke-width="4"/><path d="M106 40h28" stroke="#ffd93d" stroke-width="5" stroke-linecap="round"/>';
  if (acc === 'glasses') accSVG = '<circle cx="96" cy="106" r="17" fill="rgba(255,255,255,.4)" stroke="' + ink + '" stroke-width="5"/><circle cx="144" cy="106" r="17" fill="rgba(255,255,255,.4)" stroke="' + ink + '" stroke-width="5"/><path d="M113 106h14" stroke="' + ink + '" stroke-width="5"/>';
  if (acc === 'bow') accSVG = '<path d="M120 172 L96 160 L96 184 Z M120 172 L144 160 L144 184 Z" fill="#ff4d6d" stroke="' + ink + '" stroke-width="4" stroke-linejoin="round"/><circle cx="120" cy="172" r="7" fill="#ff4d6d" stroke="' + ink + '" stroke-width="4"/>';
  if (acc === 'crown') accSVG = '<path d="M86 58 L90 22 L106 40 L120 14 L134 40 L150 22 L154 58 Z" fill="#ffd93d" stroke="' + ink + '" stroke-width="5" stroke-linejoin="round"/><circle cx="120" cy="40" r="5" fill="#ff6b81" stroke="' + ink + '" stroke-width="2.5"/>';
  return '<svg class="cat" viewBox="0 0 240 240" role="img" aria-label="Kucing Tik-Tok">' +
    '<rect x="150" y="128" width="62" height="78" rx="22" fill="#4a9dff" stroke="' + ink + '" stroke-width="6"/>' +
    arms +
    '<ellipse cx="120" cy="198" rx="54" ry="40" fill="' + or + '" stroke="' + ink + '" stroke-width="6"/>' +
    '<ellipse cx="120" cy="208" rx="26" ry="24" fill="#fff4e0"/>' +
    '<ellipse cx="98" cy="234" rx="17" ry="8" fill="' + or + '" stroke="' + ink + '" stroke-width="5"/><ellipse cx="142" cy="234" rx="17" ry="8" fill="' + or + '" stroke="' + ink + '" stroke-width="5"/>' +
    wrist +
    '<polygon points="50,100 58,22 116,56" fill="' + or + '" stroke="' + ink + '" stroke-width="6" stroke-linejoin="round"/><polygon points="190,100 182,22 124,56" fill="' + or + '" stroke="' + ink + '" stroke-width="6" stroke-linejoin="round"/>' +
    '<polygon points="64,84 68,46 100,64" fill="#ff8fb1"/><polygon points="176,84 172,46 140,64" fill="#ff8fb1"/>' +
    '<ellipse cx="120" cy="108" rx="76" ry="62" fill="' + or + '" stroke="' + ink + '" stroke-width="6"/>' +
    '<path d="M120 52v14M104 55l2 12M136 55l-2 12" stroke="#e07b1c" stroke-width="4" stroke-linecap="round"/>' +
    '<ellipse cx="72" cy="126" rx="13" ry="8" fill="#ff8fb1" opacity=".85"/><ellipse cx="168" cy="126" rx="13" ry="8" fill="#ff8fb1" opacity=".85"/>' +
    eyes + extra +
    '<path d="M113 118h14l-7 8z" fill="#ff8fb1" stroke="' + ink + '" stroke-width="3" stroke-linejoin="round"/>' +
    mouth +
    '<path d="M62 118L26 110M62 126L26 132M178 118L214 110M178 126L214 132" stroke="' + ink + '" stroke-width="3.5" stroke-linecap="round"/>' +
    accSVG + '</svg>';
}

/* ===== Stiker & konfeti ===== */
function stickerHTML(s, got) {
  return got ? '<div class="sticker" title="' + s.name + '">' + s.emoji + '</div>' : '<div class="sticker lock">?</div>';
}
/* potongan jam analog untuk puzzle: baris r, kolom c dari kisi n x n */
function clockTile(h, m, r, c, n) {
  const sz = 200 / n;
  return clockSVG(h, m).replace('viewBox="0 0 200 200"', 'viewBox="' + (c * sz) + ' ' + (r * sz) + ' ' + sz + ' ' + sz + '"')
    .replace('role="img" aria-label="Jam analog"', 'aria-hidden="true"');
}
function confettiHTML(n) {
  const colors = ['#ff8fb1', '#ffd93d', '#5dd6a2', '#4a9dff', '#ff9f43'];
  let out = '<div class="confetti" aria-hidden="true">';
  for (let i = 0; i < n; i++) {
    out += '<i style="left:' + rnd(2, 96) + '%;background:' + colors[i % colors.length] + ';animation-duration:' + (3 + Math.random() * 3).toFixed(1) + 's;animation-delay:' + (-Math.random() * 5).toFixed(1) + 's"></i>';
  }
  return out + '</div>';
}

/* Jam 24 jam: angka biru 13-24 di dalam + penanda AM/PM */
function clock24HTML(h24, m) {
  const pm = h24 >= 12;
  return '<div class="c24"><div class="ampm"><span class="' + (pm ? '' : 'on') + '">' + icon('sun') + ' AM</span><span class="' + (pm ? 'on' : '') + '">' + icon('moon') + ' PM</span></div>' +
    clockSVG(h24, m, true) + '</div>';
}
