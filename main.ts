import { copyFileSync, statSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(here, "news.png");
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const size = statSync(target).size;
if (size === 0 || size > 1048576) {
  throw new Error(`entry.png has unexpected size ${size}`);
}
console.log(`wrote ${target} (${size} bytes)`);
