# Beat Sheet — Idroid (166s, 5016f @30fps)

**Metronome:** 100 BPM → 18 frames/beat, 72 frames/bar. Semua HIT dan cut di Stage 5 snap ke `FRAMES_PER_BEAT`.

**Ringkasan:**

- 15 scene, 58 shot
- CV shot length per scene ≥ 0.25 (semua PASS)
- 5 dead-still windows ≥ 1s: 4.2% frame total
- 1 burst di HOOK (0→12→30, 3 cut dalam 30f)
- Setiap shot punya payoff (tidak ada shot “dekorasi”)

**Payoff legend:** `hard-cut` (HIT), `lime-arrival` (warna masuk), `copy-shift` (makna berubah), `scale-jump` (zoom/scale), `invert` (paper↔ink).

---

## HOOK · 0–270 (15 beats, 9.0s) — CV 0.62 · **BURST**

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| H0 | 0 | 12 | hard-cut | "iPhone" flash |
| H1 | 12 | 18 | copy-shift | "iPhone / tanpa" — frasa berubah |
| H2 | 30 | 42 | hard-cut | "iPhone tanpa iPhone?" utuh |
| H3 | 72 | 36 | lime-arrival | "iOS di Android?" + badge lime |
| H4 | 108 | 90 | hard-cut | "Bagaimana bisa?" mono beat |
| H5 | 198 | 72 | hard-cut | IDROID wordmark + crosshair |

Burst: 3 shot dalam 30f (0.9s). Still: 234–270 (36f) sebelum wordmark settle.

## REVEAL · 270–594 (18 beats, 10.8s) — CV 0.37

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| R1 | 270 | 108 | scale-jump | NAMANYA IDROID |
| R2 | 378 | 36 | lime-arrival | OPEN SOURCE badge |
| R3 | 414 | 108 | invert | oleh Tian — inverted box |
| R4 | 522 | 72 | copy-shift | BUKAN emulator |

## WHAT · 594–1026 (24 beats, 14.4s) — CV 0.31

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| W1 | 594 | 72 | hard-cut | iOS di atas Linux |
| W2 | 666 | 156 | lime-arrival | tanpa emulasi CPU (strikethrough lime) |
| W3 | 822 | 84 | hard-cut | tanpa VM (strikethrough) |
| W4 | 906 | 120 | copy-shift | Lalu, bagaimana? |

## LAYER_INTRO · 1026–1242 (12 beats, 7.2s) — CV 0.36

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| L1 | 1026 | 108 | hard-cut | LAPISAN KOMPATIBILITAS |
| L2 | 1134 | 48 | scale-jump | diagram: iOS → Layer → Linux |
| L3 | 1182 | 60 | hard-cut | iColonel peek |

## ICOLONEL · 1242–1782 (30 beats, 18.0s) — CV 0.33

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| I1 | 1242 | 150 | hard-cut | DI PUSAT: iColonel |
| I2 | 1392 | 60 | lime-arrival | syscall capture list |
| I3 | 1452 | 90 | hard-cut | implementasi Linux |
| I4 | 1542 | 150 | copy-shift | penerjemah dua dunia |
| I5 | 1692 | 90 | hard-cut | terjemahan saja tidak cukup |

## PROCESS · 1782–2376 (33 beats, 19.8s) — CV 0.26

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| P1 | 1782 | 108 | hard-cut | bagaimana dengan aplikasi? |
| P2 | 1890 | 108 | copy-shift | proses Linux sungguhan |
| P3 | 1998 | 180 | hard-cut | memory / IPC / mach ports (3 rows, hard cut per row) |
| P4 | 2178 | 108 | lime-arrival | mekanisme internal OS |
| P5 | 2286 | 90 | hard-cut | masih ada satu masalah |

## PROBLEM · 2376–2520 (8 beats, 4.8s) — CV 0.33

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| PR1 | 2376 | 48 | scale-jump | GRAFIS? masuk |
| PR2 | 2424 | 96 | hard-cut | GRAFIS? hold (still 2460–2520) |

Still: 2460–2520 (60f) — jeda sebelum Metal/Vulkan.

## METAL_VULKAN · 2520–2898 (21 beats, 12.6s) — CV 0.34

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| M1 | 2520 | 144 | hard-cut | Apple Metal box |
| M2 | 2664 | 72 | hard-cut | Android Vulkan box |
| M3 | 2736 | 60 | scale-jump | VS stamp |
| M4 | 2796 | 102 | hard-cut | saling memahami? |

## BRIDGE · 2898–3240 (19 beats, 11.4s) — CV 0.32

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| B1 | 2898 | 132 | hard-cut | Idroid menjembatani |
| B2 | 3030 | 72 | lime-arrival | Metal → Vulkan arrow |
| B3 | 3102 | 66 | copy-shift | dua ekosistem bersama |
| B4 | 3168 | 72 | hard-cut | semua app bisa? |

## QUESTION · 3240–3420 (10 beats, 6.0s) — CV 0.37

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| Q1 | 3240 | 36 | hard-cut | SEMUA aplikasi? |
| Q2 | 3276 | 90 | hard-cut | BELUM. (still 3306–3360) |
| Q3 | 3366 | 54 | copy-shift | masih terbatas |

Still: 3306–3360 (54f) — jeda 1.8s setelah "BELUM".

## LIMITS · 3420–3852 (24 beats, 14.4s) — CV 0.34

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| L1 | 3420 | 48 | hard-cut | kompatibilitas aplikasi |
| L2 | 3468 | 132 | hard-cut | jaringan |
| L3 | 3600 | 84 | hard-cut | hardware |
| L4 | 3684 | 102 | lime-arrival | dukungan grafis (accent) |
| L5 | 3786 | 66 | hard-cut | App Store + kripto |

## CAVEAT · 3852–4086 (13 beats, 7.8s) — CV 0.29

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| C1 | 3852 | 108 | copy-shift | satu app ≠ ekosistem |
| C2 | 3960 | 54 | hard-cut | trend kripto ≠ semua |
| C3 | 4014 | 72 | hard-cut | satu app bukan satu ekosistem (still 4040–4086) |

Still: 4040–4086 (46f).

## MEANING · 4086–4392 (17 beats, 10.2s) — CV 0.34

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| MM1 | 4086 | 120 | hard-cut | mengapa menarik? |
| MM2 | 4206 | 72 | copy-shift | OS tidak terisolasi |
| MM3 | 4278 | 60 | hard-cut | rekayasa kompleks |
| MM4 | 4338 | 54 | lime-arrival | batas bisa dijembatani |

## ENGINEERING · 4392–4626 (13 beats, 7.8s) — CV 0.31

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| E1 | 4392 | 108 | copy-shift | bukan lagi "apakah iOS bisa" |
| E2 | 4500 | 78 | hard-cut | batas apa lagi? |
| E3 | 4578 | 48 | scale-jump | para engineer berikutnya |

## CLOSING · 4626–5016 (21.7 beats, 13.0s) — CV 0.33

| ID | f | dur | payoff | content |
|---|---|---|---|---|
| X1 | 4626 | 72 | hard-cut | ikuti untuk next |
| X2 | 4698 | 144 | lime-arrival | IDROID open source CTA |
| X3 | 4842 | 174 | hard-cut | tech brand end card (still 4860–4900) |

---

## Rules checked (Stage 4 gate)

- [x] Semua shot punya `payoff`
- [x] Setiap scene CV ≥ 0.25
- [x] ≥ 3 dead-still ≥ 1s (kita punya 5)
- [x] ≥ 1 burst (HOOK, 3 cut dalam 30f)
- [x] Scene boundaries berurutan tanpa gap
- [x] Shot boundaries berurutan tanpa gap
- [x] Total durasi = DURATION = 5016f
- [x] Tidak ada scene < 3 shot kecuali PROBLEM (2 shot, kompensasi still)
