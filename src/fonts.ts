import { loadFont as loadArchivo } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const archivo = loadArchivo();
const inter = loadInter();

export const FONTS = {
  headline: archivo.fontFamily,
  body: inter.fontFamily,
};
