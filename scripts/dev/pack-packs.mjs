// Dev tooling only — not loaded by FoundryVTT at runtime.
// Compiles the JSON source files under packs-src/ back into the LevelDB
// compendium packs FoundryVTT reads from packs/.
import { compilePack } from "@foundryvtt/foundryvtt-cli";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const rootDir = path.resolve(fileURLToPath(import.meta.url), "../../..");
const manifest = JSON.parse(readFileSync(path.join(rootDir, "module.json"), "utf8"));

for (const pack of manifest.packs) {
  const src = path.join(rootDir, "packs-src", pack.name);
  const dest = path.join(rootDir, pack.path);
  console.log(`Packing packs-src/${pack.name} -> ${pack.path}`);
  await compilePack(src, dest, { recursive: true, log: true });
}
