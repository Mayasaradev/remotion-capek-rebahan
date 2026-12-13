import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadIBMPlexMono } from "@remotion/google-fonts/IBMPlexMono";

// Space Grotesk — display & body (grotesk, techy, netral)
export const display = loadSpaceGrotesk("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
});

// IBM Plex Mono — label, tag, meta, annotations
export const mono = loadIBMPlexMono("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
});
