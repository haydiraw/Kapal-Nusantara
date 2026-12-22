// Inti game: keadaan permainan (st), simpan otomatis, kalender, alat bantu, data kapal yang dimiliki.
const NS = 'http://www.w3.org/2000/svg', svg = document.getElementById('peta');
const byId = Object.fromEntries(PORTS.map(p => [p.id, p]));
const mk = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
const $ = id => document.getElementById(id);
// Keadaan permainan
const KEY = 'kapal-nusantara-demo-v2';
let st = { port: 'gresik', week: 1, log: [], nama: 'Guest', uang: 1500, bank: 0 };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && byId[s.port]) st = Object.assign(st, s); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
const tanggal = w => { const i = w - 1, y = Math.floor(i / 48) + 1600, m = Math.floor(i % 48 / 4), d = i % 4 + 1; return `Minggu ke ${d}, ${BULAN[m]} Tahun ${y}`; };

let inPort = false, speed = 1, sailing = false, face = -1, raf = 0;
const FULL = [0, 0, 1920, 1080];
let cam = FULL.slice();
const view = b => { cam = b; svg.setAttribute('viewBox', b.map(v => v.toFixed(1)).join(' ')); };
const lerp = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
// Peluang dihadang bajak laut tiap pelayaran. Mode Bebas: 20% di awal, naik bertahap tiap bulan, 50% setelah 12 bulan.
// Tingkat kesulitan (Menu Utama > Setting): Normal = peluang di bawah, Susah = selalu dihadang (100%)
let kesulitan = 'normal';
try { if (localStorage.getItem('kapal-kesulitan') === 'susah') kesulitan = 'susah'; } catch (e) {}
function peluangBajak() { if (kesulitan === 'susah') return 1; const bulan = Math.floor((st.week - 1) / 4); return 0.2 + 0.3 * Math.min(1, bulan / 12); }
const NS_T = 'http://www.w3.org/2000/svg';
const tmk = (tag, attrs = {}, parent) => { const el = document.createElementNS(NS_T, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); if (parent) parent.appendChild(el); return el; };
const rnd = (a, b) => a + Math.random() * (b - a);
st.kapal = (st.kapal || []).filter(id => KAPAL.some(k => k.id === id));
// Kapal awal: Kapal Kecil dengan jenis acak (Barang atau Lambung, 50:50)
function kapalAwalAcak() { return 'Kapal Kecil ' + (Math.random() < .5 ? 'Barang' : 'Lambung'); }
if (!st.kapal.length) { st.kapal = [kapalAwalAcak()]; save(); }
// Nyawa (kekuatan lambung) kapal saat ini. st.hp kosong = penuh.
function kapalKini() { return KAPAL.find(x => x.id === st.kapal[st.kapal.length - 1]) || KAPAL[0]; }
// Lambung maksimal: bawaan kapal + bonus jenis khusus; Mahkota Retak menambah 30% nyawa lambung
function lambungMaks(k = kapalKini()) { const kh = KHUSUS[k.jenis]; return Math.round(k.lambung * (kh.stat === 'lambung' ? 1 + kh.persen / 100 : 1) * (punyaEfek('mahkota') ? 1.3 : 1)); }
// Keterangan kemampuan khusus kapal (dipakai di menu KAPAL dan Jimat Kapal di menu MUATAN)
function teksKhusus(k = kapalKini()) {
  const kh = KHUSUS[k.jenis], dasar = k[kh.stat], tambah = Math.round(dasar * kh.persen / 100), f = n => n.toLocaleString('id-ID');
  return `${kh.label} kapal bertambah <b>${kh.persen}%</b>, dari ${f(dasar)} menjadi ${f(dasar + tambah)} (+${f(tambah)}).`;
}
// Barang muatan: Jimat Kapal selalu ada, sesuai jenis kapal yang dimiliki, ditambah barang muatan lain (st.perlengkapan)
function muatanKini() {
  const k = kapalKini(), u = UKURAN.findIndex(x => x.nama === k.nama);
  return [{ nama: KHUSUS[k.jenis].nama, sub: 'Jimat Kapal', ket: `${KHUSUS[k.jenis].label} kapal bertambah <b>${KHUSUS[k.jenis].persen}%</b>.`, gbr: GAMBAR_KAPAL.gbr[u] + GAMBAR_KAPAL.hias[k.jenis][u] }, ...(st.perlengkapan || [])];
}
// Meriam yang dimiliki (dibeli di Bengkel > Senjata); tidak boleh melebihi Meriam Maksimal kapal
// Bunga bank per bulan: dasar 1%, ditambah efek barang muatan (Cincin +1%)
const bungaBank = () => BUNGA + ((st.perlengkapan || []).some(x => x.efek === 'bunga') ? .01 : 0);
// Meriam Maksimal kapal (bawaan kapal)
const meriamMaks = () => kapalKini().meriam + ((st.perlengkapan || []).some(x => x.efek === 'meriamPlus') ? 1 : 0);  // Cincin Perang Emerald +1
// Diskon harga beli barang dagangan: Cincin Dagang 20% (selama berlaku), Segel Sultan 10% untuk cengkih dan pala
const diskonBeli = id => { const p = st.perlengkapan || []; let k = 1; if (p.some(x => x.efek === 'diskonBeli' && st.week < x.sampai)) k *= .8; if ((id === 'cengkih' || id === 'pala') && p.some(x => x.efek === 'segel')) k *= .9; return k; };
// Mahkota Retak: nyawa lambung +30% (lihat lambungMaks) dan isi ulang meriam 20% lebih cepat
const punyaEfek = e => (st.perlengkapan || []).some(x => x.efek === e);
// Kalung Perang Purba: tiap tembakan meriam pemain punya peluang 15% menembak 2 kali
const tembakGanda = () => (st.perlengkapan || []).some(x => x.efek === 'tembakGanda');
// Harga jual naik 20% selama Gelang Pangeran dibawa dan masih berlaku
const bonusJual = () => (st.perlengkapan || []).some(x => x.efek === 'jual' && st.week < x.sampai) ? 1.2 : 1;
const jumlahMeriam = () => Math.max(0, Math.min(meriamMaks(), st.meriam ?? MERIAM_AWAL));
const hpKini = () => Math.max(0, Math.min(lambungMaks(), st.hp ?? lambungMaks()));
// Batas palka = Ruang Muatan kapal yang dimiliki (termasuk tambahan dari Jimat Ruang Muatan Besar)
function kapasitas() { const k = kapalKini(), kh = KHUSUS[k.jenis]; return Math.round(k.muatan * (kh.stat === 'muatan' ? 1 + kh.persen / 100 : 1)); }
st.muatan = st.muatan || {};
st.modal = st.modal || {};  // harga beli rata-rata per barang yang dimiliki
st.dikenal = st.dikenal || AWAL.slice();
for (const id of BARANG_HAPUS) { delete st.muatan[id]; delete st.modal[id]; }
st.dikenal = st.dikenal.filter(id => !BARANG_HAPUS.includes(id));;
// Harga acak per bandar dan per barang; berganti tiap bulan (4 minggu), stabil selama sebulan.
function acak(str) { let h = 2166136261 >>> 0; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } h ^= h >>> 15; h = Math.imul(h, 2246822519) >>> 0; h ^= h >>> 13; h = Math.imul(h, 3266489917) >>> 0; h ^= h >>> 16; return (h >>> 0) / 4294967296; }
// Ruang palka terpakai = jumlah meriam kapal + barang muatan (jimat dll.) + barang dagangan; masing-masing dihitung 1
const terpakai = () => jumlahMeriam() + muatanKini().length + Object.values(st.muatan).reduce((a, b) => a + b, 0);
