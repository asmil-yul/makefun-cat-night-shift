// One Image: A Cat Working the Night Shift at a Convenience Store.
// A sleepy orange cat in a tiny teal uniform vest stands on a stool
// behind the counter at 3 a.m., stretching one paw to scan a tuna
// can bigger than itself. Snack shelves, a glowing OPEN sign, the
// moon outside: one glance tells the whole night-shift story.
// The picture ships as entry.png beside this program; it is checked
// against the gate (1024x1024 PNG, at most 1 MiB) and copied out.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const programDir = dirname(fileURLToPath(import.meta.url));
const picturePath = join(programDir, "entry.png");
const picture = readFileSync(picturePath);

const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];
if (!pngSignature.every((byte, index) => picture[index] === byte)) {
  throw new Error("entry.png does not start with a PNG signature");
}
const width = picture.readUInt32BE(16);
const height = picture.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`the picture must be 1024x1024, got ${width}x${height}`);
}
if (picture.length > 1048576) {
  throw new Error(`the picture must be at most 1 MiB, got ${picture.length} bytes`);
}

const outputFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputFolder, { recursive: true });
copyFileSync(picturePath, join(outputFolder, "entry.png"));
console.log(`cat night shift ready: ${width}x${height} PNG, ${picture.length} bytes`);
