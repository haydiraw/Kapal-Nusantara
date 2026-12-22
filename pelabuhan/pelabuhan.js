// Layar Pelabuhan: panel menu kiri, nama bangunan, masuk pelabuhan, kelebihan muatan, tombol Buka Peta.
function panelSVG(nama, uang, bank) {
  // Potret karakter Story Mode di dalam bingkai oval
  const gp = st.mode === 'cerita' && potretTokoh(st.karakter);
  const potret = gp ? `<clipPath id="pn-potret"><ellipse cx="180" cy="300" rx="110" ry="148"/></clipPath><g clip-path="url(#pn-potret)"><svg x="40" y="146" width="280" height="315" viewBox="0 0 160 180" preserveAspectRatio="xMidYMid slice">${gp}</svg></g>` : '';
  const f = n => n.toLocaleString('id-ID');
  const planks = [0, 1, 2, 3, 4].map(i => `<rect x="${i * 72}" y="0" width="72" height="1080" fill="url(#pn-kayu)" stroke="#2b1a0b" stroke-width="2"/>
    <path d="M${i * 72 + 18} 0 q8 300 -4 540 t6 540 M${i * 72 + 46} 0 q-6 260 4 520 t-4 560" fill="none" stroke="#3e2a12" stroke-opacity=".35" stroke-width="1.5"/>
    <circle cx="${i * 72 + 36}" cy="14" r="3.5" fill="#2b1a0b"/><circle cx="${i * 72 + 36}" cy="1066" r="3.5" fill="#2b1a0b"/>`).join('');
  const ikon = {
    tasks: `<rect x="-14" y="-17" width="26" height="34" rx="2" fill="#efe3c2" stroke="#3e2a12" stroke-width="2"/><path d="M-9 -8h8M-9 0h8M-9 8h8" stroke="#3e2a12" stroke-width="2"/><path d="M3 -10l3 3 5-6M3 -2l3 3 5-6" fill="none" stroke="#2f6b5e" stroke-width="2.4"/><path d="M8 18 L22 -22 L25 -20 L12 19Z" fill="#c9a96b" stroke="#3e2a12" stroke-width="1.5"/>`,
    log: `<path d="M-20 -14 Q-10 -20 0 -14 Q10 -20 20 -14 V16 Q10 10 0 16 Q-10 10 -20 16Z" fill="#efe3c2" stroke="#3e2a12" stroke-width="2"/><path d="M0 -14 V16" stroke="#3e2a12" stroke-width="1.6"/><path d="M-15 -6h10M-15 2h10M5 -6h10M5 2h10" stroke="#8a6a3c" stroke-width="1.5"/><path d="M14 10 Q26 -10 30 -24 Q22 -12 12 8Z" fill="#8b2e1a" stroke="#3e2a12" stroke-width="1.2"/>`,
    item: `<rect x="-22" y="-6" width="44" height="24" rx="3" fill="#8a5a2b" stroke="#3e2a12" stroke-width="2"/><path d="M-22 -6 Q-22 -22 0 -22 Q22 -22 22 -6Z" fill="#a0703a" stroke="#3e2a12" stroke-width="2"/><path d="M-22 -6H22M-12 -21V18M12 -21V18" stroke="#d4a73a" stroke-width="2.4"/><rect x="-4" y="-9" width="8" height="10" fill="#d4a73a" stroke="#3e2a12" stroke-width="1.2"/>`,
    cargo: `<rect x="-24" y="-2" width="24" height="20" fill="#b48a4a" stroke="#3e2a12" stroke-width="2"/><rect x="2" y="-2" width="24" height="20" fill="#a07a3a" stroke="#3e2a12" stroke-width="2"/><rect x="-12" y="-22" width="24" height="20" fill="#c49a5a" stroke="#3e2a12" stroke-width="2"/><path d="M-24 8h24M2 8h24M-12 -12h24" stroke="#7a5a2a" stroke-width="1.5"/>`,
    kapal: `<path d="M-24 6 Q-12 20 0 20 Q14 20 26 4 L-24 4Z" fill="#7a5328" stroke="#3e2a12" stroke-width="2"/><path d="M-2 4V-24" stroke="#3e2a12" stroke-width="2.4"/><path d="M-2 -22 L16 0 L-2 2Z" fill="#efe3c2" stroke="#3e2a12" stroke-width="1.6"/><path d="M-4 -20 L-20 0 L-4 2Z" fill="#e6d6ac" stroke="#3e2a12" stroke-width="1.6"/><path d="M-2 -24 l-8 -3 l8 -4Z" fill="#8b2e1a"/>`
  };
  const menu = [['tasks', 'TUGAS'], ['log', 'RIWAYAT'], ['item', 'BARANG'], ['cargo', 'MUATAN'], ['kapal', 'KAPAL']].map(([id, t], i) => {
    const y = 668 + i * 62;
    return `<g class="menu-btn" data-menu="${id}" transform="translate(0 ${y})" tabindex="0" role="button" aria-label="${t}">
      <path d="M78 -24 H300 Q312 -24 308 -12 Q304 0 314 6 Q316 24 300 24 H78 Q66 24 70 12 Q74 0 64 -6 Q62 -24 78 -24Z" fill="url(#pn-gulung)" stroke="#3e2a12" stroke-width="2.2"/>
      <path d="M296 -20 q14 6 6 22 q-6 12 4 18" fill="none" stroke="#8a6a3c" stroke-width="1.6"/>
      <g transform="translate(52 0)">${ikon[id]}</g>
      <text x="190" y="11" text-anchor="middle" font-size="32" font-weight="bold" fill="#2b1d0e" letter-spacing="3">${t}</text></g>`;
  }).join('');
  const sobek = 'M24 468 L60 460 L90 472 L130 458 L170 470 L210 456 L250 468 L290 460 L336 472 L330 540 L340 620 L328 720 L338 820 L330 956 L296 964 L250 952 L200 966 L150 954 L100 966 L60 954 L26 962 L32 820 L22 720 L34 620 L24 540Z';
  return `<svg class="panel-svg" viewBox="0 0 360 1080" preserveAspectRatio="xMinYMin meet" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, 'Times New Roman', serif">
  <defs>
    <linearGradient id="pn-kayu" x1="0" x2="1"><stop offset="0" stop-color="#5a3a1c"/><stop offset=".5" stop-color="#7a5328"/><stop offset="1" stop-color="#4e3218"/></linearGradient>
    <linearGradient id="pn-kertas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6ebcd"/><stop offset="1" stop-color="#e6d3a4"/></linearGradient>
    <linearGradient id="pn-gulung" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dc8a"/><stop offset=".55" stop-color="#e8c060"/><stop offset="1" stop-color="#c99a3a"/></linearGradient>
    <linearGradient id="pn-bingkai" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9b4a8"/><stop offset=".5" stop-color="#6f6a62"/><stop offset="1" stop-color="#9a958a"/></linearGradient>
    <radialGradient id="pn-beludru" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#9b3a2c"/><stop offset="1" stop-color="#4e1712"/></radialGradient>
  </defs>
  ${planks}
  <rect x="2" y="2" width="356" height="1076" fill="none" stroke="#2b1a0b" stroke-width="4"/>
  <g>
    <path d="M24 14 H336 V68 H24Z" fill="url(#pn-kertas)" stroke="#3e2a12" stroke-width="2.4"/>
    <path d="M24 14 q-10 27 0 54 M336 14 q10 27 0 54" fill="none" stroke="#3e2a12" stroke-width="2"/>
    <text x="180" y="53" text-anchor="middle" font-size="32" font-weight="bold" fill="#2b1d0e">${nama}</text>
  </g>
  <g transform="translate(18 -2) scale(.9)">
    <ellipse cx="180" cy="300" rx="138" ry="176" fill="url(#pn-bingkai)" stroke="#2b2a28" stroke-width="3"/>
    <path d="M70 160 q-30 -20 -20 -50 q14 24 40 18 M290 160 q30 -20 20 -50 q-14 24 -40 18 M180 116 q-22 -10 -12 -26 q6 12 12 4 q6 8 12 -4 q10 16 -12 26" fill="url(#pn-bingkai)" stroke="#2b2a28" stroke-width="2.4"/>
    <ellipse cx="180" cy="300" rx="112" ry="150" fill="url(#pn-beludru)" stroke="#2b2a28" stroke-width="3"/>
    ${potret}
    <ellipse cx="180" cy="300" rx="104" ry="142" fill="none" stroke="#d4a73a" stroke-width="2" opacity=".6"/>
  </g>
  <g transform="translate(18 -2) scale(.9)">
    <path d="M18 430 Q60 410 110 440 L112 500 Q62 474 22 494 Q4 470 18 430Z" fill="url(#pn-gulung)" stroke="#3e2a12" stroke-width="2.2"/>
    <path d="M22 494 q-10 -8 -2 -18 q10 -6 14 6" fill="none" stroke="#3e2a12" stroke-width="2"/>
    <path d="M342 430 Q300 410 250 440 L248 500 Q298 474 338 494 Q356 470 342 430Z" fill="url(#pn-gulung)" stroke="#3e2a12" stroke-width="2.2"/>
    <path d="M338 494 q10 -8 2 -18 q-10 -6 -14 6" fill="none" stroke="#3e2a12" stroke-width="2"/>
  </g>
  <path d="${sobek}" fill="url(#pn-kertas)" stroke="#3e2a12" stroke-width="2.4"/>
  <g font-size="30" font-weight="bold" fill="#2b1d0e">
    <text x="52" y="520" letter-spacing="2">UANG</text><text x="312" y="520" text-anchor="end" id="pn-uang">${f(uang)}</text>
    <path d="M52 540 H312" stroke="#3e2a12" stroke-width="1.6"/><path d="M52 540 q-10 -6 -14 2 M312 540 q10 -6 14 2" fill="none" stroke="#3e2a12" stroke-width="1.4"/>
    <text x="52" y="584" letter-spacing="2">BANK</text><text x="312" y="584" text-anchor="end" id="pn-bank">${f(bank)}</text>
    <path d="M52 604 H312" stroke="#3e2a12" stroke-width="1.6"/><path d="M52 604 q-10 -6 -14 2 M312 604 q10 -6 14 2" fill="none" stroke="#3e2a12" stroke-width="1.4"/>
  </g>
  ${menu}
  <g class="menu-btn" data-menu="utama" tabindex="0" role="button" aria-label="Buka menu permainan"><path d="M58 988 H302 Q318 988 312 1006 Q306 1022 318 1032 Q320 1056 302 1056 H58 Q40 1056 46 1038 Q52 1022 40 1012 Q40 988 58 988Z" fill="url(#pn-gulung)" stroke="#2b1a0b" stroke-width="3.4"/>
  <path d="M62 997 H298" stroke="#fff3c4" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  <path d="M84 1010h30M84 1022h30M84 1034h30" stroke="#2b1d0e" stroke-width="5" stroke-linecap="round"/>
  <text x="204" y="1036" text-anchor="middle" font-size="40" font-weight="bold" letter-spacing="4" fill="#2b1d0e">MENU</text></g>
</svg>`;
}

const portEl = $('port');
portEl.addEventListener('pointerleave', () => portEl.querySelectorAll('.label-bgn.sorot').forEach(l => l.classList.remove('sorot')));
portEl.addEventListener('pointermove', e => {
  const b = e.target.closest('.bangunan');
  portEl.querySelectorAll('.label-bgn').forEach(l => l.classList.toggle('sorot', !!b && b._label === l && inPort));
  if (!b || !inPort || b._label) { tip.style.display = 'none'; return; }
  const r = stage.getBoundingClientRect();
  tip.textContent = b.dataset.nama; tip.style.left = (e.clientX - r.left) + 'px'; tip.style.top = (e.clientY - r.top - 8) + 'px'; tip.style.display = 'block';
});

// Nama bangunan selalu tampil di atas bangunannya (sejak 1.2.0)
const SENTUH = matchMedia('(hover: none), (pointer: coarse)').matches;
function labelBangunan(port) {
  for (const g of port.querySelectorAll('.bangunan')) {
    let b; try { b = g.getBBox(); } catch (e) { continue; }
    if (!b.width) continue;
    // Matriks gabungan bangunan dan semua induknya (termasuk grup yang dibalik) dalam koordinat SVG pelabuhan,
    // supaya label ditaruh di luar grup yang dicerminkan dan selalu terbaca normal
    let root = g.ownerSVGElement; while (root && root.ownerSVGElement) root = root.ownerSVGElement;
    const sg = g.getScreenCTM(), sr = root && root.getScreenCTM(); if (!sg || !sr) continue;
    const m = sr.inverse().multiply(sg);
    const pt = (x, y) => ({ x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f });
    const ujung = [pt(b.x, b.y), pt(b.x + b.width, b.y), pt(b.x, b.y + b.height), pt(b.x + b.width, b.y + b.height)];
    const x0 = Math.min(...ujung.map(q => q.x)), x1 = Math.max(...ujung.map(q => q.x)), y0 = Math.min(...ujung.map(q => q.y));
    // Papan nama kertas: selalu tampil, di laptop maupun HP, dan ikut menyala saat bangunannya disorot
    const fs = SENTUH ? 38 : 30, lb = g.dataset.nama.length * fs * .56 + 40, cx = (x0 + x1) / 2, cy = y0 - fs * .75;
    const t = mk('g', { class: 'label-bgn', transform: `translate(${cx.toFixed(1)} ${cy.toFixed(1)})` });
    t.innerHTML = `<path d="M${-lb / 2} ${-fs * .72}H${lb / 2}L${lb / 2 - 9} 0L${lb / 2} ${fs * .72}H${-lb / 2}L${-lb / 2 + 9} 0Z" fill="#f4e6bd" stroke="#3e2a12" stroke-width="2.6" stroke-linejoin="round"/><text y="${fs * .34}" text-anchor="middle" font-size="${fs}" font-weight="bold" fill="#2b1d0e"></text>`;
    t.lastChild.textContent = g.dataset.nama; g._label = t; root.appendChild(t);
  }
}
function enterPort() {
  if (inPort || sailing) return;
  const port = $('port'), p = byId[st.port];
  hideTip(); $('kePort').disabled = true;
  const w = 420, h = w * 9 / 16, box = [Math.min(Math.max(p.x - w / 2, 0), 1920 - w), Math.min(Math.max(p.y - h / 2, 0), 1080 - h), w, h];
  port.innerHTML = ''; port.appendChild(document.getElementById('tpl-' + st.port).content.cloneNode(true));
  port.insertAdjacentHTML('beforeend', panelSVG(st.nama, st.uang, st.bank)); labelBangunan(port); pasangTekstur(port);
  tween(cam, box, 700, () => { inPort = true; port.classList.add('show'); stage.classList.add('inport'); render(); ceritaTiba(); });
}
// Kapal kelebihan muatan tidak boleh berlayar: muncul peringatan, pemain tetap di bandar
const lbh = $('lbh');
function cekKelebihan() {
  const u = terpakai(), max = kapasitas();
  if (u <= max) return false;
  $('lbhIsi').innerHTML = `Muatan kapal Anda <b>${u} / ${max}</b>.<br>Kurangi <b>${u - max}</b> barang (misalnya dengan menjualnya di Pasar) sampai sesuai batas kapal sebelum membuka peta.`;
  tip.style.display = 'none'; lbh.classList.add('open'); $('lbhOk').focus();
  return true;
}
const tutupKelebihan = () => lbh.classList.remove('open');
$('lbhOk').addEventListener('click', tutupKelebihan);
lbh.addEventListener('click', e => { if (e.target === lbh) tutupKelebihan(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && lbh.classList.contains('open')) tutupKelebihan(); });
$('kembaliPeta').addEventListener('click', () => {
  if (sailing || !inPort) return;
  if (cekKelebihan()) return;
  const port = $('port');
  hideTip();
  closeGov(); closePasar(); closeBank(); closeBengkel(); closeKapal(false); closePerbaiki(false); closeSenjata(false); closeMenu(); inPort = false; port.classList.remove('show'); stage.classList.remove('inport'); render();
  setTimeout(() => tween(cam, FULL, 700), 300);
});
