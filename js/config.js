/* ==========================================================================
   config.js: SATU-SATUNYA FILE YANG PERLU KAMU EDIT
   --------------------------------------------------------------------------
   Semua nama, tanggal, foto, cerita, alasan, surat, kejutan, dan musik
   diatur di sini. Ganti teks di dalam tanda kutip, simpan, lalu refresh.

   Foto  : taruh file di  assets/images/  lalu tulis path-nya, misal
           "assets/images/kita-di-pantai.jpg"  (jpg / png / webp / svg).
   Musik : taruh file di  assets/music/   lalu tulis path-nya di `music.src`.
   Tanggal: format "YYYY-MM-DD", misal "2026-11-12".

   Jika foto tidak ditemukan, website otomatis menampilkan placeholder.
   Jika musik tidak ditemukan, website memainkan melodi "music box" lembut.
   ========================================================================== */

window.BIRTHDAY_CONFIG = {
  /* ---------- Orang-orang ---------- */
  partner: {
    name: "Dyah Nuriah Kusumawati", // nama lengkap
    nickname: "Kestin",         // nama panggilan (dipakai di sebagian besar tempat)
    photo: "assets/images/kestin-profil.jpg"
  },
  sender: {
    name: "Farelie"             // nama kamu (pengirim)
  },

  /* ---------- Tanggal penting ---------- */
  birthday: "1999-12-17",       // tanggal lahir; tahunnya dipakai untuk menghitung umur
  showAge: true,                // tampilkan "menuju 27" di dashboard
  firstMet: "2026-03-22",       // tanggal pertama kenal / mulai ngobrol / jadian

  /* ---------- Halaman pembuka ---------- */
  intro: {
    title: "Ada Kejutan Kecil Buat Kamu",
    subtitle: "Ada yang diam-diam nyiapin ini khusus buat kamu.",
    button: "Buka Hadiahnya"
  },

  /* ---------- Dashboard ---------- */
  home: {
    greeting: "Halo, yang lagi ulang tahun",     // sapaan kecil di header
    headline: "Selamat Ulang Tahun, Orang Favoritku",
    heroPhoto: "assets/images/kestin-foto-utama.jpg",
    heroCaption: "orang yang paling sering bikin aku senyum",
    note: "Aku bikin buku kecil ini biar kamu bisa bawa sedikit cerita kita ke mana aja. Bukanya pelan-pelan aja ya, satu-satu, soalnya semua halamannya tentang kamu."
  },

  /* ---------- Musik latar ----------
     Musik TIDAK diputar otomatis; penerima menekan tombol musik dulu. */
  music: {
    src: "assets/music/our-song.mp3",
    title: "Lagu Kita",
    artist: "buat kamu, selalu",
    fallbackMelody: true,        // true = mainkan melodi music box jika file tidak ada
    playOnGiftOpen: true         // true = musik mulai saat tombol "Buka Hadiahnya" ditekan
  },

  /* ---------- Galeri Kamu: "Potret Kesayanganku" (galeri + halaman detail) ----------
     Isi dengan FOTO PASANGANMU (selfie, foto yang dia kirim, screenshot video call, dst).
     Semua teks di bawah adalah CONTOH, ganti dengan kata-katamu sendiri.

     title       : judul foto
     date        : tanggal foto (YYYY-MM-DD)
     tag         : album / kategori untuk filter di atas galeri
     size        : "normal" | "tall" | "wide"  (bentuk kartu di grid)
     photo       : path foto di assets/images/
     caption     : kalimat singkat, kenapa kamu suka foto ini
     story       : cerita lebih panjang di halaman detail
     note        : catatan tulisan tangan (kosong = tidak ditampilkan)
     location    : asal foto, misal "Dikirim lewat WhatsApp" (kosong = tidak ditampilkan)
     extraPhotos : foto tambahan di halaman detail (boleh kosong [])                    */
  memories: [
    {
      id: "senyum-favorit",
      title: "Senyum Favoritku",
      date: "2026-05-18",
      tag: "Senyummu",
      size: "tall",
      photo: "assets/images/kestin-senyum-favorit.jpg",
      caption: "Kepalamu agak miring, senyumnya kecil, terus aku langsung lupa tadi mau ngomong apa.",
      story: "Lampu di belakangmu sampai blur semua, jadi yang kelihatan jelas cuma senyummu. Foto ini yang paling sering kubuka kalau lagi kangen, soalnya pas lihat ini kamu rasanya nggak sejauh itu.",
      note: "kemeja putih + senyum ini = kombinasi favoritku.",
      location: "Dikirim lewat WhatsApp",
      extraPhotos: []
    },
    {
      id: "selfie-pagi",
      title: "Selfie Saat Ibadah",
      date: "2026-09-27",
      tag: "Selfie",
      size: "normal",
      photo: "assets/images/kestin-selfie-ibadah.jpg",
      caption: "Minggu pagi, kemeja garis-garis, kalung salib kecil, senyum tipis ke kamera.",
      story: "Hari Minggu, jam tujuh kurang seperempat pagi, foto ini masuk ke WhatsApp-ku. Rambutmu terurai, kalung salib kecil kelihatan di balik kerah, dan matamu lurus ke kamera.",
      note: "foto Minggu pagi yang kusimpan baik-baik.",
      location: "Dikirim lewat WhatsApp",
      extraPhotos: []
    },
    {
      id: "tawa-lepas",
      title: "Tawa yang Tertangkap Kamera",
      date: "2026-10-22",
      tag: "Video Call",
      size: "tall",
      photo: "assets/images/kestin-tawa-video-call.jpg",
      caption: "Ketawa sampai matanya merem dan kepalanya mundur ke belakang.",
      story: "Kotak kecil di pojok kanan atas itu aku, yang juga nggak bisa berhenti ketawa padahal kita lagi di kota yang beda. Ketawamu nular sampai ke layarku.",
      note: "screenshot paling berisik di galeriku.",
      location: "Dari rekaman layar video call kita",
      extraPhotos: []
    },
    {
      id: "video-call",
      title: "Dari Layar Video Call",
      date: "2026-05-17",
      tag: "Video Call",
      size: "tall",
      photo: "assets/images/kestin-dari-layar-video-call.jpg",
      caption: "Kamera dari bawah, kaos hijau mint, rambut agak berantakan, matamu lagi lihat ke layar.",
      story: "Hampir jam sepuluh malam, telepon kita baru jalan enam menit. HP-mu dipegang rendah, jadi yang kelihatan dagu, kalung kecil, sama langit-langit putih di belakangmu. Aku di kotak kecil pojok kanan itu masih ngomong waktu diam-diam pencet tombol screenshot.",
      note: "screenshot diam-diam, maaf ya.",
      location: "Tangkapan layar video call WhatsApp",
      extraPhotos: []
    },
    {
      id: "gaya-andalan",
      title: "Gaya Andalanmu",
      date: "2026-10-04",
      tag: "Selfie",
      size: "tall",
      photo: "assets/images/kestin-gaya-andalan.jpg",
      caption: "Melet sedikit, mata lurus ke kamera, kemeja putih dan kalung salib kecil.",
      story: "Minggu pagi, jam sembilan lewat dua puluh, foto ini masuk ke WhatsApp-ku. Di belakangmu ada deretan bangku kayu panjang, dan di depan kamera kamu malah keluarin ujung lidah.",
      note: "jangan pernah ganti pose ini.",
      location: "Dikirim lewat WhatsApp",
      extraPhotos: []
    },
    {
      id: "ekspresi-lucu",
      title: "Ekspresi Paling Lucu",
      date: "2026-08-03",
      tag: "Lucu",
      size: "tall",
      photo: "assets/images/kestin-ekspresi-stiker.jpg",
      caption: "Difoto dari atas, nyengir lebar ke kamera, terus dikelilingi delapan versi kartun dirimu sendiri.",
      story: "Ada yang melambai, ada yang ngintip dari balik dinding, ada yang matanya jadi hati, ada juga yang monyong minta dicium. Semua panahnya nunjuk ke tengah, dan memang yang paling lucu yang asli, senyumnya paling lebar.",
      note: "kalau disuruh pilih satu stiker, aku ambil yang tengah.",
      location: "Foto edit dengan stiker kartun",
      extraPhotos: []
    },
    {
      id: "senyum-malu",
      title: "Mawar Kesayangan",
      date: "2026-04-18",
      tag: "Selfie",
      size: "tall",
      photo: "assets/images/kestin-mawar-merah.jpg",
      caption: "Helm masih terpasang, kacanya diangkat, setangkai mawar merah di samping pipi.",
      story: "Kamu selfie di luar, cahaya matahari dari atas sampai bikin garis terang di foto. Mawarnya masih dibungkus plastik bening dan pita putih, kamu pegang dekat wajah, dan matamu lurus ke kamera.",
      note: "mawarnya cantik, yang pegang lebih cantik.",
      location: "Dikirim lewat WhatsApp",
      extraPhotos: []
    },
    {
      id: "selamat-malam",
      title: "Selamat Malam Versi Kamu",
      date: "2026-05-13",
      tag: "Senyummu",
      size: "normal",
      photo: "assets/images/kestin-semangat-kerja.jpg",
      caption: "Pesan yang ikut terkirim: “Semangat babab kerjanya, love u”",
      story: "Rabu malam, hampir jam sembilan, foto ini masuk ke WhatsApp-ku bareng pesan semangat buat kerjaku. Satu tangan di belakang kepala, poni agak berantakan, anting dan kalung salib kecil, terus senyum tipis ke kamera.",
      note: "love u too, sayang.",
      location: "Dikirim lewat WhatsApp",
      extraPhotos: []
    }
  ],

  /* ---------- Alasan Aku Sayang Kamu ----------
     icon: heart | smile | sun | coffee | moon | flower | star | sparkles |
           book | music | shield | feather | camera | gift | clock                     */
  reasons: [
    { icon: "smile",    title: "Senyummu",                  description: "Senyummu tuh simpel, tapi tiap lihat, aku langsung lupa tadi lagi mikirin apa." },
    { icon: "sparkles", title: "Tawamu",                    description: "Dengar kamu ketawa, walaupun cuma lewat layar HP, hariku langsung kerasa lebih enteng." },
    { icon: "camera",   title: "Kamu yang ceria",           description: "Kamu nggak pernah jaim di depanku, dan sisi konyolmu itu malah bikin aku makin sayang." },
    { icon: "moon",     title: "Kamu selalu ada",           description: "Jarak kita jauh, tapi kamu tetap nyempetin video call buat nemenin aku." },
    { icon: "sun",      title: "Kabar darimu",              description: "Satu pesan atau foto darimu pagi-pagi udah cukup bikin aku semangat seharian." },
    { icon: "flower",   title: "Cantik dengan caramu",      description: "Lagi pakai helm atau poninya lagi berantakan, kamu tetap cantik buatku." },
    { icon: "heart",    title: "Perhatianmu",               description: "Kamu selalu sayang sama aku, nyemangatin aku, sampai khawatirin aku juga. Tiap kamu kayak gitu, capek, lelah, sama letihku langsung hilang seketika." },
    { icon: "feather",  title: "Kamu apa adanya",           description: "Kamu nggak pernah pura-pura jadi orang lain di depanku, dan itu yang paling aku suka dari kamu." },
    { icon: "clock",    title: "Kamu selalu ngabarin",      description: "Pagi atau malam, kamu selalu nyempetin ngabarin aku, dan aku selalu seneng tiap ada kabar darimu." },
    { icon: "book",     title: "Galeriku penuh kamu",       description: "Galeri HP-ku isinya kamu semua, dan tiap kubuka aku jadi kangen." },
    { icon: "shield",   title: "Kamu terima aku apa adanya", description: "Kamu suka aku apa adanya dan nerima semua kekuranganku. Makasih ya udah mau sama aku yang masih banyak kurangnya ini." },
    { icon: "sparkles", title: "Karena kamu ya kamu",       description: "Yang ini nggak ada penjelasannya, aku sayang aja sama kamu." }
  ],

  /* ---------- Suratku ---------- */
  letter: {
    title: "Surat Buat Kamu",
    subtitle: "Cuma kamu yang boleh buka surat ini.",
    button: "Buka Suratnya",
    greeting: "Kestin sayang,",
    paragraphs: [
      "Selamat ulang tahun, sayang. Surat ini udah kutulis ulang lebih sering dari yang mau kuakui, soalnya rasanya nggak ada kata-kata yang cukup buat kamu.",
      "Makasih ya, gara-gara kamu hari-hari biasaku jadi hari yang pengen aku inget terus. Makasih juga buat sabarmu, ketawamu, obrolan kita tengah malam, sama pagi-pagi yang tenang.",
      "Semoga tahun ini baik sama kamu, semua yang kamu harapin pelan-pelan kesampaian, dan aku bisa ada di sebelahmu pas semua itu kejadian.",
      "Nanti kita lagi di mana pun dan sesibuk apa pun, tolong inget satu hal ini: aku sayang banget sama kamu."
    ],
    closing: "Punyamu, selamanya,",
    signature: "Farelie"
  },

  /* ---------- Kejutan Ulang Tahun ---------- */
  surprise: {
    title: "Satu Kejutan Lagi",
    subtitle: "Kamu udah sampai di halaman terakhir.",
    button: "Buka Kadonya",
    message: "Selamat ulang tahun, Kestin! Makasih udah jadi bagian paling indah di hidupku, walaupun dari jauh. Semoga setahun ke depan isinya banyak cerita kita, dan semoga tahun ini kita akhirnya ketemu.",
    photo: "assets/images/kestin-kejutan.jpg",
    giftTitle: "Kadomu",
    giftDescription: "Kupon Hari Pertama Kita. Pas kita akhirnya ketemu nanti, hari itu punya kamu sepenuhnya: mau ke mana, makan apa, ngapain aja, kamu yang atur. Aku tinggal datang.",
    giftNote: "berlaku selamanya, termasuk satu pelukan yang udah kelamaan ketunda"
  },

  /* ---------- Misi Ulang Tahun: berburu harta karun kecil-kecilan (3 token) ----------
     Quest 1  hiddenObject : ikon kecil tersembunyi di salah satu halaman.
                             page: "home" | "memories" | "reasons" | "letter"
                             icon: "star" | "heart" | "gift" | "sparkles" | "flower"
     Quest 2  trivia       : kuis ringan. Kosongkan `questions` ([]) agar pertanyaan
                             dibuat OTOMATIS dari isi config ini (tanggal pertama
                             kenal, album/`tag` di `memories`, daftar `reasons`), jadi
                             tidak ada jawaban yang dikarang. Isi sendiri dengan format:
                             { question: "...", options: ["A","B","C"], answer: 0 }
                             (answer = nomor urut jawaban benar, mulai dari 0).
     Quest 3  puzzle       : susun ulang potongan foto (ketuk 2 kotak untuk menukar). */
  quest: {
    enabled: true,
    title: "Misi Ulang Tahun",
    subtitle: "Ada tiga tantangan kecil. Tiap beres satu kamu dapat token, dan kalau tokennya udah lengkap, hadiah terakhirnya kebuka.",
    hiddenObject: {
      page: "reasons",
      icon: "star",
      hint: "Ada bintang kecil ngumpet di halaman Alasan Aku Sayang Kamu. Coba cari pelan-pelan ✨",
      foundMessage: "Ketemu! Token pertama buat kamu."
    },
    trivia: {
      intro: "Santai aja, ini cuma buat seru-seruan. Salah jawab juga nggak apa-apa, tinggal coba lagi.",
      questions: []
    },
    puzzle: {
      image: "assets/images/puzzle-foto.jpg",   // foto untuk puzzle (persegi lebih bagus)
      grid: 3,                           // 3 = 3×3 kotak (boleh 2 sampai 4)
      intro: "Ketuk dua potongan buat nuker posisinya, terus lanjut sampai gambarnya utuh lagi."
    },
    completeMessage: "Tiga token udah kamu kumpulin semua, hadiah terakhirmu sekarang kebuka!"
  },

  /* ---------- Kue Ulang Tahun Interaktif ---------- */
  cake: {
    enabled: true,
    candles: 3,                          // jumlah lilin (1 sampai 9)
    wishMessage: "Tutup mata dulu, terus bikin permohonan…",
    wishHint: "Nggak usah buru-buru. Kalau udah siap, tiup lilinnya.",
    celebrationTitle: "Selamat Ulang Tahun!",
    celebrationMessage: "Semoga semua yang barusan kamu minta beneran kesampaian."
  },

  /* ---------- Koleksi Hadiah Ulang Tahun ----------
     type: "message" | "photos" | "audio" | "letter"
     Semua teks & file bisa diganti tanpa mengubah kode. Isi `insideJoke`
     dengan lelucon pribadi kalian (kosong = tidak ditampilkan).
     Audio: taruh file di assets/audio/ lalu tulis path-nya di `audio`.
     Gift dengan `requiresQuest: true` baru terbuka setelah Misi Ulang Tahun selesai. */
  gifts: {
    enabled: true,
    title: "Hadiah Ulang Tahunmu",
    subtitle: "Ada empat kotak kecil. Boleh dibuka acak, cuma yang terakhir harus nunggu dulu.",
    items: [
      {
        id: "funny",
        type: "message",
        label: "Sesuatu yang konyol",
        title: "Hadiah Penuh Kekonyolan",
        message: "Peringatan: kotak ini isinya 100% sayang, 0% kalori, dan nggak bisa dikembaliin.",
        insideJoke: "",
        note: "ketawa dulu, tanya belakangan"
      },
      {
        id: "memory",
        type: "photos",
        label: "Kenangan digital",
        title: "Kotak Kenangan Kecil",
        message: "Foto-foto kamu yang nggak pernah bosen aku lihat.",
        photos: [
          { src: "assets/images/kestin-senyum-favorit.jpg", caption: "Senyum Favoritku" },
          { src: "assets/images/kestin-tawa-video-call.jpg", caption: "Tawa yang Tertangkap Kamera" },
          { src: "assets/images/kestin-mawar-merah.jpg", caption: "Mawar Kesayangan" }
        ]
      },
      {
        id: "voice",
        type: "audio",
        label: "Tekan putar",
        title: "Pesan Suara Untukmu",
        message: "Cari tempat yang sepi dulu, terus gedein volumenya.",
        audio: "assets/audio/birthday-message.mp3",
        missingMessage: "Pesan suaranya masih direkam, nanti cek lagi ya ♡"
      },
      {
        id: "final",
        type: "letter",
        label: "Hadiah terakhir",
        title: "Satu Hal Kecil Terakhir",
        message: "Semua token udah kamu temuin dan semua kotaknya udah kebuka. Buatku sendiri, bisa ngerayain ulang tahunmu hari ini dan tiap tahun setelahnya itu udah jadi hadiah.",
        signature: "",                   // kosong = pakai sender.name
        requiresQuest: true,
        lockedMessage: "Yang ini baru kebuka kalau Misi Ulang Tahun udah kamu selesaiin."
      }
    ]
  }
};
