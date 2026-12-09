# The Hidden Infrastructure That Keeps the Internet Alive — versi tanpa GPU
Animasi penjelas 3D, **1080×1920 (9:16), 30 fps, 64 detik / 1.920 frame**.
Narasi: `public/voiceover.wav` (60,97 detik, mulai di detik ke-1).

**Tanpa three.js, tanpa WebGL, tanpa GPU.** Semua 3D (kamera perspektif, pencahayaan, pengurutan kedalaman)
dihitung di CPU oleh mesin kecil `src/engine3d.ts` dan digambar sebagai SVG. Satu-satunya dependensi: Remotion + React.

## Cara render
Butuh Node.js 18+ (Remotion mengunduh Chrome headless otomatis saat pertama jalan).
```bash
npm install
npm run studio     # pratinjau + atur timing
npm run render     # hasil: out/hidden-infrastructure.mp4
npm run still      # satu frame uji: out/preview.png
```
- Kecepatan: ±0,4 detik/frame per core (uji di 1 core CPU). Video penuh ≈ 13 menit di 1 core; makin banyak core makin cepat (`--concurrency=N`).
- Uji sebagian: `npx remotion render src/index.ts HiddenInfrastructure out/t.mp4 --frames=0-300`.

## Struktur
| File | Isi |
|---|---|
| `PRODUCTION-BRIEF.md` | Brief editorial: tujuan tiap adegan, aturan visual, **daftar klaim + sumber**, catatan keterbatasan |
| `src/timeline.ts` | **Semua timing**: durasi, caption + waktu ucap, bab, jendela adegan |
| `src/engine3d.ts` | Mesin 3D software -> SVG (mesh, kotak, silinder, bola, garis, ikosahedron) |
| `src/world.ts` | Dasar laut, jalur kabel, bola bumi + rute kabel |
| `src/scenesGlobe.tsx` | Hook (ponsel -> bumi) dan penutup (kirim -> rute kabel menyala) |
| `src/scenesSea.tsx` | Kabel laut, kerapuhan (jangkar, gempa, perbaikan, rute cadangan), adegan akhir |
| `src/scenesRooms.tsx` | Data center dan titik pertukaran internet (IXP) |
| `src/overlays.tsx` | Caption, tab bab, kartu fakta bersumber, penampang kabel vs selang, penggaris, awan dicoret |
| `src/Main.tsx` | Susunan adegan, overlay, audio + ducking musik |

## Menyesuaikan
- **Caption/timing**: `CAPTIONS` di `src/timeline.ts` (`a`/`b` = detik di dalam file voiceover; `hl` = frasa beraksen).
  Waktu dihitung dari jeda sunyi audio; timing per kata dalam satu frasa hanya perkiraan (dibagi proporsional per huruf).
- **Warna**: `PAL` / `C` di `src/common.tsx` (aksen oranye hanya untuk data & penekanan; teal untuk jalur cadangan).
- **Kartu fakta**: komponen `StatPill` di `src/Main.tsx` (angka, keterangan, sumber).
- **Musik**: `public/music.mp3` = ambient sintetis buatan sendiri (bebas hak cipta, mengecil saat narasi). Boleh diganti file lain bernama sama.
- **Font**: Fira Sans (OFL) dibundel di `public/fonts`, tidak perlu internet.
