# Production Brief — Perjalanan Listrik

## Project
- **Working title:** Perjalanan Listrik · Episode 01
- **Deliverable:** MP4 1080×1920, ~2:45, 30 fps, audio AAC
- **Audience:** umum Indonesia, penasaran sistem infrastruktur
- **Platform:** Reels/Shorts/TikTok
- **Target runtime:** 165.68 s
- **Tone:** editorial dokumenter terang, low-poly
- **Primary objective:** menjelaskan alur listrik antar pulau dari PLTA → rumah

## Editorial foundation
- **Central thesis:** listrik yang kita pakai adalah hasil perjalanan ribuan km melalui jaringan raksasa yang dikendalikan real-time
- **Main evidence:** standar tegangan transmisi & distribusi PLN, jumlah gardu induk, sistem SCADA/control center (lihat `src/data/claims.md`)
- **Known limitations:** sebagian klaim masih `medium`/`low` confidence; angka spesifik per tahun perlu verifikasi edisi terbaru
- **Required terminology:** PLTA, transmisi, trafo, gardu induk, distribusi, 150/275/500 kV, 220 V, SCADA

## Creative direction
- **Visual concept:** low-poly 3D di atas latar paper, tinta gelap, aksen oranye, teal sebagai pendukung
- **Color:** paper `#F2EFE8`, ink `#14202E`, orange `#E4572E`, teal `#2A7F7F`
- **Typography:** Fira Sans (400/500/700)
- **Motion:** easing `cubic-bezier(0.22,1,0.36,1)`, transisi sapuan naik, satu metafora per scene
- **On-screen text:** caption kata-per-kata, keyword orange; kartu angka untuk klaim medium/high

## Sequence Plan
(Lihat `src/data/storyboard.json` untuk versi lengkap; 13 scene dari hook sampai CTA)

| ID | Waktu | Ide | Hero | Kartu |
|---|---|---|---|---|
| S01 | 0:00–0:08 | Perjalanan dimulai | Garis energi | — |
| S02 | 0:08–0:15 | Selesai <1 detik | Pulse | — |
| S03 | 0:15–0:26 | Highway listrik | Highway | — |
| S04 | 0:26–0:37 | Mengalir | Aliran energi | — |
| S05 | 0:37–0:48 | Transmisi | Menara SUTET | 150.000–500.000 V |
| S06 | 0:48–0:55 | Kenapa tinggi | Pipa lebar | — |
| S07 | 0:55–1:07 | Gateway | Garis melintasi | — |
| S08 | 1:08–1:15 | 500kV bahaya | Orb | — |
| S09 | 1:15–1:27 | Trafo = penerjemah | Trafo | 500→150→20 kV |
| S10 | 1:27–1:44 | 220V rumah | Trafo tiang | 220 V |
| S11 | 1:45–1:58 | Skala Indonesia | Peta | 500+ Gardu Induk |
| S12 | 1:59–2:19 | Control center | Layar | — |
| S13 | 2:20–2:45 | Penutup + CTA | Peta pulsing | EndCard |

## Production handoff
- **Required assets:** `public/audio/voiceover.mp3` (di-drop user); SFX dan music di-generate via Python
- **SFX:** whoosh, thunk, tick, ding, pop, rumble, spark, step (synthetic)
- **Music:** ambient pad A minor 7, 168 s (synthetic)
- **Data sources:** lihat `src/data/claims.md`
- **Constraints:** custom low-poly SVG projector (tanpa GPU), concurrency 1 di GH Actions
- **Export:** H.264 + AAC 192 kbps, 48 kHz, portrait 1080×1920
