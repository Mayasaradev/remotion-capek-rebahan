import { Config } from "@remotion/cli/config";

// Hanya override kalau env var di-set (dipakai lokal Termux).
// Di GitHub Actions env tidak ada → Remotion download browser sendiri.
if (process.env.REMOTION_BROWSER) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
}

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
