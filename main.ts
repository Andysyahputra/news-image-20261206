import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Copy the front-page image held in this repository to the output
// directory, byte for byte. No network, no transformation.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const here = dirname(fileURLToPath(import.meta.url));
const image = readFileSync(join(here, "entry.png"));

// Self-check: the image must be a whole PNG within the competition's
// limits (at most 1024x1024, at most 1 MiB). Fail loudly instead of
// writing an entry the gate would refuse.
const MAX_BYTES = 1048576;
if (image.length > MAX_BYTES) {
  throw new Error(`entry.png is ${image.length} bytes, over the 1 MiB limit`);
}
if (image.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
  throw new Error("entry.png is not a PNG");
}
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}

const outPath = join(outDir, "entry.png");
writeFileSync(outPath, image);
const sha256 = createHash("sha256").update(image).digest("hex");
console.log(`wrote ${image.length} bytes (${width}x${height}, sha256 ${sha256}) to ${outPath}`);
