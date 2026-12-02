// Cutest Kitten Picture Showdown — entrypoint.
// Takes the bundled kitten artwork (entry.png, already rendered offline) and
// places an exact copy into the grader's output folder. The entry is a single
// static image, so the only work here is a faithful byte-for-byte copy —
// no resizing, no re-encoding, no regeneration.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(here, "entry.png");
const target = join(outDir, "entry.png");

if (statSync(source, { throwIfNoEntry: false }) === undefined) {
  console.error(`source image missing: ${source}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Guard: the delivered file must be an exact copy of the source image.
const srcSize = statSync(source).size;
const outSize = statSync(target).size;
if (outSize !== srcSize) {
  console.error(`output size mismatch: expected ${srcSize} bytes, got ${outSize}`);
  process.exit(1);
}
console.log(`wrote ${target} (${outSize} bytes)`);
