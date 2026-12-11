import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

const Sfx: React.FC<{ src: string; at: number; volume?: number }> =
({ src, at, volume = 0.7 }) => (
  <Sequence from={Math.max(0, at - 2)}>
    <Audio src={staticFile(`sfx/${src}.wav`)} volume={volume} />
  </Sequence>
);

export const AudioLayer: React.FC = () => (
  <>
    {/* S1 */}
    <Sfx src="whoosh" at={0} />
    <Sfx src="whoosh" at={90} />
    <Sfx src="click" at={200} volume={0.5} />
    <Sfx src="click" at={210} volume={0.5} />
    <Sfx src="click" at={220} volume={0.5} />
    <Sfx src="bass_hit" at={290} />
    <Sfx src="pop" at={320} />
    <Sfx src="pop" at={345} />
    <Sfx src="riser" at={370} volume={0.5} />

    {/* S2 starts 450 */}
    <Sfx src="whoosh" at={450} />
    <Sfx src="bass_hit" at={600} />
    <Sfx src="pop" at={620} /><Sfx src="pop" at={630} /><Sfx src="pop" at={640} />
    <Sfx src="bass_hit" at={780} />
    <Sfx src="whoosh" at={990} />
    <Sfx src="pop" at={1070} />
    <Sfx src="whoosh" at={1170} />

    {/* S3 starts 1290 */}
    <Sfx src="bass_hit" at={1290} />
    <Sfx src="riser" at={1440} volume={0.5} />
    <Sfx src="bass_hit" at={1440} />
    <Sfx src="tick" at={1470} volume={0.4} />
    <Sfx src="tick" at={1510} volume={0.4} />
    <Sfx src="tick" at={1550} volume={0.4} />
    <Sfx src="tick" at={1590} volume={0.4} />
    <Sfx src="pop" at={1740} />
    <Sfx src="pop" at={1950} />
    <Sfx src="pop" at={1990} />
    <Sfx src="riser" at={2190} volume={0.6} />
    <Sfx src="bass_hit" at={2190} />

    {/* S4 starts 2415 */}
    <Sfx src="shimmer" at={2415} />
    <Sfx src="whoosh" at={2595} />
    <Sfx src="shimmer" at={2835} />
    <Sfx src="pop" at={2985} />

    {/* S5 starts 3150 */}
    <Sfx src="bass_hit" at={3150} />
    <Sfx src="shimmer" at={3180} volume={0.5} />
    <Sfx src="pop" at={3330} />
    <Sfx src="pop" at={3360} />
    <Sfx src="pop" at={3480} />

    {/* S6 starts 3660 */}
    <Sfx src="pop" at={3660} />
    <Sfx src="tick" at={3720} volume={0.4} />
    <Sfx src="pop" at={3780} />
    <Sfx src="pop" at={3930} />
    <Sfx src="pop" at={4080} />
    <Sfx src="riser" at={4170} volume={0.6} />
  </>
);
