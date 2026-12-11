export const FPS = 30;
export const TOTAL_FRAMES = 4260;

export const SCENE_START = {
  hook: 0, politik: 450, ekonomi: 1290, teknologi: 2415, sport: 3150, closing: 3660,
} as const;
export const SCENE_DUR = {
  hook: 450, politik: 840, ekonomi: 1125, teknologi: 735, sport: 510, closing: 600,
} as const;

// Beat start (frame LOKAL di scene masing-masing)
export const BEATS = {
  hook:      [0, 119, 215, 327, 417],
  politik:   [0, 150, 330, 540, 720],
  ekonomi:   [0, 150, 450, 660, 900],
  teknologi: [0, 180, 420, 570],
  sport:     [0, 180, 330],
  closing:   [0, 120, 510],
} as const;

// Subtitle global (dari 001.txt, ms → frame / 1000 * 30)
export const SUBS: Array<{ from: number; to: number; text: string }> = [
  { from: 12,  to: 107,  text: "Minggu ini, Indonesia bergerak di tiga garis sekaligus" },
  { from: 119, to: 210,  text: "politik, uang, dan masa depan teknologi" },
  { from: 215, to: 327,  text: "Dan satu pertanyaan menggantung: siapa yang akan duduk" },
  { from: 327, to: 417,  text: "di kursi Wapres, dan seberapa dalam tekanan yang" },
  { from: 417, to: 447,  text: "harus ditanggung rupiah?" },
  { from: 480, to: 586,  text: "Jakarta memanas sejak awal pekan, MPR menyiapkan tiga" },
  { from: 586, to: 674,  text: "skenario pemilihan wakil presiden 11 Desember" },
  { from: 684, to: 789,  text: "musyawarah, voting, sidang larut malam" },
  { from: 789, to: 900,  text: "Presiden Prabowo mengaku ikut tegang menanti Wapresnya" },
  { from: 900, to: 992,  text: "antara Sugiono dan Andi Amran Sulaiman" },
  { from: 1007,to: 1074, text: "situasi Papua masih jadi sorotan" },
  { from: 1098,to: 1227, text: "TNI kirim 170 personel kesehatan, MenHAM minta cooling down" },
  { from: 1227,to: 1272, text: "semua pihak cooling down" },
  { from: 1299,to: 1380, text: "Di ruang ekonomi, ceritanya paradoks" },
  { from: 1392,to: 1492, text: "Rupiah sempat menyentuh Rp18.400 per dolar AS" },
  { from: 1506,to: 1566, text: "level terburuk sepanjang sejarah" },
  { from: 1566,to: 1671, text: "BI menegaskan nilainya masih undervalued" },
  { from: 1687,to: 1775, text: "Tapi di tengah tekanan itu, ADB dan Bank Dunia" },
  { from: 1775,to: 1884, text: "merevisi naik proyeksi pertumbuhan 2026" },
  { from: 1896,to: 1995, text: "ADB dari 5,2% ke 5,4%" },
  { from: 1995,to: 2043, text: "Bank Dunia proyeksikan 5,3%" },
  { from: 2043,to: 2368, text: "Dan satu kabar yang terasa di rumah tangga: BBM tidak naik" },
  { from: 2439,to: 2566, text: "Dari lab Meta, lompatan yang terasa seperti fiksi" },
  { from: 2563,to: 2626, text: "Brain Perception Decoder" },
  { from: 2642,to: 2724, text: "Hanya dari data pemindaian MRI," },
  { from: 2724,to: 2858, text: "sistem bisa merekonstruksi gambar yang dilihat" },
  { from: 2870,to: 2979, text: "Zaman Keemasan Neuroscience digerakkan AI" },
  { from: 2992,to: 3051, text: "Tapi pertanyaan etis langsung menyusul" },
  { from: 3063,to: 3150, text: "Jika otak bisa dibaca, di mana batas privasi pikiran?" },
  { from: 3171,to: 3263, text: "Timnas Indonesia mencatat sejarah" },
  { from: 3264,to: 3391, text: "Juara pertama FIFA ASEAN Cup, Guinness World Records" },
  { from: 3407,to: 3484, text: "Di Eropa, Real Madrid menang 4-2 atas Arsenal" },
  { from: 3499,to: 3600, text: "Tapi sorotan justru permintaan maaf Mourinho" },
  { from: 3600,to: 3659, text: "kepada Vinicius Junior karena tidak memainkannya" },
  { from: 3672,to: 3757, text: "Jadi, minggu ini meninggalkan 3 pertanyaan" },
  { from: 3769,to: 3834, text: "Siapa Wapres terpilih?" },
  { from: 3834,to: 3905, text: "Apakah rupiah bisa menembus balik ke bawah 18 ribu?" },
  { from: 3905,to: 3965, text: "Sejauh mana kita membiarkan AI masuk ke dalam kepala?" },
  { from: 3965,to: 4013, text: "Komentar di bawah, mana yang paling Anda tunggu?" },
  { from: 4013,to: 4165, text: "Subscribe untuk ringkasan mingguan berikutnya" },
];

// SFX manifest — SATU-SATUNYA tempat timing suara
type SfxEv = { at: number; sfx: string; vol?: number };
const T = (scene: keyof typeof SCENE_START, local: number) => SCENE_START[scene] + local;

export const SFX_MANIFEST: SfxEv[] = [
  // ─── HOOK ───
  { at: T("hook", 0),                 sfx: "whoosh" },
  { at: T("hook", 20),                sfx: "click", vol: 0.5 },
  { at: T("hook", 70),                sfx: "whoosh" },
  { at: T("hook", BEATS.hook[1]),     sfx: "pop" },
  { at: T("hook", BEATS.hook[1] + 26), sfx: "click", vol: 0.5 },
  { at: T("hook", BEATS.hook[1] + 52), sfx: "click", vol: 0.5 },
  { at: T("hook", BEATS.hook[1] + 56), sfx: "click", vol: 0.5 },
  { at: T("hook", BEATS.hook[2]),     sfx: "shock", vol: 0.55 },
  { at: T("hook", BEATS.hook[2] + 55), sfx: "pop" },
  { at: T("hook", BEATS.hook[3]),     sfx: "bass_hit" },
  { at: T("hook", BEATS.hook[3] + 33), sfx: "pop" },
  { at: T("hook", BEATS.hook[4]),     sfx: "star", vol: 0.55 },

  // ─── POLITIK ───
  { at: T("politik", BEATS.politik[0]),       sfx: "whoosh" },
  { at: T("politik", BEATS.politik[1]),       sfx: "bass_hit" },
  { at: T("politik", BEATS.politik[1] + 20),  sfx: "pop" },
  { at: T("politik", BEATS.politik[1] + 34),  sfx: "pop" },
  { at: T("politik", BEATS.politik[1] + 48),  sfx: "pop" },
  { at: T("politik", BEATS.politik[2]),       sfx: "shock", vol: 0.55 },
  { at: T("politik", BEATS.politik[2] + 50),  sfx: "pop" },
  { at: T("politik", BEATS.politik[2] + 90),  sfx: "pop" },
  { at: T("politik", BEATS.politik[3]),       sfx: "whoosh" },
  { at: T("politik", BEATS.politik[3] + 60),  sfx: "pop" },
  { at: T("politik", BEATS.politik[4]),       sfx: "whoosh" },

  // ─── EKONOMI ───
  { at: T("ekonomi", BEATS.ekonomi[0]),       sfx: "bass_hit" },
  { at: T("ekonomi", BEATS.ekonomi[1]),       sfx: "shock" },
  { at: T("ekonomi", BEATS.ekonomi[1] + 30),  sfx: "riser", vol: 0.5 },
  { at: T("ekonomi", BEATS.ekonomi[1] + 60),  sfx: "tick", vol: 0.35 },
  { at: T("ekonomi", BEATS.ekonomi[1] + 90),  sfx: "tick", vol: 0.35 },
  { at: T("ekonomi", BEATS.ekonomi[2]),       sfx: "star", vol: 0.55 },
  { at: T("ekonomi", BEATS.ekonomi[3]),       sfx: "pop" },
  { at: T("ekonomi", BEATS.ekonomi[3] + 40),  sfx: "pop" },
  { at: T("ekonomi", BEATS.ekonomi[3] + 80),  sfx: "pop" },
  { at: T("ekonomi", BEATS.ekonomi[4]),       sfx: "riser", vol: 0.55 },
  { at: T("ekonomi", BEATS.ekonomi[4] + 40),  sfx: "bass_hit" },

  // ─── TEKNOLOGI ───
  { at: T("teknologi", BEATS.teknologi[0]),       sfx: "shimmer" },
  { at: T("teknologi", BEATS.teknologi[0] + 30),  sfx: "whoosh" },
  { at: T("teknologi", BEATS.teknologi[1]),       sfx: "shock", vol: 0.5 },
  { at: T("teknologi", BEATS.teknologi[1] + 80),  sfx: "shimmer", vol: 0.5 },
  { at: T("teknologi", BEATS.teknologi[2]),       sfx: "star", vol: 0.5 },
  { at: T("teknologi", BEATS.teknologi[3]),       sfx: "pop" },

  // ─── SPORT ───
  { at: T("sport", BEATS.sport[0]),       sfx: "bass_hit" },
  { at: T("sport", BEATS.sport[0] + 30),  sfx: "shimmer", vol: 0.45 },
  { at: T("sport", BEATS.sport[0] + 80),  sfx: "star", vol: 0.5 },
  { at: T("sport", BEATS.sport[1]),       sfx: "shock" },
  { at: T("sport", BEATS.sport[1] + 50),  sfx: "pop" },
  { at: T("sport", BEATS.sport[1] + 70),  sfx: "pop" },
  { at: T("sport", BEATS.sport[2]),       sfx: "pop" },

  // ─── CLOSING ───
  { at: T("closing", BEATS.closing[0]),       sfx: "pop" },
  { at: T("closing", BEATS.closing[1]),       sfx: "pop" },
  { at: T("closing", BEATS.closing[1] + 140), sfx: "pop" },
  { at: T("closing", BEATS.closing[1] + 280), sfx: "pop" },
  { at: T("closing", BEATS.closing[2]),       sfx: "star", vol: 0.55 },
  { at: T("closing", BEATS.closing[2] + 30),  sfx: "riser", vol: 0.6 },
];
