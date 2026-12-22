// Panduan pemula (Story Mode, Tahap 1 Misi 1): tanda panah yang menunjuk langkah berikutnya.
const panahEl = document.createElement('div');
panahEl.className = 'panah-panduan'; panahEl.setAttribute('aria-hidden', 'true');
panahEl.innerHTML = '<svg viewBox="0 0 40 48"><path d="M12 2 H28 V24 H38 L20 46 L2 24 H12Z" fill="#f6dc8a" stroke="#3e2a12" stroke-width="3" stroke-linejoin="round"/></svg>';
stage.appendChild(panahEl);
const buka = id => { const el = $(id); return !!el && el.classList.contains('open'); };
const bangunan = nama => [...$('port').querySelectorAll('.bangunan')].find(b => b.dataset.nama === nama);
// Tentukan sasaran panah: [elemen, arah]. arah 'bawah' = panah di atas sasaran menunjuk ke bawah, 'kiri' = panah di kanan sasaran menunjuk ke kiri, 'kanan' = panah di kiri sasaran menunjuk ke kanan
function sasaranPanduan() {
  if (!ceritaAktif()) return null;
  const c = st.cerita;
  if (c.tahap !== 1 || c.misi !== 1 || c.status === 'selesai' || c.panduanMulai === false) return null;
  if (sailing || buka('dlg') || buka('mnu') || buka('tarung') || buka('cara') || buka('lbh') || buka('pop')) return null;
  const gov = buka('gov'), psrBuka = buka('psr'), tgsBuka = buka('tgs');
  const menuTugas = () => [$('port').querySelector('[data-menu="tasks"]'), 'kiri'];
  const keBangunan = nama => { const b = bangunan(nama); return b ? [b, 'bawah'] : null; };
  const lainTerbuka = () => ['bnk', 'byd', 'byk', 'prb', 'snj', 'kpi', 'brg2', 'mtn', 'rwy'].some(buka);
  // Menuju pelabuhan tertentu: tutup pop up -> Buka Peta -> klik pelabuhan
  const menuju = (port, lalu) => {
    if (inPort && st.port === port) return lalu();
    if (inPort) return gov || psrBuka || tgsBuka || lainTerbuka() ? null : [$('kembaliPeta'), 'bawah'];
    if (cam[2] < 1900) return null;  // tunggu peta selesai zoom out
    const h = hits.querySelector(`[data-id="${port}"]`); return h ? [h, 'bawah'] : null;
  };
  if (c.status === 'tawar') return psrBuka || tgsBuka || lainTerbuka() ? null : menuju('gresik', () => gov ? [$('govTerima'), 'bawah'] : keBangunan('Rumah Gubernur'));
  // Tugas sudah diterima: buka menu TUGAS sekali
  if (tgsBuka) { if (c.beras) c.panduanTugas2 = true; else c.panduanTugas = true; return null; }
  if (!c.panduanTugas) return inPort ? (gov ? [$('govPergi'), 'bawah'] : menuTugas()) : null;
  // Beras sudah diserahkan: buka menu TUGAS dulu untuk membaca langkah berikutnya
  if (c.beras && !c.panduanTugas2) return inPort ? (gov || lainTerbuka() ? null : menuTugas()) : null;
  if (c.beras) return menuju('gresik', () => gov ? [$('govTerima'), 'bawah'] : keBangunan('Rumah Gubernur'));
  if ((st.muatan.beras || 0) < 10) {
    return menuju('gresik', () => {
      if (gov || lainTerbuka()) return null;
      if (!psrBuka) return keBangunan('Pasar');
      if (mode === 'utama') return [$('psrBeli'), 'kiri'];
      if (mode === 'beli') { const r = $('psrIsi').querySelector('tr[data-id="beras"] .ik'); return r ? [r, 'kanan'] : null; }
      return null;
    });
  }
  // Beras sudah cukup: tutup pasar, lalu ke Banjarmasin
  if (psrBuka) return null;
  return menuju('banjarmasin', () => gov ? [$('govTerima'), 'bawah'] : keBangunan('Rumah Gubernur'));
}
function perbaruiPanduan() {
  const s = sasaranPanduan();
  if (!s || !s[0] || !s[0].getBoundingClientRect) { panahEl.style.display = 'none'; return; }
  const r = s[0].getBoundingClientRect(), b = stage.getBoundingClientRect();
  if (!r.width && !r.height) { panahEl.style.display = 'none'; return; }
  const u = Math.max(26, b.width * .03);
  panahEl.style.width = u + 'px'; panahEl.style.height = u * 1.2 + 'px';
  if (s[1] === 'kiri') {
    panahEl.className = 'panah-panduan kiri';
    panahEl.style.left = (r.right - b.left + u * .15) + 'px';
    panahEl.style.top = (r.top - b.top + r.height / 2 - u * .6) + 'px';
  } else if (s[1] === 'kanan') {
    panahEl.className = 'panah-panduan kanan';
    panahEl.style.left = (r.left - b.left - u * 1.35) + 'px';
    panahEl.style.top = (r.top - b.top + r.height / 2 - u * .6) + 'px';
  } else {
    panahEl.className = 'panah-panduan bawah';
    panahEl.style.left = (r.left - b.left + r.width / 2 - u / 2) + 'px';
    panahEl.style.top = (r.top - b.top - u * 1.3) + 'px';
  }
  panahEl.style.display = 'block';
}
setInterval(perbaruiPanduan, 200);
