// Story Mode Tahap 4 sampai 8: mesin misi bertahap (langkah demi langkah) dan isi misinya, sesuai naskah.
// Keadaan misi utama: st.cerita.m = { langkah, mulai, menang, sub }; misi sampingan: st.cerita.sl[kunci] = { status, langkah, mulai, menang, sub }.
// Jenis langkah: antar (serahkan barang ke gubernur), lawan (kalahkan hadangan), punya (beli barang), jual (jual di pasar tertentu),
// bank (tabungan), bayar (serahkan koin), temui (bertemu tokoh), lapor (melapor di tengah misi), grup (beberapa langkah, urutan bebas).

const NAMA_BRG = id => BARANG.find(b => b.id === id).nama;
const NAMA_PL = id => byId[id].nama;
const daftarRute = r => r.map(([a, b]) => `${NAMA_PL(a)}–${NAMA_PL(b)}`).join(', ').replace(/, ([^,]*)$/, ' atau $1');
const ruteDari = (...ids) => ids.flatMap((a, i) => ids.slice(i + 1).map(b => [a, b]));
const jualDi = (id, port, mulai) => (st.dagang || []).slice(mulai || 0).filter(x => x.jenis === 'jual' && x.id === id && x.port === port).reduce((a, x) => a + x.q, 0);
const pilihKe = (v, i) => Array.isArray(v) && Array.isArray(v[0]) ? v[Math.min(i, v.length - 1)] : v;
const pilihP = (v, i) => Array.isArray(v) ? v[Math.min(i, v.length - 1)] : v;

// ---------- Gambar barang muatan ----------
const GBR = {
  cincin: (batu, w2) => `<ellipse cx="170" cy="150" rx="62" ry="56" fill="none" stroke="#9c7424" stroke-width="22"/><ellipse cx="170" cy="150" rx="62" ry="56" fill="none" stroke="#e8c060" stroke-width="14"/><path d="M146 96 L170 66 L194 96 L170 112Z" fill="${batu}" stroke="${w2}" stroke-width="4"/>`,
  mahkota: '<path d="M80 190 L90 100 L130 140 L170 80 L210 140 L250 100 L260 190Z" fill="#e8c060" stroke="#7a5a18" stroke-width="6" stroke-linejoin="round"/><path d="M170 80 L160 130 L178 150 L166 190" fill="none" stroke="#3a2410" stroke-width="5"/><circle cx="130" cy="170" r="9" fill="#c0392b"/><circle cx="210" cy="170" r="9" fill="#2a6fc0"/>',
  kain: '<path d="M90 80 Q170 60 250 80 L240 200 Q170 220 100 200Z" fill="#b8a27a" stroke="#5a4522" stroke-width="5"/><path d="M110 110 L230 104 M108 140 L232 136 M110 170 L228 168" stroke="#8a7350" stroke-width="4" stroke-dasharray="10 7"/><path d="M200 90 L215 120 L195 125Z" fill="#d9c99e"/>',
  segel: '<circle cx="170" cy="140" r="70" fill="#8a1f16" stroke="#4a0f0a" stroke-width="6"/><circle cx="170" cy="140" r="50" fill="none" stroke="#e8c060" stroke-width="4"/><path d="M170 105 L180 132 L208 132 L186 148 L194 176 L170 160 L146 176 L154 148 L132 132 L160 132Z" fill="#e8c060"/>',
  gelang: '<ellipse cx="170" cy="140" rx="92" ry="44" fill="none" stroke="#4a2a10" stroke-width="20"/><ellipse cx="170" cy="140" rx="92" ry="44" fill="none" stroke="#c0392b" stroke-width="12"/><path d="M170 92 L178 112 L200 114 L183 128 L188 150 L170 138 L152 150 L157 128 L140 114 L162 112Z" fill="#e8c060" stroke="#7a5a18" stroke-width="3"/>',
  bukti: (t) => `<rect x="105" y="60" width="130" height="160" rx="6" fill="#efe3c2" stroke="#5a4522" stroke-width="5"/><path d="M125 95 H215 M125 120 H215 M125 145 H200 M125 170 H210" stroke="#8a7350" stroke-width="5"/><text x="170" y="210" text-anchor="middle" font-size="30" font-weight="bold" fill="#8a1f16">${t}</text>`
};
const BRG_MUATAN = {
  cincinDagang: () => ({ nama: 'Cincin Dagang', sub: 'Barang muatan', efek: 'diskonBeli', sampai: st.week + 16, gbr: GBR.cincin('#1f8a5a', '#0e4a2e'),
    ket: `Harga beli barang dagangan di pasar diskon <b>20%</b>. Berlaku 4 bulan, sampai ${tanggal(st.week + 16)}; setelah itu cincin hilang.` }),
  mahkota: () => ({ nama: 'Mahkota Retak', sub: 'Barang muatan', efek: 'mahkota', gbr: GBR.mahkota,
    ket: 'Nyawa lambung kapal bertambah <b>30%</b> dan kecepatan serangan naik <b>20%</b> saat bertempur.' }),
  kainLusuh: () => ({ nama: 'Kain Lusuh', sub: 'Barang muatan', efek: 'kainLusuh', gbr: GBR.kain,
    ket: 'Peluang tembakan bajak laut mengenai kapal Anda berkurang <b>10%</b>. Aktif dengan peluang 50% di setiap pertarungan.' }),
  gelangPerang: () => ({ nama: 'Gelang Perang', sub: 'Barang muatan', efek: 'gelangPerang', gbr: GBR.gelang,
    ket: 'Peluang tembakan meriam Anda mengenai kapal musuh naik <b>25%</b> dari peluang saat pertarungan (misalnya 40% menjadi 50%).' }),
  segel: () => ({ nama: 'Segel Sultan', sub: 'Barang muatan', efek: 'segel', gbr: GBR.segel,
    ket: 'Harga beli cengkih dan pala diskon <b>10%</b>.' }),
  emerald: () => ({ nama: 'Cincin Perang Emerald', sub: 'Barang muatan', efek: 'meriamPlus', gbr: GBR.cincin('#2ecc71', '#145a32'),
    ket: 'Meriam Maksimal kapal bertambah <b>1</b>.' }),
  bukti1: () => ({ nama: 'Bukti 1: Kesaksian Pak Sambo', sub: 'Bukti', efek: 'bukti', gbr: GBR.bukti('I'), ket: 'Kesaksian awak <i>Sekar Laut</i> yang selamat: kapal hitam bergambar garuda menabrak dan membakar <i>Sekar Laut</i>.' }),
  bukti2: () => ({ nama: 'Bukti 2: Buku Muatan Garuda Hitam', sub: 'Bukti', efek: 'bukti', gbr: GBR.bukti('II'), ket: 'Catatan juru tulis kapal <i>Garuda Hitam</i> milik Rangga Wisesa, pada malam <i>Sekar Laut</i> tenggelam.' }),
  bukti3: () => ({ nama: 'Bukti 3: Kesaksian Daeng Kirana', sub: 'Bukti', efek: 'bukti', gbr: GBR.bukti('III'), ket: 'Kesaksian saudagar Makassar yang pernah dirampok kapal berbendera hitam milik Rangga.' })
};
const beriBarang = k => { st.perlengkapan = st.perlengkapan || []; st.perlengkapan.push(BRG_MUATAN[k]()); };
const ambilBarang = efekAtauNama => { st.perlengkapan = (st.perlengkapan || []).filter(x => x.efek !== efekAtauNama && x.nama !== efekAtauNama); };

// ---------- Isi misi Tahap 4 sampai 8 ----------
// Semua teks dialog ada di cerita/naskah.js. adegan = kunci adegan di naskah untuk langkah itu, seru = sebelum bertarung,
// usai = setelah menang (atau setelah barang terjual), hasil = kabar hadiah saat melapor.
// seru dan usai boleh berupa daftar: satu kunci untuk tiap hadangan, null = tanpa dialog.
const G = 'gresik';
const LANJUT = {
  4: { judul: 'Penyelamat Kas', utama: [
    { tugas: 'Selamatkan Bank', hadiah: '25.000 koin', koin: 25000,
      langkah: [{ t: 'bank', jumlah: 100000 }],
      hasil: 'Anda menerima 25.000 koin.' },
    { tugas: 'Lada Penyelamat Kas', hadiah: '25.000 koin dan Cincin Dagang', koin: 25000, barang: ['cincinDagang'],
      langkah: [
        { t: 'antar', ke: 'makassar', barang: [['lada', 20, 'gresik']], adegan: 'makassar' },
        { t: 'antar', ke: 'malaka', barang: [['lada', 20, 'banten']], adegan: 'malaka' },
        { t: 'lawan', n: 1, p: .25, rute: ruteDari('brunei', 'banten', 'malaka'), armada: [1, 0], seru: 'seru' }],
      hasil: 'Anda menerima 25.000 koin dan Cincin Dagang. Harga beli barang dagangan diskon 20% selama 4 bulan.' },
    { tugas: 'Perang Besar ke-1 Dimulai', hadiah: '100.000 koin dan pelabuhan baru', koin: 100000, pelabuhan: 'ternate',
      langkah: [
        { t: 'lawan', n: 3, p: [.4, .4, .25], armada: [[1, 0], [1, 0], [1, 0, 0, 0]] },
        { t: 'lapor', ke: G, adegan: 'kabar' },
        { t: 'antar', ke: G, barang: [['lada', 30, 'brunei'], ['kemiri', 50, 'brunei']], adegan: 'bekal' },
        { t: 'lawan', n: 1, p: .2, rute: ruteDari('gresik', 'makassar', 'banten'), armada: [1, 1], seru: 'seru' }],
      hasil: 'Anda menerima 100.000 koin.' }],
    samp: [{ kunci: 'paceklik', beri: 'banjarmasin', buka: 1, tugas: 'Banjarmasin Paceklik', hadiah: '20.000 koin', koin: 20000,
      langkah: [{ t: 'antar', ke: 'banjarmasin', barang: [['beras', 20, 'malaka'], ['ikan', 20, 'malaka'], ['kayu', 20, 'malaka']], ucap: 'Pesanan dari Malaka sudah lengkap?' }],
      hasil: 'Anda menerima 20.000 koin.' }] },

  5: { judul: 'Bayang-bayang di Selat', utama: [
    { tugas: 'Persiapan Era Bayangan', hadiah: '50.000 koin', koin: 50000, dasar: .2,
      langkah: [
        { t: 'antar', ke: G, barang: [['kain', 15, 'gresik'], ['kemiri', 15, 'malaka'], ['lada', 10, 'banten'], ['kayumanis', 10, 'ternate']], adegan: 'bekal' },
        { t: 'lawan', n: 5, p: .2 }],
      hasil: 'Anda menerima 50.000 koin.' },
    { tugas: 'Laut Tidak Tenang', hadiah: '50.000 koin dan Mahkota Retak', koin: 50000, barang: ['mahkota'],
      langkah: [{ t: 'lawan', n: 2, p: .3, rute: ruteDari('ternate', 'banten', 'banjarmasin'), seru: ['seru1', 'seru2'] }],
      hasil: 'Anda menerima 50.000 koin dan Mahkota Retak.' },
    { tugas: 'Lawan Bayangan Laut', hadiah: 'Pelabuhan baru', koin: 0, pelabuhan: 'banda',
      langkah: [
        { t: 'lawan', n: 5, p: null },
        { t: 'lapor', ke: 'palembang', adegan: 'kabar' },
        { t: 'antar', ke: 'palembang', barang: [['kayumanis', 20, 'ternate']], adegan: 'kayumanis' },
        { t: 'lawan', n: 3, p: null },
        { t: 'antar', ke: G, item: 'mahkota', adegan: 'mahkota' }] }],
    samp: [{ kunci: 'tsunami', beri: 'banten', buka: 1, tugas: 'Banten Tsunami', hadiah: '35.000 koin dan Kain Lusuh', koin: 35000, barang: ['kainLusuh'], dasar: .7,
      langkah: [{ t: 'grup', sub: [
        { t: 'antar', ke: 'banten', barang: [['kain', 20, 'brunei'], ['lada', 20, 'makassar'], ['kemiri', 20, 'banjarmasin']], ucap: 'Bantuan untuk korban tsunami sudah lengkap?' },
        { t: 'lawan', n: 1, p: .7, armada: [1, 0], seru: 'seru' }] }],
      hasil: 'Anda menerima 35.000 koin dan Kain Lusuh.' }] },

  6: { judul: 'Pulau Rempah', utama: [
    { tugas: 'Hadiah untuk Dua Sultan', hadiah: '60.000 koin', koin: 60000,
      langkah: [
        { t: 'antar', ke: 'ternate', barang: [['kain', 40, 'makassar']], adegan: 'ternate' },
        { t: 'antar', ke: 'banda', barang: [['garam', 30, 'gresik']], adegan: 'banda' },
        { t: 'lawan', n: 2, p: .5, rute: [['ternate', 'banda']], armada: [1, 0, 0] }],
      hasil: 'Anda menerima 60.000 koin.' },
    { tugas: 'Obat untuk Banda', hadiah: '90.000 koin', koin: 90000,
      langkah: [{ t: 'grup', sub: [
        { t: 'antar', ke: 'banda', barang: [['kayumanis', 20, 'malaka']], adegan: 'kayumanis' },
        { t: 'antar', ke: 'banda', barang: [['beras', 40, 'gresik'], ['ikan', 30, 'banjarmasin']], adegan: 'makanan' },
        { t: 'lawan', n: 1, p: .4, armada: [1, 0], seru: 'seru' }] }],
      hasil: 'Anda menerima 90.000 koin.' },
    { tugas: 'Bendera Hitam di Pulau Rempah', hadiah: '120.000 koin, pelabuhan baru, dan Segel Sultan', koin: 120000, pelabuhan: 'timor', barang: ['segel'],
      langkah: [
        { t: 'punya', id: 'cengkih', q: 40, dari: 'ternate' },
        { t: 'lawan', n: 2, p: .6, armada: [1, 0], bawa: 'cengkih', seru: 'seru' },
        { t: 'jual', id: 'cengkih', q: 40, di: 'malaka', usai: 'rangga' },
        { t: 'lawan', n: 1, p: 1, rute: [['malaka', 'banten']], armada: [2, 0], seru: 'seruBendera' }],
      hasil: 'Anda menerima 120.000 koin dan Segel Sultan.' }],
    samp: [{ kunci: 'panen', beri: 'ternate', buka: 2, tugas: 'Panen Raya Ternate', hadiah: '30.000 koin dan Cincin Perang Emerald', koin: 30000, barang: ['emerald'],
      langkah: [{ t: 'antar', ke: 'ternate', barang: [['garam', 30, 'gresik'], ['ikan', 30, 'banjarmasin']], ucap: 'Garam dan ikan asin untuk panen raya?' }],
      hasil: 'Anda menerima 30.000 koin dan Cincin Perang Emerald. Meriam Maksimal kapal bertambah 1.' }] },

  7: { judul: 'Jejak Sekar Laut', utama: [
    { tugas: 'Saksi dari Timor', hadiah: '100.000 koin', koin: 100000,
      langkah: [
        { t: 'grup', sub: [
          { t: 'antar', ke: 'timor', barang: [['beras', 30, 'gresik'], ['garam', 30, 'makassar']], adegan: 'timor' },
          { t: 'lawan', n: 1, p: .5, armada: [1, 1], seru: 'seru' }] },
        { t: 'temui', ke: 'timor', nama: 'Pak Sambo', beri: 'bukti1', adegan: 'sambo' }],
      hasil: 'Anda menerima 100.000 koin.' },
    { tugas: 'Buku Muatan Garuda Hitam', hadiah: '150.000 koin', koin: 150000,
      langkah: [
        { t: 'bayar', ke: 'brunei', nama: 'juru tulis Garuda Hitam', koin: 30000, beri: 'bukti2', adegan: 'sastra' },
        { t: 'lawan', n: 1, p: 1, rute: [['brunei', 'gresik']], armada: [2, 1], seru: 'seru' }],
      hasil: 'Anda menerima 150.000 koin.' },
    { tugas: 'Garuda Hitam di Selat Makassar', hadiah: '200.000 koin, pelabuhan baru, dan undangan Pertemuan Saudagar', koin: 200000, pelabuhan: 'pasai', ambil: 'bukti',
      langkah: [
        { t: 'temui', ke: 'makassar', nama: 'Daeng Kirana', adegan: 'kirana' },
        { t: 'antar', ke: 'makassar', barang: [['pala', 30, 'banda']], beri: 'bukti3', adegan: 'pala' },
        { t: 'lawan', n: 2, p: .6, rute: [['makassar', 'banda']], armada: [[2, 1], [2, 1, 1]], seru: ['seru1', 'seru2'], usai: [null, 'usai'] }],
      hasil: 'Anda menerima 200.000 koin.' }],
    samp: [{ kunci: 'perahu', beri: 'timor', buka: 1, tugas: 'Perahu Baru Kampung Sambo', hadiah: '60.000 koin dan Gelang Perang', koin: 60000, barang: ['gelangPerang'],
      langkah: [{ t: 'antar', ke: 'timor', barang: [['kayu', 40, 'makassar'], ['kain', 30, 'gresik']], ucap: 'Kayu dan kain untuk perahu baru?' }],
      hasil: 'Anda menerima 60.000 koin dan Gelang Perang.' }] },

  8: { judul: 'Saudagar Nusantara', utama: [
    { tugas: 'Pala Jujur untuk Malaka', hadiah: '250.000 koin', koin: 250000,
      langkah: [
        { t: 'punya', id: 'pala', q: 80, dari: 'banda' },
        { t: 'lawan', n: 2, p: .5, armada: [2, 1], bawa: 'pala', seru: 'seru' },
        { t: 'jual', id: 'pala', q: 80, di: 'malaka', usai: 'malaka' }],
      hasil: 'Anda menerima 250.000 koin.' },
    { tugas: 'Suara Para Gubernur', hadiah: '300.000 koin', koin: 300000,
      langkah: [{ t: 'grup', sub: [
        { t: 'antar', ke: 'banten', barang: [['cengkih', 50, 'ternate']], adegan: 'banten' },
        { t: 'antar', ke: 'malaka', barang: [['kayumanis', 50, 'gresik']], adegan: 'malaka' },
        { t: 'antar', ke: 'makassar', barang: [['lada', 40, 'banten']], adegan: 'makassar' },
        { t: 'lawan', n: 3, p: .5, armada: [2, 1], seru: 'seru' }] }],
      hasil: 'Anda menerima 300.000 koin.' },
    { tugas: 'Kapal Bendera Rangga', hadiah: 'Gelar Saudagar Nusantara', koin: 500000, pelabuhan: 'barus', tamat: true, tombolLapor: 'Hadiri Pertemuan Saudagar',
      langkah: [{ t: 'lawan', n: 1, p: 1, rute: [['gresik', 'malaka']], armada: [2, 2, 2, 1, 0], seru: 'seru', usai: 'usai' }],
      hasil: 'Anda menerima 500.000 koin dan gelar Saudagar Nusantara.' }],
    samp: [{ kunci: 'pasai', beri: 'pasai', buka: 1, tugas: 'Sahabat dari Pasai', hadiah: '120.000 koin', koin: 120000,
      langkah: [{ t: 'antar', ke: 'pasai', barang: [['kain', 40, 'gresik'], ['garam', 40, 'makassar']], ucap: 'Kain dan garam untuk Pasai?' }],
      hasil: 'Anda menerima 120.000 koin.' }] }
};
// Sambungkan tiap misi dengan naskahnya, dan pasang adegan pembuka (diputar sekali saat pertama menemui Gubernur Gresik)
for (const t in LANJUT) {
  LANJUT[t].utama.forEach((D, i) => { D.naskah = NASKAH[t][i + 1]; });
  for (const S of LANJUT[t].samp || []) S.naskah = NASKAH[t].samp;
  PEMBUKA[t] = pembukaTahap(t, LANJUT[t].judul);
}
// Teks Rumah Gubernur dan dialog untuk satu langkah
const ucapLangkah = (def, L) => L.adegan && def.naskah[L.adegan].ucap || L.ucap || '';
const dialogLangkah = (def, L) => { const a = L.adegan && def.naskah[L.adegan]; return !a ? null : Array.isArray(a) ? a : a.dialog; };
// Dialog seru / usai untuk hadangan ke-m (m mulai dari 0)
const dialogHadang = (def, kunci, m) => { const k = Array.isArray(kunci) ? kunci[Math.min(m, kunci.length - 1)] : kunci; return k ? def.naskah[k] : null; };

// ---------- Mesin langkah ----------
const defUtama = c => LANJUT[c.tahap] && LANJUT[c.tahap].utama[c.misi - 1];
const defSamp = (c, k) => { for (const t in LANJUT) { const s = (LANJUT[t].samp || []).find(x => x.kunci === k); if (s) return s; } return null; };
const keadaanBaru = () => ({ langkah: 0, mulai: (st.dagang || []).length, menang: 0, sub: {} });
// Langkah selesai?  (s = keadaan misi, L = langkah, i = indeks sub dalam grup)
function langkahSelesai(s, L, i) {
  const sub = i === undefined ? null : s.sub[i];
  switch (L.t) {
    case 'bank': return st.bank >= L.jumlah;
    case 'punya': return belanjaDi(L.id, L.dari, s.mulai) >= L.q && (st.muatan[L.id] || 0) >= L.q;
    case 'jual': return jualDi(L.id, L.di, s.mulai) >= L.q;
    case 'lawan': return (i === undefined ? s.menang : sub || 0) >= L.n;
    case 'grup': return L.sub.every((x, j) => langkahSelesai(s, x, j));
    default: return i === undefined ? false : !!sub;  // antar, bayar, temui, lapor: ditandai saat dikerjakan
  }
}
// Majukan misi melewati langkah yang sudah terpenuhi (beli, jual, tabungan, grup lengkap)
function majukan(s, def) {
  while (s.langkah < def.langkah.length) {
    const L = def.langkah[s.langkah];
    if (['bank', 'punya', 'jual', 'lawan', 'grup'].includes(L.t) && langkahSelesai(s, L)) {
      s.langkah++; s.menang = 0; s.sub = {}; s.mulai = (st.dagang || []).length;
    } else break;
  }
}
// Langkah yang sedang berjalan, dengan sub dalam grup: [{ L, i }]
function langkahKini(s, def) {
  const L = def.langkah[s.langkah]; if (!L) return [];
  if (L.t !== 'grup') return [{ L }];
  return L.sub.map((x, i) => ({ L: x, i })).filter(({ L: x, i }) => !langkahSelesai(s, x, i));
}
const lengkapAntar = (s, L) => L.item ? punyaEfek(L.item) : L.barang.every(([id, q, dari]) => (st.muatan[id] || 0) >= q && belanjaDi(id, dari, s.mulai) >= q);
const teksBarang = L => L.item ? 'Mahkota Retak' : L.barang.map(([id, q, dari]) => `${q} karung ${NAMA_BRG(id).toLowerCase()} dari Pasar ${NAMA_PL(dari)}`).join(', ').replace(/, ([^,]*)$/, ' dan $1');
function petunjukLangkah(s, L, i) {
  const menang = i === undefined ? s.menang : (s.sub[i] || 0);
  switch (L.t) {
    case 'bank': return `Simpan ${fk(L.jumlah)} koin di Bank (tabungan sekarang ${fk(st.bank)} koin).`;
    case 'punya': return `Beli ${L.q} karung ${NAMA_BRG(L.id).toLowerCase()} di Pasar ${NAMA_PL(L.dari)} (${Math.min(L.q, belanjaDi(L.id, L.dari, s.mulai))}/${L.q}).`;
    case 'jual': return `Jual ${L.q} karung ${NAMA_BRG(L.id).toLowerCase()} di Pasar ${NAMA_PL(L.di)} (${Math.min(L.q, jualDi(L.id, L.di, s.mulai))}/${L.q}).`;
    case 'antar': return L.item ? `Serahkan Mahkota Retak kepada Gubernur ${NAMA_PL(L.ke)}.` : `Bawa ${teksBarang(L)} kepada Gubernur ${NAMA_PL(L.ke)}.`;
    case 'bayar': return `Temui ${L.nama} di Rumah Gubernur ${NAMA_PL(L.ke)} dan serahkan ${fk(L.koin)} koin.`;
    case 'temui': return `Temui ${L.nama} di Rumah Gubernur ${NAMA_PL(L.ke)}.`;
    case 'lapor': return `Temui Gubernur ${NAMA_PL(L.ke)}.`;
    case 'lawan': {
      const ar = pilihKe(L.armada, menang), p = pilihP(L.p, menang);
      return `Kalahkan ${L.n} hadangan bajak laut ${L.rute ? 'di rute ' + daftarRute(L.rute) + ' (arah mana pun)' : 'di rute mana saja'} (${menang}/${L.n}).` +
        (L.bawa ? ` Bajak laut hanya mengincar kapal yang membawa ${NAMA_BRG(L.bawa).toLowerCase()}.` : '') +
        (p ? ` Peluang dihadang ${Math.round(p * 100)}%.` : '') + (ar ? ` Musuh: ${armadaTeks(ar)}.` : '');
    }
  }
  return '';
}
const armadaTeks = ar => [2, 1, 0].map(u => [ar.filter(x => x === u).length, ['kapal kecil', 'kapal sedang', 'kapal besar'][u]]).filter(([n]) => n).map(([n, t]) => `${n} ${t}`).join(', ');
function petunjukMisi(s, def) {
  majukan(s, def);
  const kini = langkahKini(s, def);
  if (!kini.length) return `Kembali ke ${NAMA_PL(def.beri || G)} dan temui Gubernur ${NAMA_PL(def.beri || G)} untuk melapor.`;
  return kini.map(({ L, i }) => petunjukLangkah(s, L, i)).join('\n');
}

// ---------- Hadangan bajak laut ----------
function hadangLanjut(dari, ke) {
  const c = st.cerita, calon = [];
  const periksa = (s, def, sasaran) => {
    majukan(s, def);
    for (const { L, i } of langkahKini(s, def)) {
      if (L.t !== 'lawan') continue;
      if (L.rute && !L.rute.some(([a, b]) => rute(dari, ke, a, b))) continue;
      if (L.bawa && !(st.muatan[L.bawa] > 0)) continue;
      const m = i === undefined ? s.menang : (s.sub[i] || 0), p = pilihP(L.p, m);
      calon.push({ p: p == null ? peluangBajak() : p, armada: pilihKe(L.armada, m) || null, n: 1, seru: dialogHadang(def, L.seru, m), jenis: 'L', sasaran, langkah: s.langkah, sub: i });
    }
  };
  const def = defUtama(c);
  if (def && c.status === 'aktif') periksa(c.m, def, 'utama');
  for (const k in c.sl || {}) if (c.sl[k].status === 'aktif') periksa(c.sl[k], defSamp(c, k), k);
  if (calon.length) return calon[0];
  const dasar = (def && c.status === 'aktif' && def.dasar) || Object.keys(c.sl || {}).map(k => c.sl[k].status === 'aktif' && defSamp(c, k).dasar).find(Boolean);
  return dasar ? { p: dasar, n: 1, jenis: 'dasar' } : null;
}
function menangLanjut(h) {
  const c = st.cerita, s = h.sasaran === 'utama' ? c.m : c.sl[h.sasaran], def = h.sasaran === 'utama' ? defUtama(c) : defSamp(c, h.sasaran);
  if (!s || !def || s.langkah !== h.langkah) return;
  const L = h.sub === undefined ? def.langkah[s.langkah] : def.langkah[s.langkah].sub[h.sub];
  usaiTarung = dialogHadang(def, L.usai, h.sub === undefined ? s.menang : (s.sub[h.sub] || 0));
  if (h.sub === undefined) s.menang++; else s.sub[h.sub] = (s.sub[h.sub] || 0) + 1;
  majukan(s, def);
  c.kabar = `Hadangan bajak laut dikalahkan untuk tugas "${def.tugas}".\n${petunjukMisi(s, def)}`;
}

// Adegan setelah barang misi terjual di pasar yang diminta, misalnya pertemuan dengan Rangga di Malaka.
// Diperiksa saat pasar ditutup dan saat tiba di pelabuhan; tiap adegan diputar sekali.
function ceritaPasar() {
  if (!ceritaAktif()) return;
  const c = st.cerita, def = defUtama(c), s = c.m;
  if (!def || c.status !== 'aktif' || !s) return;
  majukan(s, def);
  for (let i = 0; i < s.langkah; i++) {
    const L = def.langkah[i];
    if (L.t !== 'jual' || !L.usai || L.di !== st.port || (s.adegan || {})[i]) continue;
    s.adegan = Object.assign({}, s.adegan, { [i]: true }); save(); dialog(def.naskah[L.usai]); return;
  }
}

// ---------- Rumah Gubernur ----------
let aksiLanjut = null;
// Tindakan yang bisa dikerjakan di pelabuhan ini untuk satu misi
function aksiDi(s, def, sasaran) {
  majukan(s, def);
  for (const { L, i } of langkahKini(s, def)) {
    if (['antar', 'bayar', 'temui', 'lapor'].includes(L.t) && L.ke === st.port) return { s, def, sasaran, L, i };
  }
  if (s.langkah >= def.langkah.length && st.port === (def.beri || G)) return { s, def, sasaran, lapor: true };
  return null;
}
function govLanjut(tampil, tanpaMisi) {
  const c = st.cerita, def = defUtama(c), tombol = $('govTerima');
  aksiLanjut = null;
  const tampilAksi = a => { tampilAksi2(a); return true; };
  const tampilAksi2 = a => {
    aksiLanjut = a; const { def: D, L } = a;
    if (a.lapor) return tampil('Kau sudah kembali. Ceritakan hasilnya.', D.tugas, D.hadiah, 'L', D.tombolLapor || 'Laporkan Tugas');
    const ucap = ucapLangkah(D, L);
    if (L.t === 'antar') { const ok = lengkapAntar(a.s, L); return tampil(ucap + (ok ? '' : ` (Butuh: ${teksBarang(L)}.)`), D.tugas, D.hadiah, 'L', ok ? (L.item ? 'Serahkan Mahkota Retak' : 'Serahkan Barang') : 'Barang Belum Lengkap', !ok); }
    if (L.t === 'bayar') { const ok = st.uang >= L.koin; return tampil(ucap, D.tugas, D.hadiah, 'L', ok ? `Serahkan ${fk(L.koin)} Koin` : `Butuh ${fk(L.koin)} Koin`, !ok); }
    if (L.t === 'temui') return tampil(`${L.nama} ada di sini dan ingin bicara denganmu.`, D.tugas, D.hadiah, 'L', `Temui ${L.nama}`);
    if (L.t === 'lapor') return tampil(ucap, D.tugas, D.hadiah, 'L', 'Laporkan Tugas');
  };
  if ((c.tahap > 8 || c.status === 'tamat') && st.port === G) { tanpaMisi('Selamat datang, Saudagar Nusantara. Ayah bangga padamu.', 'Cerita sudah tamat. Berdaganglah sesuka hati.'); return true; }
  // 1) misi utama: tindakan di pelabuhan ini
  if (def && c.status === 'aktif') { const a = aksiDi(c.m, def, 'utama'); if (a) return tampilAksi(a); }
  // 2) misi sampingan di pelabuhan ini
  for (const t in LANJUT) for (const S of LANJUT[t].samp || []) {
    const s = (c.sl || {})[S.kunci]; if (!s) continue;
    if (s.status === 'tawar' && S.beri === st.port) { aksiLanjut = { sasaran: S.kunci, terima: true, def: S }; tampil(S.naskah.tawar, S.tugas, S.hadiah, 'L', 'Terima Tugas Ini'); return true; }
    if (s.status === 'aktif') { const a = aksiDi(s, S, S.kunci); if (a) return tampilAksi(a); }
  }
  // 3) Gubernur Gresik: menawarkan atau menunggu misi utama
  if (st.port === G && def) {
    if (c.status === 'tawar') { aksiLanjut = { sasaran: 'utama', terima: true, def }; tampil(def.naskah.tawar, def.tugas, def.hadiah, 'L', 'Terima Tugas Ini'); return true; }
    tampil('Tugasmu belum selesai, Nak. Kerjakan dulu, lalu kembali ke sini.', def.tugas, def.hadiah, '', 'Tugas Sedang Berjalan', true); return true;
  }
  return false;  // tidak ada tugas Tahap 4-8 di sini: biarkan Rumah Gubernur memeriksa misi sampingan lama
}
function terimaLanjut() {
  const a = aksiLanjut, c = st.cerita; if (!a) return;
  if (a.terima) {
    if (a.sasaran === 'utama') { c.status = 'aktif'; c.m = keadaanBaru(); catatTugasLanjut('terima'); }
    else c.sl[a.sasaran] = Object.assign(keadaanBaru(), { status: 'aktif' });
    save(); closeGov(); return dialog(a.def.naskah.terima, () => ceritaGov());
  }
  if (a.lapor) return selesaiLanjut(a.sasaran);
  const { s, L, i, def } = a, tandai = () => { if (i === undefined) { s.langkah++; s.menang = 0; s.sub = {}; s.mulai = (st.dagang || []).length; } else s.sub[i] = true; };
  if (L.t === 'antar') {
    if (L.item) ambilBarang(L.item); else for (const [id, q] of L.barang) kurangiMuatan(id, q);
  } else if (L.t === 'bayar') st.uang -= L.koin;
  let baris = dialogLangkah(def, L);
  if (L.beri) beriBarang(L.beri);
  tandai(); majukan(s, def);
  // Langkah terakhir selesai tepat di pelabuhan pelapor: misi langsung selesai
  const selesai = s.langkah >= def.langkah.length && st.port === (def.beri || G);
  save(); closeGov(); muatUlangPanel();
  if (selesai) return dialog(baris || [], () => selesaiLanjut(a.sasaran));
  baris = baris || [[`Gubernur ${NAMA_PL(st.port)}`, 'Terima kasih, saudagar muda.']];
  dialog(baris.concat([[null, petunjukMisi(s, def)]]), () => ceritaGov());
}
function selesaiLanjut(sasaran) {
  const c = st.cerita, utama = sasaran === 'utama', def = utama ? defUtama(c) : defSamp(c, sasaran);
  closeGov();
  st.uang += def.koin || 0;
  for (const k of def.barang || []) beriBarang(k);
  if (def.ambil) ambilBarang(def.ambil);  // misalnya ketiga bukti diserahkan kepada Gubernur Gresik
  if (def.pelabuhan) bukaPelabuhan(def.pelabuhan);
  if (utama) {
    catatTugasLanjut('selesai');
    // buka misi sampingan tahap ini (tersembunyi)
    for (const S of LANJUT[c.tahap].samp || []) if (S.buka === c.misi && !(c.sl || {})[S.kunci]) { c.sl = c.sl || {}; c.sl[S.kunci] = { status: 'tawar' }; }
    if (c.misi < LANJUT[c.tahap].utama.length) { c.misi++; c.status = 'tawar'; }
    else if (def.tamat) { for (const p of PORTS) bukaPelabuhan(p.id); c.tahap = 9; c.misi = 1; c.status = 'tamat'; st.gelar = 'Saudagar Nusantara'; }
    else { c.tahap++; c.misi = 1; c.status = 'tawar'; }
    c.m = null;
  } else c.sl[sasaran].status = 'selesai';
  save(); muatUlangPanel(); musikMomen.putar('misi');
  dialog(laporan(def.naskah, def.hasil).concat(def.tamat ? def.naskah.penutup : []), () => ceritaGov());
}
function catatTugasLanjut(jenis) {
  const c = st.cerita, def = defUtama(c); if (!def) return; c.riwayat = c.riwayat || [];
  if (jenis === 'terima') c.riwayat.push({ tahap: c.tahap, misi: c.misi, nama: def.tugas, hadiah: def.hadiah, mulai: st.week, selesai: null });
  else { const r = c.riwayat.find(x => x.tahap === c.tahap && x.misi === c.misi && !x.selesai); if (r) r.selesai = st.week; }
}
// Menu TUGAS untuk Tahap 4 sampai 8
function tugasLanjut() {
  const c = st.cerita, def = defUtama(c);
  let judul = '', isi;
  if (c.tahap > 8 || c.status === 'tamat') isi = 'Cerita sudah tamat. Anda kini Saudagar Nusantara. Berdaganglah dan berlayarlah sesuka hati.';
  else if (c.status !== 'aktif') isi = 'Belum ada tugas. Temui Gubernur Gresik di Rumah Gubernur.';
  else { judul = def.tugas; isi = petunjukMisi(c.m, def); }
  for (const k in c.sl || {}) if (c.sl[k].status === 'aktif') { const S = defSamp(c, k); isi += `\n\nTugas sampingan: ${S.tugas}\n${petunjukMisi(c.sl[k], S)}`; }
  return [judul, isi];
}
// Cincin Dagang hilang setelah masa berlakunya habis
function periksaKedaluwarsa() {
  const c = st.cerita, habis = (st.perlengkapan || []).filter(x => x.efek === 'diskonBeli' && st.week >= x.sampai);
  if (!habis.length) return;
  ambilBarang('diskonBeli');
  c.kabar = (c.kabar ? c.kabar + '\n\n' : '') + 'Masa berlaku Cincin Dagang sudah habis. Cincin itu hilang dari muatan.';
}
