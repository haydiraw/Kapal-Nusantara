// Story Mode: Tahap 1 sampai 3 (Tahap 4-8 ada di cerita/tahap-lanjut.js), misi sampingan, pelabuhan terkunci, pop up dialog.
// Teks dialognya ada di cerita/naskah.js.
// Keadaan cerita disimpan di st.cerita = { tahap, misi, status, beras, garam, menang, kabar, samp, pembuka } dan st.terbuka = [id pelabuhan].
const PELABUHAN_AWAL_CERITA = ['gresik', 'banjarmasin', 'makassar', 'palembang'];
const ceritaAktif = () => st.mode === 'cerita' && !!st.cerita;
const terkunci = id => ceritaAktif() && Array.isArray(st.terbuka) && !st.terbuka.includes(id);

// ---------- Pop up dialog ----------
const dlgEl = $('dlg');
let dlgAntre = [], dlgSelesai = null;
// Baris dengan isian ketiga hanya tampil kalau syaratnya terpenuhi
const SYARAT_DIALOG = { cincin: () => ceritaAktif() && !!st.cerita.samp && st.cerita.samp.status === 'selesai' };  // misi sampingan Tahap 2 selesai
function dialog(baris, selesai) {
  hideTip(); dlgAntre = baris.filter(b => !b[2] || SYARAT_DIALOG[b[2]]()); dlgSelesai = selesai || null;
  if (!dlgAntre.length) { const f = dlgSelesai; dlgSelesai = null; if (f) f(); return; }
  dlgTampil();
  dlgEl.classList.add('open'); $('dlgLanjut').focus();
}
function dlgTampil() {
  const [nama, teks] = dlgAntre[0];
  $('dlgNama').textContent = nama || 'Kapal Nusantara';
  const t = $('dlgTeks'); t.textContent = teks; t.classList.toggle('narasi', !nama);
  const p = nama ? svgPotret(nama) : '';
  $('dlgPotret').hidden = !p; $('dlgPotret').innerHTML = p; dlgEl.classList.toggle('berpotret', !!p);
  $('dlgLewati').hidden = dlgAntre.length < 2;
  $('dlgSisa').textContent = dlgAntre.length > 1 ? `${dlgAntre.length - 1} lagi` : '';
  $('dlgLanjut').textContent = dlgAntre.length > 1 ? 'Lanjut' : 'Tutup';
}
function dlgLanjut() {
  dlgAntre.shift();
  if (dlgAntre.length) { dlgTampil(); return; }
  dlgEl.classList.remove('open');
  const f = dlgSelesai; dlgSelesai = null; if (f) f();
}
$('dlgLanjut').addEventListener('click', dlgLanjut);
// Lewati: percakapan dilompati, tetapi kabar penting (hadiah, petunjuk tugas, tahap selesai) tetap ditampilkan
const KABAR_PENTING = /^(Anda |Pelabuhan |Kembali ke |Gelang Pangeran diserahkan|Simpan |Beli |Jual |Bawa |Serahkan |Temui |Kalahkan )/;
const barisPenting = ([nama, teks]) => nama ? /^(Kabar Tugas|Tahap \d Selesai|Tamat)$/.test(nama) : KABAR_PENTING.test(teks);
$('dlgLewati').addEventListener('click', () => {
  dlgAntre = [dlgAntre[0], ...dlgAntre.slice(1).filter(barisPenting)];
  dlgLanjut(); if (dlgEl.classList.contains('open')) $('dlgLanjut').focus();
});
addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === 'Escape') && dlgEl.classList.contains('open')) { e.preventDefault(); e.stopImmediatePropagation(); dlgLanjut(); } }, true);

// Dialog laporan dari naskah: percakapan, lalu kabar hadiah, lalu pop up "Tahap N Selesai" kalau ada
function laporan(naskah, ...hasil) {
  const b = naskah.lapor.slice(), akhir = /^Tahap \d Selesai$/.test(b[b.length - 1][0] || '') ? [b.pop()] : [];
  return [...b, ...hasil.filter(Boolean).map(x => [null, x]), ...akhir];
}
const pembukaTahap = (t, judul) => [[`Tahap ${t}`, judul], ...NASKAH[t].pembuka];

// ---------- Pelabuhan terkunci di peta ----------
const lapisKunci = mk('g', { 'aria-hidden': 'true' }); svg.insertBefore(lapisKunci, hits);
function perbaruiKunci() {
  lapisKunci.innerHTML = '';
  const tunggu = ceritaAktif() ? (st.cerita.baruTerbuka || []) : [];
  for (const p of PORTS) {
    const k = terkunci(p.id) || tunggu.includes(p.id), g = document.getElementById('pelabuhan-' + p.id), h = hits.querySelector(`[data-id="${p.id}"]`);
    if (g) g.style.opacity = k ? .35 : '';
    if (h) { h.classList.toggle('kunci', k); h.setAttribute('aria-disabled', k ? 'true' : 'false'); h.setAttribute('aria-label', (k ? 'Terkunci: ' : 'Berlayar ke ') + p.nama); }
    if (k) lapisKunci.insertAdjacentHTML('beforeend', `<g data-kunci="${p.id}" transform="translate(${p.x} ${p.y + 1})"><g class="gembok"><path d="M-4.5 -3 V-7 A4.5 4.5 0 0 1 4.5 -7 V-3" fill="none" stroke="#3e2a12" stroke-width="2.6"/><rect x="-7.5" y="-3.5" width="15" height="12" rx="2" fill="#6b4a26" stroke="#efe3c2" stroke-width="1.6"/><circle cy="2" r="1.8" fill="#efe3c2"/></g></g>`);
  }
}
function bukaPelabuhan(id) {
  if (!st.terbuka.includes(id)) st.terbuka.push(id);
  // animasi gembok terbuka diputar saat pemain membuka peta
  const c = st.cerita; c.baruTerbuka = c.baruTerbuka || []; if (!c.baruTerbuka.includes(id)) c.baruTerbuka.push(id);
  perbaruiKunci();
}
// Animasi pelabuhan terbuka: gembok bergetar, terbuka, lalu hilang; pelabuhan kembali terang
function animasiTerbuka() {
  if (!ceritaAktif() || inPort || mnu.classList.contains('open') || !(st.cerita.baruTerbuka || []).length) return;
  const ids = st.cerita.baruTerbuka.slice(), pelan = matchMedia('(prefers-reduced-motion: reduce)').matches;
  st.cerita.baruTerbuka = []; save();
  const mainkan = () => {
    musikMomen.putar('pelabuhan');
    for (const id of ids) {
      const g = document.getElementById('pelabuhan-' + id), kunci = lapisKunci.querySelector(`[data-kunci="${id}"]`), p = byId[id];
      if (kunci && !pelan) {
        kunci.insertAdjacentHTML('afterbegin', '<circle class="cincin" r="10" fill="none" stroke="#f6dc8a" stroke-width="3"/>');
        kunci.querySelector('.gembok').classList.add('buka');
      }
      if (g) { g.style.transition = pelan ? '' : 'opacity 1.2s ease .9s'; g.style.opacity = ''; }
      $('status').innerHTML = `Pelabuhan <b>${p.nama}</b> kini terbuka!`;
    }
  };
  setTimeout(() => {
    if (pelan) { mainkan(); perbaruiKunci(); return; }
    // zoom ke pelabuhan yang terbuka, putar animasi gembok, lalu kembali ke peta penuh
    const p = byId[ids[0]], w = 520, h = w * 9 / 16;
    const box = [Math.min(Math.max(p.x - w / 2, 0), 1920 - w), Math.min(Math.max(p.y - h / 2, 0), 1080 - h), w, h];
    tween(cam, box, 1000, () => {
      mainkan();
      setTimeout(() => { perbaruiKunci(); if (!inPort && !sailing) tween(cam, FULL, 1000); }, 2600);
    });
  }, 1100);
}
new MutationObserver(() => { if (!stage.classList.contains('inport')) animasiTerbuka(); }).observe(stage, { attributes: true, attributeFilter: ['class'] });

// Simpanan lama: tahap yang dulu berstatus "segera hadir" kini bisa dimainkan
function normalisasiCerita() {
  if (!ceritaAktif()) return;
  const c = st.cerita;
  if (c.status === 'segera' && (MISI[c.tahap] || LANJUT[c.tahap])) { c.misi = 1; c.status = 'tawar'; }
  // Simpanan lama: Kalung Perang Purba dulu menambah Meriam Maksimal; sekarang efeknya tembakan ganda
  for (const x of st.perlengkapan || []) if (x.efek === 'meriam') { x.efek = 'tembakGanda'; x.ket = 'Saat bertempur, setiap tembakan meriam Anda punya peluang <b>15%</b> menembak 2 kali.'; }
  c.samp = c.samp || { status: 'kunci' };
  c.samp3 = c.samp3 || { status: 'kunci', menang: 0 };
}
const fk = n => n.toLocaleString('id-ID');
const rute = (a, b, x, y) => (a === x && b === y) || (a === y && b === x);
// Tahap 3: hadangan khusus. Dipilih sekali tiap pelayaran: { p: peluang, n: jumlah kapal, jenis, seru }
const SAMP3 = [{ p: .5, n: 2 }, { p: .4, n: 3 }, { p: .3, n: 4 }];
function hadangKhusus(dari, ke) {
  if (!ceritaAktif()) return null;
  const c = st.cerita;
  if (c.tahap >= 4) return hadangLanjut(dari, ke);
  if (c.tahap === 3 && c.status === 'aktif') {
    if (c.misi === 2 && !c.gelang && rute(dari, ke, 'palembang', 'makassar')) return { p: 1, n: 4, jenis: 'gelang', seru: NASKAH[3][2].seru };
    if (c.misi === 3 && c.kemiriPlb && c.menang < 2 && rute(dari, ke, 'banten', 'banjarmasin')) return { p: rnd(.4, .6), n: 4, jenis: 'selamat', seru: NASKAH[3][3].seru };
  }
  if (c.tahap === 3 && c.samp3 && c.samp3.status === 'aktif' && c.samp3.menang < 3) { const s = SAMP3[c.samp3.menang]; return { p: s.p, n: s.n, jenis: 'samp3' }; }
  return null;
}
// Peluang dihadang bajak laut (dipanggil sekali tiap pelayaran, sebelum kapal berangkat dari st.port)
function peluangCerita(tujuan) {
  st.ceritaHadang = null;
  if (ceritaAktif()) {
    const c = st.cerita, h = hadangKhusus(st.port, tujuan);
    if (h) { st.ceritaHadang = h; return h.p; }
    if (c.status === 'aktif') {
      if (c.tahap === 1 && c.misi === 2 && c.menang < 1 && tujuan === 'makassar') { st.ceritaHadang = { p: 1, n: 1, jenis: 'biasa', seru: NASKAH[1][2].seru }; return 1; }
      if (c.tahap === 1 && c.misi === 3 && c.menang < 2) return 1;
      if (c.tahap === 2 && c.misi === 3 && c.menang < 3) {
        if (c.menang < 2) return 1;
        st.ceritaHadang = { p: .5, n: 2, jenis: 'biasa', seru: NASKAH[2][3].seru }; return .5;
      }
    }
    // Tahap 1 dan 2: di luar misi bajak laut, peluang dihadang 15% (Mode Susah tetap 100%)
    if (c.tahap <= 2 && kesulitan !== 'susah') return .15;
  }
  return peluangBajak();
}
// Pop up sebelum pertarungan khusus
// Susunan armada bajak laut untuk hadangan khusus Tahap 4-8, misalnya [2, 1] = 1 kapal besar dan 1 kapal sedang
const armadaCerita = () => ceritaAktif() && st.ceritaHadang && st.ceritaHadang.armada || null;
const pesanHadangCerita = () => ceritaAktif() && st.ceritaHadang && st.ceritaHadang.seru || null;
// Dialog setelah menang (diisi menangLanjut di tahap-lanjut.js), diputar sekali saat layar pertarungan ditutup
let usaiTarung = null;
function ambilUsaiTarung() { const u = usaiTarung; usaiTarung = null; return u; }
// Peluang tembakan kita mengenai bajak laut: Tahap 1-2 40%-50%, Tahap 3-4 30%-50%
const kenaPemainCerita = () => !ceritaAktif() ? null : st.cerita.tahap <= 2 ? [.4, .5] : st.cerita.tahap <= 4 ? [.3, .5] : null;
// Jumlah kapal bajak laut: hadangan khusus Tahap 3, atau hadangan ketiga Misi 3 Tahap 2 (2 kapal)
const jumlahBajakCerita = () => {
  if (!ceritaAktif()) return 0;
  if (st.ceritaHadang) return st.ceritaHadang.n;
  const c = st.cerita;
  return c.tahap === 2 && c.misi === 3 && c.status === 'aktif' && c.menang === 2 ? 2 : 0;
};
// Bajak laut di Tahap 1 sampai 3 selalu kapal kecil
const ukuranBajakCerita = () => ceritaAktif() && st.cerita.tahap <= 3 ? 0 : null;
// Dipanggil saat menang melawan bajak laut
function ceritaMenang() {
  if (!ceritaAktif()) return;
  const c = st.cerita, h = st.ceritaHadang; st.ceritaHadang = null;
  if (c.tahap >= 4) { if (h && h.jenis === 'L') menangLanjut(h); save(); return; }
  const balik = ' Kembali ke Gresik dan laporkan ke Gubernur Gresik.';
  if (h && h.jenis === 'gelang') {
    c.gelang = true;
    st.perlengkapan = st.perlengkapan || [];
    st.perlengkapan.push({ nama: 'Gelang Pangeran', sub: 'Barang muatan', efek: 'jual', sampai: st.week + 4,
      ket: `Harga jual barang di pasar naik <b>20%</b>. Berlaku 1 bulan, sampai ${tanggal(st.week + 4)}.`,
      gbr: '<ellipse cx="170" cy="140" rx="92" ry="44" fill="none" stroke="#7a5a18" stroke-width="20"/><ellipse cx="170" cy="140" rx="92" ry="44" fill="none" stroke="#f0cf6a" stroke-width="12"/><circle cx="170" cy="96" r="14" fill="#1f8a5a" stroke="#0e4a2e" stroke-width="4"/><circle cx="102" cy="112" r="9" fill="#2a6fc0" stroke="#173e6b" stroke-width="3"/><circle cx="238" cy="112" r="9" fill="#2a6fc0" stroke="#173e6b" stroke-width="3"/>' });
    c.kabar = 'Gelang Pangeran Banjarmasin berhasil direbut dari bajak laut! Antarkan gelang itu kepada Gubernur Banjarmasin.';
  } else if (h && h.jenis === 'selamat') {
    c.menang++;
    c.kabar = c.menang >= 2 ? 'Dua hadangan bajak laut di jalur Banten–Banjarmasin sudah dikalahkan!' + balik : 'Hadangan bajak laut dikalahkan (1/2). Masih ada satu lagi di jalur Banten–Banjarmasin.';
  } else if (h && h.jenis === 'samp3') {
    c.samp3.menang++;
    c.kabar = c.samp3.menang >= 3 ? 'Tiga hadangan bajak laut sudah dikalahkan! Kembali ke Makassar dan temui Gubernur Makassar.' : `Hadangan bajak laut dikalahkan (${c.samp3.menang}/3) untuk Gubernur Makassar.`;
  } else if (c.status === 'aktif') {
    if (c.tahap === 1 && c.misi === 2 && c.menang < 1 && st.ceritaTujuan === 'makassar') { c.menang = 1; c.kabar = 'Bajak laut di jalur Makassar sudah dikalahkan!' + balik; }
    else if (c.tahap === 1 && c.misi === 3 && c.menang < 2) {
      c.menang++;
      c.kabar = c.menang >= 2 ? 'Dua kapal bajak laut sudah dikalahkan!' + balik : 'Satu kapal bajak laut dikalahkan. Tinggal 1 lagi; berlayarlah ke mana saja untuk menemukannya.';
    } else if (c.tahap === 2 && c.misi === 3 && c.menang < 3) {
      c.menang++;
      c.kabar = c.menang >= 3 ? 'Tiga kapal bajak laut sudah dikalahkan! Laut Borneo kembali tenang.' + balik : c.menang === 2 ? 'Bajak laut kedua dikalahkan (2/3). Hati-hati: bajak laut terakhir datang dengan 2 kapal kecil sekaligus.' : `Kapal bajak laut dikalahkan (${c.menang}/3). Teruslah berlayar untuk menemukan sisanya.`;
    }
  }
  save();
}
// Dipanggil setiap kali kapal tiba di pelabuhan: kabar misi tertunda dan adegan singkat
function ceritaTiba() {
  if (!ceritaAktif()) return;
  normalisasiCerita(); periksaKedaluwarsa();
  const c = st.cerita, baris = [];
  if (c.kabar) { baris.push(['Kabar Tugas', c.kabar]); c.kabar = null; }
  if (c.tahap === 3 && c.misi === 1 && c.status === 'aktif' && st.port === 'banten' && !c.rangga) {
    c.rangga = true;
    baris.push(...NASKAH[3][1].rangga);
  }
  if (!baris.length) return ceritaPasar();
  save(); setTimeout(() => dialog(baris, ceritaPasar), 400);
}
// Garam yang dibeli di Pasar Banten sejak Misi 2 Tahap 2 diterima
// Barang yang dibeli di pasar tertentu sejak titik tertentu di catatan jual beli
const belanjaDi = (id, port, mulai) => (st.dagang || []).slice(mulai || 0).filter(x => x.jenis === 'beli' && x.id === id && x.port === port).reduce((a, x) => a + x.q, 0);
const garamBanten = c => belanjaDi('garam', 'banten', c.dagangMulai);

// ---------- Isi tugas ----------
const MISI = {
  1: {
    1: { tugas: 'Beras untuk Banjarmasin', hadiah: '500 koin', koin: 500,
         tawar: NASKAH[1][1].tawar,
         siap: c => c.beras,
         petunjuk: c => c.beras ? 'Beras sudah diantar. Kembali ke Gresik dan temui Gubernur Gresik.' : 'Beli 10 karung beras di Pasar Gresik, lalu antar ke Gubernur Banjarmasin.' },
    2: { tugas: 'Bajak Laut di Jalur Makassar', hadiah: '500 koin', koin: 500,
         tawar: NASKAH[1][2].tawar,
         siap: c => c.menang >= 1,
         petunjuk: c => c.menang >= 1 ? 'Bajak laut sudah dikalahkan. Kembali ke Gresik dan temui Gubernur Gresik.' : 'Berlayar ke Makassar. Bajak laut pasti menghadang di jalan; kalahkan kapalnya.' },
    3: { tugas: 'Dua Bajak Laut', hadiah: 'Pelabuhan Banten terbuka', koin: 0, pelabuhan: 'banten',
         tawar: NASKAH[1][3].tawar,
         siap: c => c.menang >= 2,
         petunjuk: c => c.menang >= 2 ? 'Dua kapal bajak laut sudah dikalahkan. Kembali ke Gresik dan temui Gubernur Gresik.' : `Berlayar ke mana saja dan kalahkan kapal bajak laut yang menghadang (${c.menang}/2).` }
  },
  2: {
    1: { tugas: 'Santunan untuk Rakyat', hadiah: '4.000 koin', koin: 4000,
         tawar: NASKAH[2][1].tawar,
         siap: c => st.uang >= 3000,
         petunjuk: c => `Kumpulkan 3.000 koin, lalu serahkan kepada Gubernur Gresik. Uang Anda sekarang ${fk(st.uang)} koin.` },
    2: { tugas: 'Garam Banten Terbaik', hadiah: '5.000 koin', koin: 5000,
         tawar: NASKAH[2][2].tawar,
         siap: c => c.garam,
         petunjuk: c => c.garam ? 'Garam sudah diantar. Kembali ke Gresik dan temui Gubernur Gresik.' : `Beli 10 karung garam di Pasar Banten (${Math.min(10, garamBanten(c))}/10), lalu serahkan kepada Gubernur Palembang.` },
    3: { tugas: 'Redakan Ketegangan Laut Borneo', hadiah: '6.500 koin dan pelabuhan baru', koin: 6500, pelabuhan: 'malaka',
         tawar: NASKAH[2][3].tawar,
         siap: c => c.menang >= 3,
         petunjuk: c => c.menang >= 3 ? 'Tiga kapal bajak laut sudah dikalahkan. Kembali ke Gresik dan temui Gubernur Gresik.' : c.menang === 2 ? 'Berlayar ke mana saja dan kalahkan bajak laut terakhir: 2 kapal kecil sekaligus (2/3).' : `Berlayar ke mana saja dan kalahkan kapal bajak laut yang menghadang (${c.menang}/3).` }
  }
};
MISI[3] = {
  1: { tugas: 'Kemiri Malaka Josjis', hadiah: '15.000 koin', koin: 15000,
       tawar: NASKAH[3][1].tawar,
       siap: c => c.kemiri,
       petunjuk: c => c.kemiri ? 'Kemiri sudah diantar. Kembali ke Gresik dan temui Gubernur Gresik.' : `Beli 30 karung kemiri di Pasar Malaka (${Math.min(30, belanjaDi('kemiri', 'malaka', c.dagangMulai))}/30), lalu serahkan kepada Gubernur Banten.` },
  2: { tugas: 'Cari Gelang Pangeran Banjarmasin', hadiah: '20.000 koin', koin: 20000,
       tawar: NASKAH[3][2].tawar,
       siap: c => c.gelangSerah,
       petunjuk: c => c.gelangSerah ? 'Gelang sudah dikembalikan. Kembali ke Gresik dan temui Gubernur Gresik.' : c.gelang ? 'Gelang sudah didapat. Antarkan kepada Gubernur Banjarmasin.' : 'Berlayar di jalur Palembang–Makassar (arah mana pun). Kalahkan 4 kapal bajak laut pencuri gelang.' },
  3: { tugas: 'Selamatkan Rakyat Gresik', hadiah: '25.000 koin dan pelabuhan baru', koin: 25000, pelabuhan: 'brunei',
       tawar: NASKAH[3][3].tawar,
       siap: c => c.menang >= 2,
       petunjuk: c => !c.kain ? `Beli 10 karung kain di Pasar Makassar (${Math.min(10, belanjaDi('kain', 'makassar', c.dagangMulai))}/10), lalu serahkan kepada Gubernur Palembang.`
         : !c.kemiriPlb ? `Gubernur Palembang meminta 10 karung kemiri dari Pasar Malaka (${Math.min(10, belanjaDi('kemiri', 'malaka', c.dagangMulai2))}/10). Antarkan kepadanya.`
         : c.menang < 2 ? `Kalahkan 2 hadangan bajak laut di jalur Banten–Banjarmasin, arah mana pun (${c.menang}/2). Setiap hadangan berisi 4 kapal kecil.`
         : 'Jalur Banten–Banjarmasin sudah aman. Kembali ke Gresik dan temui Gubernur Gresik.' }
};
const SAMPINGAN3 = { tugas: 'Awas Perang Besar', hadiah: '1 Kalung Perang Purba (barang muatan)',
  petunjuk: c => c.samp3.menang >= 3 ? 'Tiga hadangan sudah dikalahkan. Kembali ke Makassar dan temui Gubernur Makassar.' : `Berlayar ke mana saja dan kalahkan hadangan bajak laut (${c.samp3.menang}/3). Hadangan berikutnya: ${SAMP3[c.samp3.menang].n} kapal kecil.` };
const SAMPINGAN = { tugas: 'Antar Pesanan Misterius', hadiah: '1 Cincin (barang muatan)',
  petunjuk: c => `Beli 5 karung ikan asin di Pasar Banjarmasin (${Math.min(5, belanjaDi('ikan', 'banjarmasin', c.samp.mulai))}/5) dan 10 karung beras di Pasar Gresik (${Math.min(10, belanjaDi('beras', 'gresik', c.samp.mulai))}/10), lalu antar ke Gubernur Palembang.` };
const sampLengkap = c => (st.muatan.ikan || 0) >= 5 && (st.muatan.beras || 0) >= 10 && belanjaDi('ikan', 'banjarmasin', c.samp.mulai) >= 5 && belanjaDi('beras', 'gresik', c.samp.mulai) >= 10;
const LAPOR = {
  1: {
    1: laporan(NASKAH[1][1], 'Anda menerima 500 koin.'),
    2: laporan(NASKAH[1][2], 'Anda menerima 500 koin.'),
    3: laporan(NASKAH[1][3])
  },
  2: {
    1: laporan(NASKAH[2][1], 'Anda menyerahkan 3.000 koin dan menerima 4.000 koin.'),
    2: laporan(NASKAH[2][2], 'Anda menerima 5.000 koin.'),
    3: laporan(NASKAH[2][3], 'Anda menerima 6.500 koin.')
  },
  3: {
    1: laporan(NASKAH[3][1], 'Anda menerima 15.000 koin.'),
    2: laporan(NASKAH[3][2], 'Anda menerima 20.000 koin.'),
    3: laporan(NASKAH[3][3], 'Anda menerima 25.000 koin.')
  }
};
const PEMBUKA = { 2: pembukaTahap(2, 'Ujian Saudagar'), 3: pembukaTahap(3, 'Jalur Lada') };  // Tahap 4-8 dipasang di tahap-lanjut.js

// Rumah Gubernur di Story Mode: tempat menerima, melihat, dan melaporkan tugas
function ceritaGov() {
  normalisasiCerita();
  const p = byId[st.port], c = st.cerita, M = MISI[c.tahap] && MISI[c.tahap][c.misi];
  // Adegan pembuka tahap baru diputar saat pertama kali menemui Gubernur Gresik
  if (st.port === 'gresik' && PEMBUKA[c.tahap] && !(c.pembuka || []).includes(c.tahap)) {
    c.pembuka = (c.pembuka || []).concat(c.tahap); save(); closeGov();
    dialog(PEMBUKA[c.tahap], () => ceritaGov()); return;
  }
  gov.classList.add('cerita'); pasangPotretGov();
  $('govNama').textContent = 'Gubernur ' + p.nama;
  const tombol = $('govTerima'); tombol.disabled = false; tombol.hidden = false; tombol.dataset.aksi = '';
  const tampil = (ucap, tugas, hadiah, aksi, label, mati) => {
    $('govUcap').textContent = ucap; $('govMisi').hidden = false; $('govKosong').hidden = true;
    $('govTugas').textContent = tugas; $('govHadiah').textContent = hadiah;
    tombol.textContent = label; tombol.dataset.aksi = aksi; tombol.disabled = !!mati;
  };
  const tampilMisi = (ucap, aksi, label, mati) => tampil(ucap, M.tugas, M.hadiah, aksi, label, mati);
  const tanpaMisi = (ucap, ket) => {
    $('govUcap').textContent = ucap; $('govMisi').hidden = true; $('govKosong').hidden = false;
    $('govKosong').innerHTML = `<i>${ket}</i>`; tombol.hidden = true;
  };
  // Tahap 4 sampai 8 ditangani mesin langkah (cerita/tahap-lanjut.js)
  if (c.tahap >= 4 && govLanjut(tampil, tanpaMisi)) { tip.style.display = 'none'; gov.classList.add('open'); (tombol.hidden || tombol.disabled ? $('govPergi') : tombol).focus(); return; }
  const sapa = 'Selamat datang di ' + p.nama + ', saudagar muda.';
  if (st.port === 'gresik') {
    if (!M) tanpaMisi('Kau sudah jauh berubah, Nak. Ayah bangga padamu.', `Tahap ${c.tahap} segera hadir.`);
    else if (c.status === 'tawar') tampilMisi(M.tawar, 'terima', 'Terima Tugas Ini');
    else if (c.tahap === 2 && c.misi === 1) {
      const cukup = st.uang >= 3000;
      tampilMisi('Sudah terkumpul santunannya, Nak? Rakyat menunggu.', 'santunan', cukup ? 'Serahkan 3.000 Koin' : 'Butuh 3.000 Koin', !cukup);
    }
    else if (M.siap(c)) tampilMisi('Kau sudah kembali. Ceritakan hasilnya, Nak.', 'lapor', 'Laporkan Tugas');
    else tampilMisi('Tugasmu belum selesai, Nak. Kerjakan dulu, lalu kembali ke sini.', '', 'Tugas Sedang Berjalan', true);
  } else if (st.port === 'banjarmasin' && c.tahap === 1 && c.misi === 1 && c.status === 'aktif' && !c.beras) {
    const cukup = (st.muatan.beras || 0) >= 10;
    tampilMisi(NASKAH[1][1].banjarmasin.ucap, 'beras', cukup ? 'Serahkan 10 Beras' : 'Butuh 10 Karung Beras', !cukup);
  } else if (st.port === 'palembang' && c.tahap === 2 && c.misi === 2 && c.status === 'aktif' && !c.garam) {
    const cukup = (st.muatan.garam || 0) >= 10 && garamBanten(c) >= 10;
    tampilMisi(NASKAH[2][2].palembang.ucap, 'garam', cukup ? 'Serahkan 10 Garam' : 'Butuh 10 Garam dari Banten', !cukup);
  } else if (st.port === 'banten' && c.tahap === 3 && c.misi === 1 && c.status === 'aktif' && !c.kemiri) {
    const cukup = (st.muatan.kemiri || 0) >= 30 && belanjaDi('kemiri', 'malaka', c.dagangMulai) >= 30;
    tampilMisi(NASKAH[3][1].banten.ucap, 'kemiri', cukup ? 'Serahkan 30 Kemiri' : 'Butuh 30 Kemiri dari Malaka', !cukup);
  } else if (st.port === 'banjarmasin' && c.tahap === 3 && c.misi === 2 && c.status === 'aktif' && !c.gelangSerah) {
    tampilMisi(c.gelang ? NASKAH[3][2].banjarmasin.ucap : 'Gelang pusaka pangeran kami dicuri bajak laut di jalur Palembang–Makassar. Kami mohon bantuanmu.', 'gelang', c.gelang ? 'Serahkan Gelang' : 'Belum Punya Gelang', !c.gelang);
  } else if (st.port === 'palembang' && c.tahap === 3 && c.misi === 3 && c.status === 'aktif' && !c.kemiriPlb) {
    if (!c.kain) {
      const cukup = (st.muatan.kain || 0) >= 10 && belanjaDi('kain', 'makassar', c.dagangMulai) >= 10;
      tampilMisi(NASKAH[3][3].kain.ucap, 'kain', cukup ? 'Serahkan 10 Kain' : 'Butuh 10 Kain dari Makassar', !cukup);
    } else {
      const cukup = (st.muatan.kemiri || 0) >= 10 && belanjaDi('kemiri', 'malaka', c.dagangMulai2) >= 10;
      tampilMisi(NASKAH[3][3].kemiri.ucap, 'kemiriPlb', cukup ? 'Serahkan 10 Kemiri' : 'Butuh 10 Kemiri dari Malaka', !cukup);
    }
  } else if (st.port === 'makassar' && c.samp3 && (c.samp3.status === 'tawar' || c.samp3.status === 'aktif')) {
    // Misi sampingan Tahap 3, tersembunyi: hanya ditemukan dengan mengunjungi Gubernur Makassar
    if (c.samp3.status === 'tawar') tampil(NASKAH[3].samp.tawar, SAMPINGAN3.tugas, SAMPINGAN3.hadiah, 'samp3-terima', 'Terima Tugas Ini');
    else if (c.samp3.menang >= 3) tampil('Tiga rombongan bajak laut kau tenggelamkan! Makassar berutang padamu.', SAMPINGAN3.tugas, SAMPINGAN3.hadiah, 'samp3-lapor', 'Laporkan Tugas');
    else tampil(`Bajak laut masih berkeliaran (${c.samp3.menang}/3). Rombongan berikutnya ${SAMP3[c.samp3.menang].n} kapal kecil.`, SAMPINGAN3.tugas, SAMPINGAN3.hadiah, '', 'Tugas Sedang Berjalan', true);
  } else if (st.port === 'palembang' && (c.samp.status === 'tawar' || c.samp.status === 'aktif')) {
    // Misi sampingan tersembunyi: hanya ditemukan dengan mengunjungi Gubernur Palembang
    if (c.samp.status === 'tawar') tampil(NASKAH[2].samp.tawar, SAMPINGAN.tugas, SAMPINGAN.hadiah, 'samp-terima', 'Terima Tugas Ini');
    else {
      const cukup = sampLengkap(c);
      tampil('Pesanannya sudah lengkap? 5 karung ikan asin dari Banjarmasin dan 10 karung beras dari Gresik.', SAMPINGAN.tugas, SAMPINGAN.hadiah, 'samp-antar', cukup ? 'Serahkan Pesanan' : 'Pesanan Belum Lengkap', !cukup);
    }
  } else tanpaMisi(sapa, 'Gubernur ini belum punya tugas untukmu. Tugas Story Mode diberikan oleh Gubernur Gresik.');
  tip.style.display = 'none'; gov.classList.add('open');
  (tombol.hidden || tombol.disabled ? $('govPergi') : tombol).focus();
}
function kurangiMuatan(id, n) { st.muatan[id] -= n; if (st.muatan[id] <= 0) { delete st.muatan[id]; delete st.modal[id]; } }
function selesaiMisi(dialogBaris) {
  const c = st.cerita, M = MISI[c.tahap][c.misi], tahap = c.tahap, akhir = c.misi === 3;
  catatTugas('selesai'); st.uang += M.koin || 0;
  if (M.pelabuhan) bukaPelabuhan(M.pelabuhan);
  if (tahap === 2 && c.misi === 2 && c.samp.status === 'kunci') c.samp.status = 'tawar';
  if (tahap === 3 && c.misi === 2 && c.samp3.status === 'kunci') c.samp3.status = 'tawar';
  if (akhir) { c.tahap = tahap + 1; c.misi = 1; c.status = (MISI[c.tahap] || LANJUT[c.tahap]) ? 'tawar' : 'segera'; }
  else { c.misi++; c.status = 'tawar'; }
  c.menang = 0; save(); muatUlangPanel(); musikMomen.putar('misi');
  dialog(dialogBaris, () => ceritaGov());
}
function ceritaTerima() {
  const c = st.cerita, aksi = $('govTerima').dataset.aksi;
  if (aksi === 'L') return terimaLanjut();
  if (aksi === 'terima') { c.status = 'aktif'; c.menang = 0; c.dagangMulai = (st.dagang || []).length; catatTugas('terima'); save(); closeGov(); dialog(NASKAH[c.tahap][c.misi].terima, () => ceritaGov()); }
  else if (aksi === 'beras') {
    kurangiMuatan('beras', 10); c.beras = true; save(); closeGov(); muatUlangPanel();
    dialog([...NASKAH[1][1].banjarmasin.dialog, [null, 'Kembali ke Gresik dan temui Gubernur Gresik.']]);
  } else if (aksi === 'garam') {
    kurangiMuatan('garam', 10); c.garam = true; save(); closeGov(); muatUlangPanel();
    dialog([...NASKAH[2][2].palembang.dialog, [null, 'Kembali ke Gresik dan temui Gubernur Gresik.']]);
  } else if (aksi === 'kemiri') {
    kurangiMuatan('kemiri', 30); c.kemiri = true; save(); closeGov(); muatUlangPanel();
    dialog([...NASKAH[3][1].banten.dialog, [null, 'Kembali ke Gresik dan temui Gubernur Gresik.']]);
  } else if (aksi === 'gelang') {
    st.perlengkapan = (st.perlengkapan || []).filter(x => x.efek !== 'jual'); c.gelangSerah = true; save(); closeGov();
    dialog([...NASKAH[3][2].banjarmasin.dialog, [null, 'Gelang Pangeran diserahkan. Efek bonus harga jual berakhir.'], [null, 'Kembali ke Gresik dan temui Gubernur Gresik.']]);
  } else if (aksi === 'kain') {
    kurangiMuatan('kain', 10); c.kain = true; c.dagangMulai2 = (st.dagang || []).length; save(); closeGov(); muatUlangPanel();
    dialog(NASKAH[3][3].kain.dialog);
  } else if (aksi === 'kemiriPlb') {
    kurangiMuatan('kemiri', 10); c.kemiriPlb = true; c.menang = 0; save(); closeGov(); muatUlangPanel();
    dialog(NASKAH[3][3].kemiri.dialog);
  } else if (aksi === 'samp3-terima') { c.samp3.status = 'aktif'; c.samp3.menang = 0; save(); closeGov(); dialog(NASKAH[3].samp.terima, () => ceritaGov()); }
  else if (aksi === 'samp3-lapor') {
    c.samp3.status = 'selesai';
    st.perlengkapan = st.perlengkapan || [];
    st.perlengkapan.push({ nama: 'Kalung Perang Purba', sub: 'Barang muatan', efek: 'tembakGanda', ket: 'Saat bertempur, setiap tembakan meriam Anda punya peluang <b>15%</b> menembak 2 kali.',
      gbr: '<path d="M90 60 Q170 210 250 60" fill="none" stroke="#5a3a1c" stroke-width="8"/><path d="M150 150 L170 200 L190 150 L170 128Z" fill="#c9c2b0" stroke="#4a4639" stroke-width="5"/><circle cx="118" cy="112" r="10" fill="#8a2a1a" stroke="#3a120a" stroke-width="3"/><circle cx="222" cy="112" r="10" fill="#8a2a1a" stroke="#3a120a" stroke-width="3"/><circle cx="140" cy="136" r="8" fill="#d4a845"/><circle cx="200" cy="136" r="8" fill="#d4a845"/>' });
    save(); closeGov();
    musikMomen.putar('misi');
    dialog([...NASKAH[3].samp.lapor, [null, 'Anda menerima Kalung Perang Purba. Setiap tembakan meriam Anda kini punya peluang 15% menembak 2 kali.']]);
  } else if (aksi === 'santunan') {
    st.uang -= 3000; closeGov();
    selesaiMisi(LAPOR[2][1]);
  } else if (aksi === 'lapor') {
    closeGov(); selesaiMisi(LAPOR[c.tahap][c.misi]);
  } else if (aksi === 'samp-terima') { c.samp.status = 'aktif'; c.samp.mulai = (st.dagang || []).length; save(); closeGov(); dialog(NASKAH[2].samp.terima, () => ceritaGov()); }
  else if (aksi === 'samp-antar') {
    kurangiMuatan('ikan', 5); kurangiMuatan('beras', 10); c.samp.status = 'selesai';
    st.perlengkapan = st.perlengkapan || [];
    st.perlengkapan.push({ nama: 'Cincin', sub: 'Barang muatan', efek: 'bunga', ket: 'Bunga bank naik <b>1,00%</b>, dari 1,00% menjadi 2,00% per bulan.',
      gbr: '<ellipse cx="170" cy="150" rx="62" ry="56" fill="none" stroke="#9c7424" stroke-width="22"/><ellipse cx="170" cy="150" rx="62" ry="56" fill="none" stroke="#e8c060" stroke-width="14"/><path d="M146 96 L170 66 L194 96 L170 112Z" fill="#c0392b" stroke="#6b1a12" stroke-width="4"/><path d="M160 88 L170 76 L176 86" fill="none" stroke="#f4b6a8" stroke-width="3"/>' });
    save(); closeGov(); muatUlangPanel();
    musikMomen.putar('misi');
    dialog([...NASKAH[2].samp.lapor, [null, 'Anda menerima Cincin. Bunga bank Anda kini 2,00% per bulan.']]);
  }
}

// ---------- Tombol TUGAS di panel kiri: tugas aktif dan petunjuknya ----------
function catatTugas(jenis) {
  const c = st.cerita; c.riwayat = c.riwayat || [];
  const M = MISI[c.tahap] && MISI[c.tahap][c.misi]; if (!M) return;
  if (jenis === 'terima') c.riwayat.push({ tahap: c.tahap, misi: c.misi, nama: M.tugas, hadiah: M.hadiah, mulai: st.week, selesai: null });
  else { const r = c.riwayat.find(x => x.tahap === c.tahap && x.misi === c.misi && !x.selesai); if (r) r.selesai = st.week; }
}
const tgs = $('tgs');
function openTugas() {
  normalisasiCerita();
  const c = ceritaAktif() ? st.cerita : null;
  let judul = '', isi = '';
  if (!c) isi = 'Tugas hanya ada di Story Mode.';
  else if (c.tahap >= 4) [judul, isi] = tugasLanjut();
  else if (!MISI[c.tahap]) { judul = `Tahap ${c.tahap - 1} selesai`; isi = `Tahap ${c.tahap} segera hadir. Sementara itu, berdaganglah di pelabuhan yang sudah terbuka.`; }
  else if (c.status !== 'aktif') isi = 'Belum ada tugas. Temui Gubernur Gresik di Rumah Gubernur.';
  else { const M = MISI[c.tahap][c.misi]; judul = M.tugas; isi = M.petunjuk(c); }
  if (c && c.samp && c.samp.status === 'aktif') isi += `\n\nTugas sampingan: ${SAMPINGAN.tugas}\n${SAMPINGAN.petunjuk(c)}`;
  if (c && c.samp3 && c.samp3.status === 'aktif') isi += `\n\nTugas sampingan: ${SAMPINGAN3.tugas}\n${SAMPINGAN3.petunjuk(c)}`;
  $('tgsTugas').textContent = judul; $('tgsTugasBaris').hidden = !judul;
  $('tgsPetunjuk').textContent = isi;
  tip.style.display = 'none'; tgs.classList.add('open'); $('tgsTutup').focus();
}
const closeTugas = () => tgs.classList.remove('open');
$('tgsTutup').addEventListener('click', closeTugas);
tgs.addEventListener('click', e => { if (e.target === tgs) closeTugas(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && tgs.classList.contains('open')) closeTugas(); });
portEl.addEventListener('click', e => { if (inPort && e.target.closest('[data-menu="tasks"]')) openTugas(); });
portEl.addEventListener('keydown', e => { if (inPort && (e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-menu="tasks"]')) { e.preventDefault(); openTugas(); } });

// Perbarui angka uang di panel kiri pelabuhan setelah hadiah
function muatUlangPanel() { const pu = document.getElementById('pn-uang'); if (pu) pu.textContent = st.uang.toLocaleString('id-ID'); }

// ---------- Memulai Story Mode ----------
function mulaiCerita(nama) {
  for (const k of Object.keys(st)) delete st[k];
  Object.assign(st, { port: 'gresik', week: 1, log: [], nama: nama || 'Hasyim', uang: 1500, bank: 0, tugas: [], muatan: {}, modal: {}, dagang: [], perlengkapan: [], dikenal: AWAL.slice(), kapal: [kapalAwalAcak()], hp: null, meriam: MERIAM_AWAL, mode: 'cerita', karakter: nama,
    cerita: { tahap: 1, misi: 1, status: 'tawar', beras: false, garam: false, menang: 0, kabar: null, samp: { status: 'kunci' }, samp3: { status: 'kunci', menang: 0 }, pembuka: [], panduanMulai: false }, terbuka: PELABUHAN_AWAL_CERITA.slice() });
  save(); closeMenu(); masukPortLangsung(); perbaruiKunci();
  setTimeout(() => dialog(NASKAH[1].pembuka, () => { st.cerita.panduanMulai = true; save(); }), 900);
}
// Story Mode: pilih karakter dulu; deskripsinya tampil saat dipilih (teksnya di naskah.js, PILIH_KARAKTER)
const POTRET_MISTERI = '<rect width="160" height="180" fill="#5d6b78"/><path d="M30 180 Q34 132 80 128 Q126 132 130 180Z" fill="#3b4652"/><ellipse cx="80" cy="88" rx="30" ry="34" fill="#3b4652"/><text x="80" y="106" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="56" fill="#efe3c2">?</text>';
const fotoKarakter = k => k.siap ? svgPotret(k.nama) : `<svg viewBox="0 0 160 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${POTRET_MISTERI}</svg>`;
let krkPilihan = PILIH_KARAKTER[0].id;
$('krkDaftar').innerHTML = PILIH_KARAKTER.map(k => `<button class="krk-kartu${k.siap ? '' : ' kunci'}" data-krk="${k.id}" aria-label="${k.siap ? k.nama : 'Karakter kedua'}, ${k.gelar}">${fotoKarakter(k)}<b>${k.nama}</b></button>`).join('');
function pilihKarakter(id) {
  const k = PILIH_KARAKTER.find(x => x.id === id) || PILIH_KARAKTER[0]; krkPilihan = k.id;
  for (const b of $('krkDaftar').children) { const ya = b.dataset.krk === k.id; b.classList.toggle('pilih', ya); b.setAttribute('aria-pressed', ya); }
  $('krkFoto').innerHTML = fotoKarakter(k); $('krkNama').textContent = k.nama; $('krkGelar').textContent = k.gelar; $('krkDesk').textContent = k.desk;
  $('krkData').innerHTML = k.data.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  $('krkMulai').disabled = !k.siap; $('krkMulai').textContent = k.siap ? 'Mulai Petualangan' : 'Belum Tersedia';
  $('krkIngat').hidden = !(k.siap && adaPermainan());
}
$('krkDaftar').addEventListener('click', e => { const b = e.target.closest('[data-krk]'); if (b) pilihKarakter(b.dataset.krk); });
$('awlStory').addEventListener('click', () => mnuTampil('karakter'));
$('krkKembali').addEventListener('click', () => { mnuTampil('awal'); $('awlStory').focus(); });
$('krkMulai').addEventListener('click', () => { if (window.kapalMusikNyala) window.kapalMusikNyala(); mulaiCerita(krkPilihan); });
perbaruiKunci();
