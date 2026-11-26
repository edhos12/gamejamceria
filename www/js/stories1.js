'use strict';
/* ===== Cerita Waktu, bab 1-10 =====
   ev: [jam24, menit, kalimat singkat, kalimat cerita, emoji] */
const STORIES_1 = [
  {
    id: 1, title: 'Pagi yang Cerah', emoji: '🌅', sticker: ['Jam Bangun', '🛏️'],
    intro: 'Pagi ini matahari bersinar. Tik-Tok si kucing jingga ingin memulai harinya dengan semangat!',
    ev: [
      [5, 30, 'Tik-Tok bangun tidur', 'Tik-Tok bangun tidur dan merapikan tempat tidurnya.', '🛏️'],
      [6, 0, 'Tik-Tok mandi pagi', 'Lalu ia mandi pagi supaya badannya segar dan wangi.', '🚿'],
      [6, 30, 'Tik-Tok sarapan', 'Setelah itu Tik-Tok sarapan roti dan susu agar kuat bermain.', '🥛'],
      [7, 0, 'Tik-Tok berangkat sekolah', 'Tepat pukul tujuh, Tik-Tok berangkat sekolah dengan ceria.', '🎒']
    ],
    lesson: 'Bangun pagi dan membuat jadwal membuat harimu rapi dan menyenangkan.',
    val: { q: 'Mengapa Tik-Tok bangun pagi?', a: 'Supaya tidak terlambat dan badan segar', w: ['Supaya bisa tidur lagi', 'Supaya tidak perlu mandi'] }
  },
  {
    id: 2, title: 'Berangkat ke Sekolah', emoji: '🚌', sticker: ['Jam Bus', '🚌'],
    intro: 'Tik-Tok naik bus sekolah bersama sahabatnya, Mimi si kelinci.',
    ev: [
      [6, 45, 'Tik-Tok menunggu bus', 'Tik-Tok dan Mimi menunggu bus di halte dengan sabar.', '🚏'],
      [7, 0, 'Bus berangkat', 'Bus berangkat tepat waktu. Sopirnya memakai jam tangan!', '🚌'],
      [7, 25, 'Tik-Tok tiba di sekolah', 'Mereka tiba di sekolah dan mengucap salam kepada Bu Guru.', '🏫'],
      [7, 30, 'Bel sekolah berbunyi', 'Teng teng! Bel berbunyi dan semua anak masuk kelas.', '🔔']
    ],
    lesson: 'Datang tepat waktu menunjukkan bahwa kita menghargai orang lain.',
    val: { q: 'Apa yang baik dilakukan saat menunggu bus?', a: 'Menunggu dengan sabar dan tertib', w: ['Berlari-lari di jalan', 'Pulang saja'] }
  },
  {
    id: 3, title: 'Hari di Sekolah', emoji: '📚', sticker: ['Jam Buku', '📚'],
    intro: 'Di sekolah ada jadwal pelajaran. Jadwal membantu kita tahu apa yang harus dilakukan.',
    ev: [
      [7, 30, 'Anak-anak belajar membaca', 'Pelajaran pertama adalah membaca. Tik-Tok membaca dengan suara lantang.', '📖'],
      [9, 0, 'Anak-anak berolahraga', 'Setelah itu mereka berolahraga di lapangan.', '⚽'],
      [10, 0, 'Bel istirahat berbunyi', 'Saat istirahat, Tik-Tok makan bekal bersama teman-teman.', '🍱'],
      [12, 0, 'Anak-anak pulang sekolah', 'Pukul dua belas siang, sekolah selesai dan semua pulang dengan gembira.', '🏠']
    ],
    lesson: 'Jadwal membantu kita mengatur waktu belajar, bermain, dan istirahat.',
    val: { q: 'Apa gunanya jadwal pelajaran?', a: 'Supaya kita tahu kegiatan apa yang harus dilakukan', w: ['Supaya kita bisa bolos', 'Supaya sekolah lebih ribut'] }
  },
  {
    id: 4, title: 'Siang yang Lapar', emoji: '🍛', sticker: ['Jam Makan', '🍛'],
    intro: 'Perut Tik-Tok berbunyi kruuuk! Saatnya makan siang yang sehat.',
    ev: [
      [12, 15, 'Tik-Tok pulang ke rumah', 'Tik-Tok tiba di rumah dan melepas sepatu dengan rapi.', '👟'],
      [12, 30, 'Tik-Tok mencuci tangan', 'Sebelum makan, ia mencuci tangan dengan sabun.', '🧼'],
      [12, 45, 'Tik-Tok makan siang', 'Ia makan nasi, sayur, dan ikan sampai habis.', '🍛'],
      [13, 15, 'Tik-Tok merapikan piring', 'Selesai makan, Tik-Tok membawa piringnya ke dapur.', '🍽️']
    ],
    lesson: 'Makan teratur dan cuci tangan menjaga badan tetap sehat.',
    val: { q: 'Apa yang dilakukan sebelum makan?', a: 'Mencuci tangan dengan sabun', w: ['Bermain tanah', 'Menonton lama-lama'] }
  },
  {
    id: 5, title: 'Tidur Siang', emoji: '😴', sticker: ['Jam Mimpi', '😴'],
    intro: 'Setelah makan, Tik-Tok mengantuk. Tubuh kita butuh istirahat agar tenaga pulih.',
    ev: [
      [13, 15, 'Tik-Tok menguap lebar', 'Tik-Tok menguap lebar dan berbaring di kasurnya.', '🥱'],
      [13, 30, 'Tik-Tok mulai tidur siang', 'Tak lama kemudian, ia tidur siang dengan nyenyak.', '😴'],
      [14, 30, 'Tik-Tok bangun dari tidur siang', 'Satu jam kemudian, Tik-Tok bangun dengan tenaga baru.', '☀️'],
      [15, 0, 'Tik-Tok minum susu', 'Tik-Tok minum segelas susu dan siap bermain.', '🥛']
    ],
    lesson: 'Istirahat yang cukup membuat tubuh kuat dan pikiran segar.',
    val: { q: 'Mengapa kita perlu istirahat?', a: 'Supaya tubuh kuat dan segar kembali', w: ['Supaya makin lapar', 'Supaya tidak perlu belajar'] }
  },
  {
    id: 6, title: 'Sore di Taman', emoji: '🛝', sticker: ['Jam Taman', '🛝'],
    intro: 'Sore hari udara sejuk. Tik-Tok dan Mimi bermain di taman kota.',
    ev: [
      [16, 0, 'Tik-Tok tiba di taman', 'Mereka tiba di taman dan menyapa teman-teman.', '🌳'],
      [16, 15, 'Tik-Tok bermain ayunan', 'Tik-Tok bermain ayunan secara bergantian.', '🛝'],
      [16, 45, 'Tik-Tok bermain bola', 'Lalu mereka bermain bola dan bergerak lincah.', '⚽'],
      [17, 15, 'Tik-Tok pulang dari taman', 'Pukul lima lewat seperempat, mereka pulang dan berterima kasih.', '🏡']
    ],
    lesson: 'Bermain dan berolahraga membuat badan sehat. Jangan lupa bergantian dengan teman.',
    val: { q: 'Bagaimana bermain ayunan bersama teman?', a: 'Bergantian dengan sabar', w: ['Mendorong teman supaya turun', 'Dipakai sendiri terus'] }
  },
  {
    id: 7, title: 'Membantu Ibu', emoji: '🧹', sticker: ['Jam Rajin', '🧹'],
    intro: 'Ibu sedang sibuk. Tik-Tok ingin membantu agar pekerjaan cepat selesai.',
    ev: [
      [17, 30, 'Tik-Tok menyapu halaman', 'Tik-Tok menyapu halaman sampai bersih.', '🧹'],
      [17, 50, 'Tik-Tok menyiram tanaman', 'Ia menyiram bunga supaya tidak layu.', '🌷'],
      [18, 10, 'Tik-Tok menata meja makan', 'Tik-Tok menata piring dan sendok di meja makan.', '🍴'],
      [18, 30, 'Tik-Tok mandi sore', 'Pekerjaan selesai, Tik-Tok mandi sore dengan senang.', '🛁']
    ],
    lesson: 'Kalau bekerja sama, pekerjaan jadi lebih ringan dan cepat selesai.',
    val: { q: 'Apa yang terjadi kalau kita membantu orang tua?', a: 'Pekerjaan cepat selesai dan semua senang', w: ['Pekerjaan jadi makin lama', 'Ibu jadi sedih'] }
  },
  {
    id: 8, title: 'Makan Malam Keluarga', emoji: '🍲', sticker: ['Jam Keluarga', '🍲'],
    intro: 'Malam hari, seluruh keluarga berkumpul. Makan malam adalah waktu untuk bercerita.',
    ev: [
      [18, 45, 'Ayah pulang kerja', 'Ayah pulang kerja dan disambut Tik-Tok dengan pelukan.', '🚗'],
      [19, 0, 'Keluarga makan malam', 'Tepat jam tujuh malam, keluarga makan bersama.', '🍲'],
      [19, 30, 'Tik-Tok menceritakan harinya', 'Tik-Tok bercerita tentang sekolah dan taman.', '🗣️'],
      [20, 0, 'Tik-Tok mengerjakan PR', 'Setelah itu Tik-Tok mengerjakan PR dengan tenang.', '✏️']
    ],
    lesson: 'Makan bersama keluarga membuat kita merasa dekat dan bahagia.',
    val: { q: 'Apa yang baik dilakukan saat makan bersama?', a: 'Mengobrol dengan sopan dan berterima kasih', w: ['Berebut makanan', 'Makan sambil berlari'] }
  },
  {
    id: 9, title: 'Dongeng Sebelum Tidur', emoji: '🌙', sticker: ['Jam Dongeng', '📕'],
    intro: 'Malam makin larut. Waktunya bersiap tidur supaya besok bangun segar.',
    ev: [
      [20, 15, 'Tik-Tok menggosok gigi', 'Tik-Tok menggosok gigi sampai bersih.', '🪥'],
      [20, 30, 'Tik-Tok memakai piyama', 'Ia memakai piyama bergambar bintang.', '👕'],
      [20, 45, 'Ibu membacakan dongeng', 'Ibu membacakan dongeng tentang bulan dan bintang.', '📕'],
      [21, 0, 'Tik-Tok tidur nyenyak', 'Tepat jam sembilan, Tik-Tok tidur dengan senyum.', '🌙']
    ],
    lesson: 'Tidur tepat waktu membuat kita bangun dengan sehat dan bersemangat.',
    val: { q: 'Mengapa kita tidur tepat waktu?', a: 'Agar tubuh sehat dan besok bersemangat', w: ['Agar bangun siang', 'Agar tidak sempat sarapan'] }
  },
  {
    id: 10, title: 'Hari Minggu Seru', emoji: '🧺', sticker: ['Jam Piknik', '🧺'],
    intro: 'Hari Minggu tidak ada sekolah. Keluarga Tik-Tok pergi piknik ke danau!',
    ev: [
      [8, 0, 'Keluarga bersiap piknik', 'Pagi-pagi mereka menyiapkan tikar dan makanan.', '🧺'],
      [9, 0, 'Mobil berangkat ke danau', 'Pukul sembilan, mobil berangkat menuju danau.', '🚗'],
      [10, 0, 'Tik-Tok memancing ikan', 'Di danau, Tik-Tok memancing bersama Ayah.', '🎣'],
      [12, 0, 'Keluarga makan siang di tikar', 'Tepat tengah hari, mereka makan siang sambil melihat bebek.', '🦆'],
      [15, 0, 'Keluarga pulang dari danau', 'Menjelang sore, mereka pulang dan membawa sampah mereka sendiri.', '♻️']
    ],
    lesson: 'Menjaga kebersihan alam itu penting. Bawa pulang sampahmu.',
    val: { q: 'Apa yang dilakukan dengan sampah saat piknik?', a: 'Dibawa pulang atau dibuang ke tempat sampah', w: ['Dibuang ke danau', 'Ditinggal di tikar'] }
  }
];
