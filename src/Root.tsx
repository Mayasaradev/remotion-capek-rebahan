import React from "react";
import { Composition, AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/FiraSans";
import { VIDEO, COLORS, FONT } from "./style/tokens";

import { S01_Hook }         from "./scenes/S01_hook";
import { S02_SatuDetik }    from "./scenes/S02_satu_detik";
import { S03_Highway }      from "./scenes/S03_highway";
import { S04_Pipa }         from "./scenes/S04_pipa";
import { S05_Sutet }        from "./scenes/S05_sutet";
import { S06_Loss }         from "./scenes/S06_loss";
import { S07_Gateway }      from "./scenes/S07_gateway";
import { S08_Orb }          from "./scenes/S08_orb";
import { S09_Trafo }        from "./scenes/S09_trafo";
import { S10_220v }         from "./scenes/S10_220v";
import { S11_Peta }         from "./scenes/S11_peta";
import { S12_ControlCenter } from "./scenes/S12_control_center";
import { S13_Penutup }      from "./scenes/S13_penutup";

import { SfxLayer } from "./audio/SfxLayer";
import { SceneTransition } from "./ui/SceneTransition";
import { Caption } from "./ui/Caption";
import { Header }  from "./ui/Header";

loadFont();

const SceneLayer: React.FC = () => (
  <>
    <S01_Hook />
    <S02_SatuDetik />
    <S03_Highway />
    <S04_Pipa />
    <S05_Sutet />
    <S06_Loss />
    <S07_Gateway />
    <S08_Orb />
    <S09_Trafo />
    <S10_220v />
    <S11_Peta />
    <S12_ControlCenter />
    <S13_Penutup />
  </>
);

const Main: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 42%, #F7F4EE 0%, ${COLORS.paper} 55%, #E3DDCE 100%)`,
      fontFamily: FONT.family,
    }}
  >
    <SceneLayer />
    <SfxLayer />
    <SceneTransition />
    <Header text="Perjalanan Listrik" sub="Episode 01" />
    <Caption />
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <Composition
    id="ElectricityComposition"
    component={Main}
    durationInFrames={Math.ceil(VIDEO.durationSec * VIDEO.fps)}
    fps={VIDEO.fps}
    width={VIDEO.width}
    height={VIDEO.height}
  />
);
