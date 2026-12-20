// Menu Utama: Mode Bebas, Load Game, Setting (Mode, Tampilan, Musik, Suara), Credit, Cara Bermain.
// Menu Utama (layar awal)
{
  const g = GAMBAR_KAPAL;
  $('mnuKpl1').innerHTML = g.gbr[2] + g.hias.Lambung[2];
  $('mnuKpl2').innerHTML = g.gbr[1] + g.hias.Barang[1];
}
function keluarKePeta() {
  closeGov(); closePasar(); closeBank(); closeBengkel(); closeKapal(false); hideTip();
  pop.classList.remove('open');
  inPort = false; $('port').classList.remove('show'); stage.classList.remove('inport');
  view(FULL); render();
}
function openAwal() { keluarKePeta(); mnuAsal = 'awal'; mnu.classList.add('open'); mnuTampil('awal'); }
// Pop up Cara Bermain: hanya muncul sekali di awal permainan baru
const caraEl = $('cara');
let caraTimer = 0;
function bukaCara() { clearTimeout(caraTimer); caraTimer = setTimeout(() => { hideTip(); caraEl.classList.add('open'); $('caraOk').focus(); }, 1000); }  // jeda 1 detik setelah permainan dimulai
const tutupCara = () => { clearTimeout(caraTimer); caraEl.classList.remove('open'); };
$('caraOk').addEventListener('click', tutupCara);
addEventListener('keydown', e => { if ((e.key === 'Escape' || e.key === 'Enter') && caraEl.classList.contains('open')) { e.preventDefault(); tutupCara(); } });
function mulaiBaru() {
  for (const k of Object.keys(st)) delete st[k];
  Object.assign(st, { port: 'gresik', week: 1, log: [], nama: 'Guest', uang: 1500, bank: 0, tugas: [], muatan: {}, modal: {}, dagang: [], perlengkapan: [], dikenal: AWAL.slice(), kapal: [kapalAwalAcak()], hp: null, meriam: MERIAM_AWAL, mode: 'bebas' });
  save(); closeMenu(); masukPortLangsung(); bukaCara();
}
// Tampilan: Fullscreen / Windowed (memakai Fullscreen API browser)
const layarPenuh = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
function tampilLayar() { document.querySelectorAll('.tampilan').forEach(b => { b.textContent = 'Tampilan: ' + (layarPenuh() ? 'Fullscreen' : 'Windowed'); }); }
function gantiLayar() {
  const el = document.documentElement;
  try {
    if (layarPenuh()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
    else { const r = (el.requestFullscreen || el.webkitRequestFullscreen).call(el); if (r && r.catch) r.catch(() => {}); }
  } catch (e) {}
}
document.querySelectorAll('.tampilan').forEach(b => b.addEventListener('click', gantiLayar));
document.addEventListener('fullscreenchange', tampilLayar); document.addEventListener('webkitfullscreenchange', tampilLayar);
tampilLayar();
// Credit
const crEl = $('cr');
const tutupCredit = () => { crEl.classList.remove('open'); $('awlCredit').focus(); };
$('awlCredit').addEventListener('click', () => { crEl.classList.add('open'); $('crOk').focus(); });
$('crOk').addEventListener('click', tutupCredit);
crEl.addEventListener('click', e => { if (e.target === crEl) tutupCredit(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && crEl.classList.contains('open')) { e.stopImmediatePropagation(); tutupCredit(); } }, true);
$('awlPengaturan').addEventListener('click', () => mnuTampil('setting'));
$('setKembali').addEventListener('click', () => { mnuTampil('awal'); $('awlPengaturan').focus(); });
function tampilSetting() { $('awlSetting').textContent = 'Mode: ' + (kesulitan === 'susah' ? 'Susah' : 'Normal'); }
tampilSetting();
$('awlSetting').addEventListener('click', () => {
  kesulitan = kesulitan === 'susah' ? 'normal' : 'susah';
  try { localStorage.setItem('kapal-kesulitan', kesulitan); } catch (e) {}
  tampilSetting();
});
$('awlBebas').addEventListener('click', () => { if (window.kapalMusikNyala) window.kapalMusikNyala(); mulaiBaru(); });
$('awlMuat').addEventListener('click', () => mnuTampil('muat'));
