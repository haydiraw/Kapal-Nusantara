// Tekstur kertas peta dan pelabuhan (dihitung sekali, lalu dipakai sebagai gambar).
// Tekstur kertas peta dan pelabuhan. Dulu memakai filter SVG (feTurbulence) yang dihitung ulang browser
// di setiap frame animasi sehingga game patah-patah. Sekarang dihitung sekali dengan algoritma yang sama
// menjadi gambar biasa (960x540, diperbesar ke 1920x1080), sedikit demi sedikit saat browser sedang longgar.
const TEKSTUR = {"peta":[0.012,4,7,[0.45,0.33,0.18],0.22],"malaka":[0.015,3,3,[0.4,0.28,0.12],0.14],"pasai":[0.015,3,83,[0.4,0.28,0.12],0.14],"barus":[0.015,3,63,[0.4,0.28,0.12],0.14],"palembang":[0.015,3,24,[0.4,0.28,0.12],0.14],"banten":[0.015,3,45,[0.4,0.28,0.12],0.14],"gresik":[0.015,3,86,[0.4,0.28,0.12],0.14],"banjarmasin":[0.015,3,80,[0.4,0.28,0.12],0.14],"brunei":[0.015,3,85,[0.4,0.28,0.12],0.14],"makassar":[0.015,3,35,[0.4,0.28,0.12],0.14],"ternate":[0.015,3,83,[0.4,0.28,0.12],0.14],"banda":[0.015,3,77,[0.4,0.28,0.12],0.14],"timor":[0.015,3,75,[0.4,0.28,0.12],0.14]};
// Algoritma feTurbulence (fractalNoise) dari spesifikasi SVG, hanya kanal alfa yang dipakai.
function siapkanNoise(seed) {
  const M = 2147483647, A = 16807, Q = 127773, R = 2836;
  let s = seed <= 0 ? -(seed % (M - 1)) + 1 : seed;
  if (s > M - 1) s = M - 1;
  const acakN = () => { s = A * (s % Q) - R * Math.floor(s / Q); if (s <= 0) s += M; return s; };
  const lat = new Int32Array(514), gx = new Float64Array(514), gy = new Float64Array(514);
  for (let k = 0; k < 4; k++) for (let i = 0; i < 256; i++) {
    lat[i] = i;
    const x = ((acakN() % 512) - 256) / 256, y = ((acakN() % 512) - 256) / 256, n = Math.sqrt(x * x + y * y) || 1;
    if (k === 3) { gx[i] = x / n; gy[i] = y / n; }
  }
  for (let i = 255; i > 0; i--) { const k = lat[i], j = acakN() % 256; lat[i] = lat[j]; lat[j] = k; }
  for (let i = 0; i < 258; i++) { lat[256 + i] = lat[i]; gx[256 + i] = gx[i]; gy[256 + i] = gy[i]; }
  return { lat, gx, gy };
}
function noise2(z, x, y) {
  const tx = x + 4096, ty = y + 4096, ix = Math.floor(tx), iy = Math.floor(ty);
  const bx0 = ix & 255, bx1 = (bx0 + 1) & 255, by0 = iy & 255, by1 = (by0 + 1) & 255;
  const rx0 = tx - ix, rx1 = rx0 - 1, ry0 = ty - iy, ry1 = ry0 - 1;
  const L = z.lat, gx = z.gx, gy = z.gy, i = L[bx0], j = L[bx1];
  const b00 = L[i + by0], b10 = L[j + by0], b01 = L[i + by1], b11 = L[j + by1];
  const sx = rx0 * rx0 * (3 - 2 * rx0), sy = ry0 * ry0 * (3 - 2 * ry0);
  let u = rx0 * gx[b00] + ry0 * gy[b00], v = rx1 * gx[b10] + ry0 * gy[b10];
  const a = u + sx * (v - u);
  u = rx0 * gx[b01] + ry1 * gy[b01]; v = rx1 * gx[b11] + ry1 * gy[b11];
  const b = u + sx * (v - u);
  return a + sy * (b - a);
}
// Nilai alfa (0..1) di titik (x, y) dalam koordinat peta 1920x1080
function alfaKertas(z, f, oktaf, x, y) {
  let fx = x * f, fy = y * f, sum = 0, rasio = 1;
  for (let o = 0; o < oktaf; o++) { sum += noise2(z, fx, fy) / rasio; fx *= 2; fy *= 2; rasio *= 2; }
  return Math.min(1, Math.max(0, (sum + 1) / 2));
}
const TEKS_W = 960, TEKS_H = 540, TEKS_SKALA = 1920 / TEKS_W, teksJob = {}, teksAntre = [];
let teksJalan = false;
function teksBuat(k) {
  if (teksJob[k]) return teksJob[k];
  const [f, o, seed, rgb, a] = TEKSTUR[k], z = siapkanNoise(seed);
  const srgb = v => Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055));
  const [r, g, b] = rgb.map(srgb);
  let cv = document.createElement('canvas'); cv.width = TEKS_W; cv.height = TEKS_H;
  let cx = cv.getContext('2d'), img = cx.createImageData(TEKS_W, TEKS_H), d = img.data;
  const job = teksJob[k] = { baris: 0, selesai: false, url: null, tunggu: [] };
  job.jalan = batas => {
    if (job.selesai) return;
    while (job.baris < TEKS_H && !(batas && performance.now() > batas)) {
      const y = (job.baris + .5) * TEKS_SKALA;
      for (let x = 0, p = job.baris * TEKS_W * 4; x < TEKS_W; x++, p += 4) {
        d[p] = r; d[p + 1] = g; d[p + 2] = b;
        d[p + 3] = Math.round(255 * a * alfaKertas(z, f, o, (x + .5) * TEKS_SKALA, y));
      }
      job.baris++;
    }
    if (job.baris < TEKS_H) return;
    job.selesai = true; cx.putImageData(img, 0, 0);
    const pakai = url => { job.url = url; for (const el of job.tunggu) el.setAttribute('href', url); job.tunggu = []; cv = cx = img = d = null; };
    if (cv.toBlob) cv.toBlob(bl => pakai(bl ? URL.createObjectURL(bl) : cv.toDataURL('image/png')), 'image/png'); else pakai(cv.toDataURL('image/png'));
  };
  teksAntre.push(k);
  return job;
}
function teksJadwal() {
  if (teksJalan || !teksAntre.length) return;
  teksJalan = true;
  const tunda = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 300 }) : f => setTimeout(() => f({ timeRemaining: () => 8 }), 16);
  const giliran = dl => {
    const batas = performance.now() + Math.max(4, Math.min(12, dl.timeRemaining()));
    while (teksAntre.length && performance.now() < batas) {
      const job = teksJob[teksAntre[0]]; job.jalan(batas);
      if (job.selesai) teksAntre.shift();
    }
    if (teksAntre.length) tunda(giliran); else teksJalan = false;
  };
  tunda(giliran);
}
function pasangTekstur(root) {
  for (const el of root.querySelectorAll('image.tekstur')) {
    const k = el.getAttribute('data-tekstur'); if (!TEKSTUR[k]) continue;
    const job = teksBuat(k);
    if (job.url) { el.setAttribute('href', job.url); continue; }
    job.tunggu.push(el);
    const i = teksAntre.indexOf(k); if (i > 0) { teksAntre.splice(i, 1); teksAntre.unshift(k); }
  }
  teksJadwal();
}
