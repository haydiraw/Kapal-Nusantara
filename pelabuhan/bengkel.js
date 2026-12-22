// Bengkel Kapal: Perbaiki Kapal, Beli Kapal, Senjata (meriam).
// ---------- Bengkel Kapal ----------
const byd = $('byd');
$('bydPotret').innerHTML = svgPotret('Tukang Kapal');
function openBengkel() {
  const p = byId[st.port];
  let h = 0; for (const c of st.port) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  $('bydNama').textContent = 'Bengkel Kapal ' + p.nama;
  $('bydUcap').textContent = UCAP_BENGKEL[h % UCAP_BENGKEL.length];
  $('bydPesan').textContent = '';
  tip.style.display = 'none'; byd.classList.add('open'); $('bydBeli').focus();
}
function closeBengkel() { byd.classList.remove('open'); }
$('bydPergi').addEventListener('click', closeBengkel);
addEventListener('keydown', e => { if (e.key === 'Escape' && byd.classList.contains('open')) closeBengkel(); });
portEl.addEventListener('click', e => {
  const b = e.target.closest('.bangunan');
  if (b && inPort && b.dataset.nama === 'Bengkel Kapal') openBengkel();
});

// ---------- Beli Kapal ----------
const byk = $('byk');
let idxKapal = 0;
// Harga acak per bandar dan per kapal, berganti tiap bulan; dibulatkan ke ratusan.
const hargaKapal = k => Math.round((k.min + acak(`${st.port}|${k.id}|${Math.floor((st.week - 1) / 4)}`) * (k.max - k.min)) / 100) * 100;
function renderKapal() {
  const k = KAPAL[idxKapal], punya = st.kapal.includes(k.id), f = n => n.toLocaleString('id-ID');
  const lambung = Math.round(k.lambung * (k.jenis === 'Lambung' ? 1.2 : 1)), muatan = Math.round(k.muatan * (k.jenis === 'Barang' ? 1.2 : 1));
  $('bykNama').textContent = k.nama;
  $('bykJenis').textContent = k.jenis;
  $('bykLambung').textContent = f(k.lambung);  // Bengkel menampilkan nilai dasar, tanpa tambahan kemampuan khusus
  $('bykMeriam').textContent = f(k.meriam);
  $('bykSerang').textContent = f(k.serang);
  $('bykMuatan').textContent = f(k.muatan);
  $('bykKhusus').textContent = KHUSUS[k.jenis].nama;
  $('bykHarga').textContent = f(hargaKapal(k));
  $('bykGbr').innerHTML = GAMBAR_KAPAL.gbr[idxKapal >> 1] + GAMBAR_KAPAL.hias[k.jenis][idxKapal >> 1];
  const cukup = st.uang >= hargaKapal(k);
  $('bykBeli').disabled = punya || !cukup;
  $('bykBeli').textContent = punya ? 'Sudah Dimiliki' : 'Beli Kapal Ini';
  const pu = document.getElementById('pn-uang'); if (pu) pu.textContent = f(st.uang);
  return { punya, cukup };
}
// ---------- Senjata: beli meriam (di Bengkel) ----------
// Harga per meriam acak per bandar, berganti tiap bulan. Setiap meriam memakai 1 ruang palka.
let snjMode = 'beli';
const snj = $('snj');
const hargaMeriam = () => snjMode === 'jual' ? JUAL_MERIAM : HARGA_MERIAM;
const maksMeriam = () => snjMode === 'jual' ? jumlahMeriam() : Math.max(0, Math.min(meriamMaks() - jumlahMeriam(), Math.floor(st.uang / hargaMeriam()), kapasitas() - terpakai()));
function renderSenjata() {
  const f = n => n.toLocaleString('id-ID'), k = kapalKini(), h = hargaMeriam();
  const n = Math.min(parseInt($('snjJml').value, 10) || 0, maksMeriam());
  $('snjKapal').textContent = `${k.nama} (${k.jenis})`;
  const jual = snjMode === 'jual', d = jual ? -n : n;
  $('snjJudul').textContent = jual ? 'Jual Meriam' : 'Beli Meriam';
  $('snjModeBeli').classList.toggle('biru', !jual); $('snjModeJual').classList.toggle('biru', jual);
  $('snjHargaL').textContent = jual ? 'Harga jual per meriam:' : 'Harga per meriam:';
  $('snjOk').textContent = jual ? 'Jual' : 'Beli';
  $('snjPunya').textContent = `${f(jumlahMeriam() + d)} / ${f(meriamMaks())}`;
  $('snjHarga').textContent = f(h) + ' koin'; $('snjUang').textContent = f(st.uang + (jual ? n * h : -n * h)) + ' koin';
  $('snjPalka').textContent = `${f(terpakai() + d)} / ${f(kapasitas())}`;
  $('snjTotal').textContent = `${jual ? 'Total diterima' : 'Total biaya'}: ${f(n * h)} koin`;
  $('snjOk').disabled = n === 0;
  return n;
}
function alasanMeriam() { if (snjMode === 'jual') return 'Anda tidak punya meriam untuk dijual.'; return jumlahMeriam() >= meriamMaks() ? 'Meriam kapal Anda sudah maksimal.' : kapasitas() - terpakai() <= 0 ? 'Ruang palka sudah penuh.' : 'Uang tidak cukup.'; }
function setSenjata(n) { n = Math.max(0, Math.min(n, maksMeriam())); $('snjJml').value = n || ''; renderSenjata(); return n; }
function openSenjata() {
  closeBengkel(); snjMode = 'beli'; $('snjJml').value = ''; $('snjPesan').textContent = maksMeriam() ? '' : alasanMeriam();
  renderSenjata(); tip.style.display = 'none'; snj.classList.add('open'); $('snjKembali').focus();
}
function closeSenjata(kembali) { snj.classList.remove('open'); if (kembali) { byd.classList.add('open'); $('bydSenjata').focus(); } }
$('bydSenjata').addEventListener('click', openSenjata);
$('snjKurang').addEventListener('click', () => setSenjata((parseInt($('snjJml').value, 10) || 0) - 1));
$('snjTambah').addEventListener('click', () => { const now = parseInt($('snjJml').value, 10) || 0; if (setSenjata(now + 1) === now) $('snjPesan').textContent = alasanMeriam(); });
$('snjMaks').addEventListener('click', () => { if (!setSenjata(maksMeriam())) $('snjPesan').textContent = alasanMeriam(); });
$('snjJml').addEventListener('input', e => { const v = parseInt(e.target.value.replace(/\D/g, ''), 10) || 0, q = Math.min(v, maksMeriam()); e.target.value = q || (e.target.value === '' ? '' : '0'); if (v > q) $('snjPesan').textContent = 'Jumlah disesuaikan dengan meriam maksimal, uang, dan ruang palka.'; renderSenjata(); });
$('snjOk').addEventListener('click', () => {
  const n = renderSenjata(); if (!n) return;
  const biaya = n * hargaMeriam(), jual = snjMode === 'jual';
  if (jual) { st.uang += biaya; st.meriam = jumlahMeriam() - n; } else { st.uang -= biaya; st.meriam = jumlahMeriam() + n; }
  save(); $('snjJml').value = ''; renderSenjata();
  const pu = document.getElementById('pn-uang'); if (pu) pu.textContent = st.uang.toLocaleString('id-ID');
  $('snjPesan').textContent = `${jual ? 'Menjual' : 'Membeli'} ${n} meriam seharga ${biaya.toLocaleString('id-ID')} koin.`;
});
$('snjKembali').addEventListener('click', () => closeSenjata(true));
for (const [id, m] of [['snjModeBeli', 'beli'], ['snjModeJual', 'jual']]) $(id).addEventListener('click', () => { snjMode = m; $('snjJml').value = ''; $('snjPesan').textContent = maksMeriam() ? '' : alasanMeriam(); renderSenjata(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && snj.classList.contains('open')) closeSenjata(true); });

// ---------- Perbaiki Kapal (di Bengkel) ----------
// Harga per 1 nyawa sesuai ukuran kapal; acak per bandar, berganti tiap bulan.
const prb = $('prb');
const hargaPerbaiki = () => { const k = kapalKini(), u = UKURAN.findIndex(x => x.nama === k.nama), [a, b] = HARGA_PERBAIKI[u]; return Math.round(a + acak(`${st.port}|perbaiki|${Math.floor((st.week - 1) / 4)}`) * (b - a)); };
const maksPerbaiki = () => Math.max(0, Math.min(lambungMaks() - hpKini(), Math.floor(st.uang / hargaPerbaiki())));
function renderPerbaiki() {
  const f = n => n.toLocaleString('id-ID'), k = kapalKini(), max = lambungMaks(), hp = hpKini(), h = hargaPerbaiki();
  const n = Math.min(parseInt($('prbJml').value, 10) || 0, maksPerbaiki());
  $('prbKapal').textContent = `${k.nama} (${k.jenis})`;
  $('prbLambung').textContent = `${f(hp)} / ${f(max)}`;
  $('prbHarga').textContent = f(h) + ' koin'; $('prbUang').textContent = f(st.uang) + ' koin';
  $('prbBar').style.width = (hp / max * 100) + '%'; $('prbBar').style.background = hp / max > .5 ? '#4cc04c' : hp / max > .25 ? '#e8c03a' : '#d8392b';
  $('prbRnc').style.width = ((hp + n) / max * 100) + '%';
  $('prbTotal').textContent = `Total biaya: ${f(n * h)} koin`;
  $('prbOk').disabled = n === 0;
  return n;
}
function setPerbaiki(n) { n = Math.max(0, Math.min(n, maksPerbaiki())); $('prbJml').value = n || ''; renderPerbaiki(); return n; }
function openPerbaiki() {
  closeBengkel(); $('prbJml').value = ''; $('prbPesan').textContent = hpKini() >= lambungMaks() ? 'Kapal Anda dalam keadaan sempurna.' : '';
  renderPerbaiki(); tip.style.display = 'none'; prb.classList.add('open'); $('prbKembali').focus();
}
function closePerbaiki(kembali) { prb.classList.remove('open'); if (kembali) { byd.classList.add('open'); $('bydPerbaiki').focus(); } }
$('bydPerbaiki').addEventListener('click', openPerbaiki);
$('prbKurang').addEventListener('click', () => setPerbaiki((parseInt($('prbJml').value, 10) || 0) - 1));
$('prbTambah').addEventListener('click', () => { const now = parseInt($('prbJml').value, 10) || 0; if (setPerbaiki(now + 1) === now) $('prbPesan').textContent = hpKini() >= lambungMaks() ? 'Kapal Anda dalam keadaan sempurna.' : now + hpKini() >= lambungMaks() ? 'Lambung sudah akan penuh.' : 'Uang tidak cukup.'; });
$('prbMaks').addEventListener('click', () => setPerbaiki(maksPerbaiki()));
$('prbJml').addEventListener('input', e => { const v = parseInt(e.target.value.replace(/\D/g, ''), 10) || 0, q = Math.min(v, maksPerbaiki()); e.target.value = q || (e.target.value === '' ? '' : '0'); if (v > q) $('prbPesan').textContent = 'Jumlah disesuaikan dengan uang dan lambung yang rusak.'; renderPerbaiki(); });
$('prbOk').addEventListener('click', () => {
  const n = renderPerbaiki(); if (!n) return;
  const biaya = n * hargaPerbaiki(); st.uang -= biaya; st.hp = hpKini() + n; if (st.hp >= lambungMaks()) st.hp = null; save();
  $('prbJml').value = ''; renderPerbaiki();
  const pu = document.getElementById('pn-uang'); if (pu) pu.textContent = st.uang.toLocaleString('id-ID');
  $('prbPesan').textContent = `Memperbaiki ${n} nyawa seharga ${biaya.toLocaleString('id-ID')} koin.`;
});
$('prbKembali').addEventListener('click', () => closePerbaiki(true));
addEventListener('keydown', e => { if (e.key === 'Escape' && prb.classList.contains('open')) closePerbaiki(true); });

function pesanKapal() { const k = KAPAL[idxKapal], { punya, cukup } = renderKapal(); $('bykPesan').textContent = !punya && !cukup ? 'Uang Anda belum cukup.' : ''; }
function kapalDi(port) {
  const bulan = Math.floor((st.week - 1) / 4);
  // Mode Bebas: Kapal Sedang muncul setelah 4 bulan berlayar, Kapal Besar setelah 10 bulan
  const buka = (st.mode || 'bebas') === 'bebas' ? (bulan >= 10 ? 3 : bulan >= 4 ? 2 : 1) : BOBOT_UKURAN.length;
  const bobot = BOBOT_UKURAN.slice(0, buka), total = bobot.reduce((a, b) => a + b, 0);
  let t = acak(`${port}|ukuran|${bulan}`) * total, u = 0;
  while (u < bobot.length - 1 && t >= bobot[u]) { t -= bobot[u]; u++; }
  return u * 2 + (acak(`${port}|jenis|${bulan}`) < .5 ? 0 : 1);
}
function openKapal() { closeBengkel(); idxKapal = kapalDi(st.port); pesanKapal(); byk.classList.add('open'); $('bykBatal').focus(); }
const biasaKapal = () => [$('bykBeli'), $('bykPesan'), $('bykBatal')];
function konfirmasi(tampil) {
  biasaKapal().forEach(el => { el.hidden = tampil; });
  $('bykKonf').hidden = !tampil;
  (tampil ? $('bykTidak') : $('bykBeli')).focus();
}
function closeKapal(kembali) { konfirmasi(false); byk.classList.remove('open'); if (kembali) { byd.classList.add('open'); $('bydBeli').focus(); } }
$('bydBeli').addEventListener('click', openKapal);
$('bykBatal').addEventListener('click', () => closeKapal(true));
$('bykBeli').addEventListener('click', () => {
  const k = KAPAL[idxKapal];
  if (st.uang < hargaKapal(k) || st.kapal.includes(k.id)) return;
  konfirmasi(true);
});
$('bykTidak').addEventListener('click', () => konfirmasi(false));
$('bykYa').addEventListener('click', () => {
  const k = KAPAL[idxKapal], h = hargaKapal(k);
  konfirmasi(false);
  if (st.uang < h || st.kapal.includes(k.id)) return;
  st.uang -= h; st.kapal.push(k.id); st.hp = null; st.meriam = jumlahMeriam(); save(); renderKapal();
  $('bykPesan').textContent = k.nama + ' (' + k.jenis + ') berhasil dibeli.';
});
addEventListener('keydown', e => { if (e.key === 'Escape' && byk.classList.contains('open')) { if (!$('bykKonf').hidden) konfirmasi(false); else closeKapal(true); } });
