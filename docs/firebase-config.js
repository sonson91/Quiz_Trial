// GANTI dengan config dari Firebase Console > Project settings > Your apps (Web)
document.getElementById("create").onclick = async (e) => {
  const btn = e.target;
  btn.disabled = true; btn.textContent = "Membuat game…";
  try {
    pin = String(Math.floor(100000 + Math.random()*900000));
    await set(ref(db, `rooms/${pin}`), { state: "lobby", qIndex: -1, created: Date.now() });
    onValue(ref(db, `rooms/${pin}`), s => { room = s.val() || {}; render(); },
      err => alert("Gagal membaca data: " + err.message));
  } catch (err) {
    alert("Gagal membuat game: " + err.message);
    btn.disabled = false; btn.textContent = "Buat Game Baru";
  }
};
