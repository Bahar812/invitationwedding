// Semua konten undangan diatur dari file ini. Ganti sesuai kebutuhan.
// Foto ada di frontend/public/photos
const P = {
  duduk: '/photos/foto-1.webp', // mempelai pria duduk, wanita berdiri
  berdiri: '/photos/foto-2.webp', // pria berdiri, wanita duduk
  bergandeng: '/photos/foto-3.webp', // berdiri bergandengan
  lesehan: '/photos/foto-4.webp', // pria lesehan, wanita bersandar
  bersimpuh: '/photos/foto-5.webp', // berdampingan bersimpuh
  pmii: '/photos/foto-6.webp', // jas PMII
  pria: '/photos/mempelai-pria.webp',
  wanita: '/photos/mempelai-wanita.webp',
};

export const invitation = {
  groom: {
    nick: 'Fikri',
    name: 'Noer Fikri Arrosyid, S.AB',
    photo: P.pria,
    zoom: 1,
    focus: '50% 50%',
    parents: 'Putra dari Bapak M. Sholeh & Ibu Masripah',
  },
  bride: {
    nick: 'Tasyah',
    name: 'Aprilliyah Tasyah Salsahbila, S.Kom',
    photo: P.wanita,
    zoom: 1,
    focus: '50% 50%',
    parents: 'Putri dari Bapak (Alm) Sahroni & Ibu Suryani',
  },
  coverPhoto: P.bergandeng,
  closingPhoto: P.bersimpuh,
  // Waktu akad (zona WIB)
  date: '2027-01-06T08:00:00+07:00',
  dateText: 'Rabu, 6 Januari 2027',
  intro:
    'Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i serta kerabat sekalian untuk menghadiri acara pernikahan kami.',
  quote: {
    text: '"Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir."',
    source: 'QS. Ar-Rum: 21',
  },
  quote2: {
    text: '"Cinta sejati bukan tentang menemukan pasangan yang sempurna, melainkan belajar melihat pasangan yang tidak sempurna dengan cara yang sempurna."',
    source: 'Kata Bijak',
  },
  events: [
    {
      title: 'Akad Nikah',
      date: 'Rabu, 6 Januari 2027',
      time: 'Pukul : 08.00 WIB',
      start: '2027-01-06T08:00:00+07:00',
      place: 'KEDIAMAN MEMPELAI WANITA',
      address: 'Jl. Sidogiri Perum Sinari Blok B No. 326,\nDesa Sungiwetan, Kec. Pohjentrek,\nKab. Pasuruan',
      map: 'https://maps.google.com/?q=Jl+Sidogiri+Perum+Sinari+Blok+B+No+326+Sungiwetan+Pohjentrek+Pasuruan',
    },
    {
      title: 'Resepsi',
      date: 'Rabu, 6 Januari 2027',
      time: 'Pukul : 10.00 WIB – Selesai',
      start: '2027-01-06T10:00:00+07:00',
      place: 'KEDIAMAN MEMPELAI WANITA',
      address: 'Jl. Sidogiri Perum Sinari Blok B No. 326,\nDesa Sungiwetan, Kec. Pohjentrek,\nKab. Pasuruan',
      map: 'https://maps.google.com/?q=Jl+Sidogiri+Perum+Sinari+Blok+B+No+326+Sungiwetan+Pohjentrek+Pasuruan',
    },
    {
      title: 'Unduh Mantu',
      date: 'Kamis, 7 Januari 2027',
      time: '',
      start: '2027-01-07',
      place: 'KEDIAMAN MEMPELAI PRIA',
      address: 'Dsn. Karanglo, Desa Sebani,\nKec. Pandaan, Kab. Pasuruan',
      map: 'https://maps.google.com/?q=Dsn+Karanglo+Desa+Sebani+Pandaan+Pasuruan',
    },
  ],
  gift: {
    text: 'Doa restu Anda merupakan karunia yang sangat berarti bagi kami, dan jika memberi adalah ungkapan tanda kasih, Anda dapat memberi kado secara cashless.',
    accounts: [
      { bank: 'BCA', number: '0891750446', name: 'Aprilia Tasya Salsahbilla' },
      { bank: 'BRI', number: '0065 0104 4547 539', name: 'Aprilia Tasya Salsahbilla' },
      { bank: 'DANA', number: '082335129191', name: 'Aprilliyah Tasyah Salsahbila' },
    ],
  },
  gallery: [P.berdiri, P.duduk, P.lesehan, P.bergandeng, P.bersimpuh, P.pmii],
  story: {
    title: 'Love Story',
    subtitle: 'Dari Sidang Sampai Sah',
    photo: P.pmii,
    items: [
      {
        title: 'Dipertemukan di Forum Sidang',
        text: 'Awalnya tidak ada yang menyangka, jodoh justru dipertemukan di forum formal. Fikri ditugaskan oleh PC PMII Pasuruan menjadi Presidium Sidang di Universitas Merdeka Pasuruan, datang dengan kemeja rapi, map sidang, dan palu sidang di tangan. Tasyah hadir sebagai peserta. Baginya, Fikri hanyalah "Kak Presidium" yang tegas, sedikit kaku, tapi berwibawa. Selesai sidang, tak ada obrolan lebih.',
      },
      {
        title: 'Ajakan Mengenal Lebih Dalam',
        text: 'Takdir ternyata tidak selesai di palu ketuk tiga kali. Jelang satu minggu setelah sidang, Fikri mengajak Tasyah keluar. "Bisa keluar gak entah nonton kek atau apa? Sekadar ingin mengenal lebih dalam."',
      },
      {
        title: 'Obrolan di Warung Kopi',
        text: 'Dari yang awalnya canggung membahas AD/ART dan PMII, obrolan melebar ke keluarga, mimpi, dan cita-cita setelah berproses. Di warung kopi sederhana itu Tasyah sadar, di balik tegasnya seorang presidium ada sosok yang sangat menghargai perempuan dan punya visi masa depan yang jelas. Sejak hari itu, mereka tak lagi bicara tentang persidangan, tapi tentang masa depan.',
      },
      {
        title: 'Niat yang Tulus',
        text: 'Tanpa romansa berlebihan, Fikri datang secara pribadi ke rumah. Duduk sopan di hadapan orang tua Tasyah, tanpa kata-kata puitis, ia hanya berkata, "Saya ingin menyempurnakan separuh agama bersama putri Ibu." Air mata haru pun tak terbendung.',
      },
      {
        title: 'SAH',
        text: 'Dan hari ini, cerita itu berakhir dengan satu kata yang paling indah: SAH. Dari yang awalnya dipertemukan karena tugas organisasi, kini dipertemukan untuk sehidup semati. Terima kasih, PMII, kalian menjadi saksi awal cinta kami.',
      },
    ],
  },
  closing:
    'Merupakan suatu kehormatan dan kebahagiaan bagi kami, apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Atas kehadiran dan doa restunya, kami mengucapkan terima kasih.',
  // Taruh file musik di frontend/public/music.mp3
  music: '/music.mp3',
};
