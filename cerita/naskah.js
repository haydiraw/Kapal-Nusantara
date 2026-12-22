// Naskah Story Mode: semua dialog Tahap 1 sampai 8, sesuai "Naskah Story Mode Kapal Nusantara, Draf 2".
// Untuk mengubah kata-kata dialog, cukup ubah file ini. Aturan dan angka misi ada di cerita.js dan tahap-lanjut.js.
// Satu baris dialog = ['Nama tokoh', 'ucapan']; null sebagai nama = narasi; isian ketiga = syarat tampil (lihat SYARAT_DIALOG).
// Kunci tiap misi: tawar = teks di Rumah Gubernur, terima = setelah tugas diterima, lapor = saat melapor,
// seru = sebelum bertarung, usai = setelah menang. Kunci lain adalah adegan di pelabuhan:
// ucap = teks sebelum barang diserahkan, dialog = percakapan sesudahnya.
const NASKAH = {

  // ---------- Tahap 1: Layar Pertama ----------
  1: {
    pembuka: [
      [null, 'Pagi di dermaga Gresik. Sebuah kapal kecil tanpa lambang istana tertambat di ujung dermaga.'],
      ['Ki Darma', 'Di istana semua orang menunduk padamu, Hasyim. Laut tidak peduli siapa ayahmu. Laut hanya peduli apa yang kau bawa dan ke mana kau membawanya.'],
      ['Hasyim', 'Kak Ilyas dulu berangkat dari dermaga ini juga, Ki?'],
      ['Ki Darma', 'Dari tempat kau berdiri sekarang. Setahun lalu, dengan Sekar Laut.'],
      ['Hasyim', 'Semua orang bilang badai. Tidak ada yang mau bercerita lebih dari itu.'],
      ['Ki Darma', 'Karena itu kau mau berlayar?'],
      ['Hasyim', 'Karena itu. Dan karena makanan istana membosankan.'],
      ['Ki Darma', 'Jujur. Itu modal yang bagus. Ayahmu menunggu di Rumah Gubernur. Temui dia untuk tugas pertamamu.']
    ],
    // Misi 1: Beras untuk Banjarmasin
    1: {
      tawar: 'Kau ingin hidup di laut? Buktikan dulu. Banjarmasin sedang kekurangan beras. Bawa 10 karung ke sana untuk Gubernur Banjarmasin.',
      terima: [
        ['Hasyim', 'Kenapa kapalku tidak memakai lambang Gresik, Ayah?'],
        ['Gubernur Gresik', 'Kapal terakhir yang memakainya tidak pernah pulang. Berangkatlah sebagai saudagar biasa.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Beras itu sampai dengan selamat. Awal yang baik, Nak.'],
        ['Hasyim', 'Gubernur Banjarmasin menitip salam. Katanya aku mirip seorang nakhoda muda.'],
        [null, 'Gubernur Gresik memandang ke luar jendela, ke arah laut.'],
        ['Gubernur Gresik', 'Ambil upahmu. Masih ada tugas lain.']
      ],
      banjarmasin: {
        ucap: 'Kau membawa beras dari Gresik? Rakyat kami sudah menunggu.',
        dialog: [
          ['Hasyim', 'Sepuluh karung, Tuan. Masih kering semua.'],
          ['Gubernur Banjarmasin', 'Beras ini akan memberi makan banyak keluarga. Wajahmu mengingatkanku pada seorang nakhoda muda dari Gresik. Sampaikan salamku untuk ayahmu.']
        ]
      }
    },
    // Misi 2: Bajak Laut di Jalur Makassar
    2: {
      tawar: 'Kapal dagang kita dirampok di jalur Makassar. Berlayarlah ke sana dan kalahkan bajak laut itu. Laut tidak selalu setenang jalur Banjarmasin.',
      terima: [
        ['Hasyim', 'Aku belum pernah memimpin pertempuran, Ayah.'],
        ['Ki Darma', 'Pilih sasaranmu, lalu percayakan sisanya pada awak meriam. Kalau keadaan buruk, tidak ada salahnya kabur.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Kabar kemenanganmu sudah sampai ke istana. Jalur Makassar aman lagi.'],
        ['Hasyim', 'Tanganku masih gemetar, Ayah.'],
        ['Gubernur Gresik', 'Bagus. Orang yang tidak pernah gemetar di laut biasanya tidak pulang.']
      ],
      seru: [
        ['Hasyim', 'Itu perampoknya. Semua ke posisi!']
      ]
    },
    // Misi 3: Dua Bajak Laut
    3: {
      tawar: 'Bajak laut makin berani. Kalahkan dua kapal mereka, ke mana pun kau berlayar. Sekali berlayar, kau hanya akan bertemu satu kapal.',
      terima: [
        ['Hasyim', 'Dua? Yang kemarin saja sudah membuat layarku bolong.'],
        ['Gubernur Gresik', 'Perbaiki kapalmu di Bengkel Kapal sebelum berangkat. Saudagar yang baik merawat kapalnya lebih dulu daripada dirinya.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Untung pertamamu kecil, tapi itu milikmu sendiri. Jangan senang dulu. Juragan Basir, kepala para saudagar Gresik, belum percaya anak istana bisa bertahan di laut.'],
        ['Hasyim', 'Biar dia lihat sendiri nanti. Ayah, satu hal lagi. Apa yang dibawa Kak Ilyas malam itu?'],
        ['Gubernur Gresik', 'Laut sudah mengambil satu anakku, Hasyim. Jangan beri laut alasan untuk mengambil satu lagi.'],
        ['Tahap 1 Selesai', 'Pelabuhan Banten kini terbuka.']
      ]
    }
  },

  // ---------- Tahap 2: Ujian Saudagar ----------
  2: {
    pembuka: [
      [null, 'Balai saudagar Gresik. Juragan Basir membuka buku catatan yang tebal di meja.'],
      ['Juragan Basir', 'Anak gubernur yang pandai berdagang belum tentu peduli pada rakyat dan laut kita. Kerjakan tugas dari ayahmu, baru aku percaya kau saudagar sejati.'],
      ['Hasyim', 'Buku itu mencatat apa saja, Juragan?'],
      ['Juragan Basir', 'Semua kapal yang masuk ke Gresik, muatannya, dan cuacanya. Dua puluh tahun.'],
      ['Hasyim', 'Termasuk malam Sekar Laut hilang?'],
      ['Juragan Basir', 'Selesaikan dulu tugasmu. Buku ini bukan untuk orang yang baru belajar berlayar.'],
      ['Ki Darma', 'Jangan hanya bolak-balik beras. Lihat harga di tiap bandar. Kain dan kayu bisa memberi untung lebih besar.']
    ],
    // Misi 1: Santunan untuk Rakyat
    1: {
      tawar: 'Musim paceklik membuat banyak keluarga di Gresik kesusahan. Saudagar sejati tidak hanya mencari untung untuk dirinya. Kumpulkan 3.000 koin untuk santunan rakyat.',
      terima: [
        ['Hasyim', 'Tiga ribu? Itu hampir semua yang kupunya.'],
        ['Gubernur Gresik', 'Saat paceklik, rakyat membagi beras terakhirnya dengan tetangga. Sekarang giliranmu.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Santunan ini akan sampai ke tangan rakyat yang membutuhkan. Ayah bangga padamu, Nak. Ambil ini untuk modalmu.'],
        ['Hasyim', 'Aku memberi tiga ribu, Ayah memberiku empat ribu?'],
        ['Gubernur Gresik', 'Pelajaran pertama: kebaikan yang jujur akan kembali. Pelajaran kedua: jangan pernah mengharapkannya.']
      ]
    },
    // Misi 2: Garam Banten Terbaik
    2: {
      tawar: 'Gubernur Palembang memesan garam terbaik dari Banten. Belilah 10 karung garam di Pasar Banten dan antarkan kepadanya.',
      terima: [
        ['Hasyim', 'Garam ya garam, Ayah. Apa bedanya garam Banten?'],
        ['Gubernur Gresik', 'Katakan itu di depan Gubernur Palembang, dan kau akan pulang berenang.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Gubernur Palembang mengirim surat. Katanya garam itu yang terbaik yang pernah ia terima.'],
        ['Hasyim', 'Beliau menimbangnya dua kali, Ayah. Seperti tidak percaya.'],
        ['Gubernur Gresik', 'Belakangan ini banyak karung yang kurang isinya. Belum ada yang tahu sebabnya.']
      ],
      palembang: {
        ucap: 'Garam dari Banten? Aku sudah lama menunggunya.',
        dialog: [
          ['Hasyim', 'Sepuluh karung. Silakan ditimbang, Tuan.'],
          ['Gubernur Palembang', 'Tidak kurang segenggam pun! Kau tahu betapa jarangnya itu sekarang? Sampaikan salamku untuk Gubernur Gresik.']
        ]
      }
    },
    // Misi 3: Redakan Ketegangan Laut Borneo
    3: {
      tawar: 'Bajak laut membuat laut Borneo tegang. Para nelayan takut melaut. Kalahkan tiga hadangan mereka, ke mana pun kau berlayar.',
      terima: [
        ['Ki Darma', 'Dua yang pertama biasanya sendirian. Yang ketiga, kudengar, membawa teman.'],
        ['Hasyim', 'Ki tahu dari mana?'],
        ['Ki Darma', 'Syahbandar tidak pernah tidur, Nak. Cuma memejamkan mata.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Laut Borneo tenang kembali. Para nelayan sudah berani melaut.'],
        [null, 'Sore itu, di balai saudagar.'],
        ['Juragan Basir', 'Kau peduli pada rakyat, jujur dalam dagang, dan berani di laut. Mulai hari ini, aku menganggapmu saudagar sejati.'],
        ['Hasyim', 'Kalau begitu, buku catatan itu, Juragan.'],
        [null, 'Juragan Basir membuka satu halaman dan memutarnya ke arah Hasyim.'],
        ['Juragan Basir', 'Malam Sekar Laut hilang, tujuh kapal masuk ke Gresik dari jalur yang sama. Semuanya mencatat langit cerah.'],
        ['Hasyim', 'Jadi tidak ada badai.'],
        ['Juragan Basir', 'Aku hanya mencatat, Hasyim. Yang bertanya itu tugasmu.'],
        ['Tahap 2 Selesai', 'Pelabuhan Malaka kini terbuka. Kemiri kini dijual di pasar.']
      ],
      seru: [
        ['Hasyim', 'Dua kapal sekaligus. Ki Darma benar lagi.']
      ]
    },
    // Misi sampingan: Antar Pesanan Misterius
    samp: {
      tawar: 'Ada pesanan dari seseorang yang tak mau disebut namanya. Ia meminta 5 karung ikan asin dari Banjarmasin dan 10 karung beras dari Gresik. Maukah kau mengantarnya?',
      terima: [
        ['Hasyim', 'Kenapa ia tidak mau disebut namanya?'],
        ['Gubernur Palembang', 'Katanya, belum waktunya.']
      ],
      lapor: [
        ['Gubernur Palembang', 'Pemesannya meminta aku menyerahkan cincin ini kepadamu. Katanya, saudagar yang jujur pantas mendapat untung lebih.'],
        ['Hasyim', 'Siapa orangnya, Tuan?'],
        ['Gubernur Palembang', 'Seorang nakhoda. Hanya itu yang boleh kukatakan.']
      ]
    }
  },

  // ---------- Tahap 3: Jalur Lada ----------
  3: {
    pembuka: [
      [null, 'Dermaga Gresik. Sebuah kapal besar berlambang garuda emas melintas di kejauhan.'],
      ['Gubernur Gresik', 'Juragan Basir sudah mengakuimu saudagar sejati, Nak. Sekarang jalur barat menunggumu. Tapi berhati-hatilah dengan Rangga Wisesa, pemilik kapal itu.'],
      ['Hasyim', 'Siapa dia, Ayah?'],
      ['Gubernur Gresik', 'Saudagar terkaya di jalur lada. Separuh bandar berutang kepadanya, dan separuhnya lagi takut kepadanya.'],
      ['Hasyim', 'Gresik termasuk yang mana?'],
      ['Gubernur Gresik', 'Gresik tidak berutang. Dan Ayah ingin tetap begitu.']
    ],
    // Misi 1: Kemiri Malaka Josjis
    1: {
      tawar: 'Gubernur Banten memesan kemiri dari Malaka, yang paling harum di seluruh Nusantara. Belilah 30 karung kemiri di Pasar Malaka dan antarkan kepadanya.',
      terima: [
        ['Hasyim', 'Paling harum di seluruh Nusantara? Kata siapa?'],
        ['Gubernur Gresik', 'Kata juru masak Gubernur Banten. Jangan dibantah. Dia yang memegang pisau.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Gubernur Banten berterima kasih. Katanya kemiri itu membuat masakan istana Banten makin harum.'],
        ['Hasyim', 'Aku bertemu Rangga Wisesa di sana. Ia mengenal Kak Ilyas.'],
        ['Gubernur Gresik', 'Semua orang di jalur lada mengenal kakakmu. Jauhi Rangga, Hasyim.']
      ],
      rangga: [
        [null, 'Seorang saudagar berpakaian mewah lewat di dermaga Banten, diiringi para pengawal.'],
        ['Rangga Wisesa', 'Hasyim, bukan? Anak gubernur yang bermain jadi saudagar. Namaku Rangga Wisesa.'],
        ['Hasyim', 'Aku tidak sedang bermain, Tuan.'],
        ['Rangga Wisesa', 'Ilyas dulu juga berkata begitu. Keras kepala. Sayang sekali, layar yang sudah terbakar tidak bisa membawa siapa pun pulang.'],
        [null, 'Rangga menepuk bahu Hasyim, lalu pergi bersama pengawalnya.']
      ],
      banten: {
        ucap: 'Kemiri dari Malaka? Juru masak istana sudah menunggu.',
        dialog: [
          ['Gubernur Banten', 'Kemiri Malaka! Memang josjis!'],
          ['Hasyim', 'Josjis, Tuan?'],
          ['Gubernur Banten', 'Artinya luar biasa enak. Baru saja kuciptakan. Terima kasih, saudagar muda.']
        ]
      }
    },
    // Misi 2: Cari Gelang Pangeran Banjarmasin
    2: {
      tawar: 'Gelang pusaka pangeran Banjarmasin dicuri bajak laut. Kabarnya mereka bersembunyi di jalur Palembang–Makassar. Rebut kembali gelang itu dan kembalikan kepada Gubernur Banjarmasin.',
      terima: [
        ['Hasyim', 'Laut seluas ini, dan kita tahu persis jalurnya?'],
        ['Gubernur Gresik', 'Pencuri yang sombong suka bercerita. Seluruh dermaga Palembang sudah mendengarnya.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Pangeran Banjarmasin mengirim salam. Gelang pusakanya kembali berkat dirimu, Nak.'],
        ['Hasyim', 'Empat kapal hanya untuk menjaga satu gelang, Ayah. Siapa yang sanggup membiayai itu?'],
        ['Gubernur Gresik', 'Pertanyaan yang bagus. Simpan dulu.']
      ],
      banjarmasin: {
        ucap: 'Itu... gelang pusaka pangeran kami! Kau berhasil merebutnya?',
        dialog: [
          ['Hasyim', 'Empat kapal menjaganya, Tuan. Terus terang, sayang juga melepasnya. Daganganku laris sejak membawa gelang ini.'],
          ['Gubernur Banjarmasin', 'Itulah sebabnya ia disebut pusaka. Seluruh Banjarmasin berterima kasih kepadamu.']
        ]
      },
      seru: [
        ['Hasyim', 'Ini musuh yang aku cari! Kembalikan gelang itu!']
      ]
    },
    // Misi 3: Selamatkan Rakyat Gresik
    3: {
      tawar: 'Rakyat Gresik kekurangan kain dan bahan makanan, dan Gubernur Palembang bersedia membantu. Bawakan 10 karung kain dari Pasar Makassar kepadanya, lalu bantu apa pun yang ia minta.',
      terima: [
        ['Hasyim', 'Kenapa kain untuk Gresik dibawa ke Palembang dulu?'],
        ['Gubernur Gresik', 'Palembang mengumpulkan bekal dari banyak bandar, lalu mengirimnya sekaligus dengan satu kapal besar. Lebih aman daripada sedikit demi sedikit.']
      ],
      lapor: [
        [null, 'Di dermaga, warga Gresik mengantre menerima kain dan bahan makanan.'],
        ['Gubernur Gresik', 'Kain dan makanan dari Palembang sudah sampai. Rakyat Gresik selamat, dan jalur Banten–Banjarmasin aman kembali.'],
        ['Hasyim', 'Ayah, aku memperhatikan sesuatu. Kapal Rangga tidak pernah dirampok.'],
        ['Gubernur Gresik', 'Ayah juga memperhatikannya. Tapi belum waktunya mengatakan itu keras-keras.'],
        ['Tahap 3 Selesai', 'Pelabuhan Brunei kini terbuka. Lada kini dijual di pasar.']
      ],
      kain: {
        ucap: 'Kain dari Makassar untuk rakyat Gresik? Bawa ke sini, aku akan menambah bekalnya.',
        dialog: [
          ['Gubernur Palembang', 'Kain ini akan kukirim ke Gresik bersama bekal dariku. Tapi bekal itu belum lengkap: bawakan aku 10 karung kemiri dari Pasar Malaka.'],
          ['Hasyim', 'Aku berangkat sekarang, Tuan.']
        ]
      },
      kemiri: {
        ucap: 'Satu lagi, saudagar muda: aku butuh 10 karung kemiri dari Malaka untuk bekal rakyat Gresik.',
        dialog: [
          ['Gubernur Palembang', 'Bekal sudah lengkap. Tapi kapal pengangkutnya takut berlayar: bajak laut berombongan menghadang di jalur Banten–Banjarmasin. Dua rombongan, masing-masing empat kapal.'],
          ['Hasyim', 'Suruh mereka bersiap. Aku yang membuka jalan.']
        ]
      },
      seru: [
        ['Hasyim', 'Empat lawan satu. Di belakang mereka ada makanan untuk Gresik. Maju!']
      ]
    },
    // Misi sampingan: Awas Perang Besar
    samp: {
      tawar: 'Perang besar akan pecah di laut kita. Bajak laut berkumpul dan datang berombongan. Kalahkan tiga rombongan mereka, di jalur mana pun.',
      terima: [
        ['Hasyim', 'Perang besar? Siapa melawan siapa, Tuan?'],
        ['Gubernur Makassar', 'Itu yang membuatku khawatir. Bajak laut tidak pernah bersatu, kecuali ada yang membayar mereka.']
      ],
      lapor: [
        ['Hasyim', 'Tiga rombongan sudah tenggelam, Tuan. Meriam mereka semuanya baru.'],
        ['Gubernur Makassar', 'Meriam baru untuk bajak laut miskin. Aneh sekali. Terimalah kalung ini. Leluhur kami memakainya di perang besar; semoga meriammu bertambah garang.']
      ]
    }
  },

  // ---------- Tahap 4: Penyelamat Kas ----------
  4: {
    pembuka: [
      [null, 'Rumah Gubernur Gresik. Peti kas terbuka, hampir kosong.'],
      ['Gubernur Gresik', 'Perang dengan bajak laut menguras kas Gresik, Nak. Kini saatnya kau menyelamatkan kas kita, dengan tabungan, dagang lada, dan keberanian di laut.'],
      ['Juragan Basir', 'Perang hanya separuh sebabnya. Lada yang kita bayar penuh selalu datang kurang isinya.'],
      ['Hasyim', 'Kiriman siapa, Juragan?'],
      ['Juragan Basir', 'Hampir semua lada di jalur barat diangkut satu orang. Kau tahu namanya.']
    ],
    // Misi 1: Selamatkan Bank
    1: {
      tawar: 'Kas Gresik menipis setelah perang dengan bajak laut. Simpanlah 100.000 koin di Bank Gresik agar bank kita kembali kuat.',
      terima: [
        ['Hasyim', 'Seratus ribu! Kalau bajak laut sampai tahu...'],
        ['Gubernur Gresik', 'Justru karena itu simpan di bank. Uang di kapal bisa dirampas. Uang di bank tidak.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Bank Gresik kembali kuat berkat tabunganmu, Nak.'],
        ['Hasyim', 'Itu tetap uangku, kan, Ayah?'],
        ['Gubernur Gresik', 'Tetap uangmu, ditambah bunga. Jangan cemberut.']
      ]
    },
    // Misi 2: Lada Penyelamat Kas
    2: {
      tawar: 'Makassar dan Malaka kekurangan lada. Antarkan lada ke sana, dan hadapi bajak laut yang mengganggu jalur barat.',
      terima: [
        ['Juragan Basir', 'Timbang sendiri setiap karung sebelum naik ke kapal. Jangan percaya timbangan orang lain.'],
        ['Hasyim', 'Termasuk timbangan Juragan?'],
        ['Juragan Basir', 'Terutama timbanganku. Begitulah caranya supaya aku tetap jujur.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Lada sudah sampai dan jalur barat aman. Terimalah cincin ini dari para saudagar, sebagai tanda terima kasih.'],
        ['Hasyim', 'Gubernur Malaka juga mengeluh soal timbangan, Ayah.'],
        ['Gubernur Gresik', 'Palembang, Gresik, sekarang Malaka. Ini bukan kebetulan.']
      ],
      makassar: {
        ucap: 'Lada dari Gresik? Pasar kami sudah lama menunggunya.',
        dialog: [
          [null, 'Seorang nakhoda perempuan menimbang satu karung tanpa diminta.'],
          ['Nakhoda perempuan', 'Pas. Tidak kurang segenggam pun.'],
          ['Hasyim', 'Memangnya biasanya bagaimana?'],
          ['Nakhoda perempuan', 'Biasanya kurang, dan tidak ada yang berani bertanya. Hati-hati di laut, anak Gresik.'],
          [null, 'Ia pergi tanpa menyebut namanya.']
        ]
      },
      malaka: {
        ucap: 'Lada dari Banten untuk Malaka? Serahkan kepadaku.',
        dialog: [
          ['Gubernur Malaka', 'Lada Banten, yang terbaik di jalur barat. Karung dari kapal Rangga selalu lebih ringan daripada ini.'],
          ['Hasyim', 'Tuan sudah menegurnya?'],
          ['Gubernur Malaka', 'Menegur Rangga? Lalu siapa yang akan mengirim rempah ke pasarku?']
        ]
      },
      seru: [
        ['Hasyim', 'Akhirnya ketemu musuh ini! Kapal sedang... dari mana mereka mendapatkannya?']
      ]
    },
    // Misi 3: Perang Besar ke-1 Dimulai
    3: {
      tawar: 'Bajak laut berkumpul untuk perang besar. Kalahkan tiga rombongan mereka, di rute mana saja.',
      terima: [
        ['Hasyim', 'Perang besar ke-1? Memangnya akan ada yang kedua?'],
        ['Ki Darma', 'Kita beri nomor supaya siap, Nak. Kalau tidak ada yang kedua, syukurlah.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Perang besar pertama kita menangkan. Jalur ke timur kini terbuka.'],
        ['Hasyim', 'Ada peti gaji di kapal mereka, Ayah. Rapi, seperti gaji prajurit.'],
        ['Gubernur Gresik', 'Bajak laut yang digaji berarti ada yang menggaji.'],
        ['Tahap 4 Selesai', 'Pelabuhan Ternate kini terbuka. Kayu Manis kini dijual di pasar.']
      ],
      kabar: {
        ucap: 'Kau sudah kembali. Ceritakan hasilnya, Nak.',
        dialog: [
          ['Gubernur Gresik', 'Tiga rombongan kau kalahkan! Satu permintaan lagi: belikan 30 karung lada dan 50 karung kemiri di Pasar Brunei untuk persediaan perang.'],
          ['Hasyim', 'Kemiri untuk perang?'],
          ['Gubernur Gresik', 'Minyaknya untuk obor jaga. Ladanya untuk membayar prajurit.']
        ]
      },
      bekal: {
        ucap: 'Lada dan kemiri dari Brunei sudah kau bawa?',
        dialog: [
          ['Gubernur Gresik', 'Persediaan kita cukup sekarang. Tinggal dua kapal sedang yang tersisa, di jalur antara Gresik, Makassar, dan Banten.'],
          ['Hasyim', 'Biar kuselesaikan, Ayah.']
        ]
      },
      seru: [
        ['Hasyim', 'Dua kapal terakhir. Habis ini kita semua tidur nyenyak!']
      ]
    },
    // Misi sampingan: Banjarmasin Paceklik
    samp: {
      tawar: 'Banjarmasin dilanda paceklik. Belikan 20 karung beras, 20 karung ikan asin, dan 20 karung kayu di Pasar Malaka untuk rakyat kami.',
      terima: [
        ['Hasyim', 'Beras dan ikan aku mengerti. Kayu untuk apa, Tuan?'],
        ['Gubernur Banjarmasin', 'Banjir merendam hutan dan merobohkan lumbung kami. Beras tanpa lumbung hanya jadi makanan tikus.']
      ],
      lapor: [
        ['Gubernur Banjarmasin', 'Rakyat Banjarmasin selamat dari paceklik. Terima kasih, saudagar muda.'],
        ['Hasyim', 'Dulu aku ke sini membawa sepuluh karung.'],
        ['Gubernur Banjarmasin', 'Dan orangnya tetap sama. Itu yang terpenting.']
      ]
    }
  },

  // ---------- Tahap 5: Bayang-bayang di Selat ----------
  5: {
    pembuka: [
      [null, 'Dermaga Gresik. Kabar tentang bajak laut tanpa nama menyebar dari selat ke selat.'],
      ['Ki Darma', 'Mereka berlayar tanpa bendera, menyerang tanpa bicara, lalu hilang. Para pelaut menyebutnya bayangan laut.'],
      ['Hasyim', 'Bayangan selalu punya pemilik, Ki.'],
      ['Gubernur Gresik', 'Siapkan armadamu, Nak. Era bayangan sudah dimulai.']
    ],
    // Misi 1: Persiapan Era Bayangan
    1: {
      tawar: 'Bayang-bayang bajak laut makin tebal di selat. Kumpulkan bekal: kain, kemiri, lada, dan kayu manis. Setelah itu tumpas lima kapal bajak laut.',
      terima: [
        ['Hasyim', 'Kain, kemiri, lada, kayu manis. Ini bekal perang atau belanja dapur?'],
        ['Gubernur Gresik', 'Kain untuk layar cadangan, kemiri untuk obor. Sisanya supaya awakmu mau memakan masakan kapal.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Bekal sudah siap, dan lima kapal bajak laut sudah kau tenggelamkan.'],
        ['Hasyim', 'Dua lagi lolos, Ayah. Mereka kabur saat meriamku sedang diisi.'],
        ['Gubernur Gresik', 'Kalau begitu, kau sudah tahu tugas berikutnya.']
      ],
      bekal: {
        ucap: 'Bekal dari empat bandar sudah kau kumpulkan?',
        dialog: [
          ['Gubernur Gresik', 'Bekal dari empat bandar sudah lengkap. Sekarang, lima kapal bajak laut itu.'],
          ['Hasyim', 'Akan kucari satu per satu.']
        ]
      }
    },
    // Misi 2: Laut Tidak Tenang
    2: {
      tawar: 'Dua bajak laut yang kabur dari pertempuran kini bersembunyi di jalur Ternate, Banten, dan Banjarmasin. Temukan dan kalahkan mereka.',
      terima: [
        ['Ki Darma', 'Yang kabur biasanya sedang menjaga sesuatu. Periksa kapalnya sebelum tenggelam.']
      ],
      lapor: [
        ['Hasyim', 'Ki Darma benar. Mereka menjaga ini.'],
        [null, 'Hasyim meletakkan sebuah mahkota retak di meja.'],
        ['Gubernur Gresik', 'Belum pernah kulihat mahkota seperti ini. Simpanlah baik-baik, Nak.'],
        ['Hasyim', 'Retak begini, tapi awak kapalku jadi lebih bersemangat.']
      ],
      seru1: [
        ['Hasyim', 'Inikah musuh ke-1 yang kabur?']
      ],
      seru2: [
        ['Hasyim', 'Oi, jangan kabur! Temanmu sudah kalah!']
      ]
    },
    // Misi 3: Lawan Bayangan Laut
    3: {
      tawar: 'Kelompok bayangan laut menyebar ke semua rute. Tumpas lima kapal mereka, lalu kabari Gubernur Palembang.',
      terima: [
        ['Hasyim', 'Kenapa Gubernur Palembang?'],
        ['Gubernur Gresik', 'Ia menampung pelaut yang lolos dari bayangan laut. Ia tahu lebih banyak daripada kita.']
      ],
      lapor: [
        [null, 'Gubernur Gresik membalik mahkota itu. Di bagian dalam, dekat retakannya, ada cap kecil: seekor burung garuda.'],
        ['Hasyim', 'Cap itu sama dengan lambang di kapal Rangga!'],
        ['Gubernur Gresik', 'Cap bisa ditiru. Di balai mana pun, ini belum cukup.'],
        ['Hasyim', 'Lalu apa yang cukup?'],
        ['Gubernur Gresik', 'Sesuatu yang tidak bisa ia bantah. Laut mulai mengenal namamu, Nak. Tapi bayang-bayang itu belum hilang.'],
        ['Tahap 5 Selesai', 'Pelabuhan Banda kini terbuka. Cengkih kini dijual di pasar.']
      ],
      kabar: {
        ucap: 'Ada kabar tentang bayangan laut, saudagar muda?',
        dialog: [
          ['Gubernur Palembang', 'Kau sudah menumpas lima kapal bayangan? Kalau begitu bantu aku: belikan 20 karung kayu manis di Pasar Ternate.'],
          ['Hasyim', 'Untuk apa, Tuan?'],
          ['Gubernur Palembang', 'Untuk ramuan para pelaut yang selamat. Tabibku kehabisan bahan.']
        ]
      },
      kayumanis: {
        ucap: 'Kayu manis dari Ternate untuk Palembang?',
        dialog: [
          ['Gubernur Palembang', 'Salah satu pelaut sudah bisa bicara. Katanya, pemimpin bayangan laut memakai mahkota emas, hadiah dari tuannya.'],
          ['Hasyim', 'Mahkota yang retak?'],
          ['Gubernur Palembang', 'Jadi kau sudah memilikinya! Tumpas tiga kapal terakhir mereka, lalu bawa mahkota itu kepada ayahmu.']
        ]
      },
      mahkota: {
        ucap: 'Mahkota retak itu milik pemimpin bayangan laut. Serahkan kepadaku, Nak.',
        dialog: []
      }
    },
    // Misi sampingan: Banten Tsunami
    samp: {
      tawar: 'Tsunami menghantam pesisir Banten. Kami butuh kain dari Brunei, lada dari Makassar, dan kemiri dari Banjarmasin. Hati-hati, bajak laut memanfaatkan bencana ini.',
      terima: [
        ['Hasyim', 'Bagaimana keadaan rakyat Banten, Tuan?'],
        ['Gubernur Banten', 'Mereka kuat, dan sudah mulai membangun lagi. Tapi mereka tidak bisa melakukannya sendirian.']
      ],
      lapor: [
        ['Gubernur Banten', 'Banten tidak akan melupakan pertolonganmu. Kain lusuh ini milik nakhoda tua kami; konon membawa keberuntungan.'],
        ['Hasyim', 'Ia tidak membutuhkannya lagi?'],
        ['Gubernur Banten', 'Ia sendiri yang memintaku memberikannya kepadamu.']
      ],
      seru: [
        ['Hasyim', 'Merampok kapal bantuan? Kalian keterlaluan!']
      ]
    }
  },

  // ---------- Tahap 6: Pulau Rempah ----------
  6: {
    pembuka: [
      [null, 'Dermaga Gresik. Kapal-kapal rempah dari timur bersandar dengan layar compang-camping.'],
      ['Gubernur Gresik', 'Pelaut dari Maluku bercerita, jalur rempah kini dijaga kapal berbendera hitam. Ternate dan Banda belum berani mengirim cengkih dan pala ke barat. Kita harus sampai di sana lebih dulu daripada Rangga.'],
      ['Hasyim', 'Kemarin tanpa bendera. Sekarang berbendera hitam.'],
      ['Gubernur Gresik', 'Penjahat yang mulai memasang bendera berarti sudah tidak takut dikenali.']
    ],
    // Misi 1: Hadiah untuk Dua Sultan
    1: {
      tawar: 'Sultan Ternate dan Banda menghargai orang yang datang membawa hormat, bukan hanya dagangan. Bawakan hadiah untuk keduanya.',
      terima: [
        ['Hasyim', 'Banda punya pala, dan kita membawakan mereka garam?'],
        ['Gubernur Gresik', 'Pala tidak bisa mengawetkan ikan. Bawakan orang apa yang mereka butuhkan, bukan apa yang mahal.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Dua sultan kini bersahabat dengan Gresik.'],
        ['Hasyim', 'Rangga menjual perlindungan dari bajak laut, Ayah. Anehnya, bajak laut hanya mendatangi orang yang menolaknya.'],
        ['Gubernur Gresik', 'Sekarang kita tahu bagaimana ia menjadi kaya.']
      ],
      ternate: {
        ucap: 'Hadiah dari Gresik? Ternate menyambutmu.',
        dialog: [
          ['Gubernur Ternate', 'Kain ini indah sekali.'],
          ['Hasyim', 'Tenunan Makassar, Tuan. Gresik hanya memilihkan warnanya.'],
          ['Gubernur Ternate', 'Saudagar yang mengaku barangnya buatan orang lain! Kita akan bersahabat lama.']
        ]
      },
      banda: {
        ucap: 'Garam dari Gresik untuk Banda? Terima kasih. Tapi kapal rempah kami sering dirampok di jalur Ternate.',
        dialog: [
          ['Hasyim', 'Apakah Rangga Wisesa tahu soal itu?'],
          ['Gubernur Banda', 'Ia menawarkan perlindungan. Bayarannya separuh panen kami.']
        ]
      }
    },
    // Misi 2: Obat untuk Banda
    2: {
      tawar: 'Kabar dari Banda: demam menyerang kampung-kampung pala, dan tabib mereka kehabisan ramuan. Kayu manis dari Malaka bisa menolong. Mereka juga butuh bahan makanan.',
      terima: [
        ['Hasyim', 'Mana yang lebih dulu, Ayah? Obat atau makanan?'],
        ['Gubernur Gresik', 'Yang lebih dulu sampai. Berangkatlah.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Demam di Banda mereda. Rakyat Banda menyebut namamu dalam doa.'],
        ['Hasyim', 'Namaku? Bukan nama Gresik?'],
        ['Gubernur Gresik', 'Namamu, Nak.']
      ],
      kayumanis: {
        ucap: 'Kayu manis untuk ramuan? Tabib kami sudah menunggu.',
        dialog: [
          ['Hasyim', 'Dua puluh karung, Tuan. Semoga cukup.']
        ]
      },
      makanan: {
        ucap: 'Dapur umum kami butuh 40 karung beras dari Gresik dan 30 karung ikan asin dari Banjarmasin.',
        dialog: [
          ['Gubernur Banda', 'Beras dari Gresik dan ikan asin dari Banjarmasin. Dapur umum kami bisa menyala lagi.'],
          ['Hasyim', 'Rangga tidak mengirim bantuan?'],
          ['Gubernur Banda', 'Ia mengirim surat. Isinya daftar harga.']
        ]
      },
      seru: [
        ['Hasyim', 'Orang sakit menunggu bantuan kami. Minggir!']
      ]
    },
    // Misi 3: Bendera Hitam di Pulau Rempah
    3: {
      tawar: 'Bajak laut berbendera hitam hanya mengincar kapal yang membawa cengkih. Buktikan jalur rempah bisa dilewati: bawa cengkih dari Ternate ke Malaka, lalu hadapi mereka.',
      terima: [
        ['Hasyim', 'Jadi aku umpannya.'],
        ['Gubernur Gresik', 'Kau saudagarnya. Umpannya cengkih.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Cengkih dan pala kini mengalir ke barat tanpa takut. Para sultan mengirim segel ini untukmu.'],
        ['Hasyim', 'Aku membawa benderanya, Ayah.'],
        [null, 'Gubernur Gresik membentangkan kain itu. Tepinya hangus. Di balik cat hitamnya tampak sulaman bunga melati.'],
        ['Gubernur Gresik', 'Sulaman ini buatan ibumu. Ia menjahitnya di layar Sekar Laut.'],
        ['Hasyim', 'Mereka menjadikan layar Kak Ilyas sebagai bendera.'],
        ['Gubernur Gresik', 'Gubernur Banda menulis, di Timor ada pelaut tua yang selalu bergumam tentang Sekar Laut. Pergilah ke sana. Orang-orang Rangga bukan bajak laut biasa, jadi belilah Kapal Besar sebelum berangkat.'],
        ['Tahap 6 Selesai', 'Pelabuhan Timor kini terbuka. Pala kini dijual di pasar.']
      ],
      rangga: [
        [null, 'Rangga Wisesa menunggu di ujung dermaga Malaka, kali ini tanpa pengawal.'],
        ['Rangga Wisesa', 'Cengkih Ternate, dijual di Malaka, tanpa izinku. Aku kagum. Sungguh.'],
        ['Hasyim', 'Sejak kapan laut butuh izin Tuan?'],
        ['Rangga Wisesa', 'Sejak aku yang menentukan siapa yang sampai. Bergabunglah denganku. Separuh jalur rempah untukmu, dan kapalmu tidak akan dihadang lagi.'],
        ['Hasyim', 'Kalau aku menolak?'],
        ['Rangga Wisesa', 'Kakakmu juga menolak.'],
        ['Hasyim', 'Kalau begitu, Tuan sudah tahu jawaban keluarga kami.'],
        [null, 'Senyum Rangga hilang. Ia pergi tanpa menjawab.']
      ],
      seru: [
        ['Hasyim', 'Mereka mencium cengkihnya. Lindungi palka!']
      ],
      seruBendera: [
        ['Hasyim', 'Itu dia kapal bendera hitam!']
      ]
    },
    // Misi sampingan: Panen Raya Ternate
    samp: {
      tawar: 'Panen cengkih tahun ini melimpah, tapi para pemetiknya kehabisan bekal. Bawakan garam dan ikan asin sebelum cengkihnya membusuk di pohon.',
      terima: [
        ['Hasyim', 'Ikan asin lagi. Aku mulai memimpikannya, Tuan.'],
        ['Gubernur Ternate', 'Selamatkan panen ini, dan kau akan memimpikan cengkih.']
      ],
      lapor: [
        ['Gubernur Ternate', 'Panen kami selamat. Terimalah cincin perang ini, pusaka para panglima Ternate.'],
        ['Hasyim', 'Pusaka panglima? Aku cuma saudagar, Tuan.'],
        ['Gubernur Ternate', 'Panglima menjaga lautnya. Kau sudah melakukannya.']
      ]
    }
  },

  // ---------- Tahap 7: Jejak Sekar Laut ----------
  7: {
    pembuka: [
      [null, 'Dermaga Gresik. Pagi hari, kabut tipis.'],
      ['Ki Darma', 'Akulah yang memberi izin Sekar Laut berangkat malam itu, Hasyim. Langitnya cerah. Aku mengingatnya setiap malam.'],
      ['Hasyim', 'Bukan Ki Darma yang menenggelamkannya.'],
      ['Gubernur Gresik', 'Ada yang melakukannya dengan sengaja. Tapi dugaan tidak cukup melawan Rangga. Kita butuh saksi, catatan, dan orang yang berani bicara. Mulailah dari Timor.']
    ],
    // Misi 1: Saksi dari Timor
    1: {
      tawar: 'Pelaut tua itu tinggal di kampung nelayan Timor. Bawakan beras dan garam untuk kampungnya, lalu dengarkan dia.',
      terima: [
        ['Hasyim', 'Kalau ia tidak mau bicara?'],
        ['Gubernur Gresik', 'Duduklah di sampingnya. Orang yang terlalu lama menyimpan rahasia sebenarnya ingin ditanya.']
      ],
      lapor: [
        ['Hasyim', 'Bukan badai, Ayah. Kapalnya ditabrak, lalu dibakar.'],
        [null, 'Gubernur Gresik lama tidak bicara.'],
        ['Gubernur Gresik', 'Selama ini Ayah menyalahkan laut.'],
        ['Hasyim', 'Kata Pak Sambo, Kak Ilyas menjadi nakhoda sampai akhir.'],
        ['Gubernur Gresik', 'Tentu saja. Ia anakku. Kalian berdua anakku.']
      ],
      timor: {
        ucap: 'Bantuan untuk kampung nelayan kami?',
        dialog: [
          ['Gubernur Timor', 'Terima kasih, saudagar. Pak Sambo ada di pantai. Ia takut pada kapal besar, jadi datanglah berjalan kaki.']
        ]
      },
      sambo: [
        [null, 'Kampung nelayan di Timor. Seorang lelaki tua menatap laut.'],
        ['Pak Sambo', 'Kau mirip sekali dengan Ilyas. Kukira aku melihat hantu.'],
        ['Hasyim', 'Aku adiknya, Pak. Hasyim.'],
        ['Pak Sambo', 'Malam itu tidak ada badai. Kapal hitam bergambar garuda menabrak kami, lalu orang-orangnya membakar layar.'],
        ['Hasyim', 'Layar yang terbakar... Rangga pernah mengatakannya kepadaku di Banten. Hanya orang yang ada di sana yang bisa tahu.'],
        ['Pak Sambo', 'Ilyas memberiku bungkusan ini dan menyuruhku berenang. ‘Bawa pulang, Sambo,’ katanya. Aku tidak pernah berani pulang.'],
        ['Hasyim', 'Lalu Kak Ilyas?'],
        ['Pak Sambo', 'Ia kembali untuk menolong awak yang lain. Kapal itu tenggelam bersamanya.'],
        [null, 'Hasyim membuka bungkusan itu. Isinya sebuah anak timbangan bercap garuda, lebih ringan daripada angka yang tertulis di atasnya.'],
        ['Hasyim', 'Jadi ini yang ia bawa pulang malam itu.'],
        ['Pak Sambo', 'Juru tulis Garuda Hitam mencatat semuanya. Namanya Sastra. Ia bersembunyi di Brunei.'],
        [null, 'Anda mendapat Bukti 1: Kesaksian Pak Sambo.']
      ],
      seru: [
        ['Hasyim', 'Rupanya Rangga mengawasi Timor.']
      ]
    },
    // Misi 2: Buku Muatan Garuda Hitam
    2: {
      tawar: 'Sastra, juru tulis kapal hitam itu, bersembunyi di Brunei. Ia pasti ketakutan, tapi mungkin mau bicara kalau diberi jalan pulang.',
      terima: [
        ['Hasyim', 'Ia ada di kapal itu, Ayah. Kenapa kita menolongnya?'],
        ['Gubernur Gresik', 'Karena kita lebih membutuhkan kebenaran daripada balas dendam.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Buku ini mencatat semuanya. Rangga akan sulit mengelak.'],
        ['Hasyim', 'Ada nama yang ditulis dengan tinta merah, Ayah. Daeng Kirana dari Makassar.'],
        ['Gubernur Gresik', 'Itu daftar orang yang ingin ia bungkam. Temukan dia sebelum Rangga.']
      ],
      sastra: {
        ucap: 'Juru tulis itu menunggu di belakang balai. Ia meminta 30.000 koin sebagai ongkos pulang kampung.',
        dialog: [
          ['Sastra', 'Aku hanya mencatat muatan, Tuan. Tapi malam itu aku melihat semuanya.'],
          ['Hasyim', 'Apa yang kau catat?'],
          ['Sastra', '‘Sekar Laut, habis terbakar. Layar, sisa satu helai, disimpan. Anak timbangan, tidak ditemukan.’ Itu perintah Tuan Rangga.'],
          ['Hasyim', 'Jadi itu yang ia cari malam itu.'],
          ['Sastra', 'Sampai sekarang. Ambillah buku ini, dan biarkan aku pulang.'],
          [null, 'Anda mendapat Bukti 2: Buku Muatan Garuda Hitam. Hati-hati: orang-orang Rangga akan memburu buku itu di jalur Brunei–Gresik.']
        ]
      },
      seru: [
        ['Hasyim', 'Mereka datang untuk buku itu!']
      ]
    },
    // Misi 3: Garuda Hitam di Selat Makassar
    3: {
      tawar: 'Dua bukti sudah di tangan. Yang ketiga ada di Makassar: Daeng Kirana, nakhoda yang pernah dirampok kapal bendera hitam. Rangga pasti tidak tinggal diam.',
      terima: [
        ['Hasyim', 'Kali ini aku yang sampai lebih dulu.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Garuda Hitam sudah tenggelam, dan tiga bukti ada di tangan kita. Ayah akan mengundang semua gubernur dan saudagar ke Pertemuan Saudagar di Gresik.'],
        ['Hasyim', 'Ayah yang akan mengadilinya?'],
        ['Gubernur Gresik', 'Tidak. Ayah adalah korban dalam perkara ini. Hakimnya harus gubernur yang lain.'],
        ['Ki Darma', 'Di situlah masalahnya, Nak. Separuh dari mereka hidup dari kiriman rempah Rangga.'],
        ['Hasyim', 'Kalau begitu, kita yang akan mengirimi mereka rempah.'],
        ['Tahap 7 Selesai', 'Pelabuhan Pasai kini terbuka.']
      ],
      kirana: [
        [null, 'Nakhoda perempuan yang dulu menimbang lada Hasyim sudah menunggu.'],
        ['Daeng Kirana', 'Kita bertemu lagi, anak Gresik. Aku Daeng Kirana.'],
        ['Hasyim', 'Kau! Kenapa dulu tidak menyebut nama?'],
        ['Daeng Kirana', 'Karena Ilyas mati setelah mendengarkanku. Akulah yang memberitahunya soal timbangan itu.'],
        ['Daeng Kirana', 'Sejak itu aku menguji setiap saudagar sebelum percaya. Kadang lewat lada. Kadang lewat pesanan ikan asin di Palembang.'],
        ['Hasyim', 'Jadi cincin itu darimu!', 'cincin'],
        ['Daeng Kirana', 'Satu ujian lagi. Rangga menimbun pala supaya semua orang bergantung kepadanya. Bawakan 30 karung langsung dari Banda, dan aku akan bersaksi di depan siapa pun.']
      ],
      pala: {
        ucap: 'Daeng Kirana menunggu pala dari Banda.',
        dialog: [
          ['Daeng Kirana', 'Pas. Tidak kurang segenggam pun. Ilyas pasti bangga.'],
          ['Hasyim', 'Sekarang giliranmu, Daeng.'],
          ['Daeng Kirana', 'Kapal berbendera hitam yang merampokku adalah milik Rangga Wisesa. Akan kukatakan itu di Gresik, di depan wajahnya.'],
          [null, 'Anda mendapat Bukti 3: Kesaksian Daeng Kirana.']
        ]
      },
      seru1: [
        ['Hasyim', 'Armada Rangga. Berarti kita sudah dekat.']
      ],
      seru2: [
        ['Hasyim', 'Itu Garuda Hitam, kapal yang menenggelamkan Sekar Laut!']
      ],
      usai: [
        [null, 'Garuda Hitam tenggelam. Awak kapal bersorak, tetapi Hasyim diam.'],
        ['Hasyim', 'Angkat awaknya dari air. Semuanya. Kita bukan mereka.']
      ]
    },
    // Misi sampingan: Perahu Baru Kampung Sambo
    samp: {
      tawar: 'Perahu-perahu kampung Pak Sambo hancur dihantam ombak musim barat. Tanpa perahu, mereka tidak bisa melaut mencari ikan.',
      terima: [
        ['Hasyim', 'Pak Sambo mau melaut lagi?'],
        ['Gubernur Timor', 'Ia sudah menggambar perahunya di pasir. Tinggal kayunya.']
      ],
      lapor: [
        ['Gubernur Timor', 'Kampung Pak Sambo bisa melaut lagi. Terimalah gelang perang ini, warisan para pelaut kami.'],
        ['Pak Sambo', 'Perahu pertama kuberi nama Ilyas. Semoga kau tidak keberatan.'],
        ['Hasyim', 'Ia pasti mengeluh perahunya kekecilan.']
      ]
    }
  },

  // ---------- Tahap 8: Saudagar Nusantara ----------
  8: {
    pembuka: [
      [null, 'Balai Gubernur Gresik. Surat bersegel hitam tergeletak di meja.'],
      ['Rangga Wisesa (lewat surat)', 'Mundurlah sekarang, anak gubernur. Laut sudah cukup memakan satu kapal keluargamu.'],
      ['Hasyim', 'Ia tidak menyangkal, Ayah. Ia mengancam.'],
      ['Ki Darma', 'Rangga sedang memborong semua pala di Banda untuk menguasai pasar Malaka. Kalau kau lebih dulu membawa pala ke Malaka dengan harga jujur, para pedagang akan berpaling darinya.'],
      ['Hasyim', 'Harga jujur, dan timbangan jujur.']
    ],
    // Misi 1: Pala Jujur untuk Malaka
    1: {
      tawar: 'Patahkan dulu kuasa Rangga di pasar. Bawa pala Banda ke Malaka dan jual dengan harga wajar.',
      terima: [
        ['Juragan Basir', 'Delapan puluh karung pala nilainya setara satu kapal. Rangga akan mengejarmu sepanjang jalan.'],
        ['Hasyim', 'Juragan mengkhawatirkanku?'],
        ['Juragan Basir', 'Aku mengkhawatirkan palanya.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Para pedagang Malaka mulai berpaling dari Rangga.'],
        ['Hasyim', 'Seorang pedagang tua menangis waktu menimbang karungnya, Ayah. Bertahun-tahun ia mengira dirinya yang salah hitung.']
      ],
      malaka: [
        ['Gubernur Malaka', 'Delapan puluh karung, dan semuanya pas. Para pedagang mengantre sampai ke dermaga.'],
        ['Hasyim', 'Silakan mereka menimbangnya sendiri, Tuan.']
      ],
      seru: [
        ['Hasyim', 'Mereka mengincar palanya. Pertahankan palka!']
      ]
    },
    // Misi 2: Suara Para Gubernur
    2: {
      tawar: 'Di Pertemuan Saudagar, para gubernur akan menjadi hakim. Tapi Rangga mengancam menghentikan kiriman mereka. Datangi mereka dan bawakan apa yang mereka butuhkan.',
      terima: [
        ['Hasyim', 'Apa ini tidak sama dengan menyuap, Ayah?'],
        ['Gubernur Gresik', 'Jangan minta mereka memihakmu. Minta mereka datang dan mendengar. Itu saja.']
      ],
      lapor: [
        ['Gubernur Gresik', 'Banten, Malaka, dan Makassar akan datang sebagai hakim.'],
        ['Hasyim', 'Mereka tidak lagi takut kehabisan rempah.'],
        ['Gubernur Gresik', 'Kau membuka pasar mereka, Nak. Itu lebih kuat daripada meriam.']
      ],
      banten: {
        ucap: 'Sejak aku menolak titipan Rangga, tidak ada cengkih yang sampai ke Banten.',
        dialog: [
          ['Hasyim', 'Ini 50 karung dari Ternate. Aku hanya minta Tuan datang dan mendengar.'],
          ['Gubernur Banten', 'Kalau rempah bisa sampai tanpa dia, tidak ada lagi yang perlu kutakuti. Banten akan datang.']
        ]
      },
      malaka: {
        ucap: 'Kata Rangga, tanpa dia pasar Malaka akan kosong.',
        dialog: [
          ['Hasyim', 'Kayu manis dari Gresik, Tuan. Pasar Tuan tidak kosong.'],
          ['Gubernur Malaka', 'Malaka akan datang, dan membawa timbangannya sendiri.']
        ]
      },
      makassar: {
        ucap: 'Pasar kami kehabisan lada, dan kapal Rangga tidak mau lagi singgah.',
        dialog: [
          ['Gubernur Makassar', 'Lada dari Banten, timbangannya pas. Daeng Kirana sudah menceritakan semuanya kepadaku.'],
          ['Hasyim', 'Tuan percaya kepadanya?'],
          ['Gubernur Makassar', 'Aku malu baru bertanya sekarang. Makassar akan datang.']
        ]
      },
      seru: [
        ['Hasyim', 'Rangga tidak mau para gubernur datang. Tembus terus!']
      ]
    },
    // Misi 3: Kapal Bendera Rangga
    3: {
      tawar: 'Rangga tahu ia sudah kalah di pasar dan di balai para gubernur. Kini ia akan mencoba mengalahkanmu di laut. Hadapi dia di jalur Gresik–Malaka, lalu pulanglah. Pertemuan Saudagar menunggumu.',
      terima: [
        ['Ki Darma', 'Ingat pertanyaanmu dulu, Nak? Inilah perang besar yang kedua.'],
        ['Hasyim', 'Dan yang terakhir, Ki.'],
        ['Gubernur Gresik', 'Bawa dia pulang hidup-hidup. Kita butuh jawabannya, bukan nyawanya.']
      ],
      seru: [
        ['Rangga Wisesa', 'Di tengah laut tidak ada saksi, Hasyim. Kakakmu tahu itu.'],
        ['Hasyim', 'Rangga Wisesa! Inilah akhir perjalananmu!']
      ],
      usai: [
        [null, 'Kapal bendera Rangga miring. Rangga berpegangan pada tiang layar.'],
        ['Rangga Wisesa', 'Kenapa berhenti menembak? Kau sudah menang.'],
        ['Hasyim', 'Aku tidak datang untuk menenggelamkan Tuan. Naiklah. Semua orang sudah menunggu di Gresik.']
      ],
      lapor: [
        [null, 'Balai Gubernur Gresik. Para gubernur dan saudagar berkumpul. Rangga Wisesa berdiri di tengah, diapit dua pengawal.'],
        ['Gubernur Gresik', 'Aku ayah dari korban, jadi hari ini aku tidak memutuskan apa pun. Gubernur Banten, silakan.'],
        [null, 'Gubernur Gresik turun dari kursinya dan duduk di antara para saksi.'],
        ['Gubernur Banten', 'Rangga Wisesa, kau dituduh menenggelamkan Sekar Laut. Apa jawabanmu?'],
        ['Rangga Wisesa', 'Kapal itu hilang dihantam badai. Semua orang tahu.'],
        ['Juragan Basir', 'Tujuh kapal masuk ke Gresik malam itu. Semuanya mencatat langit cerah.'],
        ['Pak Sambo', 'Aku juru mudi Sekar Laut, dan hari ini aku pulang. Garuda Hitam menabrak kami, lalu membakar layar.'],
        ['Gubernur Malaka', 'Buku muatan kapalnya sendiri berbunyi: ‘Sekar Laut, habis terbakar.’'],
        [null, 'Daeng Kirana meletakkan anak timbangan bercap garuda di atas timbangan Malaka. Timbangan itu miring.'],
        ['Daeng Kirana', 'Inilah alasannya. Bertahun-tahun kalian membayar isi karung yang tidak pernah ada. Ilyas mati karena membawa pulang benda ini.'],
        ['Rangga Wisesa', 'Catatan bisa dipalsukan. Saksi bisa dibayar. Tidak ada satu kata pun dariku yang mengaku.'],
        ['Hasyim', 'Ada. Di dermaga Banten, Tuan bilang layar yang sudah terbakar tidak bisa membawa siapa pun pulang.'],
        ['Hasyim', 'Waktu itu semua orang mengira kapal itu dihantam badai. Dari mana Tuan tahu layarnya terbakar?'],
        [null, 'Balai itu sunyi. Rangga tidak menjawab.'],
        ['Gubernur Banten', 'Banten, Malaka, dan Makassar memutuskan: Rangga Wisesa bersalah. Ia dilarang berdagang di semua bandar kita, dan akan menjalani hukumannya di bawah penjagaan tiga bandar.'],
        ['Gubernur Banten', 'Armadanya disita untuk mengganti kerugian para saudagar dan keluarga awak Sekar Laut.'],
        ['Rangga Wisesa', 'Kau bisa menghabisiku di laut, Hasyim. Kenapa tidak?'],
        ['Hasyim', 'Kakakku berlayar untuk membawa pulang kebenaran. Aku hanya menyelesaikan pelayarannya.'],
        [null, 'Rangga dibawa pergi. Balai mulai ramai kembali.'],
        ['Juragan Basir', 'Dulu aku tak percaya anak istana bisa bertahan di laut. Aku salah. Itu juga akan kucatat di buku.'],
        ['Gubernur Gresik', 'Ayah melepasmu tanpa lambang karena takut kehilanganmu. Ternyata kau tidak membutuhkannya.'],
        ['Ki Darma', 'Mulai hari ini, orang tidak lagi menyebutmu anak gubernur. Mereka menyebutmu Saudagar Nusantara.']
      ],
      penutup: [
        [null, 'Pagi di dermaga Gresik. Sebuah papan nama baru terpasang di kapal Hasyim: Sekar Laut.'],
        ['Ki Darma', 'Mau ke mana hari ini, Saudagar Nusantara?'],
        ['Hasyim', 'Barus, Ki. Kudengar makanannya tidak membosankan.'],
        ['Tamat', 'Pelabuhan Barus kini terbuka. Semua 12 pelabuhan terbuka. Selamat! Anda menamatkan Story Mode Kapal Nusantara. Anda boleh terus berdagang dan berlayar sesuka hati.']
      ]
    },
    // Misi sampingan: Sahabat dari Pasai
    samp: {
      tawar: 'Kabarnya kau yang membawa pala jujur ke Malaka. Pasai ingin berdagang dengan saudagar seperti itu. Bawakan kami kain dan garam, dan kita mulai persahabatan ini.',
      terima: [
        ['Hasyim', 'Pasai jauh sekali, Tuan. Dari mana kabar itu sampai?'],
        ['Gubernur Pasai', 'Dari Malaka. Pedagang yang puas lebih cepat daripada angin.']
      ],
      lapor: [
        ['Gubernur Pasai', 'Pasai kini sahabat Gresik. Bandar kami selalu terbuka untukmu.'],
        ['Hasyim', 'Aku akan sering datang, Tuan. Selama angin mengizinkan.']
      ]
    }
  }
};

// Layar pilih karakter Story Mode. siap: false = belum bisa dimainkan.
const PILIH_KARAKTER = [
  { id: 'Hasyim', nama: 'Hasyim', gelar: 'Anak Gubernur Gresik', siap: true,
    desk: 'Hasyim bosan dengan kehidupan istana dan ingin hidup di laut. Setahun lalu kakaknya, Ilyas, hilang bersama kapal Sekar Laut. Semua orang bilang karena badai, tetapi Hasyim ingin tahu yang sebenarnya.',
    data: [['Asal', 'Gresik'], ['Modal awal', '1.500 koin'], ['Kapal', 'Kapal Kecil, 4 meriam'], ['Tujuan', 'Menjadi Saudagar Nusantara']] },
  { id: 'misteri', nama: '???', gelar: 'Dalam pengembangan', siap: false,
    desk: 'Kisah karakter ini masih ditulis. Nantikan di pembaruan berikutnya.', data: [] }
];
