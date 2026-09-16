import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compilePack } from "@foundryvtt/foundryvtt-cli";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const module = JSON.parse(fs.readFileSync(path.join(rootDir, "module.json"), "utf8"));

for (const pack of module.packs) {
  const src = path.join(rootDir, "packs-src", pack.name);
  const dest = path.join(rootDir, pack.path);
  console.log(`Packing packs-src/${pack.name} -> ${pack.path}`);
  await compilePack(src, dest, {
    yaml: true,
    recursive: true,
    log: true
  });
}
