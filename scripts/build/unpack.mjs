import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { extractPack } from "@foundryvtt/foundryvtt-cli";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const module = JSON.parse(fs.readFileSync(path.join(rootDir, "module.json"), "utf8"));

for (const pack of module.packs) {
  const src = path.join(rootDir, pack.path);
  const dest = path.join(rootDir, "packs-src", pack.name);
  console.log(`Unpacking ${pack.name} -> packs-src/${pack.name}`);
  await extractPack(src, dest, {
    yaml: true,
    folders: true,
    clean: true,
    log: true
  });
}
