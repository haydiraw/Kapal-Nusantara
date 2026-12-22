// Bank: setor dan tarik uang.
// ---------- Bank ----------
const bnk = $('bnk');
const angkaDari = el => parseInt(el.value.replace(/\D/g, ''), 10) || 0;
function renderBank() {
  const f = n => n.toLocaleString('id-ID');
  $('bnkUang').textContent = f(st.uang); $('bnkSaldo').textContent = f(st.bank);
  $('bnkBunga').textContent = (bungaBank() * 100).toLocaleString('id-ID', { minimumFractionDigits: 2 }) + '% per bulan';
  const pu = document.getElementById('pn-uang'); if (pu) pu.textContent = f(st.uang);
  const pb = document.getElementById('pn-bank'); if (pb) pb.textContent = f(st.bank);
  $('bnkSetor').disabled = !angkaDari($('bnkSetorJml'));
  $('bnkTarik').disabled = !angkaDari($('bnkTarikJml'));
}
$('bnkPotret').innerHTML = svgPotret('Penjaga Bank');
function openBank() {
  const p = byId[st.port];
  let h = 0; for (const c of st.port) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  $('bnkNama').textContent = 'Bank ' + p.nama;
  $('bnkUcap').textContent = UCAP_BANK[h % UCAP_BANK.length];
  $('bnkSetorJml').value = ''; $('bnkTarikJml').value = ''; $('bnkPesan').textContent = '';
  renderBank(); tip.style.display = 'none'; bnk.classList.add('open'); $('bnkSetorJml').focus();
}
function closeBank() { bnk.classList.remove('open'); }
function batasi(el, maks) { const v = angkaDari(el); el.value = v ? Math.min(v, maks) : ''; if (v > maks) $('bnkPesan').textContent = 'Jumlah disesuaikan dengan uang yang tersedia.'; renderBank(); }
$('bnkSetorJml').addEventListener('input', e => batasi(e.target, st.uang));
$('bnkTarikJml').addEventListener('input', e => batasi(e.target, st.bank));
$('bnkSetorMaks').addEventListener('click', () => { $('bnkSetorJml').value = st.uang || ''; renderBank(); });
$('bnkTarikMaks').addEventListener('click', () => { $('bnkTarikJml').value = st.bank || ''; renderBank(); });
$('bnkSetor').addEventListener('click', () => {
  const n = Math.min(angkaDari($('bnkSetorJml')), st.uang); if (!n) return;
  st.uang -= n; st.bank += n; save(); $('bnkSetorJml').value = '';
  $('bnkPesan').textContent = `Menyetor ${n.toLocaleString('id-ID')} koin ke bank.`; renderBank();
});
$('bnkTarik').addEventListener('click', () => {
  const n = Math.min(angkaDari($('bnkTarikJml')), st.bank); if (!n) return;
  st.bank -= n; st.uang += n; save(); $('bnkTarikJml').value = '';
  $('bnkPesan').textContent = `Menarik ${n.toLocaleString('id-ID')} koin dari bank.`; renderBank();
});
$('bnkPergi').addEventListener('click', closeBank);
addEventListener('keydown', e => { if (e.key === 'Escape' && bnk.classList.contains('open')) closeBank(); });
portEl.addEventListener('click', e => {
  const b = e.target.closest('.bangunan');
  if (b && inPort && b.dataset.nama === 'Bank') openBank();
});
