// DRAG SCREAMS hand-in: copy game + screenshots, write dossier.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) rmSync(join(outDir, entry), { recursive: true, force: true });
const files: { path: string; bytes: number }[] = [];
for (const dir of ["game", "screenshots"]) {
  const src = join(root, dir);
  if (!existsSync(src)) throw new Error(`missing ${dir}/ in repository`);
  cpSync(src, join(outDir, dir), { recursive: true });
  for (const f of readdirSync(src)) files.push({ path: `${dir}/${f}`, bytes: statSync(join(src, f)).size });
}
files.sort((a, b) => a.path.localeCompare(b.path));
writeFileSync(join(outDir, "dossier.json"), JSON.stringify({ title: "DRAG SCREAMS", files }, null, 2) + "\n");
console.log("DRAG SCREAMS: game/, screenshots/ and dossier.json written to", outDir);
