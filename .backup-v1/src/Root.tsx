import React from "react";
import { AbsoluteFill, Composition, Sequence } from "remotion";
import "./fonts";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02Politik } from "./scenes/Scene02Politik";
import { Scene03Ekonomi } from "./scenes/Scene03Ekonomi";
import { Scene04Teknologi } from "./scenes/Scene04Teknologi";
import { Scene05Sport } from "./scenes/Scene05Sport";
import { Scene06Closing } from "./scenes/Scene06Closing";
import { AudioLayer } from "./AudioLayer";

const DUR = [450, 840, 1125, 735, 510, 600];
const START = DUR.reduce<number[]>((acc, d, i) => {
  acc.push(i === 0 ? 0 : acc[i-1] + DUR[i-1]);
  return acc;
}, []);

export const WeeklyRecap: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={START[0]} durationInFrames={DUR[0]}><Scene01Hook /></Sequence>
    <Sequence from={START[1]} durationInFrames={DUR[1]}><Scene02Politik /></Sequence>
    <Sequence from={START[2]} durationInFrames={DUR[2]}><Scene03Ekonomi /></Sequence>
    <Sequence from={START[3]} durationInFrames={DUR[3]}><Scene04Teknologi /></Sequence>
    <Sequence from={START[4]} durationInFrames={DUR[4]}><Scene05Sport /></Sequence>
    <Sequence from={START[5]} durationInFrames={DUR[5]}><Scene06Closing /></Sequence>
    <AudioLayer />
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <Composition id="WeeklyRecap" component={WeeklyRecap}
    durationInFrames={4260} fps={30} width={1920} height={1080} />
);
