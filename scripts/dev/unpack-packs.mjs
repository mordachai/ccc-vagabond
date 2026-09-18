// Dev tooling only — not loaded by FoundryVTT at runtime.
// Unpacks the LevelDB compendium packs in packs/ into readable JSON source
// files under packs-src/, so pack contents can be diffed and reviewed in git.
import { extractPack } from "@foundryvtt/foundryvtt-cli";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const rootDir = path.resolve(fileURLToPath(import.meta.url), "../../..");
const manifest = JSON.parse(readFileSync(path.join(rootDir, "module.json"), "utf8"));

for (const pack of manifest.packs) {
  const src = path.join(rootDir, pack.path);
  const dest = path.join(rootDir, "packs-src", pack.name);
  console.log(`Unpacking ${pack.name} -> packs-src/${pack.name}`);
  await extractPack(src, dest, {
    clean: true,
    log: true,
    transformName: (doc) => `${(doc.name ?? doc._id).replace(/[^a-z0-9_-]+/gi, "_")}_${doc._id}.json`
  });
}
