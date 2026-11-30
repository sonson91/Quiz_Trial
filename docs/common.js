// Modul bersama: koneksi Firebase, jenis challenge, default, dan perhitungan skor
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { firebaseConfig } from "./firebase-config.js";
export { ref, get, set, update, onValue, off } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

export const db = getDatabase(initializeApp(firebaseConfig));

// Sinkron jam dengan server supaya semua HP mulai bersamaan
let offset = 0;
onValue(ref(db, ".info/serverTimeOffset"), s => offset = s.val() || 0);
export const now = () => Date.now() + offset;

export const TYPES = {
  tap:      { icon: "👆", name: "Tap Cepat",  desc: "Tap tombol sebanyak-banyaknya!",        unit: "tap" },
  shake:    { icon: "📳", name: "Goyang HP",  desc: "Goyangkan HP sekencang-kencangnya!",    unit: "goyangan" },
  shout:    { icon: "🗣️", name: "Teriak!",    desc: "Teriak sekeras dan selama mungkin!",    unit: "poin suara" },
  quiz:     { icon: "❓", name: "Kuis",       desc: "Jawab benar secepat mungkin!",          unit: "" },
  reaction: { icon: "⚡", name: "Refleks",    desc: "Tunggu layar HIJAU, lalu tap secepatnya!", unit: "ms" }
};

export const DEFAULTS = [
  { type: "tap",      title: "Tap Secepat Kilat!", duration: 10 },
  { type: "quiz",     title: "Kuis DPACK #1", duration: 15,
    question: "Menu apa yang digunakan untuk membuat pesanan di DPACK MD?",
    options: ["Sales Order", "Cancel Order", "Refund", "Report"], answer: 0 },
  { type: "shake",    title: "Goyang Motor!", duration: 10 },
  { type: "shout",    title: "Teriak YAMAHA!", duration: 8 },
  { type: "reaction", title: "Refleks Pembalap", duration: 0 },
  { type: "quiz",     title: "Kuis DPACK #2", duration: 15,
    question: "Status apa yang muncul setelah pesanan dikirim?",
    options: ["Draft", "Shipped", "Cancelled", "Pending"], answer: 1 }
];

// Ranking per challenge. Peringkat 1 = 1000 poin, terakhir yang valid = 500 poin, gagal/salah = 0
export function scoreChallenge(ch, res = {}) {
  const arr = Object.entries(res).map(([pid, r]) => ({ pid, ...r }));
  let valid;
  if (ch.type === "quiz") valid = arr.filter(r => r.choice === Number(ch.answer)).map(r => ({ ...r, v: r.t })).sort((a, b) => a.v - b.v);
  else if (ch.type === "reaction") valid = arr.filter(r => r.v > 0).sort((a, b) => a.v - b.v);
  else valid = arr.filter(r => r.v > 0).sort((a, b) => b.v - a.v);
  const n = valid.length;
  valid.forEach((r, i) => r.pts = Math.round(1000 - (n > 1 ? i * 500 / (n - 1) : 0)));
  return valid;
}

export function fmt(ch, v) {
  if (ch.type === "quiz") return (v / 1000).toFixed(2) + " dtk";
  if (ch.type === "reaction") return Math.round(v) + " ms";
  return Math.round(v) + " " + TYPES[ch.type].unit;
}

export const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function confetti(n = 50) {
  for (let i = 0; i < n; i++) {
    const c = document.createElement("span"); c.className = "confetti";
    c.textContent = ["🎉", "✨", "🎊", "⭐", "🏆"][i % 5];
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDuration = (2 + Math.random() * 3) + "s";
    c.style.animationDelay = Math.random() * 1.5 + "s";
    document.body.appendChild(c); setTimeout(() => c.remove(), 7000);
  }
}
