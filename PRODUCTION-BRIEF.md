# Production Brief — The Hidden Infrastructure That Keeps the Internet Alive

**Pesan inti:** Internet bukan awan; ia adalah infrastruktur fisik (kabel, gedung, simpul) yang rapuh namun dirancang untuk bertahan.
**Penonton:** umum, format vertikal (TikTok/Shorts/Reels). **Durasi:** 64 detik (narasi 60,97 detik + 1 detik awal + ekor 2 detik).
**Gaya:** dokumenter editorial yang tertahan: kertas hangat sebagai kanvas, tinta navy, satu aksen oranye untuk data yang bergerak,
teal hanya untuk jalur cadangan. Bukan neon/gelap/glass; 3D low-poly flat-shaded agar bentuk mudah dibaca.
**Aturan gerak:** setiap gerakan punya fungsi: mengungkap, membandingkan, melacak, atau menekankan. Tidak ada floating dekoratif,
tidak ada zoom acak. Kamera selalu bergerak ke arah yang sedang dijelaskan (menyusuri kabel, masuk pintu, mengitari hub).

## Rencana urutan (waktu VIDEO, detik)
| Waktu | Ide yang dijelaskan | Metafora visual | Elemen informasi | Transisi keluar |
|---|---|---|---|---|
| 0–7 | Data dari ponsel menyeberangi samudra | Ponsel -> bola bumi; satu paket data melengkung di Pasifik | Hook | Sapuan naik (oranye) |
| 7–21 | "Bukan awan, tapi kabel"; skala kabel | Awan dicoret -> garis kabel -> terbang menyusuri dasar laut | Kartu ">95%" bersumber; penampang kabel ≈ selang; penggaris "ribuan km" | Sapuan naik |
| 21–33 | Kabel berakhir di data center yang tak boleh mati | Kamera masuk lewat pintu, lorong rak, lalu baterai & kipas | Label DATA CENTER / BACKUP POWER / NONSTOP COOLING | Sapuan naik |
| 33–40 | Titik pertukaran: jaringan saling menyerahkan data | Hub di tengah, 6 jaringan, paket bolak-balik | Label EXCHANGE POINT | Sapuan naik |
| 40–50 | Rapuh tapi tahan banting | Jangkar memutus kabel, gempa, kapal perbaikan, lalu tampak atas: data lewat rute cadangan | Kartu "≈200 gangguan/tahun" bersumber; label CABLE CUT / REPAIR SHIP / BACKUP ROUTE | Sapuan naik |
| 50–61 | "Ada dunia fisik di balik layar" | Tekan kirim -> bumi dengan rute kabel menyala; awan dicoret lagi | Bookend dengan adegan 1 | Sapuan naik |
| 61–64 | "Ada di bawah laut" | Kembali ke dasar laut, kabel menyala | Kartu judul | — |

## Daftar klaim & verifikasi
| Klaim di narasi/visual | Status | Sumber / catatan |
|---|---|---|
| Hampir semua data antarbenua lewat kabel serat optik dasar laut | Didukung. Visual memakai "lebih dari 95%" (angka konservatif) | NOAA (>95%); ITU (≈99%); TeleGeography menilai ">99%" benar untuk lalu lintas antarbenua dengan catatan data satelit sulit diukur. Berlaku untuk **antarbenua**, bukan seluruh trafik internet |
| Kabel "sebesar selang taman" | Didukung untuk kabel samudra dalam | Kabel dekat pantai berlapis baja dan lebih tebal; ini tertulis di panel penampang |
| Membentang ribuan kilometer | Didukung (rute transoseanik) | Ilustratif |
| Jangkar kapal & gempa bisa memutus kabel | Didukung; **proporsinya berbeda** | ITU/ICPC: ≈200 gangguan/tahun, >80% oleh perikanan & jangkar; bencana alam (termasuk gempa) minoritas. Kartu angka menampilkan penyebab dominan agar tidak menyesatkan |
| Kapal perbaikan siaga | Disederhanakan | Kapal perbaikan ada, tetapi jumlahnya terbatas dan perbaikan bisa memakan waktu (hari–minggu, kadang lebih). Narasi tidak menyebut kecepatan |
| Rute cadangan mengalihkan data otomatis | Disederhanakan | Lalu lintas umumnya dialihkan lewat kabel lain, tetapi kapasitas cadangan terbatas dan bisa melambat |
| Data center memakai daya cadangan & pendingin tanpa henti | Praktik umum, disederhanakan | Ilustratif |
| IXP: jaringan saling menyerahkan data; latensi milidetik | Didukung | Konsep peering; angka tidak ditampilkan |

## Catatan keterbatasan (jujur)
- Bola bumi dan benua adalah ilustrasi bergaya, bukan peta akurat; rute kabel di bumi adalah representasi, bukan rute nyata.
- Waktu caption per frasa berasal dari jeda sunyi audio; waktu per kata hanya perkiraan.
- Musik latar adalah ambient sintetis buatan sendiri, bukan lagu berlisensi.

## Gerbang kualitas (sudah dicek lewat frame uji)
- [x] Setiap adegan punya satu pesan dan satu metafora; bahasa visual konsisten (palet, tipografi, transisi sapuan).
- [x] Teks terbaca di layar ponsel (≥64 px), caption di zona aman bawah, tab bab di kiri atas.
- [x] Kartu angka mencantumkan sumber; klaim sensitif diberi catatan.
- [x] Tidak ada ketergantungan GPU/WebGL; render uji berhasil tanpa flag GL.
- [ ] Render video penuh 64 detik belum dijalankan di lingkungan pembuat; yang diuji: frame dari tiap adegan dan klip MP4 pendek dengan audio.
