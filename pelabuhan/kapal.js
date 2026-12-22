// Menu Kapal (informasi kapal), Barang di kapal, Muatan (Jimat Kapal dll.).
// ---------- Menu KAPAL: informasi kapal saat ini ----------
const kpi = $('kpi');
function openInfoKapal() {
  const f = n => n.toLocaleString('id-ID');
  if (!st.kapal.length) st.kapal = [kapalAwalAcak()];
  const id = st.kapal[st.kapal.length - 1], k = KAPAL.find(x => x.id === id);
    const kh = KHUSUS[k.jenis], dasar = k[kh.stat], tambah = Math.round(dasar * kh.persen / 100);
    const nilai = s => s === 'lambung' ? lambungMaks(k) : Math.round(k[s] * (kh.stat === s ? 1 + kh.persen / 100 : 1));
    $('kpiNama').textContent = k.nama; $('kpiJenis').textContent = k.jenis;
    $('kpiLambung').textContent = `${f(hpKini())} / ${f(nilai('lambung'))}`; $('kpiMeriam').textContent = `${f(jumlahMeriam())} / ${f(meriamMaks())}`;
    $('kpiSerang').textContent = f(k.serang); $('kpiMuatan').textContent = f(nilai('muatan'));
    $('kpiKhusus').textContent = kh.nama;
    $('kpiDetail').innerHTML = `<b>${kh.nama}</b>: ${teksKhusus(k)}`;
    const i = UKURAN.findIndex(u => u.nama === k.nama);
    $('kpiGbr').innerHTML = GAMBAR_KAPAL.gbr[i] + GAMBAR_KAPAL.hias[k.jenis][i];
  tip.style.display = 'none'; kpi.classList.add('open'); $('kpiTutup').focus();
}
function closeInfoKapal() { kpi.classList.remove('open'); }
$('kpiTutup').addEventListener('click', closeInfoKapal);
addEventListener('keydown', e => { if (e.key === 'Escape' && kpi.classList.contains('open')) closeInfoKapal(); });
portEl.addEventListener('click', e => { if (inPort && e.target.closest('[data-menu="kapal"]')) openInfoKapal(); });
portEl.addEventListener('keydown', e => { if (inPort && (e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-menu="kapal"]')) { e.preventDefault(); openInfoKapal(); } });
// ---------- Barang di kapal ----------
const brg2 = $('brg2');
function openBarang() {
  const ada = BARANG.filter(b => (st.muatan[b.id] || 0) > 0);
  const rows = ada.map(b => `<tr><td>${ikonBarang(b)}${b.nama}</td><td class="n">${st.muatan[b.id]}</td></tr>`);
  if (!rows.length) rows.push('<tr class="kunci"><td colspan="2" style="text-align:center;font-style:italic">Belum ada barang di kapal.</td></tr>');
  while (rows.length < 9) rows.push('<tr class="kunci"><td></td><td></td></tr>');
  $('brgIsi').innerHTML = rows.join('');
  const u = terpakai();
  $('brgMuat').textContent = `Muatan: ${u} / ${kapasitas()}`;
  $('brgBar').style.width = (u / kapasitas() * 100) + '%';
  tip.style.display = 'none'; brg2.classList.add('open'); $('brgTutup').focus();
}
function closeBarang() { brg2.classList.remove('open'); }
$('brgTutup').addEventListener('click', closeBarang);
brg2.addEventListener('click', e => { if (e.target === brg2) closeBarang(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && brg2.classList.contains('open')) closeBarang(); });
portEl.addEventListener('click', e => { if (inPort && e.target.closest('[data-menu="item"]')) openBarang(); });
portEl.addEventListener('keydown', e => { if (inPort && (e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-menu="item"]')) { e.preventDefault(); openBarang(); } });
// ---------- Muatan: barang yang memberi efek pada kapal ----------
// Isi st.perlengkapan: [{ nama, ket }]. Cara mendapatkannya masih dalam pengembangan.
const mtn = $('mtn');
const PER_HAL_MUATAN = 5;
let halMuatan = 0;
function renderMuatan() {
  const isi = muatanKini(), jmlHal = Math.max(1, Math.ceil(isi.length / PER_HAL_MUATAN));
  halMuatan = Math.min(Math.max(0, halMuatan), jmlHal - 1);
  const rows = isi.slice(halMuatan * PER_HAL_MUATAN, (halMuatan + 1) * PER_HAL_MUATAN).map(x =>
    `<div class="item">${x.gbr ? `<svg class="mtn-gbr" viewBox="0 0 340 240" aria-hidden="true">${x.gbr}</svg>` : '<span></span>'}<div class="nm">${x.nama}${x.sub ? `<small>${x.sub}</small>` : ''}</div><div class="ket">${x.ket}</div></div>`);
  if (!rows.length) rows.push('<div class="item kosong">Belum ada muatan.</div>');
  $('mtnIsi').innerHTML = rows.join('');
  $('mtnHal').style.visibility = jmlHal > 1 ? 'visible' : 'hidden';
  $('mtnHalT').textContent = `Halaman ${halMuatan + 1} / ${jmlHal}`;
  $('mtnKiri').disabled = halMuatan === 0; $('mtnKanan').disabled = halMuatan >= jmlHal - 1;
}
$('mtnKiri').addEventListener('click', () => { halMuatan--; renderMuatan(); });
$('mtnKanan').addEventListener('click', () => { halMuatan++; renderMuatan(); });
function openMuatan() {
  halMuatan = 0; renderMuatan();
  const u = terpakai();
  $('mtnMuat').textContent = `Muatan: ${u} / ${kapasitas()}`;
  $('mtnBar').style.width = Math.min(100, u / kapasitas() * 100) + '%';
  tip.style.display = 'none'; mtn.classList.add('open'); $('mtnTutup').focus();
}
function closeMuatan() { mtn.classList.remove('open'); }
$('mtnTutup').addEventListener('click', closeMuatan);
mtn.addEventListener('click', e => { if (e.target === mtn) closeMuatan(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && mtn.classList.contains('open')) closeMuatan(); });
portEl.addEventListener('click', e => { if (inPort && e.target.closest('[data-menu="cargo"]')) openMuatan(); });
portEl.addEventListener('keydown', e => { if (inPort && (e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-menu="cargo"]')) { e.preventDefault(); openMuatan(); } });
