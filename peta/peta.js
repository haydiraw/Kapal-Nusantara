// Layar Peta: rute, kapal, titik pelabuhan, berlayar, petunjuk hover, riwayat pelayaran.
function route(a, b) {
  if (ROUTES[a + '|' + b]) return ROUTES[a + '|' + b];
  return ROUTES[b + '|' + a].slice().reverse();
}
// Kurva rute: lengan kontrol tiap segmen = 1/3 panjang segmen itu sendiri, jadi kurva tidak melenceng
// jauh dari garis rute (rute dibuat dan dicek supaya hanya lewat laut).
function smooth(R) {
  let d = `M${R[0][0]} ${R[0][1]}`;
  const arah = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  for (let i = 0; i < R.length - 1; i++) {
    const p0 = R[i - 1] || R[i], p1 = R[i], p2 = R[i + 1], p3 = R[i + 2] || p2;
    const k = (Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) || 1) / 3, t1 = arah(p0, p2), t2 = arah(p1, p3);
    d += ` C${p1[0] + t1[0] * k} ${p1[1] + t1[1] * k} ${p2[0] - t2[0] * k} ${p2[1] - t2[1] * k} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

// Lapisan rute, kapal, dan area klik bandar
const layer = mk('g', {}); svg.appendChild(layer);
const preview = mk('path', { fill: 'none', stroke: '#8b2e1a', 'stroke-opacity': '.5', 'stroke-width': '2', 'stroke-dasharray': '3 6', 'stroke-linecap': 'round' });
const ghost = mk('path', { fill: 'none', stroke: '#8b2e1a', 'stroke-opacity': '.35', 'stroke-width': '1.6', 'stroke-dasharray': '2 5' });
const done = mk('path', { fill: 'none', stroke: '#8b2e1a', 'stroke-width': '2.2', 'stroke-linecap': 'round' });
const wake = mk('polyline', { fill: 'none', stroke: '#f6efdc', 'stroke-width': '2.2', 'stroke-opacity': '.85', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
layer.append(preview, ghost, done, wake);
const ship = mk('g', {});
ship.innerHTML = `<g><ellipse cx="0" cy="3" rx="15" ry="2.6" fill="#2b1d0e" opacity=".18"/>
<path d="M-15 -1 Q0 6 15 -1 L12 -4 L-13 -4Z" fill="#7a5328" stroke="#3e2a12" stroke-width=".9" stroke-linejoin="round"/>
<path d="M-13 -4 L12 -4" stroke="#c9a96b" stroke-width=".8"/>
<line x1="-1" y1="-4" x2="-1" y2="-26" stroke="#3e2a12" stroke-width="1.1"/><line x1="7" y1="-4" x2="7" y2="-17" stroke="#3e2a12" stroke-width=".9"/>
<path d="M-1 -25 L10 -9 L-1 -7Z" fill="#efe3c2" stroke="#3e2a12" stroke-width=".8" stroke-linejoin="round"/>
<path d="M-2 -24 L-12 -8 L-2 -6Z" fill="#e6d6ac" stroke="#3e2a12" stroke-width=".8" stroke-linejoin="round"/>
<path d="M7 -16 L13 -7 L7 -6Z" fill="#efe3c2" stroke="#3e2a12" stroke-width=".7"/><path d="M-1 -26 L-7 -28 L-1 -30Z" fill="#8b2e1a"/></g>`;
layer.appendChild(ship);
const body = ship.firstElementChild;
const hits = mk('g', {}); svg.appendChild(hits);
for (const p of PORTS) {
  const g = mk('g', { class: 'hit', tabindex: '0', role: 'button', 'aria-label': 'Berlayar ke ' + p.nama, 'data-id': p.id });
  g.appendChild(mk('circle', { cx: p.x, cy: p.y, r: 22, fill: '#fff', 'fill-opacity': '0', stroke: 'none' }));
  hits.appendChild(g);
}

function fit(R) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of R) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const pad = 90; let w = Math.max(520, x1 - x0 + pad * 2), h = Math.max(y1 - y0 + pad * 2, 292);
  if (w / h < 16 / 9) w = h * 16 / 9; else h = w * 9 / 16;
  if (w > 1920) { w = 1920; h = 1080; }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return [Math.min(Math.max(cx - w / 2, 0), 1920 - w), Math.min(Math.max(cy - h / 2, 0), 1080 - h), w, h];
}
function tween(from, to, ms, done) {
  const t0 = performance.now();
  const step = now => { const k = Math.min(1, (now - t0) / ms), e = ease(k); view(from.map((v, i) => lerp(v, to[i], e))); if (k < 1) raf = requestAnimationFrame(step); else done && done(); };
  raf = requestAnimationFrame(step);
}
function placeShip(x, y, now, k = .95) {
  const bob = Math.sin(now / 260) * .9, tilt = Math.sin(now / 410) * 3;
  ship.setAttribute('transform', `translate(${x} ${y + bob})`);
  body.setAttribute('transform', `scale(${face * k} ${k}) rotate(${tilt})`);
}
function idle(now) { if (!sailing) { const p = byId[st.port]; placeShip(p.x, p.y - 12, now, 1.45); requestAnimationFrame(idle); } }

function render() {
  perbaruiKunci();
  const here = byId[st.port];
  $('waktu').textContent = tanggal(st.week);
  $('waktu').classList.toggle('off', sailing);
  if (!sailing) $('status').innerHTML = inPort ? `Bandar <b>${here.nama}</b>` : `Berlabuh di <b>${here.nama}</b>`;
  $('kePort').disabled = sailing;
  $('log').innerHTML = st.log.slice().reverse().map(l => `<li><b>${l.dari} ke ${l.ke}</b> · ${l.minggu || 1} minggu · tiba ${l.tgl}</li>`).join('');
  $('log').start = st.log.length; $('kosong').style.display = st.log.length ? 'none' : '';
}

const lamaLayar = (a, b) => 1 + Math.abs(ZONA[a] - ZONA[b]);
function sail(to) {
  if (inPort || sailing || to === st.port || !byId[to]) return;
  if (terkunci(to)) { $('status').innerHTML = `Pelabuhan <b>${byId[to].nama}</b> masih terkunci`; return; }
  st.ceritaTujuan = to;
  sailing = true; hideTip(); preview.setAttribute('d', '');
  const A = byId[st.port], B = byId[to], R = route(st.port, to), d = smooth(R);
  for (const el of [ghost, done]) el.setAttribute('d', d);
  const L = ghost.getTotalLength(); done.setAttribute('stroke-dasharray', `${L} ${L}`); done.setAttribute('stroke-dashoffset', L);
  render();
  $('status').innerHTML = `Berangkat dari <b>${A.nama}</b> menuju <b>${B.nama}</b>`;
  const target = fit(R), dur = Math.min(9000, Math.max(4000, L * 7)) / speed;
  let trail = [];
  tween(cam, target, 1100, () => {
    let t0 = performance.now() + 250;
    // Hadangan bajak laut: terjadi sekali di tengah perjalanan (peluang PELUANG_BAJAK)
    let bajak = Math.random() < peluangCerita(to), jeda = null;
    const kBajak = .35 + Math.random() * .3;
    const step = now => {
      if (jeda) { placeShip(jeda.x, jeda.y, now, 1.45); raf = requestAnimationFrame(step); return; }
      const k = Math.min(1, Math.max(0, (now - t0) / dur)), len = ease(k) * L;
      const p = ghost.getPointAtLength(len), q = ghost.getPointAtLength(Math.min(L, len + 2));
      if (Math.abs(q.x - p.x) > .05) face = q.x < p.x ? -1 : 1;
      placeShip(p.x, p.y, now, 1.45);
      if (bajak && k >= kBajak) { bajak = false; jeda = { x: p.x, y: p.y, t: now }; trail = []; wake.setAttribute('points', ''); raf = requestAnimationFrame(step); hadangBajak(() => { t0 += performance.now() - jeda.t; jeda = null; }); return; }
      done.setAttribute('stroke-dashoffset', L - len);
      if (k > 0 && k < 1) { trail.push([p.x, p.y + 2]); if (trail.length > 10) trail.shift(); } else if (trail.length) trail.shift();
      wake.setAttribute('points', trail.map(a => a.join(',')).join(' '));
      $('prog').style.width = k * 100 + '%';
      if (k > 0 && k < 1) $('status').innerHTML = `Berlayar ke <b>${B.nama}</b> · ${Math.round(k * 100)}%`;
      if (k < 1 || trail.length) { raf = requestAnimationFrame(step); return; }
      const lama = lamaLayar(A.id, B.id); for (let i = 0; i < lama; i++) { st.week += 1; if ((st.week - 1) % 4 === 0) st.bank += Math.floor(st.bank * bungaBank()); } st.log.push({ dari: A.nama, ke: B.nama, tgl: tanggal(st.week), minggu: lama }); st.port = to; save();
      $('status').innerHTML = `Tiba di <b>${B.nama}</b>`;
      setTimeout(() => {
        sailing = false; ghost.setAttribute('d', ''); done.setAttribute('d', ''); $('prog').style.width = '0';
        trail = []; wake.setAttribute('points', '');
        render(); requestAnimationFrame(idle);
        enterPort();
      }, 700);
    };
    raf = requestAnimationFrame(step);
  });
}

// Petunjuk saat hover
const tip = $('tip'), stage = $('stage');
function showTip(id) {
  if (sailing) return; const p = byId[id];
  if (id === st.port || terkunci(id)) { tip.textContent = p.nama + (terkunci(id) ? ' (terkunci)' : ''); preview.setAttribute('d', ''); }
  else { tip.textContent = p.nama; preview.setAttribute('d', smooth(route(st.port, id))); }
  const r = svg.getBoundingClientRect(), s = r.width / cam[2];
  tip.style.left = (p.x - cam[0]) * s + 'px'; tip.style.top = (p.y - cam[1]) * s + 'px'; tip.style.display = 'block';
}
function hideTip() { tip.style.display = 'none'; preview.setAttribute('d', ''); }
hits.addEventListener('pointerover', e => { const g = e.target.closest('.hit'); if (g) showTip(g.dataset.id); });
hits.addEventListener('pointerout', e => { if (e.target.closest('.hit')) hideTip(); });
hits.addEventListener('click', e => { const g = e.target.closest('.hit'); if (g) sail(g.dataset.id); });
hits.addEventListener('focusin', e => { const g = e.target.closest('.hit'); if (g) showTip(g.dataset.id); });
hits.addEventListener('focusout', hideTip);
hits.addEventListener('keydown', e => { const g = e.target.closest('.hit'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sail(g.dataset.id); } });
$('s1').addEventListener('click', () => { speed = speed === 1 ? 2 : 1; $('s1').textContent = 'Kecepatan ' + speed + '×'; });

const pop = $('pop');
$('hist').addEventListener('click', () => { render(); pop.classList.add('open'); $('tutup').focus(); });
$('tutup').addEventListener('click', () => { pop.classList.remove('open'); $('hist').focus(); });
pop.addEventListener('click', e => { if (e.target === pop) pop.classList.remove('open'); });
addEventListener('keydown', e => { if (e.key === 'Escape' && pop.classList.contains('open')) { pop.classList.remove('open'); $('hist').focus(); } });
$('kePort').addEventListener('click', () => { if (!sailing && !inPort) { hideTip(); enterPort(); } });
