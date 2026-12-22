// Menu dalam game: Lanjutkan, Save Game, Load Game (5 slot), Kembali ke Menu Utama.
// Menu permainan: Lanjutkan, Save Game, Load Game (5 slot), Kembali ke Menu Utama
const mnu = $('mnu'), SLOT = 5, slotKey = n => 'kapal-nusantara-slot-' + n;
let mnuMode = 'utama', timpa = 0, mnuAsal = 'game';
const bacaSlot = n => { try { const d = JSON.parse(localStorage.getItem(slotKey(n))); return d && d.st && byId[d.st.port] ? d : null; } catch (e) { return null; } };
function mnuTampil(m) {
  tutupCara(); mnuMode = m; timpa = 0; $('cr').classList.remove('open'); $('yk').classList.remove('open'); ykSlot = 0;
  const daftar = m === 'simpan' || m === 'muat';
  $('mnuAwal').hidden = m !== 'awal'; $('mnuSetting').hidden = m !== 'setting'; $('mnuKarakter').hidden = m !== 'karakter'; $('mnuUtama').hidden = m !== 'utama'; $('mnuSlot').hidden = !daftar; $('mnuJudul').hidden = !daftar; $('mnuPapan').classList.toggle('lebar', daftar); $('mnuPapan').classList.toggle('pilihan', m === 'karakter');
  mnu.classList.toggle('awal', mnuAsal === 'awal');
  $('mnuPesan').textContent = '';
  if (m === 'utama') { $('mnuLanjut').focus(); return; }
  if (m === 'awal') { const ada = adaPermainan(); $('awlLanjut').disabled = !ada; $('awlLanjut').title = ada ? '' : 'Belum ada permainan yang berjalan'; $(ada ? 'awlLanjut' : 'awlStory').focus(); return; }
  if (m === 'setting') { $('awlSetting').focus(); return; }
  if (m === 'karakter') { pilihKarakter(krkPilihan); $('krkDaftar').querySelector('.pilih').focus(); return; }
  $('mnuJudul').textContent = m === 'simpan' ? 'Simpan Permainan' : 'Muat Permainan';
  daftarSlot();
  const b = $('mnuDaftar').querySelector('button:not(:disabled)'); (b || $('mnuKembali')).focus();
}
function daftarSlot() {
  const f = n => n.toLocaleString('id-ID');
  $('mnuDaftar').innerHTML = Array.from({ length: SLOT }, (_, i) => {
    const n = i + 1, d = bacaSlot(n);
    const ket = d ? `${d.st.nama || 'Guest'} – ${byId[d.st.port].nama} – ${tanggal(d.st.week)}` : 'Slot Kosong';
    const teks = timpa === n ? 'Timpa simpanan ini? Klik sekali lagi' : ket;
    return `<button class="gulung slot${timpa === n ? ' timpa' : ''}" data-slot="${n}" aria-label="Slot ${n}: ${ket}"${mnuMode === 'muat' && !d ? ' disabled' : ''}>${teks}</button>`;
  }).join('');
}
function openMenu() { hideTip(); mnuAsal = 'game'; mnu.classList.add('open'); mnuTampil('utama'); }
// Langsung tampilkan halaman pelabuhan tanpa animasi dari peta (dipakai saat mulai baru dan load game)
function masukPortLangsung() {
  hideTip(); muatUlangPort();
  $('kePort').disabled = true; inPort = true; $('port').classList.add('show'); stage.classList.add('inport'); render();
}
function closeMenu() { mnu.classList.remove('open'); }
function muatUlangPort() {
  const port = $('port'), p = byId[st.port];
  closeGov(); closePasar(); closeBank(); closeBengkel(); closeKapal(false);
  port.innerHTML = ''; port.appendChild(document.getElementById('tpl-' + st.port).content.cloneNode(true));
  port.insertAdjacentHTML('beforeend', panelSVG(st.nama, st.uang, st.bank)); labelBangunan(port); pasangTekstur(port);
  const w = 420, h = w * 9 / 16; view([Math.min(Math.max(p.x - w / 2, 0), 1920 - w), Math.min(Math.max(p.y - h / 2, 0), 1080 - h), w, h]);
  render();
}
let ykSlot = 0;
function simpanKe(n) {
  try { localStorage.setItem(slotKey(n), JSON.stringify({ disimpan: new Date().toISOString(), st })); $('mnuPesan').textContent = `Permainan tersimpan di Slot ${n}.`; }
  catch (x) { $('mnuPesan').textContent = 'Gagal menyimpan. Penyimpanan browser tidak tersedia.'; }
  timpa = 0; daftarSlot(); $('mnuDaftar').querySelector(`[data-slot="${n}"]`).focus();
}
const tutupYakin = () => { $('yk').classList.remove('open'); if (ykSlot) { const b = $('mnuDaftar').querySelector(`[data-slot="${ykSlot}"]`); if (b) b.focus(); } ykSlot = 0; };
$('ykYa').addEventListener('click', () => { const n = ykSlot; $('yk').classList.remove('open'); ykSlot = 0; if (n) simpanKe(n); });
$('ykTidak').addEventListener('click', tutupYakin);
addEventListener('keydown', e => { if (e.key === 'Escape' && $('yk').classList.contains('open')) { e.stopImmediatePropagation(); tutupYakin(); } }, true);
$('mnuDaftar').addEventListener('click', e => {
  const b = e.target.closest('[data-slot]'); if (!b || b.disabled) return;
  const n = +b.dataset.slot, d = bacaSlot(n);
  if (mnuMode === 'simpan') {
    if (d) { ykSlot = n; $('mnuPesan').textContent = ''; $('yk').classList.add('open'); $('ykTidak').focus(); return; }
    simpanKe(n);
  } else if (d) {
    for (const k of Object.keys(st)) delete st[k];
    Object.assign(st, { port: 'gresik', week: 1, log: [], nama: 'Guest', uang: 1500, bank: 0, tugas: [], muatan: {}, modal: {}, dagang: [], perlengkapan: [], dikenal: AWAL.slice(), kapal: [kapalAwalAcak()], hp: null, meriam: MERIAM_AWAL, mode: 'bebas' }, JSON.parse(JSON.stringify(d.st)));
    save(); closeMenu(); masukPortLangsung();
  }
});
$('mnuLanjut').addEventListener('click', closeMenu);
$('mnuSimpan').addEventListener('click', () => mnuTampil('simpan'));
$('mnuMuat').addEventListener('click', () => mnuTampil('muat'));
$('mnuKembali').addEventListener('click', () => { const m = mnuMode; if (mnuAsal === 'awal') { mnuTampil('awal'); $('awlMuat').focus(); return; } mnuTampil('utama'); (m === 'simpan' ? $('mnuSimpan') : $('mnuMuat')).focus(); });
$('mnuKeluar').addEventListener('click', openAwal);
portEl.addEventListener('click', e => { if (inPort && e.target.closest('[data-menu="utama"]')) openMenu(); });
portEl.addEventListener('keydown', e => { if (inPort && (e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-menu="utama"]')) { e.preventDefault(); openMenu(); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && mnu.classList.contains('open')) { if (mnuMode === 'simpan' || mnuMode === 'muat') $('mnuKembali').click(); else if (mnuMode === 'setting') $('setKembali').click(); else if (mnuMode === 'karakter') $('krkKembali').click(); else if (mnuMode === 'utama') closeMenu(); } });
