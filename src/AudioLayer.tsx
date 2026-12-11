import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

const Sfx: React.FC<{ src: string; at: number; volume?: number }> =
({ src, at, volume = 0.65 }) => (
  <Sequence from={Math.max(0, at - 2)}>
    <Audio src={staticFile(`sfx/${src}.wav`)} volume={volume} />
  </Sequence>
);

export const AudioLayer: React.FC = () => (
  <>
    {/* ===== VOICEOVER (taruh di public/vo/narration.wav) ===== */}
    <Audio src={staticFile("vo/narration.wav")} volume={1.0} />

    {/* ===== S1 HOOK ===== */}
    <Sfx src="whoosh" at={0} />
    <Sfx src="shimmer" at={10} volume={0.4} />
    <Sfx src="whoosh" at={90} />
    <Sfx src="click" at={200} volume={0.5} />
    <Sfx src="click" at={210} volume={0.5} />
    <Sfx src="click" at={220} volume={0.5} />
    <Sfx src="bass_hit" at={290} />
    <Sfx src="pop" at={320} />
    <Sfx src="pop" at={345} />
    <Sfx src="star" at={345} volume={0.5} />
    <Sfx src="riser" at={370} volume={0.5} />

    {/* ===== S2 POLITIK (450) ===== */}
    <Sfx src="whoosh" at={450} />
    <Sfx src="bass_hit" at={600} />
    <Sfx src="pop" at={620} /><Sfx src="pop" at={630} /><Sfx src="pop" at={640} />
    <Sfx src="bass_hit" at={780} />
    <Sfx src="shock" at={900} volume={0.55} />
    <Sfx src="whoosh" at={990} />
    <Sfx src="pop" at={1070} />
    <Sfx src="whoosh" at={1170} />

    {/* ===== S3 EKONOMI (1290) ===== */}
    <Sfx src="bass_hit" at={1290} />
    <Sfx src="riser" at={1440} volume={0.5} />
    <Sfx src="bass_hit" at={1440} />
    <Sfx src="tick" at={1470} volume={0.4} />
    <Sfx src="tick" at={1510} volume={0.4} />
    <Sfx src="tick" at={1550} volume={0.4} />
    <Sfx src="tick" at={1590} volume={0.4} />
    <Sfx src="pop" at={1740} />
    <Sfx src="star" at={1770} volume={0.5} />
    <Sfx src="pop" at={1950} />
    <Sfx src="pop" at={1990} />
    <Sfx src="riser" at={2190} volume={0.6} />
    <Sfx src="bass_hit" at={2190} />

    {/* ===== S4 TEKNOLOGI (2415) ===== */}
    <Sfx src="shimmer" at={2415} />
    <Sfx src="whoosh" at={2595} />
    <Sfx src="shimmer" at={2615} volume={0.35} />
    <Sfx src="shimmer" at={2835} />
    <Sfx src="pop" at={2985} />
    <Sfx src="shock" at={3000} volume={0.5} />

    {/* ===== S5 SPORT (3150) ===== */}
    <Sfx src="bass_hit" at={3150} />
    <Sfx src="shimmer" at={3180} volume={0.5} />
    <Sfx src="shock" at={3180} volume={0.5} />
    <Sfx src="pop" at={3330} />
    <Sfx src="pop" at={3360} />
    <Sfx src="star" at={3480} volume={0.5} />

    {/* ===== S6 CLOSING (3660) ===== */}
    <Sfx src="pop" at={3660} />
    <Sfx src="tick" at={3720} volume={0.4} />
    <Sfx src="pop" at={3780} />
    <Sfx src="pop" at={3930} />
    <Sfx src="pop" at={4080} />
    <Sfx src="riser" at={4170} volume={0.6} />
  </>
);
