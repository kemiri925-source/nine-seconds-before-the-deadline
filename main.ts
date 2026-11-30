// main.ts — make.fun bounty "Nine seconds before the deadline"
// Node 22, standard library only, no network.
// Copies POST.json (repository root) to /output/POST.json, byte for byte.
import { copyFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = "/output";

await mkdir(outDir, { recursive: true });
await copyFile(join(root, "POST.json"), join(outDir, "POST.json"));
console.log("Wrote /output/POST.json");
