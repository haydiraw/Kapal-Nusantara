// Menyalakan game (dimuat paling akhir).
view(FULL); render(); requestAnimationFrame(idle);
pasangTekstur(svg); teksBuat(st.port); for (const k in TEKSTUR) teksBuat(k); teksJadwal();
openAwal();
