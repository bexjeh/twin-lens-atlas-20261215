// Twin-Lens Atlas entrypoint: stage the playable twin pictures, the four
// mid-game captures and the judge dossier into the harness output folder.
import { cpSync as stageTree, mkdirSync as ensureDir, writeFileSync as emitBytes } from "node:fs";
import { dirname as parentOf, join as joinPath } from "node:path";
import { fileURLToPath as pathOfUrl } from "node:url";
import { buildDossier as assembleDossier } from "./vendor/makefun-game.ts";

const repoRoot = parentOf(pathOfUrl(import.meta.url));
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

ensureDir(outputRoot, { recursive: true });
for (const stagedName of ["game", "screenshots"]) {
  stageTree(joinPath(repoRoot, stagedName), joinPath(outputRoot, stagedName), {
    recursive: true,
    force: true,
  });
}

const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};
const dossierBytes = assembleDossier(outputRoot, dossierCaps);
emitBytes(joinPath(outputRoot, "dossier.json"), dossierBytes);
const atlasSummary = "4 scenes, 48 differences, twin-lens magnifier, mirrored markers";
console.log("twin-lens atlas staged (" + atlasSummary + "), dossier " +
  dossierBytes.length + " bytes -> " + outputRoot);
