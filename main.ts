// Hearth Ledger — program penyerahan entri (Node 22, standard library saja).
// Menyalin app/ dan screenshots/ dari repo ke direktori output, lalu menulis
// dossier.json dengan buildDossier dari vendor/makefun-frontend.ts.
import { buildDossier, DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES } from "./vendor/makefun-frontend.ts";
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const appDir = join(repoRoot, "app");
const shotsDir = join(repoRoot, "screenshots");

if (!existsSync(appDir)) {
  throw new Error("app/: no such directory: " + appDir);
}
if (!existsSync(shotsDir)) {
  throw new Error("screenshots/: no such directory: " + shotsDir);
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
cpSync(appDir, join(outDir, "app"), { recursive: true });
cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });

const dossierBytes = buildDossier(repoRoot, {
  text_max_bytes: 163840,
  dossier_max_bytes: DOSSIER_MAX_BYTES,
  dossier_max_images: DOSSIER_MAX_IMAGES,
});
if (dossierBytes.length === 0) {
  throw new Error("dossier.json is empty: buildDossier returned no bytes");
}
writeFileSync(join(outDir, "dossier.json"), dossierBytes);
const appFiles = readdirSync(join(outDir, "app"));
const shotFiles = readdirSync(join(outDir, "screenshots"));
console.log("wrote " + join(outDir, "dossier.json") + " (" + dossierBytes.length + " bytes)");
console.log("output: " + appFiles.length + " app entries, " + shotFiles.length + " screenshots");
