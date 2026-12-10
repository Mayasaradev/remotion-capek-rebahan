# Evaluation — Post-Render QA

## Yang diverifikasi
- [ ] (diisi setelah render) durasi MP4 = ~165.7 s
- [ ] resolusi 1080×1920, 30 fps
- [ ] audio AAC 192 kbps 48 kHz
- [ ] caption sinkron dengan suara pada 3 titik acak (hook, mid, closing)
- [ ] tidak ada frame hitam
- [ ] transisi tidak menutupi kata yang diucapkan

## Yang diukur
- [ ] ffprobe: durasi, resolusi, codec, bit_rate
- [ ] ffmpeg blackdetect (tidak ada hitam > 0.5s)
- [ ] loudness (LUFS voice vs music vs sfx)

## Yang belum diverifikasi
- Konten visual & sinkronisasi kata — belum dicek frame-by-frame
- Kualitas mix voice — bergantung pada voiceover user
- Timing kata — berdasar SRT TurboScribe, belum realign ke audio final
- Klaim angka — `medium`/`low` di claims.md, belum dikonfirmasi ke sumber resmi terbaru

## Known defects
- (diisi saat render pertama selesai)
