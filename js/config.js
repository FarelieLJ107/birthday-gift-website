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
    photo: "assets/images/profile.svg"
  },
  sender: {
    name: "Farelie"             // nama kamu (pengirim)
  },

  /* ---------- Tanggal penting ---------- */
  birthday: "1999-12-17",       // tanggal lahir; tahunnya dipakai untuk menghitung umur
  showAge: true,                // tampilkan "menuju 27" di dashboard
  firstMet: "2023-02-14",       // tanggal pertama kenal / mulai ngobrol / jadian

  /* ---------- Halaman pembuka ---------- */
  intro: {
    title: "Sebuah Kejutan Kecil Untukmu",
    subtitle: "Seseorang membuat sesuatu yang istimewa khusus untukmu.",
    button: "Buka Hadiahmu"
  },

  /* ---------- Dashboard ---------- */
  home: {
    greeting: "Halo, yang lagi ulang tahun",     // sapaan kecil di header
    headline: "Selamat Ulang Tahun, Orang Favoritku",
    heroPhoto: "assets/images/hero.svg",
    heroCaption: "hal terbaik yang pernah terjadi dalam hidupku",
    note: "Aku membuat buku kecil ini supaya kamu bisa membawa sepotong cerita kita ke mana pun kamu pergi. Pelan-pelan saja, buka setiap halamannya, dan ingat: setiap halaman ini tentang kamu."
  },

  /* ---------- Musik latar ----------
     Musik TIDAK diputar otomatis; penerima menekan tombol musik dulu. */
  music: {
    src: "assets/music/our-song.mp3",
    title: "Lagu Kita",
    artist: "untukmu, selalu",
    fallbackMelody: true,        // true = mainkan melodi music box jika file tidak ada
    playOnGiftOpen: true         // true = musik mulai saat tombol "Buka Hadiahmu" ditekan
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

  /* ---------- Momen Kecil (lini masa) ---------- */
  moments: [
    {
      date: "2023-02-14",
      title: "Hari Pertama Kita Ngobrol",
      photo: "assets/images/moment-01.svg",
      story: "Pesan pertama yang awalnya biasa saja. Siapa sangka obrolan kecil itu jadi awal dari semuanya.",
      sticker: "heart"
    },
    {
      date: "2023-02-18",
      title: "Video Call Pertama",
      photo: "assets/images/moment-02.svg",
      story: "Pertama kalinya mendengar suaramu dan melihat senyummu secara langsung, walau cuma lewat layar. Gugupnya masih kuingat.",
      sticker: "star"
    },
    {
      date: "2023-07-21",
      title: "Malam Ngobrol Sampai Lupa Waktu",
      photo: "assets/images/moment-03.svg",
      story: "Kota kita berbeda, tapi malam itu rasanya seperti duduk di ruangan yang sama. Tahu-tahu sudah pagi.",
      sticker: "flower"
    },
    {
      date: "2024-01-30",
      title: "Hal-Hal Kecil yang Kuingat",
      photo: "assets/images/moment-04.svg",
      story: "Caramu bilang 'bentar bentar bentar' sebelum cerita lucu. Notifikasi darimu yang selalu kutunggu. Suaramu yang mulai serak kalau sudah ngantuk. Aku ingat semuanya.",
      sticker: "sparkles"
    },
    {
      date: "today",                 // "today" = otomatis tanggal hari ini
      title: "Hari Ini, Hari Spesialmu",
      photo: "assets/images/moment-05.svg",
      story: "Hari ini aku mungkin belum bisa ada di sampingmu, tapi dari jauh pun kamu sedang dirayakan. Satu tahun lagi kamu ada di dunia ini, dan semoga tahun ini juga jadi tahun kita akhirnya bertemu.",
      sticker: "gift"
    }
  ],

  /* ---------- Alasan Aku Sayang Kamu ----------
     icon: heart | smile | sun | coffee | moon | flower | star | sparkles |
           book | music | shield | feather | camera | gift | clock                     */
  reasons: [
    { icon: "smile",    title: "Senyummu yang bikin lupa", description: "Kepala agak miring, senyumnya kecil, terus aku langsung lupa tadi mau ngomong apa." },
    { icon: "sparkles", title: "Tawamu yang nular",       description: "Kamu ketawa sampai matanya merem, dan aku di kotak kecil layar video call ikut ketawa padahal kita beda kota." },
    { icon: "camera",   title: "Kamu nggak takut kelihatan lucu", description: "Melet ke kamera, nyengir lebar di tengah delapan stiker kartun dirimu sendiri. Di depanku kamu nggak pernah jaim." },
    { icon: "moon",     title: "Video call malam kita",   description: "Kamera dari bawah, rambut agak berantakan, kaos santai. Kamu tetap mau video call apa adanya, dan itu yang bikin aku betah." },
    { icon: "sun",      title: "Kiriman Minggu pagimu",   description: "Hari Minggu, jam tujuh kurang seperempat, fotomu sudah masuk ke WhatsApp-ku. Cara paling enak buat mulai hari." },
    { icon: "flower",   title: "Kamu dan mawar merah",    description: "Helm masih terpasang, mawar merah di samping pipi, dan kamu tetap kelihatan manis." },
    { icon: "heart",    title: "Semangat darimu",         description: "“Semangat babab kerjanya, love u.” Satu kalimat pendek di Rabu malam, dan capekku langsung hilang setengah." },
    { icon: "feather",  title: "Kamu apa adanya",         description: "Poni berantakan, tangan di belakang kepala, tanpa pose ribet. Kamu kirim dirimu apa adanya, dan justru itu yang paling kusuka." },
    { icon: "clock",    title: "Kabarmu di jam berapa pun", description: "Pagi jam tujuh kurang seperempat, jam sembilan lewat, sampai malam hampir jam sembilan. Fotomu datang di jam yang beda-beda, dan semuanya kusimpan." },
    { icon: "book",     title: "Galeriku penuh kamu",     description: "Ada folder khusus namamu di HP-ku. Isinya sekarang jadi halaman-halaman di buku kecil ini." },
    { icon: "shield",   title: "Kamu terima aku apa adanya", description: "Kamu suka aku apa adanya, kamu menerima semua kekuranganku, dan kamu tetap mau sama aku yang banyak kurangnya ini." },
    { icon: "sparkles", title: "Karena kamu adalah kamu", description: "Nggak ada alasan yang cukup besar buat ini. Cuma kamu, seutuhnya, selalu." }
  ],

  /* ---------- Suratku ---------- */
  letter: {
    title: "Surat Khusus Untukmu",
    subtitle: "Disegel dengan cinta, hanya untuk dibuka olehmu.",
    button: "Buka Suratku",
    greeting: "Kestin sayang,",
    paragraphs: [
      "Selamat ulang tahun, sayang. Aku sudah menulis ulang surat ini lebih sering dari yang ingin kuakui, karena tidak ada kata yang terasa cukup besar untukmu.",
      "Terima kasih untuk setiap hari biasa yang kamu ubah menjadi sesuatu yang ingin kuingat. Untuk kesabaranmu, tawamu, obrolan tengah malam, dan pagi-pagi yang tenang.",
      "Semoga tahun ini lembut padamu. Semoga tahun ini memberimu semua yang sudah berani kamu harapkan, dan semoga aku bisa ada tepat di sampingmu untuk semuanya.",
      "Di mana pun kita berada dan sesibuk apa pun hidup nanti, tolong ingat ini: kamu sangat, sangat dicintai."
    ],
    closing: "Selamanya milikmu,",
    signature: "Farelie"
  },

  /* ---------- Kejutan Ulang Tahun ---------- */
  surprise: {
    title: "Satu Kejutan Terakhir",
    subtitle: "Kamu sudah sampai di halaman paling akhir.",
    button: "Buka Kadomu",
    message: "Selamat ulang tahun, Kestin! Terima kasih sudah menjadi bagian terindah dalam hidupku, walau dari jauh. Ini baru awal dari satu tahun lagi yang penuh dengan kita, dan semoga jadi tahun kita akhirnya bertemu.",
    photo: "assets/images/surprise-photo.svg",
    giftTitle: "Kadomu",
    giftDescription: "Kupon Hari Pertama Kita: saat kita akhirnya bertemu, hari itu sepenuhnya milikmu. Kamu yang pilih tempat, makanan, dan rencananya. Aku tinggal datang.",
    giftNote: "berlaku selamanya, termasuk satu pelukan yang sudah lama tertunda"
  },

  /* ---------- Misi Ulang Tahun: perburuan harta karun mini (3 token) ----------
     Quest 1  hiddenObject : ikon kecil tersembunyi di salah satu halaman.
                             page: "home" | "memories" | "moments" | "reasons" | "letter"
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
    subtitle: "Tiga tantangan kecil, tiga token, satu hadiah terakhir.",
    hiddenObject: {
      page: "moments",
      icon: "star",
      hint: "Ada bintang kecil yang bersembunyi di halaman Momen Kecil. Lihat baik-baik ✨",
      foundMessage: "Ketemu! Token 1 jadi milikmu."
    },
    trivia: {
      intro: "Cuma buat seru-seruan. Tidak ada orang yang salah di sini, paling cuma jawabannya.",
      questions: []
    },
    puzzle: {
      image: "assets/images/hero.svg",   // foto untuk puzzle (persegi lebih bagus)
      grid: 3,                           // 3 = 3×3 kotak (boleh 2 sampai 4)
      intro: "Ketuk dua potongan untuk menukarnya sampai gambarnya utuh lagi."
    },
    completeMessage: "Ketiga token sudah terkumpul. Hadiah terakhirmu sudah terbuka!"
  },

  /* ---------- Kue Ulang Tahun Interaktif ---------- */
  cake: {
    enabled: true,
    candles: 3,                          // jumlah lilin (1 sampai 9)
    wishMessage: "Pejamkan mata dan buat permohonan…",
    wishHint: "Pelan-pelan saja. Kalau sudah siap, tiup lilinnya.",
    celebrationTitle: "Selamat Ulang Tahun!",
    celebrationMessage: "Semoga setiap permohonan yang baru saja kamu buat menemukan jalannya padamu."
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
    subtitle: "Empat kotak kecil. Buka dengan urutan apa pun, kecuali yang terakhir.",
    items: [
      {
        id: "funny",
        type: "message",
        label: "Sesuatu yang konyol",
        title: "Hadiah Penuh Kekonyolan",
        message: "Peringatan: kotak ini berisi 100% kasih sayang, 0% kalori, dan tidak bisa dikembalikan.",
        insideJoke: "",
        note: "ketawa dulu, tanya belakangan"
      },
      {
        id: "memory",
        type: "photos",
        label: "Kenangan digital",
        title: "Kotak Kenangan Kecil",
        message: "Beberapa foto kamu yang selalu ingin kulihat lagi.",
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
        message: "Cari tempat yang tenang dan besarkan volumenya.",
        audio: "assets/audio/birthday-message.mp3",
        missingMessage: "Pesan suaranya masih direkam, coba lagi nanti ya ♡"
      },
      {
        id: "final",
        type: "letter",
        label: "Hadiah terakhir",
        title: "Satu Hal Kecil Terakhir",
        message: "Kamu sudah menemukan setiap token, menyelesaikan setiap puzzle, dan membuka setiap kotak. Tapi hadiah yang sebenarnya buatku adalah bisa merayakanmu, hari ini dan setiap tahun setelahnya.",
        signature: "",                   // kosong = pakai sender.name
        requiresQuest: true,
        lockedMessage: "Hadiah ini terbuka setelah kamu menyelesaikan Misi Ulang Tahun."
      }
    ]
  }
};
