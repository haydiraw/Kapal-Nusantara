// Pasar: beli/jual barang, harga bulanan, Riwayat jual beli.
// ---------- Pasar ----------
const ikonBarang = b => IKON_BARANG[b.id] ? `<span class="ik gbr" style="background-image:url(&quot;${IKON_BARANG[b.id]}&quot;)"></span>` : `<span class="ik" style="background:${b.warna}"></span>`;
function barangTampil(b) {
  // Bandar di PORT_TERIMA hanya menerima barang dari kapal: tampil saat dibawa, tidak muncul di mode Beli
  if (PORT_JUAL[b.id] && !PORT_JUAL[b.id].includes(st.port)) return mode !== 'beli' && (PORT_TERIMA[b.id] || []).includes(st.port) && (st.muatan[b.id] || 0) > 0;
  if (AWAL.includes(b.id) || (st.muatan[b.id] || 0) > 0) return true;
  if (st.mode === 'cerita' && st.cerita) return (st.cerita.tahap - 1) >= (BUKA_CERITA[b.id] ?? 99);
  if ((st.mode || 'bebas') === 'bebas') return Math.floor((st.week - 1) / 4) >= (BUKA_BEBAS[b.id] ?? 0);
  return st.dikenal.includes(b.id);
}
const hargaBeli = (port, b) => Math.round(hargaDi(port, b) * diskonBeli(b.id));
const hargaJual = (port, b) => Math.round(hargaDi(port, b) * bonusJual());
function hargaDi(port, b) {
  const bulan = Math.floor((st.week - 1) / 4);
  return Math.round(b.min + acak(`${port}|${b.id}|${bulan}`) * (b.max - b.min));
}
let pilih = null, mode = 'utama', jml = {};
const psr = $('psr');
function warnaHarga(b) {
  if (!st.muatan[b.id] || st.modal[b.id] == null) return '';
  const h = hargaDi(st.port, b), m = Math.round(st.modal[b.id]);
  return h < m ? ' rugi' : h > m ? ' untung' : '';
}
function renderPasar() {
  const beli = mode !== 'utama';
  // Tampilan utama: harga beli rata-rata dan perkiraan untung kalau semua barang itu dijual di sini
  const f = n => n.toLocaleString('id-ID');
  const untung = b => {
    const q = st.muatan[b.id] || 0, m = st.modal[b.id];
    if (!q || m == null) return '<td class="n">-</td><td class="n">-</td>';
    const u = Math.round(q * (hargaJual(st.port, b) - m));
    return `<td class="n">${f(Math.round(m))}</td><td class="n ${u < 0 ? 'rugi' : u > 0 ? 'untung' : ''}">${u > 0 ? '+' : ''}${f(u)}</td>`;
  };
  $('psrHead').innerHTML = '<th>Barang</th><th>Harga</th><th>Dimiliki</th>' + (beli ? '<th class="k"></th>' : '<th>Harga beli Anda</th><th>Perkiraan untung</th>');
  const ktrl = b => beli ? `<td class="k"><div class="atur"><button class="panah" data-a="-" data-id="${b.id}" aria-label="Kurangi ${b.nama}">◀</button><input class="jml" data-id="${b.id}" inputmode="numeric" aria-label="Jumlah ${b.nama}" value="${jml[b.id] || ''}" placeholder="0"><button class="panah" data-a="+" data-id="${b.id}" aria-label="Tambah ${b.nama}">▶</button><button class="maks" data-a="max" data-id="${b.id}" aria-label="Jumlah maksimum ${b.nama}">MAKS</button></div></td>` : '';
  const rows = BARANG.filter(barangTampil).map(b => `<tr class="${beli ? '' : 'brg'}${!beli && pilih === b.id ? ' pilih' : ''}" data-id="${b.id}"${beli ? '' : ' tabindex="0"'}><td>${ikonBarang(b)}${b.nama}</td><td class="n${warnaHarga(b)}">${(mode === 'jual' ? hargaJual(st.port, b) : hargaBeli(st.port, b)).toLocaleString('id-ID')}</td><td class="n">${st.muatan[b.id] || 0}</td>${beli ? ktrl(b) : untung(b)}</tr>`);
  const sisa = Math.max(0, 9 - rows.length);
  for (let i = 0; i < sisa; i++) rows.push('<tr class="kunci"><td>???</td><td></td><td></td>' + (beli ? '<td class="k"></td>' : '<td></td><td></td>') + '</tr>');
  $('psrIsi').innerHTML = rows.join('');
  const u = terpakai();
  $('psrMuat').textContent = `Muatan: ${u} / ${kapasitas()}`;
  $('psrBar').style.width = (u / kapasitas() * 100) + '%';
  const pu = document.getElementById('pn-uang'); if (pu) pu.textContent = st.uang.toLocaleString('id-ID');
  psr.classList.toggle('beli', beli);
  if (beli) ringkasBeli();
}
// ----- mode Beli -----
const rencana = () => { let n = 0, biaya = 0; for (const [id, q] of Object.entries(jml)) { n += q; biaya += q * (mode === 'jual' ? hargaJual : hargaBeli)(st.port, BARANG.find(b => b.id === id)); } return { n, biaya }; };
function ringkasBeli() {
  const u = terpakai(), r = rencana(), jual = mode === 'jual';
  const tetap = jual ? u - r.n : u, ubah = jual ? r.n : Math.min(r.n, kapasitas() - u);
  $('psrMuat2').textContent = `Muatan: ${jual ? u - r.n : u + r.n} / ${kapasitas()}`;
  $('psrBar2').style.width = (tetap / kapasitas() * 100) + '%';
  $('psrRnc').style.left = (tetap / kapasitas() * 100) + '%';
  $('psrRnc').style.width = (ubah / kapasitas() * 100) + '%';
  $('psrTotal').innerHTML = `${jual ? 'Total pendapatan' : 'Total'}: <b>${r.biaya.toLocaleString('id-ID')}</b> koin`;
  $('psrBeliKapal').textContent = jual ? 'Jual dari Kapal' : 'Beli untuk Kapal';
  $('psrBeliKapal').disabled = r.n === 0;
  $('psrJualSemua').style.display = jual ? '' : 'none';
}
function maksUntuk(id) {
  if (mode === 'jual') return st.muatan[id] || 0;
  const h = hargaBeli(st.port, BARANG.find(b => b.id === id));
  const lain = { ...jml }; delete lain[id];
  let n = 0, biaya = 0; for (const [k, q] of Object.entries(lain)) { n += q; biaya += q * hargaBeli(st.port, BARANG.find(b => b.id === k)); }
  return Math.max(0, Math.min(Math.floor((st.uang - biaya) / h), kapasitas() - terpakai() - n));
}
function setJml(id, q, render) {
  q = Math.max(0, Math.min(q | 0, maksUntuk(id)));
  if (q) jml[id] = q; else delete jml[id];
  if (render) { renderPasar(); const el = psr.querySelector(`.jml[data-id="${id}"]`); if (el) el.value = q || ''; }
  return q;
}
function bukaJual() { mode = 'jual'; jml = {}; pesan('Atur jumlah barang yang ingin dijual.'); renderPasar(); const f = psr.querySelector('.jml'); if (f) f.focus(); }
function bukaBeli() { mode = 'beli'; jml = {}; pesan('Atur jumlah barang yang ingin dibeli.'); renderPasar(); const f = psr.querySelector('.jml'); if (f) f.focus(); }
function tutupBeli() { const ke = mode; mode = 'utama'; jml = {}; pilih = null; pesan('Tekan Beli atau Jual.'); renderPasar(); $(ke === 'jual' ? 'psrJual' : 'psrBeli').focus(); }
$('psrIsi').addEventListener('click', e => {
  const t = e.target.closest('button[data-a]'); if (!t || mode === 'utama') return;
  const id = t.dataset.id, now = jml[id] || 0;
  const q = t.dataset.a === '+' ? now + 1 : t.dataset.a === '-' ? now - 1 : maksUntuk(id);
  const hasil = setJml(id, q, true);
  if (t.dataset.a !== '-' && hasil === now) pesan(mode === 'jual' ? `Anda hanya memiliki ${now} ${BARANG.find(b => b.id === id).nama}.` : kapasitas() - terpakai() - rencana().n <= 0 ? 'Palka kapal sudah penuh.' : 'Uang tidak cukup.');
  psr.querySelector(`button[data-a="${t.dataset.a}"][data-id="${id}"]`)?.focus();
});
$('psrIsi').addEventListener('input', e => {
  const f = e.target.closest('.jml'); if (!f) return;
  const v = parseInt(f.value.replace(/\D/g, ''), 10) || 0;
  const q = setJml(f.dataset.id, v, false);
  f.value = q || (f.value === '' ? '' : '0'); if (v > q) pesan(mode === 'jual' ? 'Jumlah disesuaikan dengan barang yang Anda miliki.' : 'Jumlah disesuaikan dengan uang dan ruang palka.');
  ringkasBeli();
});
$('psrBeliKapal').addEventListener('click', () => {
  const r = rencana(); if (!r.n) return;
  if (mode === 'jual') {
    for (const [id, q] of Object.entries(jml)) if ((st.muatan[id] || 0) < q) return pesan('Jumlah melebihi barang yang dimiliki.');
    st.uang += r.biaya;
    for (const [id, q] of Object.entries(jml)) catatDagang('jual', id, q);
    for (const [id, q] of Object.entries(jml)) { st.muatan[id] -= q; if (!st.muatan[id]) { delete st.muatan[id]; delete st.modal[id]; } }
    save(); jml = {}; renderPasar();
    return pesan(`Menjual ${r.n} barang seharga ${r.biaya.toLocaleString('id-ID')} koin.`);
  }
  if (r.biaya > st.uang || terpakai() + r.n > kapasitas()) return pesan('Uang atau ruang palka tidak cukup.');
  st.uang -= r.biaya;
  for (const [id, q] of Object.entries(jml)) {
    const h = hargaBeli(st.port, BARANG.find(b => b.id === id)), ada = st.muatan[id] || 0;
    st.modal[id] = ((st.modal[id] ?? h) * ada + h * q) / (ada + q);
    st.muatan[id] = ada + q;
    catatDagang('beli', id, q);
  }
  save(); jml = {}; renderPasar();
  pesan(`Membeli ${r.n} barang seharga ${r.biaya.toLocaleString('id-ID')} koin.`);
});
$('psrKembali').addEventListener('click', tutupBeli);
// Jual Semua: langsung menjual seluruh barang dagangan yang bisa dijual di pasar ini, tanpa mengatur jumlah
$('psrJualSemua').addEventListener('click', () => {
  const daftar = BARANG.filter(b => (st.muatan[b.id] || 0) > 0 && barangTampil(b));
  const sisa = BARANG.filter(b => (st.muatan[b.id] || 0) > 0 && !barangTampil(b));
  if (!daftar.length) return pesan(sisa.length ? `Tidak ada barang yang bisa dijual di pasar ini (${sisa.map(b => b.nama).join(', ')} tidak dibeli di sini).` : 'Tidak ada barang dagangan di kapal.');
  let n = 0, total = 0;
  for (const b of daftar) {
    const q = st.muatan[b.id]; n += q; total += q * hargaJual(st.port, b);
    catatDagang('jual', b.id, q); delete st.muatan[b.id]; delete st.modal[b.id];
  }
  st.uang += total; save(); jml = {}; pilih = null; renderPasar();
  pesan(`Menjual semua barang (${n}) seharga ${total.toLocaleString('id-ID')} koin.` + (sisa.length ? ` ${sisa.map(b => b.nama).join(', ')} tidak dibeli di pasar ini.` : ''));
});
// ---------- Riwayat jual beli ----------
function catatDagang(jenis, id, q) {
  st.dagang = st.dagang || [];
  st.dagang.push({ jenis, port: st.port, id, q, harga: q * (jenis === 'jual' ? hargaJual : hargaBeli)(st.port, BARANG.find(b => b.id === id)), w: st.week });
}
const rwy = $('rwy');
function openRiwayat() {
  const d = (st.dagang || []).slice().reverse();
  $('rwyIsi').innerHTML = d.map(x => {
    const b = BARANG.find(b => b.id === x.id), p = byId[x.port];
    return `<li><span class="tag ${x.jenis}">${x.jenis === 'beli' ? 'BELI' : 'JUAL'}</span><span>${p ? p.nama : x.port} - ${b ? b.nama : x.id} (${x.q}) ${x.harga.toLocaleString('id-ID')} koin - ${tanggal(x.w)}</span></li>`;
  }).join('');
  $('rwyKosong').hidden = d.length > 0; $('rwyIsi').hidden = !d.length;
  tip.style.display = 'none'; rwy.classList.add('open'); $('rwyTutup').focus();
}
function closeRiwayat() { rwy.classList.remove('open'); }
$('rwyTutup').addEventListener('click', closeRiwayat);
rwy.addEventListener('click', e => { if (e.target === rwy) closeRiwayat(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && rwy.classList.contains('open')) closeRiwayat(); });
portEl.addEventListener('click', e => { if (inPort && e.target.closest('[data-menu="log"]')) openRiwayat(); });
portEl.addEventListener('keydown', e => { if (inPort && (e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-menu="log"]')) { e.preventDefault(); openRiwayat(); } });
function openPasar() {
  const khas = KHAS[st.port];
  if ((st.mode || 'bebas') !== 'bebas' && khas && !st.dikenal.includes(khas)) { st.dikenal.push(khas); save(); }
  pilih = null; mode = 'utama'; jml = {}; $('psrNama').textContent = 'Pasar ' + byId[st.port].nama;
  $('psrPesan').textContent = 'Tekan Beli atau Jual.';
  renderPasar(); tip.style.display = 'none'; psr.classList.add('open'); $('psrPergi').focus();
}
function closePasar() {
  const tadiBuka = psr.classList.contains('open'); psr.classList.remove('open');
  if (tadiBuka && inPort) ceritaPasar();  // adegan cerita setelah barang misi terjual
}
function pesan(t) { $('psrPesan').textContent = t; }
$('psrIsi').addEventListener('click', e => { const r = e.target.closest('tr.brg'); if (r) { pilih = r.dataset.id; renderPasar(); pesan('Dipilih: ' + BARANG.find(b => b.id === pilih).nama); } });
$('psrIsi').addEventListener('keydown', e => { const r = e.target.closest('tr.brg'); if (r && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); r.click(); } });
$('psrBeli').addEventListener('click', bukaBeli);
$('psrJual').addEventListener('click', bukaJual);
$('psrPergi').addEventListener('click', closePasar);
addEventListener('keydown', e => { if (e.key === 'Escape' && psr.classList.contains('open')) { if (mode !== 'utama') tutupBeli(); else closePasar(); } });
portEl.addEventListener('click', e => {
  const b = e.target.closest('.bangunan');
  if (b && inPort && b.dataset.nama === 'Pasar') openPasar();
});
portEl.addEventListener('pointerleave', () => { tip.style.display = 'none'; });
