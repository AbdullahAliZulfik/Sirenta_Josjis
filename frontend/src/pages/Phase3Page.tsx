import { useState } from "react";               // useState: untuk menyimpan bagian mana yang sedang terbuka
import type { CSSProperties } from "react";     // tipe TypeScript untuk objek style

// Bentuk data satu bagian (A, B, dst)
type Section = {
  id: string;          // id unik, dipakai sebagai key dan penanda yang terbuka
  title: string;       // judul bagian
  group: string;       // teks di badge biru
  description: string; // teks informasi
};

// ===== TEKS HEADER: ubah di sini =====
const phaseInfo = {
  title: "Phase 3 - Microteaching & Interview",                              // judul besar
  subtitle: "Demonstrate your teaching skills, technical mastery, and personality.", // subjudul
  badgeLabel: "Phase 3 - Microteaching & Interview",                         // badge teal
  start: "Start: 2 Apr 2026, 00:00",                                         // badge hijau
  end: "End: 4 Apr 2026, 16:44",                                             // badge merah
};

// ===== TEKS BAGIAN A, B: ubah / tambah di sini =====
const sections: Section[] = [
  {
    id: "a",                                  // id bagian A
    title: "A. Microteaching Assignment",     // judul A
    group: "Group A, Lab A",                  // grup A
    description:
      "Selamat berjuang untuk seluruh calon asisten laboratorium pada tahap microteaching. Tunjukkan kemampuan terbaik kalian dalam menyampaikan materi dengan jelas dan terstruktur. Bangun komunikasi yang baik serta percaya diri saat mengajar. Jadikan ini kesempatan untuk menunjukkan potensi sebagai pengajar yang inspiratif. Semoga proses berjalan lancar dan hasil terbaik menyertai kalian. Tetap semangat!",
  },
  {
    id: "b",                                  // id bagian B
    title: "B. Personal Interview",           // judul B
    group: "Group C",                         // grup B
    description:
      "Selamat berjuang untuk seluruh calon asisten laboratorium yang akan menghadapi tahap interview. Percaya pada kemampuan diri sendiri dan tetap tenang dalam menjawab setiap pertanyaan. Tunjukkan semangat belajar, sikap percaya diri, serta potensi terbaik yang kalian miliki. Semoga proses berjalan lancar dan kalian mendapatkan hasil yang terbaik. Tetap semangat dan jangan menyerah!",
  },
];

// ===== PALET WARNA (gelap & redup). Mau lebih gelap/terang? ubah hex di sini =====
const c = {
  page: "#0b0b0c",       // latar halaman (hampir hitam)
  card: "#141416",       // latar kartu
  border: "#26262a",     // garis tipis
  title: "#e4e4e7",      // warna judul (abu terang, bukan putih silau)
  text: "#b4b4bc",       // warna paragraf
  muted: "#7d7d86",      // warna label kecil "Group"
  tealBg: "#0e2a29",  tealText: "#4fd1c5",   // badge teal
  greenBg: "#13281a", greenText: "#6ee787",  // badge hijau
  redBg: "#311415",   redText: "#ff8a8a",    // badge merah
  blueBg: "#13213b",  blueText: "#7aaeff",   // badge biru
};

// Fungsi kecil untuk membuat style badge (supaya tidak menulis berulang)
const badge = (bg: string, color: string): CSSProperties => ({
  background: bg,          // warna latar badge
  color: color,            // warna teks badge
  padding: "4px 12px",     // ruang dalam atas-bawah / kiri-kanan
  borderRadius: 6,         // sudut membulat
  fontSize: 14,            // ukuran huruf
  display: "inline-block", // badge selebar isinya saja
});

// Style kartu dipakai dua kali (header & accordion)
const card: CSSProperties = {
  background: c.card,              // latar kartu
  border: `1px solid ${c.border}`, // garis tepi tipis
  borderRadius: 16,                // sudut membulat
  overflow: "hidden",              // isi tidak keluar dari sudut bulat
};

export default function Phase3Page() {                      // komponen halaman, di-export untuk router
  const [openId, setOpenId] = useState<string | null>("a"); // awalnya bagian "a" terbuka
  const toggle = (id: string) => setOpenId(openId === id ? null : id); // klik lagi = tutup, klik lain = pindah

  return (
    // Pembungkus halaman: tinggi minimal layar penuh, latar gelap, padding 32px
    <div style={{ minHeight: "100vh", background: c.page, color: c.text, padding: 32 }}>
      {/* Pembatas lebar maksimal 1100px, diletakkan di tengah */}
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* ===== KARTU HEADER ===== */}
        <div style={{ ...card, padding: 40, marginBottom: 40 }}>  {/* style kartu + padding + jarak bawah */}
          <h1 style={{ fontSize: 30, fontWeight: 700, color: c.title, margin: 0 }}>
            {phaseInfo.title}                                      {/* judul dari data di atas */}
          </h1>
          <p style={{ margin: "8px 0 32px", color: c.text }}>
            {phaseInfo.subtitle}                                   {/* subjudul dari data */}
          </p>
          {/* Baris badge: flex, boleh turun baris, jarak 16px */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            <span style={badge(c.tealBg, c.tealText)}>{phaseInfo.badgeLabel}</span> {/* teal */}
            <span style={badge(c.greenBg, c.greenText)}>{phaseInfo.start}</span>     {/* hijau */}
            <span style={badge(c.redBg, c.redText)}>{phaseInfo.end}</span>           {/* merah */}
          </div>
        </div>

        {/* ===== KARTU ACCORDION ===== */}
        <div style={card}>
          {sections.map((s, i) => {          // ulangi untuk tiap item di array sections
            const isOpen = openId === s.id;  // true jika bagian ini sedang terbuka
            return (
              <div
                key={s.id}                   // key wajib untuk list di React
                style={{ borderTop: i > 0 ? `1px solid ${c.border}` : "none" }} // garis pemisah kecuali item pertama
              >
                {/* Tombol judul: seluruh baris bisa diklik */}
                <button
                  onClick={() => toggle(s.id)}   // klik -> buka/tutup
                  style={{
                    display: "flex",             // judul kiri, panah kanan
                    justifyContent: "space-between",
                    alignItems: "center",
                    width: "100%",
                    padding: 24,
                    background: "transparent",   // hilangkan warna bawaan tombol (sumber "terang")
                    border: "none",              // hilangkan garis bawaan tombol
                    cursor: "pointer",           // kursor tangan
                    textAlign: "left",
                  }}
                >
                  <span style={{ fontSize: 20, fontWeight: 600, color: c.title }}>{s.title}</span> {/* judul bagian */}
                  {/* Ikon panah; diputar 180 derajat saat terbuka */}
                  <svg
                    width="20" height="20" viewBox="0 0 24 24"
                    fill="none" stroke={c.muted} strokeWidth="2"
                    style={{ transition: "transform .2s", transform: isOpen ? "rotate(180deg)" : "none" }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Isi hanya muncul jika terbuka */}
                {isOpen && (
                  <div style={{ padding: "0 24px 24px" }}>
                    <p style={{ margin: "0 0 8px", color: c.muted }}>Group</p>        {/* label Group */}
                    <span style={badge(c.blueBg, c.blueText)}>{s.group}</span>         {/* badge biru */}
                    <p style={{ marginTop: 16, lineHeight: 1.9, color: c.text }}>
                      {s.description}                                                  {/* teks informasi */}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}