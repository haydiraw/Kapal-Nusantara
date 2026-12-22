// Rumah Gubernur: tugas.
st.tugas = st.tugas || [];
const gov = $('gov');
const pasangPotretGov = () => { $('govPotret').innerHTML = svgPotret('Gubernur ' + byId[st.port].nama); };  // tiap pelabuhan punya gubernurnya sendiri
function openGov() {
  pasangPotretGov();
  if (st.mode === 'cerita' && st.cerita) return ceritaGov();
  gov.classList.remove('cerita');
  const p = byId[st.port], t = TUGAS[st.port];
  $('govNama').textContent = 'Gubernur ' + p.nama;
  $('govUcap').textContent = t[0];
  $('govTugas').textContent = t[1];
  $('govHadiah').textContent = t[2];
  const bebas = (st.mode || 'bebas') === 'bebas';
  $('govMisi').hidden = bebas; $('govKosong').hidden = !bebas; $('govTerima').hidden = bebas;
  if (bebas) { $('govUcap').textContent = 'Selamat datang di ' + p.nama + ', saudagar. Berdaganglah dengan jujur dan semoga lautan bersahabat denganmu.'; tip.style.display = 'none'; gov.classList.add('open'); $('govPergi').focus(); return; }
  const sudah = st.tugas.some(x => x.port === st.port);
  $('govTerima').disabled = sudah;
  $('govTerima').textContent = sudah ? 'Tugas Sudah Diterima' : 'Terima Tugas Ini';
  tip.style.display = 'none';
  gov.classList.add('open');
  (sudah ? $('govPergi') : $('govTerima')).focus();
}
function closeGov() { gov.classList.remove('open'); }
$('govTerima').addEventListener('click', () => {
  if (st.mode === 'cerita' && st.cerita) return ceritaTerima();
  const t = TUGAS[st.port];
  if (!st.tugas.some(x => x.port === st.port)) { st.tugas.push({ port: st.port, tugas: t[1], hadiah: t[2], tgl: tanggal(st.week) }); save(); }
  $('govTerima').disabled = true; $('govTerima').textContent = 'Tugas Sudah Diterima';
});
$('govPergi').addEventListener('click', closeGov);
addEventListener('keydown', e => { if (e.key === 'Escape' && gov.classList.contains('open')) closeGov(); });
portEl.addEventListener('click', e => {
  const b = e.target.closest('.bangunan');
  if (b && inPort && b.dataset.nama === 'Rumah Gubernur') openGov();
});
