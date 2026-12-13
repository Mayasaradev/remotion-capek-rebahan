// Registry all shot components. Each key matches a shot.id in beatsheet.json.
import React from "react";
import {
  BigText, LabeledText, DarkBox, InvertText, WordRiseShot,
  StrikeShot, FlowShot, StackShot, SyscallShot, VSShot, ArrowText,
} from "./archetypes";

const accent = "#FF3D00";
const lime = "#C6F135";
const ink = "#0A0A0A";
const paper = "#F2EFE6";
const dim = "#5B5B53";

export const SHOT_COMPONENTS: Record<string, React.FC> = {
  // ============ HOOK ============
  H1a: () => <BigText size="XXL" enter="cut">iPhone</BigText>,
  H1b: () => <BigText size="XXL" bg="ink" color="paper" enter="cut">iPhone</BigText>,
  H1c: () => <BigText size="XXL" color="accent" enter="cut">tanpa</BigText>,
  H1d: () => <WordRiseShot parts={["iPhone", "tanpa", { text: "iPhone?", color: accent }]} size="L" />,
  H2:  () => <WordRiseShot parts={["iOS", "dijalankan", "langsung"]} size="L" />,
  H3:  () => <WordRiseShot parts={["di", { text: "Android", color: accent }]} size="XL" />,
  H4:  () => <LabeledText label="open source · 2026" labelVariant="lime">iOS di Android?</LabeledText>,

  // ============ REVEAL ============
  R1: () => <DarkBox text="IDROID" fill="lime" textColor="ink" crosshair label="namanya adalah" />,
  R2: () => <DarkBox text="OPEN SOURCE" fill="lime" textColor="ink" label="proyek" />,
  R3: () => <InvertText label="dikembangkan oleh" text="Tian" />,
  R4: () => <BigText size="L" color="ink">emulator biasa → <span style={{ color: accent }}>BUKAN</span> emulator biasa</BigText>,

  // ============ WHAT ============
  W1: () => <LabeledText label="idroid">iOS di atas <span style={{ color: accent }}>Linux</span></LabeledText>,
  W2: () => <StrikeShot label="tanpa" lines={["emulasi", "CPU"]} tail="— tanpa emulator —" />,
  W3: () => <StrikeShot label="tanpa" lines={["mesin", "virtual"]} />,
  W4: () => <LabeledText label="jawabannya" labelVariant="lime">lapisan kompatibilitas</LabeledText>,

  // ============ LAYER_INTRO ============
  L1: () => <WordRiseShot parts={["lapisan", { text: "kompatibilitas", color: accent }]} size="L" />,
  L2: () => <FlowShot nodes={[{ label: "iOS", sub: "apps" }, { label: "Layer", sub: "kompatibilitas", highlight: true }, { label: "Linux", sub: "kernel" }]} />,
  L3: () => <DarkBox text="iColonel" fill="ink" textColor="lime" label="lapisannya bernama" />,

  // ============ ICOLONEL ============
  I1: () => <DarkBox text="iColonel" fill="lime" textColor="ink" crosshair label="di pusat proyek" />,
  I2: () => <SyscallShot label="yang ditangkap" items={["open", "read", "write", "mmap", "ioctl", "socket"]} />,
  I3: () => <LabeledText label="setiap syscall">diimplementasikan di <span style={{ color: accent }}>Linux</span></LabeledText>,
  I4: () => <FlowShot label="perannya" nodes={[{ label: "iOS", sub: "apps" }, { label: "iColonel", sub: "penerjemah", highlight: true }, { label: "Linux", sub: "syscall" }]} />,
  I5: () => <StrikeShot lines={["terjemahan syscall"]} tail="saja" tailBox={{ text: "TIDAK CUKUP", fill: "accent" }} />,

  // ============ PROCESS ============
  P1: () => <WordRiseShot parts={["lalu,", "bagaimana", "dengan", "aplikasinya?"]} size="M" />,
  P2: () => <LabeledText label="idroid">proses Linux <span style={{ color: accent }}>sungguhan</span></LabeledText>,
  P3: () => <SyscallShot label="dikelola oleh idroid" items={["memory shared", "IPC", "mach ports"]} />,
  P4: () => <LabeledText label="semua" labelVariant="lime">mekanisme internal OS</LabeledText>,
  P5: () => <ArrowText text={<>tapi ada satu<br />masalah besar</>} arrow />,

  // ============ PROBLEM ============
  PR1: () => <BigText size="XL" enter="hard">GRAFIS?</BigText>,
  PR2: () => <LabeledText label="satu masalah tersisa" labelVariant="default" size="XL">GRAFIS?</LabeledText>,

  // ============ METAL_VULKAN ============
  M1: () => <DarkBox text="Metal" fill="ink" textColor="paper" label="iOS pakai · apple · grafis" />,
  M2: () => <DarkBox text="Vulkan" fill="paper" textColor="ink" label="android pakai · android · grafis" />,
  M3: () => <VSShot left="Metal" right="Vulkan" />,
  M4: () => <ArrowText text={<>bagaimana keduanya<br />bisa saling paham?</>} arrow />,

  // ============ BRIDGE ============
  B1: () => <WordRiseShot parts={["idroid", { text: "menjembatani", color: accent }]} size="L" />,
  B2: () => <FlowShot label="lapisan penerjemah grafis" nodes={[{ label: "Metal", sub: "operasi" }, { label: "Vulkan", sub: "operasi", highlight: true }]} arrowLabel="translate" />,
  B3: () => <BigText size="M" color="ink">dua ekosistem<br />grafis yang <span style={{ color: accent }}>berbeda</span><br />bekerja bersama</BigText>,
  B4: () => <LabeledText label="pertanyaannya" labelVariant="ink">semua aplikasi bisa?</LabeledText>,

  // ============ QUESTION ============
  Q1: () => <BigText size="XL" enter="spring"><div style={{ fontSize: 200, lineHeight: 0.92 }}>SEMUA<br />aplikasi?</div></BigText>,
  Q2: () => <BigText size="XXL" enter="hard"><div style={{ fontSize: 280 }}>BELUM.</div></BigText>,
  Q3: () => <DarkBox text="masih terbatas" fill="accent" textColor="paper" label="proyek ini" />,

  // ============ LIMITS ============
  L1: () => <StackShot count={1} />,
  L2: () => <StackShot count={2} />,
  L3: () => <StackShot count={3} />,
  L4: () => <StackShot count={4} hot={3} />,
  L5: () => <StackShot count={5} />,

  // ============ CAVEAT ============
  C1: () => <WordRiseShot parts={["1", "aplikasi", "jalan", "→", { text: "BUKAN", color: accent }, "seluruh", "ekosistem"]} size="M" stagger={3} />,
  C2: () => <BigText size="M" color="ink">trend kripto<br /><span style={{ color: accent, fontSize: 200, lineHeight: 1 }}>≠</span><br />seluruh ekosistem</BigText>,
  C3: () => <BigText size="L" color="ink">satu app<br /><span style={{ color: accent }}>bukan</span> satu ekosistem</BigText>,

  // ============ MEANING ============
  MM1: () => <WordRiseShot parts={["mengapa", { text: "menarik?", color: accent }]} size="XL" />,
  MM2: () => <WordRiseShot parts={["sistem", "operasi", "tidak", { text: "selalu", color: accent }, "terisolasi"]} size="L" stagger={3} />,
  MM3: () => <LabeledText label="dengan rekayasa perangkat lunak">kompleks</LabeledText>,
  MM4: () => <DarkBox text="bisa dijembatani." fill="lime" textColor="ink" label="nyatanya" />,

  // ============ ENGINEERING ============
  E1: () => <LabeledText label="mungkin pertanyaannya bukan lagi">apakah iOS bisa di Android</LabeledText>,
  E2: () => <BigText size="XL" color="ink">batas apa<br /><span style={{ color: accent }}>lagi?</span></BigText>,
  E3: () => <WordRiseShot parts={["engineer", "berikutnya."]} size="L" stagger={6} />,

  // ============ CLOSING ============
  X1: () => <LabeledText label="ikuti untuk tahu">batas berikutnya</LabeledText>,
  X2: () => <DarkBox text="IDROID" fill="lime" textColor="ink" crosshair label="open source · 2026" />,
  X3: () => (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, padding: 64 }}>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 24, letterSpacing: "0.2em", color: dim, textTransform: "uppercase" as const }}>terima kasih</div>
      <div style={{ background: ink, color: lime, border: `4px solid ${ink}`, boxShadow: `12px 12px 0 ${ink}`, padding: 48, fontFamily: "'Space Grotesk', sans-serif", fontSize: 220, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>IDROID</div>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 24, letterSpacing: "0.12em", color: dim, textTransform: "uppercase" as const }}>open source · 2026</div>
    </div>
  ),
};
