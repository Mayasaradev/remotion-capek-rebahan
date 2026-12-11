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
    {/* ===== VOICEOVER — uncomment setelah file ada di public/vo/narration.wav ===== */}
    {/* <Audio src={staticFile("vo/narration.wav")} volume={1.0} /> */}

    {/* S1 HOOK */}
    <Sfx src="whoosh" at={0} />
    <Sfx src="click" at={20} volume={0.5} />
    <Sfx src="whoosh" at={90} />
    <Sfx src="pop" at={200} volume={0.55} />
    <Sfx src="pop" at={210} volume={0.55} />
    <Sfx src="pop" at={220} volume={0.55} />
    <Sfx src="bass_hit" at={290} />
    <Sfx src="pop" at={300} />
    <Sfx src="shock" at={320} volume={0.5} />
    <Sfx src="star" at={345} volume={0.55} />
    <Sfx src="riser" at={370} volume={0.5} />

    {/* S2 POLITIK */}
    <Sfx src="whoosh" at={450} />
    <Sfx src="pop" at={600} />
    <Sfx src="pop" at={614} />
    <Sfx src="pop" at={628} />
    <Sfx src="bass_hit" at={780} />
    <Sfx src="shock" at={900} volume={0.55} />
    <Sfx src="pop" at={1050} />
    <Sfx src="whoosh" at={1170} />

    {/* S3 EKONOMI */}
    <Sfx src="bass_hit" at={1290} />
    <Sfx src="riser" at={1440} volume={0.5} />
    <Sfx src="shock" at={1470} />
    <Sfx src="tick" at={1500} volume={0.35} />
    <Sfx src="tick" at={1530} volume={0.35} />
    <Sfx src="tick" at={1560} volume={0.35} />
    <Sfx src="star" at={1770} volume={0.5} />
    <Sfx src="pop" at={1950} />
    <Sfx src="pop" at={1990} />
    <Sfx src="riser" at={2190} volume={0.55} />
    <Sfx src="bass_hit" at={2190} />

    {/* S4 TEKNOLOGI */}
    <Sfx src="shimmer" at={2415} />
    <Sfx src="shock" at={2610} volume={0.5} />
    <Sfx src="shimmer" at={2835} />
    <Sfx src="star" at={2865} volume={0.5} />
    <Sfx src="pop" at={2985} />

    {/* S5 SPORT */}
    <Sfx src="bass_hit" at={3150} />
    <Sfx src="shimmer" at={3180} volume={0.45} />
    <Sfx src="shock" at={3330} />
    <Sfx src="pop" at={3360} />
    <Sfx src="star" at={3480} volume={0.55} />

    {/* S6 CLOSING */}
    <Sfx src="pop" at={3660} />
    <Sfx src="tick" at={3720} volume={0.4} />
    <Sfx src="pop" at={3780} />
    <Sfx src="pop" at={3930} />
    <Sfx src="pop" at={4080} />
    <Sfx src="riser" at={4170} volume={0.6} />
  </>
);
