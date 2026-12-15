# Plan Desain: Web Portfolio Muhammad Abid Yasir

Status: draft v2 (15 Des 2026). Konten dari dokumen "Rancangan landing page Muhammad Abid Yasir" (rangkuman LinkedIn). Desain lama di dokumen itu ("Sunrise Studio") **ditolak**, jadi visual di sini dimulai ulang.

## Desain lama yang ditolak ("Sunrise Studio")

Supaya tidak terulang, ini ciri-cirinya:
- latar putih hangat `#FFFBF5` dengan blob gradien biru, violet, dan langit yang melayang
- biru elektrik `#2F5BFF` + sorotan spidol kuning `#FFC53D` + mint
- Bricolage Grotesque + Plus Jakarta Sans (keduanya font milik referensi)
- potret dalam bingkai lengkung, kartu bento miring 3D, bayangan lembut, grain, kartu notifikasi mengambang
- banyak efek sekaligus di hero (parallax 4 lapis, mouse follow, magnet, kursor kustom)

**Alasan kamu tidak suka:** warna terlalu ramai, dan terasa generik (mirip landing page startup pada umumnya).

## 0. Temuan dari referensi

Dicek langsung di browser (bukan dari ingatan):

| situs | dibangun dengan | smooth scroll | kesan |
| --- | --- | --- | --- |
| mason-wong.com | Framer | Lenis | gelap, monogram raksasa, label kecil all-caps, sangat hemat konten |
| crazycreative.design | Framer | Lenis | warna berani, heading Bricolage Grotesque 104px, ilustrasi, bukti (award, testimoni) tinggi di halaman |
| easypayfinance.com | Framer | Lenis | terang, Plus Jakarta Sans, kartu bulat, chip angka mengambang di atas foto |

Kesimpulan:
- Rasa "nyaman di-scroll" yang kamu suka datang dari **Lenis** (scroll halus dengan inersia) ditambah reveal per-section yang pelan. Bukan dari efek berat.
- Ketiganya menahan diri: satu ide besar per layar, banyak ruang kosong, CTA yang sama diulang.
- Kita ambil **prinsip**, bukan tampilan. Tidak ada monogram, warna, ilustrasi, atau copy mereka yang dipakai.

## 1. Posisi (inti cerita)

Posisi: **Builder-PM**. Project Manager yang ikut membangun produknya. Project Lead di Wesclic Indonesia sejak Agt 2023, mahasiswa TI UMY (2023–2027), asal Banjarnegara. Niche: produk digital untuk UMKM dan institusi umat.

Bukti terkuat:
- 15+ project IT (LinkedIn baru mencatat 5, sisanya kita lengkapi)
- otomasi Notion × WhatsApp untuk alur PM, developer, QA
- Juara Favorit 1 PKM-KC, PIMTANAS ke-6 2026 (riset blockchain + AI untuk pembiayaan syariah UMKM), ketua tim, didanai PKM-KC 2026
- Ketua IPM 2022/2023, rekomendasi dari Vina Veraliana

Hook dari dokumen lama tetap kandidat kuat (yang ditolak desainnya, bukan kalimatnya):
> **Ide jadi produk. Tim jadi sistem.**
> 15+ proyek digital. 1 riset fintech syariah. Juara Favorit 1 PIMTANAS 2026.

Ide pengikat yang orisinal dan cocok untuk developer: **"Changelog"**. Seluruh karir ditampilkan seperti riwayat rilis sebuah produk: tiap project adalah satu rilis (`v1.0`, `v2.3` ...), dengan tanggal, stack, dan dampak. Ini jadi bahasa visual seluruh situs (label versi, hash pendek, status `shipped` / `in progress`).

Kontak: email `hello@abidyasir.com` (domain `abidyasir.com`). WhatsApp: [isi].

## 2. Peta situs

```
/            Home (one-page scroll, cerita utama)
/work        Semua project (filter: Web, Mobile, Backend, AI, Client)
/work/[slug] Case study per project
/about       Cerita, timeline, cara kerja
/contact     (atau section di akhir Home + tombol tetap)
```

Bahasa: ID dan EN (toggle di nav). Default EN kalau target klien luar negeri, ID kalau lokal. **Perlu diputuskan.**

## 3. Home: alur scroll (hook ke CTA)

Tiap section punya satu tugas dan **satu** efek. Pembaca harus bisa berhenti di mana saja dan tetap paham siapa kamu.

| # | section | tugas | efek scroll |
| --- | --- | --- | --- |
| 1 | **Hero** | 3 detik pertama: siapa, apa, buktinya | layar hitam; headline "Ide jadi produk. / Tim jadi sistem." naik per baris dari balik mask (0.7 s, stagger 90 ms); baris bukti muncul 0.4 s kemudian. Saat mulai scroll, headline membesar pelan (scale 1 ke 1.08) dan meredup, seperti kamera mundur |
| 2 | **Pernyataan** | cerita singkat dalam 2 sampai 3 kalimat | teks besar yang **menyala kata demi kata** mengikuti scroll (kata yang belum dibaca abu 25%, yang sudah dibaca putih). Ini efek utama "nyaman di-scroll": pembaca merasa membaca bersama halaman |
| 3 | **Case utama: Tim jadi sistem** | bukti paling khas (otomasi Notion × WhatsApp) | section di-*pin*; 5 langkah alur (task dibuat, developer diberi tahu, tenggat dipantau, Need Review, QA diberi tahu) menyala berurutan pada satu garis tipis |
| 4 | **Karya terpilih** (4 project) | bukti utama | **sticky stack**: tiap kartu project full-width menempel, kartu berikutnya naik menutupi, kartu sebelumnya mengecil 0.94 dan menggelap. Gambar terbuka lewat clip-path dari tengah |
| 5 | **Riset: Juara Favorit 1** | kredibilitas | foto/visual hitam-putih full-bleed, judul besar di atasnya; 3 lapisan (blockchain, AI, akad) muncul satu per satu |
| 6 | **Changelog** (semua 15+ project) | kedalaman, 15+ terasa nyata | daftar baris rapat ala riwayat rilis: `2026 · SIMDIY · Next.js · SHIPPED`; garis kiri tergambar mengikuti scroll; hover baris memunculkan thumbnail kecil di dekat kursor (desktop) |
| 7 | **Angka** | ringkas skala | 4 angka raksasa (15+ project, 3+ tahun, 1 juara nasional, N tim) hitung naik sekali |
| 8 | **Kata rekan** | kepercayaan pihak ketiga | satu kutipan besar, juga menyala kata demi kata |
| 9 | **CTA penutup + footer** | satu aksi | "Punya ide yang ingin jadi produk?" raksasa; tombol WhatsApp, email, LinkedIn, unduh CV; jam lokal WIB live, status "Terbuka untuk bekerja" |

Tidak ada: blob gradien, kartu mengambang, mouse parallax, kursor kustom, tilt 3D.

## 4. Case study (template per project)

Struktur tetap supaya 15 project mudah ditulis:

1. Cover full-bleed hitam: nama project raksasa + satu kalimat hasil
2. Meta bar mono: peran, tahun, durasi, tim, stack, status (`SHIPPED` / `BETA` / `INTERNAL`)
3. Masalah (2 sampai 3 kalimat)
4. Peran saya sebagai PM: cara tim diatur, sprint, keputusan penting
5. Yang dibangun (screenshot besar, parallax ringan 8 sampai 12%)
6. Hasil dalam angka (pendaftar, donasi, kunjungan, waktu dihemat)
7. Next project (judul project berikutnya raksasa di bawah, scroll terus langsung pindah)

## 5. Sistem visual

**Update 15 Des 2026 (v0.6): pindah ke tema terang.** Konsep dan tipografi tetap, warna dibalik:

| token | nilai | pakai |
| --- | --- | --- |
| `bg` | `#F1EFEA` | latar (batu terang) |
| `surface` | `#FFFFFF` | kartu |
| `sunk` | `#E8E5DF` | area visual kartu |
| `line` | `#DCD8D0` | garis |
| `text` | `#121314` | teks utama (16.2:1) |
| `muted` | `#5F5C56` | teks sekunder (5.8:1) |
| `dim` | `#C6C2BA` | kata yang belum menyala |
| `accent` | `#F04A12` | satu aksen untuk teks besar dan bentuk (3.2:1, hanya ukuran besar) |
| `accent-ink` | `#C83A0A` | aksen untuk teks kecil (4.5:1) |

Hero: tiga lapisan dengan parallax. Nama "ABID YASIR" oranye raksasa di belakang, foto tanpa latar (`assets/abid-cutout.png`) di tengah, headline di depan dengan halo warna latar. Saat scroll, lapisan belakang paling lambat dan depan paling cepat; di desktop ketiganya juga bergeser mengikuti kursor.

### Versi awal: "Gelap sinematik" (diganti)

Prinsip: **satu warna aksen, sisanya hitam-putih**. Kepribadian datang dari tipografi, foto, dan ritme, bukan dari warna. Ini menjawab dua keluhan desain lama: warna ramai dan generik.

| token | nilai | pakai |
| --- | --- | --- |
| `bg` | `#0E0F11` | latar utama (hampir hitam, bukan hitam murni) |
| `surface` | `#17181B` | kartu, panel |
| `line` | `#2A2C30` | garis tipis 1 px |
| `text` | `#EDEBE6` | teks utama (putih hangat, kontras sekitar 16:1) |
| `muted` | `#8E8B85` | teks sekunder (kontras sekitar 5.6:1) |
| `dim` | `#3A3B3F` | kata yang belum "menyala" pada efek baca |
| `accent` | `#FF5B22` | **satu-satunya warna**: titik status, link aktif, garis progres, satu kata kunci per layar (kontras sekitar 6.2:1) |

Aturan warna: aksen maksimal 5% layar. Foto project dan potret tampil **hitam-putih**, berubah ke warna asli saat hover atau saat kartu aktif.

Tipografi (berbeda dari font referensi dan desain lama):
- Display: **Archivo** (lebar Expanded, weight 800), uppercase untuk nama dan judul section, `clamp(3rem, 11vw, 11rem)`, tracking -0.02em
- Body: **Geist**, 18 px, line-height 1.6
- Label: **Geist Mono**, 12 px, uppercase, tracking 0.08em, untuk `v2026 · PROJECT LEAD · YOGYAKARTA`

Tekstur: grain film halus 4% di seluruh halaman, vignette lembut di hero. Tanpa bayangan, tanpa sudut bulat besar (radius 4 px maksimal).

Grid: 12 kolom, max 1440 px, gutter 24 px; mobile 4 kolom, padding 20 px. Spasi section 200 px desktop, 120 px mobile. Ruang kosong adalah bagian desain.

Sentuhan personal (anti-generik):
- label koordinat `BANJARNEGARA → YOGYAKARTA` dan jam WIB live di nav
- bahasa "changelog": tiap project punya nomor rilis dan status
- kata "sistem" di hero satu-satunya yang berwarna aksen

## 6. Sistem gerak (motion)

Aturan supaya "nyaman", bukan "pusing":
- Smooth scroll **Lenis**, `lerp 0.1`, dimatikan di touch device (scroll native lebih enak di HP).
- Satu kurva untuk semua: `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out lembut). Durasi 0.5 sampai 0.9 s.
- Elemen masuk: geser 24 px + fade, atau mask reveal untuk judul. Tidak ada rotasi, tidak ada bounce.
- Efek khas situs ini: teks yang menyala kata demi kata mengikuti scroll (section Pernyataan dan Kata rekan).
- Maksimal satu efek "wow" per layar (sticky stack, timeline, pin). Sisanya diam.
- Hormati `prefers-reduced-motion`: semua efek jadi fade biasa.
- Target performa: LCP di bawah 2.0 s, animasi hanya `transform` dan `opacity`.

## 7. Pilihan teknologi

| opsi | cocok jika | catatan |
| --- | --- | --- |
| **Next.js + GSAP ScrollTrigger + Lenis** (rekomendasi) | kamu developer dan ingin portfolio-nya sendiri jadi bukti skill | kontrol penuh, bisa pakai MDX untuk case study, deploy Vercel gratis, kode bisa ditaruh di GitHub sebagai showcase |
| Framer | ingin cepat, edit konten tanpa kode | sama dengan ketiga referensi; efek mudah, tapi kurang menunjukkan skill coding |
| Astro + GSAP + Lenis | ingin paling ringan dan cepat | bagus untuk SEO, sedikit JS |

## 8. Inventaris project (diisi bersama)

Dari LinkedIn (sudah terdokumentasi):

| # | project | jenis | yang dikerjakan | stack | boleh publik? |
| --- | --- | --- | --- | --- | --- |
| 1 | Otomasi Notion × WhatsApp | sistem internal tim | notifikasi otomatis PM, developer, QA | Notion, WhatsApp | ? |
| 2 | Presma Konveksi | website MVP | platform hard-selling untuk iklan | ? | ? |
| 3 | Lazismu Muallimaat | website | donasi dan transparansi zakat | ? | ? |
| 4 | Sekolah Ideologi Muhammadiyah (simdiy.id) | website | pendaftaran dan pemasaran | Next.js | ? |
| 5 | Alfarizi Farm | website | kanal digital ke pelanggan | ? | masih aktif? |
| 6 | Arabica Ratamba | website (2022) | produk lokal ke pasar internasional | ? | masih aktif? |
| 7 | Riset PKM-KC: pembiayaan syariah UMKM | riset + prototipe | blockchain, AI, akad Musyarakah–Mudharabah | ? | ? |

Kandidat dari kerja kita sebelumnya, **konfirmasi apakah ini project kamu dan boleh tampil**:

| # | project | jenis |
| --- | --- | --- |
| 8 | OralEdu | backend + admin, PostgreSQL |
| 9 | Talaqi | aplikasi Quran (belum rilis) |
| 10 | JogjaKita | aplikasi |
| 11 | Salez AI (Wesclic) | modul CRM AI |
| 12 | MAY Laundry | ? |
| 13 sampai 15+ | ... | |

Untuk tiap project dibutuhkan: 1 kalimat hasil, 3 sampai 5 screenshot, 1 angka dampak, izin klien bila perlu.

## 9. Fase kerja

1. **Konten** (sekarang): isi inventaris, pilih 3 sampai 4 project unggulan, tulis posisi dan hook.
2. **Wireframe**: Home + 1 case study, hitam-putih, tanpa efek.
3. **Visual**: terapkan arah A atau B, 1 halaman jadi.
4. **Motion**: tambah Lenis + efek per section, uji di HP.
5. **Isi semua case study**, SEO, OG image, domain.
6. **Launch**.
