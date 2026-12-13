import React from "react";
import { Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { theme } from "../theme";
import { display, mono } from "../fonts";
import { Center, Entrance, BrutalBox, Label, Crosshair, Strike } from "../components";

const I1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 4, fps, config: theme.spring.smooth });
  const s = interpolate(p, [0, 1], [0.9, 1]);
  const breathe = 1 + Math.sin(frame / 24) * 0.006;
  return (
    <Center>
      <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s5 }}>
        <Entrance>
          <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyM, letterSpacing: theme.tracking.widest, color: theme.colors.textDim, textTransform: "uppercase" }}>
            di pusat proyek
          </div>
        </Entrance>
        <div style={{ position: "relative", transform: `scale(${s * breathe})`, opacity: p }}>
          <BrutalBox fill={theme.colors.lime} pad={48} shadow={theme.brutalism.shadowLarge}>
            <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayXL, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: 1, color: theme.colors.ink }}>
              iColonel
            </div>
          </BrutalBox>
          <Crosshair size={40} />
        </div>
      </div>
    </Center>
  );
};

const SYSCALLS = ["open", "read", "write", "mmap", "ioctl", "socket"];

const I2: React.FC = () => (
  <Center>
    <div style={{ display: "flex", flexDirection: "column", gap: theme.space.s3, alignItems: "flex-start", minWidth: 520 }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s2 }}>
          yang ditangkap
        </div>
      </Entrance>
      {SYSCALLS.map((s, i) => (
        <Entrance key={s} delay={8 + i * 3}>
          <div style={{ display: "flex", alignItems: "center", gap: theme.space.s3 }}>
            <div style={{ width: 20, height: 20, background: theme.colors.lime, border: `2px solid ${theme.colors.ink}` }} />
            <div style={{ fontFamily: mono.fontFamily, fontSize: 44, fontWeight: 700, color: theme.colors.ink, letterSpacing: "0.02em" }}>
              {s}()
            </div>
          </div>
        </Entrance>
      ))}
    </div>
  </Center>
);

const I3: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s4 }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
          setiap syscall
        </div>
      </Entrance>
      <Entrance delay={6}>
        <div style={{ width: 6, height: 48, background: theme.colors.ink, margin: "0 auto" }} />
      </Entrance>
      <Entrance delay={10}>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayM, fontWeight: 700, letterSpacing: theme.tracking.tight, lineHeight: theme.leading.tight, color: theme.colors.ink }}>
          diimplementasikan
          <br />
          di <span style={{ color: theme.colors.accent }}>Linux</span>
        </div>
      </Entrance>
    </div>
  </Center>
);

const I4: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center" }}>
      <Entrance>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyS, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase", marginBottom: theme.space.s5 }}>
          perannya
        </div>
      </Entrance>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: theme.space.s3 }}>
        <Entrance delay={4}>
          <BrutalBox pad={28} style={{ width: 200, height: 140, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontFamily: display.fontFamily, fontSize: 44, fontWeight: 700, color: theme.colors.ink }}>iOS</div>
          </BrutalBox>
        </Entrance>
        <Entrance delay={10}>
          <div style={{ fontFamily: mono.fontFamily, fontSize: 20, letterSpacing: theme.tracking.wide, color: theme.colors.textDim, textTransform: "uppercase", textAlign: "center" }}>
            penerjemah<br />dua dunia
          </div>
        </Entrance>
        <Entrance delay={16}>
          <BrutalBox pad={28} style={{ width: 200, height: 140, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontFamily: display.fontFamily, fontSize: 44, fontWeight: 700, color: theme.colors.ink }}>Linux</div>
          </BrutalBox>
        </Entrance>
      </div>
      <Entrance delay={30}>
        <div style={{ marginTop: theme.space.s4, fontFamily: mono.fontFamily, fontSize: theme.type.bodyM, letterSpacing: theme.tracking.wider, color: theme.colors.ink, textTransform: "uppercase" }}>
          <Label variant="lime" tick>iColonel di tengah</Label>
        </div>
      </Entrance>
    </div>
  </Center>
);

const I5: React.FC = () => (
  <Center>
    <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: theme.space.s4 }}>
      <Entrance>
        <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayM, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.ink }}>
          <Strike delay={10} color={theme.colors.lime} thickness={14}>terjemahan syscall</Strike>
        </div>
      </Entrance>
      <Entrance delay={20}>
        <div style={{ fontFamily: mono.fontFamily, fontSize: theme.type.bodyM, letterSpacing: theme.tracking.wider, color: theme.colors.textDim, textTransform: "uppercase" }}>
          saja
        </div>
      </Entrance>
      <Entrance delay={30}>
        <BrutalBox fill={theme.colors.accent} pad={28}>
          <div style={{ fontFamily: display.fontFamily, fontSize: theme.type.displayS, fontWeight: 700, letterSpacing: theme.tracking.tight, color: theme.colors.paper }}>
            TIDAK CUKUP
          </div>
        </BrutalBox>
      </Entrance>
    </div>
  </Center>
);

export const Icolonel: React.FC = () => (
  <>
    <Sequence from={0} durationInFrames={150}><I1 /></Sequence>
    <Sequence from={150} durationInFrames={60}><I2 /></Sequence>
    <Sequence from={210} durationInFrames={90}><I3 /></Sequence>
    <Sequence from={300} durationInFrames={150}><I4 /></Sequence>
    <Sequence from={450} durationInFrames={90}><I5 /></Sequence>
  </>
);
