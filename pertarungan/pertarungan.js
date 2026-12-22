// Layar Pertarungan: hadangan bajak laut, pertempuran, kabur, rampasan.
// ---------- Bajak laut: hadangan di peta + pertempuran di tengah laut ----------

// Bendera bajak laut yang berkibar (pangkal tiang di 0,0)
function benderaBajak(fase) {
  const w = k => Math.sin(fase + k) * 2.2;
  return `<line x1="0" y1="0" x2="0" y2="-44" stroke="#3e2a12" stroke-width="2.2" stroke-linecap="round"/><circle cx="0" cy="-45" r="2.2" fill="#d9a928" stroke="#3e2a12" stroke-width=".8"/>
  <path d="M1 -42 Q8 ${-44 + w(0)} 15 ${-42 + w(1)} T30 ${-42 + w(2)} L30 ${-22 + w(2)} Q22 ${-24 + w(1.5)} 15 ${-22 + w(1)} T1 -22Z" fill="#17171c" stroke="#000" stroke-width="1" stroke-linejoin="round"/>
  <g transform="translate(15 ${-32 + w(1) * .6})"><path d="M-7 5 L7 -3 M-7 -3 L7 5" stroke="#f4f0e6" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="0" cy="-1.5" r="4.6" fill="#f4f0e6"/><rect x="-2.6" y="1.8" width="5.2" height="2.8" rx="1" fill="#f4f0e6"/>
  <circle cx="-1.7" cy="-1.8" r="1.3" fill="#17171c"/><circle cx="1.7" cy="-1.8" r="1.3" fill="#17171c"/></g>`;
}

// Dipanggil dari sail(): bendera muncul di atas kapal, lalu pindah ke layar pertempuran.
function hadangBajak(lanjut) {
  const g = tmk('g', {}, ship), t0 = performance.now();
  const anim = now => {
    if (!g.isConnected) return;
    const k = Math.min(1, (now - t0) / 450), s = k < 1 ? 1.25 * Math.sin(k * Math.PI * .62) / Math.sin(Math.PI * .62) : 1.25;
    g.setAttribute('transform', `translate(8 -30) scale(${s.toFixed(3)})`);
    g.innerHTML = benderaBajak(now / 180);
    requestAnimationFrame(anim);
  };
  requestAnimationFrame(anim);
  $('status').innerHTML = '<b>Bajak laut menghadang!</b>';
  // Dialog cerita sebelum bertarung (seru) dan setelah menang (usai), kalau ada di naskah
  const mulai = () => bukaTarung(() => { g.remove(); const usai = ambilUsaiTarung(); if (usai) dialog(usai, lanjut); else lanjut(); });
  const seru = pesanHadangCerita();
  setTimeout(() => seru ? dialog(seru, mulai) : mulai(), 1900);
}

// Gambar kapal untuk pertempuran (dari GAMBAR_KAPAL); bajak laut berlayar hitam.
function gambarKapalTarung(ukuran, jenis, bajak) {
  const s = (bajak ? GAMBAR_KAPAL.bajak : GAMBAR_KAPAL.gbr)[ukuran];
  return s.replace(/<path[^>]*#4aa0d4[^>]*\/>/g, ''); // buang ombak gambar
}

const IKON_MERIAM = warna => `<path d="M8 50 L22 30 L46 30 L54 50Z" fill="${warna[1]}" stroke="${warna[2]}" stroke-width="2" stroke-linejoin="round"/>
  <rect x="14" y="16" width="46" height="13" rx="6" transform="rotate(-14 37 22)" fill="${warna[0]}" stroke="${warna[2]}" stroke-width="2"/>
  <circle cx="60" cy="15" r="3" fill="${warna[0]}" stroke="${warna[2]}" stroke-width="1.5"/>
  <circle cx="22" cy="50" r="7" fill="${warna[1]}" stroke="${warna[2]}" stroke-width="2"/><circle cx="44" cy="50" r="7" fill="${warna[1]}" stroke="${warna[2]}" stroke-width="2"/>`;

const trg = $('tarung'), trgSvg = $('trgSvg');
let T = null; // keadaan pertempuran

function bukaTarung(selesai) {
  musikTarung.putar();
  const bulan = Math.floor((st.week - 1) / 4);
  const kp = KAPAL.find(x => x.id === st.kapal[st.kapal.length - 1]) || KAPAL[0];
  const kh = KHUSUS[kp.jenis], ukP = UKURAN.findIndex(u => u.nama === kp.nama);
  const hpP = lambungMaks(kp), hpNow = hpKini();
  // Kekuatan bajak laut naik seiring waktu berlayar
  const ar = armadaCerita();
  const n = ar ? ar.length : jumlahBajakCerita() || 1;  // sekali berlayar hanya bertemu 1 kapal bajak laut (ukurannya tetap naik seiring waktu)
  const POS = { 1: [[760, 800]], 2: [[540, 800], [1010, 775]], 3: [[430, 805], [790, 770], [1110, 800]], 4: [[300, 805], [570, 770], [840, 805], [1100, 775]], 5: [[210, 805], [440, 770], [670, 805], [900, 772], [1130, 800]] }[n];
  const skala = n >= 5 ? .82 : n === 4 ? .92 : 1;
  const musuh = POS.map(([x, y], i) => {
    const ukC = ukuranBajakCerita();
    const uk = ar ? ar[i] : ukC !== null ? ukC : bulan >= 12 && Math.random() < .15 ? 2 : bulan >= 6 && Math.random() < .3 ? 1 : 0;
    const max = NYAWA_MUSUH[uk];
    return { i, x, y, uk, s: [.72, .8, .88][uk] * skala, hp: max, max, jeda: rnd(1, 2.5), selang: [2.7, 2.4, 2.1][uk], dmg: [[3, 5], [4, 7], [6, 9]][uk], hidup: true, tenggelam: 0, fase: rnd(0, 6) };
  });
  T = {
    selesai, musuh, target: null, kaburJeda: JEDA_KABUR, kena: Math.min(1, rnd(...(kenaPemainCerita() || KENA_PEMAIN)) * (punyaEfek('gelangPerang') ? 1.25 : 1)), kenaMusuh: rnd(KENA_MUSUH[0], KENA_MUSUH[1]) * (punyaEfek('kainLusuh') && Math.random() < .5 ? .9 : 1), mulai: false, habis: false, tFire: 0, waktu: 0, last: 0, efek: [], peluru: [],
    p: { x: 1440, y: 965, s: 1.25, uk: ukP, hp: hpNow, max: hpP, tenggelam: 0, dmg: [[4, 7], [5, 8], [6, 10]][ukP],
      meriam: Array.from({ length: jumlahMeriam() }, () => 1), rusak: new Set(), reload: kp.serang * .3 / (punyaEfek('mahkota') ? 1.2 : 1) }
  };
  bangunTarung(kp);
  if (!T.p.meriam.length) pesanTarung('Bajak laut menghadang kapal Anda!', 'Kapal Anda tidak punya meriam. Anda hanya bisa mencoba kabur.');
  else pesanTarung('Bajak laut menghadang kapal Anda!', 'Klik kapal bajak laut untuk menyerang. Kapal Anda akan menembak otomatis.');
  trg.classList.add('open'); requestAnimationFrame(() => trg.classList.add('tampak'));
  T.last = performance.now(); requestAnimationFrame(loopTarung);
}

function bangunTarung(kp) {
  const awan = [[260, 150, 1], [1500, 110, 1.3], [980, 70, .8], [1750, 330, .9], [120, 420, .7]].map(([x, y, s], i) =>
    `<g class="awan" data-v="${8 + i * 3}" data-x="${x}" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="90" ry="34" fill="#fff"/><ellipse cx="-60" cy="12" rx="60" ry="26" fill="#fff"/><ellipse cx="62" cy="10" rx="66" ry="28" fill="#fff"/><ellipse cx="10" cy="-22" rx="56" ry="30" fill="#fff"/></g>`).join('');
  let ombak = '';
  for (let r = 0; r < 14; r++) { const y = 640 + r * r * 2.4 + r * 6, w = 30 + r * 7; for (let c = -1; c < 11; c++) { const x = c * 190 + (r % 2) * 95 + rnd(-30, 30); ombak += `<path d="M${x} ${y} q${w / 4} ${-w / 9} ${w / 2} 0 t${w / 2} 0" fill="none" stroke="#fff" stroke-opacity="${(.14 + r * .025).toFixed(2)}" stroke-width="${(1.5 + r * .25).toFixed(1)}" stroke-linecap="round"/>`; } }
  const papan = `<g transform="translate(560 36)"><rect x="0" y="0" width="800" height="300" rx="8" fill="#6b4423" stroke="#2b1a0b" stroke-width="5"/>
    ${Array.from({ length: 22 }, (_, i) => `<path d="M${18 + i * 36} 4V296" stroke="#4e3218" stroke-width="2" opacity=".5"/>`).join('')}
    <path d="M34 34 L120 28 L260 36 L420 26 L600 34 L766 30 L770 120 L762 200 L768 266 L600 272 L420 264 L260 274 L110 266 L30 270 L36 180 L28 100Z" fill="url(#trgKertas)" stroke="#3e2a12" stroke-width="2"/>
    <text id="trgMsg1" x="400" y="100" text-anchor="middle" font-size="36" font-weight="bold" font-style="italic" fill="#2b1d0e"></text>
    <text id="trgMsg2" x="400" y="146" text-anchor="middle" font-size="25" font-style="italic" fill="#2b1d0e"></text>
    <g id="trgLanjut" class="trg-tombol" tabindex="0" role="button" aria-label="Lanjutkan Berlayar" style="display:none"><rect x="270" y="222" width="260" height="44" rx="10" fill="url(#trgEmas)" stroke="#3e2a12" stroke-width="3"/><text x="400" y="252" text-anchor="middle" font-size="24" font-weight="bold" fill="#2b1d0e">Lanjutkan Berlayar</text></g></g>`;
  const kol = T.p.meriam.length > 11 ? 2 : 1;
  const meriam = T.p.meriam.map((_, i) => {
    const x = 18 + Math.floor(i / Math.ceil(T.p.meriam.length / kol)) * 120, y = 24 + (i % Math.ceil(T.p.meriam.length / kol)) * 88;
    return `<g transform="translate(${x} ${y})"><clipPath id="trgCl${i}"><rect id="trgClr${i}" x="0" y="0" width="80" height="70"/></clipPath>
      <g opacity=".75">${IKON_MERIAM(['#a9c9ec', '#c6dcf2', '#6f93bd'])}</g><g clip-path="url(#trgCl${i})">${IKON_MERIAM(['#3b3a38', '#a8722f', '#2b1d0e'])}</g>
      <g id="trgX${i}" style="display:none"><path d="M12 8 L62 58 M62 8 L12 58" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M12 8 L62 58 M62 8 L12 58" stroke="#d01e1e" stroke-width="8" stroke-linecap="round"/></g></g>`;
  }).join('');
  const bar = `<g transform="translate(400 988)">
    <path d="M-6 8 Q-26 8 -22 32 Q-18 56 -6 54 M846 8 Q866 8 862 32 Q858 56 846 54" fill="none" stroke="#c9a03a" stroke-width="9" stroke-linecap="round"/>
    <rect x="0" y="0" width="840" height="62" rx="28" fill="url(#trgEmas)" stroke="#8a6a2a" stroke-width="4"/>
    <rect x="14" y="14" width="812" height="34" rx="17" fill="#2e4a66" stroke="#10223a" stroke-width="3"/>
    <clipPath id="trgBarCl"><rect x="14" y="14" width="812" height="34" rx="17"/></clipPath>
    <rect id="trgHpP" x="14" y="14" width="812" height="34" fill="#4cc04c" clip-path="url(#trgBarCl)"/>
    <text x="-34" y="42" text-anchor="end" font-size="26" font-weight="bold" fill="#fff" stroke="#10223a" stroke-width="5" paint-order="stroke">Lambung</text>
    <text id="trgHpPT" x="420" y="41" text-anchor="middle" font-size="24" font-weight="bold" fill="#fff" stroke="#10223a" stroke-width="5" paint-order="stroke"></text></g>`;
  const musuh = T.musuh.map(m => `<g class="trg-musuh" data-i="${m.i}" tabindex="0" role="button" aria-label="Serang kapal bajak laut ${m.i + 1}">
    <g class="badan"><rect x="-190" y="-230" width="380" height="250" fill="#fff" fill-opacity="0"/><g transform="scale(${m.s}) translate(-170 -200)">${gambarKapalTarung(m.uk, null, true)}</g></g>
    <g class="nyawa" transform="translate(0 ${-215 * m.s - 24})"><rect x="-74" y="-9" width="148" height="18" rx="6" fill="#5a2a1a" stroke="#2b1d0e" stroke-width="3"/><rect class="isi" x="-70" y="-5" width="140" height="10" rx="4" fill="#4cc04c"/></g>
    <g class="bidik" style="display:none" transform="translate(0 ${-95 * m.s})"><circle r="${150 * m.s}" fill="none" stroke="#c8221a" stroke-width="7"/><circle r="${150 * m.s}" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>
      ${[0, 90, 180, 270].map(a => `<path d="M0 ${-150 * m.s - 12} L-9 ${-150 * m.s + 8} L9 ${-150 * m.s + 8}Z" fill="#c8221a" transform="rotate(${a})"/>`).join('')}</g></g>`).join('');
  trgSvg.innerHTML = `<defs><linearGradient id="trgLangit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8fe0"/><stop offset=".7" stop-color="#9fcdf2"/><stop offset="1" stop-color="#d9eefb"/></linearGradient>
    <linearGradient id="trgLaut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe8f6"/><stop offset=".12" stop-color="#6ccbec"/><stop offset="1" stop-color="#1f86c8"/></linearGradient>
    <linearGradient id="trgKertas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf1c6"/><stop offset="1" stop-color="#f0dc9a"/></linearGradient>
    <linearGradient id="trgEmas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dc8a"/><stop offset=".55" stop-color="#e8c060"/><stop offset="1" stop-color="#c99a3a"/></linearGradient></defs>
    <rect width="1920" height="640" fill="url(#trgLangit)"/>${awan}
    <rect y="620" width="1920" height="460" fill="url(#trgLaut)"/><g id="trgOmbak">${ombak}</g>
    ${papan}${meriam}${bar}
    <g id="trgKabur" class="trg-tombol" tabindex="0" role="button" aria-label="Kabur"><rect x="1670" y="980" width="220" height="64" rx="12" fill="#cfe4f4" stroke="#2e4a66" stroke-width="4"/><text id="trgKaburT" x="1780" y="1023" text-anchor="middle" font-size="32" font-weight="bold" fill="#10223a">Kabur</text></g><g id="trgMusuh">${musuh}</g>
    <g id="trgPemain"><g transform="scale(${-T.p.s} ${T.p.s}) translate(-170 -200)">${gambarKapalTarung(T.p.uk, kp.jenis, false)}</g></g>
    <g id="trgEfek"></g>`;
  for (const el of trgSvg.querySelectorAll('.trg-musuh')) {
    const pilih = () => pilihTarget(+el.dataset.i);
    el.addEventListener('click', pilih);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pilih(); } });
  }
  const kabur = $('trgKabur');
  kabur.addEventListener('click', cobaKabur);
  kabur.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cobaKabur(); } });
  const lanjut = $('trgLanjut');
  lanjut.addEventListener('click', tutupTarung);
  lanjut.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tutupTarung(); } });
  renderNyawa();
}

function pesanTarung(a, b) {
  $('trgMsg1').textContent = a;
  // Bungkus baris kedua agar tidak melewati kertas (maks. sekitar 42 huruf per baris)
  const baris = []; let cur = '';
  for (const w of b.split(' ')) { if ((cur + ' ' + w).trim().length > 46 && cur) { baris.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) baris.push(cur);
  const t = $('trgMsg2'); t.textContent = '';
  baris.slice(0, 3).forEach((l, i) => { const s = tmk('tspan', { x: 400, dy: i ? 30 : 0 }, t); s.textContent = l; });
}
function pilihTarget(i) {
  if (!T || T.habis || !T.musuh[i].hidup) return;
  T.target = i;
  trgSvg.querySelectorAll('.trg-musuh').forEach(el => { el.querySelector('.bidik').style.display = +el.dataset.i === i ? '' : 'none'; });
  if (!T.mulai) { T.mulai = true; pesanTarung('Pertempuran dimulai!', 'Meriam kapal Anda menembak kapal bajak laut yang dibidik.'); }
}
function renderNyawa() {
  const p = T.p, k = Math.max(0, p.hp / p.max), h = 812 * k;
  const bar = $('trgHpP'); bar.setAttribute('width', h);
  bar.setAttribute('fill', k > .5 ? '#4cc04c' : k > .25 ? '#e8c03a' : '#d8392b');
  $('trgHpPT').textContent = `${Math.max(0, Math.ceil(p.hp))}/${p.max}`;
  for (const m of T.musuh) {
    const el = trgSvg.querySelector(`.trg-musuh[data-i="${m.i}"]`), km = Math.max(0, m.hp / m.max);
    const isi = el.querySelector('.isi'); isi.setAttribute('width', 140 * km); isi.setAttribute('fill', km > .5 ? '#4cc04c' : km > .25 ? '#e8c03a' : '#d8392b');
  }
}

// Efek visual sederhana: setiap efek punya durasi dan fungsi gambar per frame
function efek(dur, buat, gambar) { const el = buat(); $('trgEfek').appendChild(el); T.efek.push({ el, t: 0, dur, gambar }); }
function asap(x, y, besar = 1) {
  for (let i = 0; i < 3; i++) {
    const dx = rnd(-14, 14) * besar, dy = rnd(-10, 4) * besar;
    efek(rnd(.8, 1.2), () => tmk('circle', { cx: x + dx, cy: y + dy, fill: '#e8e8e8' }), (el, k) => { el.setAttribute('r', (8 + 34 * k) * besar); el.setAttribute('opacity', (.85 * (1 - k)).toFixed(2)); el.setAttribute('cy', y + dy - 30 * k * besar); });
  }
}
function kilat(x, y) { efek(.18, () => tmk('circle', { cx: x, cy: y, fill: '#ffd34a' }), (el, k) => { el.setAttribute('r', 10 + 18 * k); el.setAttribute('opacity', 1 - k); }); }
function ledakan(x, y, besar) {
  const bintang = r => Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, rr = i % 2 ? r * .45 : r; return `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`; }).join(' ');
  efek(.5, () => { const g = tmk('g', { transform: `translate(${x} ${y})` }); tmk('polygon', { points: bintang(40 * besar), fill: '#f08a1c' }, g); tmk('polygon', { points: bintang(22 * besar), fill: '#ffe066' }, g); return g; },
    (el, k) => { el.setAttribute('transform', `translate(${x} ${y}) scale(${(.3 + k).toFixed(2)})`); el.setAttribute('opacity', (1 - k * k).toFixed(2)); });
  asap(x, y, besar * .9);
}
function cipratan(x, y, besar) {
  for (let i = 0; i < 6; i++) {
    const a = rnd(-2.4, -.7), v = rnd(60, 120) * besar;
    efek(.7, () => tmk('ellipse', { rx: 4 * besar, ry: 7 * besar, fill: '#fff' }), (el, k) => { el.setAttribute('cx', x + Math.cos(a) * v * k); el.setAttribute('cy', y + Math.sin(a) * v * k + 160 * besar * k * k); el.setAttribute('opacity', (1 - k).toFixed(2)); });
  }
  efek(.6, () => tmk('ellipse', { cx: x, cy: y + 4, fill: 'none', stroke: '#fff', 'stroke-width': 3 }), (el, k) => { el.setAttribute('rx', 10 + 50 * k * besar); el.setAttribute('ry', 3 + 10 * k * besar); el.setAttribute('opacity', 1 - k); });
}
function angka(x, y, teks, warna) {
  efek(1, () => tmk('text', { x, y, 'text-anchor': 'middle', 'font-size': 38, 'font-weight': 'bold', fill: warna, stroke: '#2b1d0e', 'stroke-width': 4, 'paint-order': 'stroke' }), (el, k) => { el.textContent = teks; el.setAttribute('y', y - 70 * k); el.setAttribute('opacity', (1 - k * k).toFixed(2)); });
}

// Tembakan meriam: bola meriam terbang melengkung dari penembak ke sasaran
function tembak(dari, ke, kena, dmg, sasaran, rBola) {
  kilat(dari[0], dari[1]); asap(dari[0], dari[1], .8);
  efekSuara('meriam', sasaran === 'p' ? .38 : .5, dari[0] / 960 - 1);  // tembakan musuh sedikit lebih pelan
  const meleset = kena ? [0, 0] : [rnd(-1, 1) > 0 ? rnd(60, 120) : rnd(-120, -60), rnd(30, 60)];
  const akhir = [ke[0] + meleset[0], ke[1] + meleset[1]];
  T.peluru.push({ dari, akhir, t: 0, dur: .8, kena, dmg, sasaran, r: rBola, el: tmk('circle', { r: rBola[0], fill: '#22201e', stroke: '#000', 'stroke-width': 1.5 }, $('trgEfek')) });
}
const titikMusuh = m => [m.x, m.y - 90 * m.s];
const moncongMusuh = m => [m.x + 70 * m.s, m.y - 40 * m.s];
const moncongPemain = () => [T.p.x - rnd(40, 170) * T.p.s, T.p.y - 50 * T.p.s];
const titikPemain = () => [T.p.x - rnd(-40, 60), T.p.y - 110 * T.p.s];

function loopTarung(now) {
  if (!T) return;
  const dt = Math.min(.05, (now - T.last) / 1000); T.last = now; T.waktu += dt;
  const p = T.p;
  if (T.kaburJeda > 0 && !T.habis) {
    if (T.mulai) T.kaburJeda = Math.max(0, T.kaburJeda - dt);  // hitungan baru jalan setelah kapal mulai menembak
    $('trgKaburT').textContent = T.kaburJeda > 0 ? `Kabur (${Math.ceil(T.kaburJeda)})` : 'Kabur';
    $('trgKabur').style.opacity = T.kaburJeda > 0 ? .55 : 1;
  }
  // Ombak & awan bergerak pelan
  $('trgOmbak').setAttribute('transform', `translate(${(Math.sin(T.waktu * .6) * 24).toFixed(1)} 0)`);
  for (const a of trgSvg.querySelectorAll('.awan')) { const x = ((+a.dataset.x + T.waktu * a.dataset.v + 300) % 2400) - 300; a.setAttribute('transform', a.getAttribute('transform').replace(/translate\([^ ]+/, `translate(${x.toFixed(1)}`)); }
  // Kapal pemain
  const bobP = Math.sin(T.waktu * 1.6) * 5, tiltP = Math.sin(T.waktu * 1.1) * 1.6;
  $('trgPemain').setAttribute('transform', `translate(${p.x} ${p.y + bobP + p.tenggelam * 60}) rotate(${(tiltP - p.tenggelam * 8).toFixed(2)})`);
  // Isi ulang meriam (bertahap, satu per satu)
  p.meriam.forEach((v, i) => { if (p.rusak.has(i)) { p.meriam[i] = 0; } else if (v < 1) { p.meriam[i] = Math.min(1, v + dt / p.reload); } const r = $('trgClr' + i), h = 70 * p.meriam[i]; r.setAttribute('y', 70 - h); r.setAttribute('height', h); });
  // Kapal musuh
  for (const m of T.musuh) {
    const el = trgSvg.querySelector(`.trg-musuh[data-i="${m.i}"]`);
    if (!m.hidup) { m.tenggelam = Math.min(1, m.tenggelam + dt / 2.2); if (m.tenggelam >= 1) el.style.display = 'none'; }
    const bob = Math.sin(T.waktu * 1.4 + m.fase) * 4, tilt = Math.sin(T.waktu * .9 + m.fase) * 2;
    el.setAttribute('transform', `translate(${m.x} ${m.y + bob + m.tenggelam * 110 * m.s})`);
    el.querySelector('.badan').setAttribute('transform', `rotate(${(tilt + m.tenggelam * 18).toFixed(2)})`);
    el.style.opacity = (1 - m.tenggelam * .9).toFixed(2);
    if (m.hidup && T.mulai && !T.habis) {
      m.jeda -= dt;
      if (m.jeda <= 0) { m.jeda = m.selang * rnd(.8, 1.25); tembak(moncongMusuh(m), titikPemain(), Math.random() < T.kenaMusuh, KERUSAKAN, 'p', [5, 9]); }
    }
  }
  // Pemain menembak otomatis ke target
  if (T.mulai && !T.habis && T.target !== null && T.musuh[T.target].hidup) {
    T.tFire -= dt;
    const i = p.meriam.findIndex((v, j) => v >= 1 && !p.rusak.has(j));
    if (T.tFire <= 0 && i >= 0) { p.meriam[i] = 0; T.tFire = .45; const m = T.musuh[T.target]; tembak(moncongPemain(), titikMusuh(m), Math.random() < T.kena, KERUSAKAN, m.i, [9, 5]);
      // Kalung Perang Purba: peluang 15% menembak 2 kali
      if (tembakGanda() && Math.random() < .15) setTimeout(() => { if (T && !T.habis && m.hidup) tembak(moncongPemain(), titikMusuh(m), Math.random() < T.kena, KERUSAKAN, m.i, [9, 5]); }, 280); }
  }
  // Peluru
  T.peluru = T.peluru.filter(b => {
    b.t += dt / b.dur; const k = Math.min(1, b.t);
    const x = lerp(b.dari[0], b.akhir[0], k), y = lerp(b.dari[1], b.akhir[1], k) - Math.sin(k * Math.PI) * 170;
    b.el.setAttribute('cx', x.toFixed(1)); b.el.setAttribute('cy', y.toFixed(1)); b.el.setAttribute('r', lerp(b.r[0], b.r[1], k).toFixed(1));
    if (k < 1) return true;
    b.el.remove();
    if (b.sasaran === 'p') {
      if (b.kena && !T.habis) {
        efekSuara('kena', .75, b.akhir[0] / 960 - 1);
        p.hp -= b.dmg; ledakan(b.akhir[0], b.akhir[1], 1.1); angka(b.akhir[0], b.akhir[1] - 30, '-' + b.dmg, '#ff5a3c');
        // Peluang satu meriam kita rusak: diberi tanda silang dan tidak bisa menembak lagi
        const utuh = p.meriam.map((_, j) => j).filter(j => !p.rusak.has(j));
        if (utuh.length && Math.random() < RUSAK_MERIAM[0] + Math.random() * (RUSAK_MERIAM[1] - RUSAK_MERIAM[0])) {
          const j = utuh[Math.floor(Math.random() * utuh.length)];
          p.rusak.add(j); $('trgX' + j).style.display = ''; angka(b.akhir[0], b.akhir[1] - 80, 'Meriam rusak!', '#ffb0a0');
        }
      } else cipratan(b.akhir[0], T.p.y + 10, 1.1);
    } else {
      const m = T.musuh[b.sasaran];
      if (b.kena && m.hidup) { efekSuara('kena', .55, b.akhir[0] / 960 - 1); m.hp -= b.dmg; ledakan(b.akhir[0], b.akhir[1], .7); angka(b.akhir[0], b.akhir[1] - 20, '-' + b.dmg, '#ffd34a'); if (m.hp <= 0) musuhTenggelam(m); }
      else cipratan(b.akhir[0], m.y + 6, .7);
    }
    renderNyawa(); cekAkhir();
    return false;
  });
  // Efek
  T.efek = T.efek.filter(e => { e.t += dt / e.dur; const k = Math.min(1, e.t); e.gambar(e.el, k); if (k >= 1) { e.el.remove(); return false; } return true; });
  if (T.habis === 'kalah') p.tenggelam = Math.min(.6, p.tenggelam + dt / 3);
  requestAnimationFrame(loopTarung);
}

function musuhTenggelam(m) {
  m.hidup = false; m.hp = 0;
  const el = trgSvg.querySelector(`.trg-musuh[data-i="${m.i}"]`);
  el.querySelector('.bidik').style.display = 'none'; el.querySelector('.nyawa').style.display = 'none'; el.removeAttribute('tabindex');
  ledakan(m.x, m.y - 80 * m.s, 1.2); asap(m.x, m.y - 60 * m.s, 1.4);
  const sisa = T.musuh.find(x => x.hidup);
  if (sisa) { pilihTarget(sisa.i); pesanTarung('Satu kapal bajak laut tenggelam!', 'Meriam kini membidik kapal bajak laut berikutnya.'); }
}

// Meriam yang rusak dalam pertempuran hilang; harus dibeli lagi di Bengkel (Senjata)
function simpanRusak() {
  const n = T.p.rusak.size; if (!n) return '';
  st.meriam = Math.max(0, jumlahMeriam() - n);
  return ` ${n} meriam rusak dan hilang.`;
}
// Kabur: peluang berhasil 20%. Gagal = pertempuran berlanjut, tombol bisa dicoba lagi setelah jeda singkat.
function cobaKabur() {
  if (!T || T.habis || T.kaburJeda > 0) return;
  if (Math.random() < PELUANG_KABUR) {
    T.habis = 'kabur'; st.hp = Math.max(1, Math.ceil(T.p.hp)); const r = simpanRusak(); save();
    pesanTarung('Berhasil kabur!', 'Kapal Anda lolos dari kejaran bajak laut.' + r);
    trgSvg.querySelectorAll('.bidik').forEach(b => { b.style.display = 'none'; }); $('trgKabur').style.display = 'none';
    setTimeout(tutupTarung, 1800); return;  // langsung lanjut berlayar tanpa tombol
  }
  T.kaburJeda = JEDA_KABUR;
  if (!T.mulai) T.mulai = true;
  if (T.target === null || !T.musuh[T.target].hidup) { const m = T.musuh.find(x => x.hidup); if (m) pilihTarget(m.i); }
  pesanTarung('Gagal kabur!', 'Bajak laut menghadang jalan Anda. Bertarunglah!');
}
function cekAkhir() {
  if (T.habis) return;
  const f = n => n.toLocaleString('id-ID');
  if (!T.musuh.some(m => m.hidup)) {
    T.habis = 'menang'; musikTarung.henti(); musikMomen.putar('menang');
    // Rampasan per kapal bajak laut, sesuai ukurannya; dijumlah untuk semua kapal
    const RAMPAS = [[150, 450], [1500, 5000], [6500, 30000]];
    const rampas = T.musuh.reduce((a, m) => a + Math.round(rnd(RAMPAS[m.uk][0], RAMPAS[m.uk][1])), 0);
    st.uang += rampas; st.hp = Math.max(1, Math.ceil(T.p.hp)); const r = simpanRusak(); ceritaMenang(); save();
    pesanTarung('Kemenangan!', `Anda merampas ${f(rampas)} koin dari kapal bajak laut.` + r);
    selesaiTarung();
  } else if (T.p.hp <= 0) {
    T.habis = 'kalah'; musikTarung.henti(); musikMomen.putar('kalah');
    const uang = Math.floor(st.uang * .3); st.uang -= uang;
    for (const id of Object.keys(st.muatan)) { st.muatan[id] = Math.ceil(st.muatan[id] / 2); }
    st.hp = Math.max(1, Math.ceil(T.p.max * .25)); const r = simpanRusak(); save();
    pesanTarung('Kapal Anda kalah!', `Bajak laut merampas ${f(uang)} koin dan separuh muatan. Lambung tersisa 25%.` + r);
    selesaiTarung();
  }
}
function selesaiTarung() {
  trgSvg.querySelectorAll('.bidik').forEach(b => { b.style.display = 'none'; });
  $('trgKabur').style.display = 'none';
  setTimeout(() => { const b = $('trgLanjut'); if (b) { b.style.display = ''; b.focus(); } }, 900);
}
function tutupTarung() {
  if (!T || !T.habis || T.ditutup) return;
  T.ditutup = true;  // klik ganda tidak menutup dua kali
  musikTarung.henti(); musikMomen.henti();
  const selesai = T.selesai;
  trg.classList.remove('tampak');
  setTimeout(() => { trg.classList.remove('open'); T = null; trgSvg.innerHTML = ''; render(); selesai(); }, 500);
}
