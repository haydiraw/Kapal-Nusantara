// Semua suara: musik latar (Menu Utama, peta, pelabuhan, pertarungan) dan efek suara hover, tombol Musik/Suara.
// Pemutar musik latar memakai elemen <audio> (berfungsi di Vercel, di artifact, dan saat file dibuka langsung dari komputer).
// File musik ada di folder audio/ dan baru dimuat saat dibutuhkan.
// redam: musik latar dikecilkan sementara saat musik momen (misi selesai, pelabuhan baru) diputar
let redamMusik = 1;
const musikLatar = [];
function redamkan(v) { redamMusik = v; for (const m of musikLatar) m.sesuaikan(); }
function buatMusik(path, volMaks) {
  const el = new Audio(); el.src = path; el.loop = true; el.preload = 'none'; el.volume = 0;
  let target = 0, timer = null;
  const langkah = () => {
    const tuju = target * redamMusik, d = tuju - el.volume;
    if (Math.abs(d) < .03) { el.volume = tuju; clearInterval(timer); timer = null; if (target === 0) el.pause(); return; }
    el.volume = Math.max(0, Math.min(1, el.volume + Math.sign(d) * .03));
  };
  const alat = {
    el,
    sesuaikan() { if (!el.paused && !timer) timer = setInterval(langkah, 40); },
    nyala() { target = volMaks; if (el.paused) { const p = el.play(); if (p && p.catch) p.catch(() => {}); } if (!timer) timer = setInterval(langkah, 40); },
    mati() { target = 0; if (!el.paused && !timer) timer = setInterval(langkah, 40); },
    ulang() { try { el.currentTime = 0; } catch (e) {} },
    main: () => !el.paused
  };
  musikLatar.push(alat);
  return alat;
}
const musikNyalaKah = () => { if (window.kapalMusikNyalaKah) return window.kapalMusikNyalaKah(); try { return localStorage.getItem('kapal-musik') !== '0'; } catch (e) { return true; } };
// Backsound pertarungan: Gamelan 9 Songo mulai detik ke-17 sampai selesai, diputar berulang selama pertarungan
const musikTarung = window.musikTarung = (() => {
  const m = buatMusik('audio/tarung.mp3', .7);
  let mau = false;
  const putar = () => { mau = true; if (!musikNyalaKah()) return; m.ulang(); m.nyala(); };
  const henti = () => { mau = false; m.mati(); };
  const atur = nyala => { if (!mau) return; if (nyala) m.nyala(); else m.mati(); };
  return { putar, henti, atur, siap() {} };
})();
// Musik momen: diputar sekali. menang/kalah = akhir pertarungan, misi = misi selesai, pelabuhan = pelabuhan baru terbuka
const musikMomen = window.musikMomen = (() => {
  const VOL = .8, FILE = { menang: 'audio/menang.mp3', kalah: 'audio/kalah.mp3', misi: 'audio/misi.mp3', pelabuhan: 'audio/pelabuhan-baru.mp3' };
  const el = {}, timer = {};
  let kini = null;
  const ambil = n => { if (!el[n]) { const a = el[n] = new Audio(); a.src = FILE[n]; a.preload = 'auto'; a.addEventListener('ended', () => { if (kini === n) { kini = null; redamkan(1); } }); } return el[n]; };
  const siap = () => { for (const n of Object.keys(FILE)) ambil(n); };
  // berhenti dengan mengecil pelan, supaya tidak terpotong kasar
  const henti = () => {
    if (!kini) return;
    const n = kini, a = el[n]; kini = null; redamkan(1);
    clearInterval(timer[n]);
    timer[n] = setInterval(() => { if (a.volume > .05) a.volume = Math.max(0, a.volume - .05); else { clearInterval(timer[n]); a.pause(); } }, 40);
  };
  const putar = n => {
    henti();
    if (!musikNyalaKah()) return;
    const a = ambil(n); clearInterval(timer[n]); kini = n; redamkan(.15);
    try { a.currentTime = 0; } catch (e) {}
    a.volume = VOL;
    const p = a.play(); if (p && p.catch) p.catch(() => { if (kini === n) { kini = null; redamkan(1); } });
  };
  addEventListener('pointerdown', siap, { once: true, passive: true });
  return { putar, henti };
})();
// Efek suara saat kursor berpindah ke tombol atau bangunan yang bisa ditekan
{
  const SFX_HOVER = 'data:audio/mpeg;base64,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';
  let ac = null, buf = null, muat = null, terakhir = null;
  const siap = () => {
    if (muat) return muat;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return (muat = Promise.resolve());
    ac = new AC();
    muat = new Promise((ok, no) => {
      // Ubah data base64 langsung jadi byte (tanpa fetch, supaya tidak diblokir aturan keamanan halaman)
      const bin = atob(SFX_HOVER.split(',')[1]), u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      ac.decodeAudioData(u8.buffer, ok, no);
    }).then(b => { buf = b; }).catch(() => {});
    return muat;
  };
  let vol = .8, suaraNyala = true;
  try { suaraNyala = localStorage.getItem('kapal-suara') !== '0'; } catch (e) {}
  const tampilSuara = () => { $('setSuara').textContent = 'Suara: ' + (suaraNyala ? 'Nyala' : 'Mati'); };
  $('setSuara').addEventListener('click', () => { suaraNyala = !suaraNyala; try { localStorage.setItem('kapal-suara', suaraNyala ? '1' : '0'); } catch (e) {} tampilSuara(); if (suaraNyala) { vol = .8; bunyi(); } });
  tampilSuara();
  const bunyi = () => {
    if (!suaraNyala) return;
    siap();
    if (!buf) { const a = new Audio(SFX_HOVER); a.volume = vol; const p = a.play(); if (p && p.catch) p.catch(() => {}); return; }  // cadangan bila Web Audio belum siap
    const main = () => { const src = ac.createBufferSource(), g = ac.createGain();
    src.buffer = buf; g.gain.value = vol; src.connect(g).connect(ac.destination); src.start(); };
    if (ac.state !== 'running') { ac.resume().then(main).catch(() => {}); return; }
    const src = ac.createBufferSource(), g = ac.createGain();
    src.buffer = buf; g.gain.value = vol; src.connect(g).connect(ac.destination); src.start();
  };
  // Efek pertarungan: efekSuara('meriam' | 'kena', keras 0-1, posisi kiri -1 sampai kanan 1)
  const bufTarung = {}, akhirBunyi = {}, varAkhir = {};
  let muatTarung = null;
  const siapTarung = () => {
    if (muatTarung || !ac) return;
    muatTarung = true;
    for (const [n, daftar] of Object.entries(SFX_TARUNG)) { bufTarung[n] = []; daftar.forEach(b64 => {
      const bin = atob(b64), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      ac.decodeAudioData(u8.buffer, b => bufTarung[n].push(b), () => {}); }); }
  };
  window.efekSuara = (nama, keras = 1, posisi = 0) => {
    if (!suaraNyala) return;
    siap(); siapTarung();
    const b = bufTarung[nama]; if (!ac || ac.state !== 'running' || !b || !b.length) return;
    if (ac.currentTime - (akhirBunyi[nama] ?? -1) < .05) return;  // dua bunyi sama persis bersamaan cukup satu
    akhirBunyi[nama] = ac.currentTime;
    let i = Math.floor(Math.random() * b.length); if (b.length > 1 && i === varAkhir[nama]) i = (i + 1) % b.length; varAkhir[nama] = i;
    const src = ac.createBufferSource(), g = ac.createGain();
    src.buffer = b[i]; src.playbackRate.value = .93 + Math.random() * .14; g.gain.value = keras * (.9 + Math.random() * .1);
    src.connect(g);
    if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-.7, Math.min(.7, posisi)); g.connect(p).connect(ac.destination); } else g.connect(ac.destination);
    src.start();
  };
  ['pointerdown', 'keydown'].forEach(t => addEventListener(t, () => { siap(); siapTarung(); if (ac && ac.state === 'suspended') ac.resume(); }, { once: false, passive: true }));
  // Semua yang bisa ditekan: tombol, bangunan pelabuhan, menu kiri, titik pelabuhan di peta, kapal bajak laut, baris tabel pasar
  const BISA = 'button, [role="button"], .bangunan, .menu-btn, .hit, .trg-tombol, .trg-musuh, .tbl tr.brg, a[href]';
  document.addEventListener('pointerover', e => {
    const b = e.target.closest ? e.target.closest(BISA) : null;
    if (b === terakhir) return; terakhir = b;
    if (b && !b.disabled && b.getAttribute('aria-disabled') !== 'true' && b.closest('#mnu')) { vol = .8; bunyi(); }  // hanya di Menu Utama dan menu game
  });
  document.addEventListener('pointerleave', () => { terakhir = null; });
  siap();
}
// Backsound Menu Utama: "Nusantara - Tanah Leluhur" (0:00-1:31), berulang selama Menu Utama terbuka
const musikMenu = window.musikMenu = (() => {
  const m = buatMusik('audio/menu.mp3', .7);
  const dimenuUtama = () => { const e = document.getElementById('mnu'); return e.classList.contains('open') && e.classList.contains('awal'); };
  const sinkron = () => { if (dimenuUtama() && musikNyalaKah()) m.nyala(); else m.mati(); };
  new MutationObserver(sinkron).observe(document.getElementById('mnu'), { attributes: true, attributeFilter: ['class'] });
  // Browser baru mengizinkan suara setelah klik/tombol pertama
  ['pointerdown', 'keydown', 'touchend'].forEach(t => addEventListener(t, () => { if (!m.main()) sinkron(); }, { passive: true }));
  sinkron();
  return { sinkron };
})();
// Backsound pelabuhan: "Yen Ing Tawang Ono Lintang" versi penuh, berulang selama di halaman pelabuhan
const musikPelabuhan = window.musikPelabuhan = (() => {
  const m = buatMusik('audio/pelabuhan.mp3', .7);
  const boleh = () => { const e = document.getElementById('mnu'); return document.querySelector('.stage').classList.contains('inport') && musikNyalaKah() && !(e.classList.contains('open') && e.classList.contains('awal')); };
  // Dari Menu Utama (game baru / load game) lagu mulai dari awal; dari peta atau menu dalam game, lagu berlanjut
  let dariMenuAwal = true;
  const awalKah = () => { const e = document.getElementById('mnu'); return e.classList.contains('open') && e.classList.contains('awal'); };
  const sinkron = () => {
    if (awalKah()) dariMenuAwal = true;
    if (boleh()) { if (dariMenuAwal) { m.ulang(); dariMenuAwal = false; } m.nyala(); } else m.mati();
  };
  new MutationObserver(sinkron).observe(document.querySelector('.stage'), { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(sinkron).observe(document.getElementById('mnu'), { attributes: true, attributeFilter: ['class'] });
  ['pointerdown', 'keydown', 'touchend'].forEach(t => addEventListener(t, () => { if (boleh() && !m.main()) sinkron(); }, { passive: true }));
  return { sinkron };
})();

// Backsound peta: "Gending Temanten - Kebo Giro" (0:00-2:11), diputar berulang selama di halaman peta
{
  const stg = document.querySelector('.stage'), btn = document.getElementById('musik');
  const m = buatMusik('audio/peta.mp3', .7);
  let nyala = true;
  try { nyala = localStorage.getItem('kapal-musik') !== '0'; } catch (e) {}
  function aktif() { return nyala && !stg.classList.contains('inport') && !document.getElementById('tarung').classList.contains('open') && !(document.getElementById('mnu').classList.contains('open') && document.getElementById('mnu').classList.contains('awal')); }
  function sinkron() {
    btn.textContent = 'Musik: ' + (nyala ? 'Nyala' : 'Mati');
    const sm = document.getElementById('setMusik'); if (sm) sm.textContent = 'Musik: ' + (nyala ? 'Nyala' : 'Mati');
    if (aktif()) m.nyala(); else m.mati();
  }
  const semua = () => { sinkron(); if (!nyala) musikMomen.henti(); if (window.musikTarung) window.musikTarung.atur(nyala); if (window.musikMenu) window.musikMenu.sinkron(); if (window.musikPelabuhan) window.musikPelabuhan.sinkron(); };
  btn.addEventListener('click', e => { e.stopPropagation(); nyala = !nyala; try { localStorage.setItem('kapal-musik', nyala ? '1' : '0'); } catch (x) {} semua(); });
  window.kapalMusikNyalaKah = () => nyala;
  document.getElementById('setMusik').addEventListener('click', () => btn.click());
  const sentuh = () => { if (aktif() && !m.main()) sinkron(); };
  document.addEventListener('click', sentuh, true); document.addEventListener('keydown', sentuh, true); document.addEventListener('touchend', sentuh, true);
  window.kapalMusikNyala = () => { nyala = true; try { localStorage.setItem('kapal-musik', '1'); } catch (x) {} semua(); };
  new MutationObserver(sinkron).observe(stg, { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(sinkron).observe(document.getElementById('mnu'), { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(sinkron).observe(document.getElementById('tarung'), { attributes: true, attributeFilter: ['class'] });
  sinkron();
}
