'use strict';
/* ===== Cerita Waktu, bab 11-20 ===== */
const STORIES = STORIES_1.concat([
  {
    id: 11, title: 'Ulang Tahun Mimi', emoji: '🎂', sticker: ['Jam Pesta', '🎂'],
    intro: 'Mimi si kelinci berulang tahun! Tik-Tok diundang ke pestanya.',
    ev: [
      [14, 0, 'Tik-Tok membungkus kado', 'Tik-Tok membungkus kado berpita merah untuk Mimi.', '🎁'],
      [15, 30, 'Tik-Tok tiba di pesta', 'Tik-Tok datang tepat waktu, sesuai undangan.', '🎈'],
      [16, 0, 'Mimi meniup lilin', 'Semua bernyanyi, lalu Mimi meniup lilin ulang tahun.', '🎂'],
      [17, 0, 'Pesta selesai', 'Pesta selesai dan Tik-Tok berterima kasih kepada Mimi.', '👋']
    ],
    lesson: 'Menepati janji dan datang tepat waktu adalah sikap yang baik.',
    val: { q: 'Kalau diundang pesta jam tiga, kita sebaiknya...', a: 'Datang tepat waktu', w: ['Datang saat pesta bubar', 'Tidak memberi kabar'] }
  },
  {
    id: 12, title: 'Kereta ke Rumah Nenek', emoji: '🚂', sticker: ['Jam Stasiun', '🚉'],
    intro: 'Liburan tiba! Tik-Tok naik kereta ke rumah Nenek. Kereta berjalan sesuai jadwal.',
    ev: [
      [8, 10, 'Tik-Tok tiba di stasiun', 'Tik-Tok tiba di stasiun dan membeli tiket bersama Ayah.', '🎫'],
      [8, 30, 'Kereta berangkat', 'Peluit berbunyi! Kereta berangkat pukul setengah sembilan.', '🚂'],
      [10, 45, 'Kereta tiba di stasiun tujuan', 'Kereta tiba di stasiun tujuan dengan selamat.', '🚉'],
      [11, 15, 'Tik-Tok bertemu Nenek', 'Nenek menjemput dan memeluk Tik-Tok dengan hangat.', '👵']
    ],
    lesson: 'Jadwal kereta membantu penumpang datang dan pergi tepat waktu.',
    val: { q: 'Mengapa kita datang sebelum kereta berangkat?', a: 'Agar tidak ketinggalan kereta', w: ['Agar kereta menunggu kita', 'Agar bisa tidur di stasiun'] }
  },
  {
    id: 13, title: 'Pasar Pagi', emoji: '🥕', sticker: ['Jam Pasar', '🥕'],
    intro: 'Pagi-pagi Tik-Tok ikut Ibu belanja ke pasar. Pasar buka sejak subuh.',
    ev: [
      [5, 30, 'Tik-Tok tiba di pasar', 'Pasar sudah ramai walau matahari baru terbit.', '🌅'],
      [6, 0, 'Tik-Tok membeli sayur', 'Tik-Tok memilih wortel dan bayam yang segar.', '🥕'],
      [6, 30, 'Tik-Tok membeli ikan', 'Lalu mereka membeli ikan dan menawar dengan sopan.', '🐟'],
      [7, 15, 'Tik-Tok pulang dari pasar', 'Belanjaan sudah lengkap, mereka pulang naik becak.', '🛺']
    ],
    lesson: 'Membuat daftar belanja dan berbelanja pagi menghemat waktu.',
    val: { q: 'Bagaimana cara menawar yang baik?', a: 'Dengan bahasa sopan dan ramah', w: ['Dengan berteriak', 'Dengan marah-marah'] }
  },
  {
    id: 14, title: 'Menanam Bunga', emoji: '🌱', sticker: ['Jam Tumbuh', '🌱'],
    intro: 'Tik-Tok menanam biji bunga. Tumbuhan butuh waktu dan kesabaran untuk tumbuh.',
    ev: [
      [8, 0, 'Tik-Tok menggali tanah', 'Tik-Tok menggali tanah di kebun dengan sekop kecil.', '⛏️'],
      [8, 30, 'Tik-Tok menanam biji bunga', 'Ia menanam biji dan menutupnya dengan tanah.', '🌱'],
      [9, 0, 'Tik-Tok menyiram biji', 'Tik-Tok menyiram biji pelan-pelan supaya tidak hanyut.', '💧'],
      [9, 45, 'Tik-Tok mencuci tangan dan alat', 'Setelah selesai, ia mencuci tangan dan membersihkan alat.', '🧼']
    ],
    lesson: 'Bunga butuh berhari-hari untuk tumbuh. Bersabarlah dan rawat setiap hari.',
    val: { q: 'Apa yang dibutuhkan tanaman agar tumbuh?', a: 'Air, cahaya matahari, dan waktu', w: ['Hanya permen', 'Hanya gelap dan kering'] }
  },
  {
    id: 15, title: 'Lomba Lari', emoji: '🏃', sticker: ['Jam Juara', '🏅'],
    intro: 'Hari ini ada lomba lari di sekolah. Waktu lari diukur dengan stopwatch.',
    ev: [
      [9, 0, 'Anak-anak melakukan pemanasan', 'Semua anak berbaris dan melakukan pemanasan.', '🤸'],
      [9, 20, 'Lomba lari dimulai', 'Peluit berbunyi, lomba lari dimulai!', '🏃'],
      [9, 40, 'Tik-Tok mencapai garis akhir', 'Tik-Tok sampai di garis akhir di urutan kedua.', '🏁'],
      [10, 0, 'Pembagian medali', 'Tik-Tok memberi selamat kepada pemenang dan menerima medali.', '🏅']
    ],
    lesson: 'Menang atau kalah, yang penting sportif dan mau berusaha.',
    val: { q: 'Jika temanmu menang lomba, kamu sebaiknya...', a: 'Memberi selamat dengan senang hati', w: ['Marah dan mengejek', 'Pergi tanpa bicara'] }
  },
  {
    id: 16, title: 'Dokter Gigi', emoji: '🦷', sticker: ['Jam Gigi', '🦷'],
    intro: 'Tik-Tok punya jadwal ke dokter gigi. Gigi sehat membuat senyum makin cerah.',
    ev: [
      [9, 0, 'Tik-Tok mendaftar di klinik', 'Tik-Tok mendaftar dan menunggu giliran dengan tenang.', '📋'],
      [9, 30, 'Dokter memeriksa gigi Tik-Tok', 'Dokter memeriksa gigi Tik-Tok dengan alat kecil.', '🦷'],
      [9, 45, 'Tik-Tok belajar menggosok gigi', 'Dokter mengajari cara menggosok gigi yang benar.', '🪥'],
      [10, 0, 'Tik-Tok mendapat stiker dari dokter', 'Tik-Tok pulang membawa stiker gigi bersih.', '⭐']
    ],
    lesson: 'Gosok gigi dua kali sehari: setelah sarapan dan sebelum tidur.',
    val: { q: 'Kapan sebaiknya kita menggosok gigi?', a: 'Pagi dan sebelum tidur', w: ['Hanya saat sakit gigi', 'Tidak perlu sama sekali'] }
  },
  {
    id: 17, title: 'Kebun Binatang', emoji: '🦁', sticker: ['Jam Singa', '🦁'],
    intro: 'Tik-Tok pergi ke kebun binatang. Ada jadwal pertunjukan hewan yang seru!',
    ev: [
      [10, 0, 'Tik-Tok melihat gajah', 'Pertama, Tik-Tok melihat gajah mandi lumpur.', '🐘'],
      [11, 30, 'Pertunjukan lumba-lumba dimulai', 'Lumba-lumba melompat dan bermain bola.', '🐬'],
      [13, 0, 'Tik-Tok makan siang bersama', 'Mereka makan siang di bawah pohon rindang.', '🌳'],
      [14, 30, 'Pertunjukan burung dimulai', 'Burung beo menyapa semua orang yang datang.', '🦜']
    ],
    lesson: 'Kita harus menyayangi hewan dan tidak memberi makan sembarangan.',
    val: { q: 'Bolehkah memberi makan hewan sembarangan?', a: 'Tidak, ikuti aturan penjaga', w: ['Boleh, makanan apa saja', 'Boleh, sambil melempar'] }
  },
  {
    id: 18, title: 'Malam Bintang', emoji: '⭐', sticker: ['Jam Bintang', '⭐'],
    intro: 'Malam ini langit cerah. Tik-Tok dan Ayah mengamati bintang. Jam 24 jam sangat berguna!',
    ev: [
      [18, 0, 'Matahari terbenam', 'Matahari terbenam pukul 18.00, langit berwarna jingga.', '🌇'],
      [19, 30, 'Bintang pertama muncul', 'Tik-Tok melihat bintang pertama berkelip.', '⭐'],
      [20, 30, 'Tik-Tok melihat bulan purnama', 'Bulan terlihat bulat dan terang.', '🌕'],
      [21, 30, 'Tik-Tok masuk dan tidur', 'Waktu sudah malam, Tik-Tok masuk rumah dan tidur.', '🛌']
    ],
    lesson: 'Jam 24 jam membantu kita membedakan pagi, siang, sore, dan malam.',
    val: { q: 'Pukul 18.00 sama dengan jam berapa di format 12 jam?', a: 'Jam 6 sore', w: ['Jam 8 pagi', 'Jam 6 pagi'] }
  },
  {
    id: 19, title: 'Menabung Waktu', emoji: '⏳', sticker: ['Jam Pintar', '🧠'],
    intro: 'Tik-Tok membuat jadwal belajar supaya PR selesai tepat waktu dan masih sempat bermain.',
    ev: [
      [15, 30, 'Tik-Tok membereskan meja belajar', 'Tik-Tok membersihkan meja dan menyiapkan buku.', '📚'],
      [16, 0, 'Tik-Tok mengerjakan PR', 'Tik-Tok mengerjakan PR berhitung selama satu jam.', '✏️'],
      [17, 0, 'Tik-Tok beristirahat', 'Ia beristirahat sambil minum teh hangat.', '🍵'],
      [17, 30, 'Tik-Tok bermain dengan Mimi', 'Karena PR selesai, Tik-Tok bebas bermain dengan Mimi.', '🧸']
    ],
    lesson: 'Jadwal yang baik membuat belajar dan bermain sama-sama punya waktu.',
    val: { q: 'Apa manfaat membuat jadwal?', a: 'Semua kegiatan punya waktu dan tidak terburu-buru', w: ['Semua jadi berantakan', 'Tidak ada waktu istirahat'] }
  },
  {
    id: 20, title: 'Pesta di Istana Waktu', emoji: '👑', sticker: ['Jam Pesta Raya', '🎉'],
    intro: 'Tik-Tok tiba di Istana Waktu. Raja Jam mengadakan pesta untuk semua anak yang rajin belajar!',
    ev: [
      [10, 0, 'Tik-Tok tiba di istana', 'Gerbang istana terbuka tepat pukul sepuluh pagi.', '🏰'],
      [12, 0, 'Raja Jam menyambut para tamu', 'Raja Jam menyambut tamu dan menunjuk jam raksasa.', '👑'],
      [15, 0, 'Tik-Tok menerima piala', 'Tik-Tok menerima piala atas kerja kerasnya belajar jam.', '🏆'],
      [18, 0, 'Pesta ditutup dengan kembang api', 'Saat senja, kembang api menyala dan semua bertepuk tangan.', '🎆']
    ],
    lesson: 'Waktu adalah hadiah. Gunakan dengan baik untuk belajar, bermain, dan berbuat baik.',
    val: { q: 'Apa pesan dari Raja Jam?', a: 'Gunakan waktu dengan baik', w: ['Buang-buang waktu saja', 'Tidak perlu belajar jam'] }
  }
]);
