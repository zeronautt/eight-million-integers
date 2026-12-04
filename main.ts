import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const files = readdirSync(inDir);
let name = "";
for (const f of files) {
  if (f.endsWith(".in")) {
    name = f;
    break;
  }
}
const id = name.slice(0, -3);
const buf = readFileSync(join(inDir, name));
const n = buf.length;
let count = 0;
let sum = 0;
let min = Infinity;
let max = -Infinity;
let val = 0;
let neg = false;
let inNum = false;
for (let i = 0; i < n; i++) {
  const c = buf[i];
  if (c >= 48 && c <= 57) {
    val = val * 10 + (c - 48);
    inNum = true;
  } else if (c === 45) {
    neg = true;
  } else if (inNum) {
    if (neg) val = -val;
    count++;
    sum += val;
    if (val < min) min = val;
    if (val > max) max = val;
    val = 0;
    neg = false;
    inNum = false;
  }
}
if (inNum) {
  if (neg) val = -val;
  count++;
  sum += val;
  if (val < min) min = val;
  if (val > max) max = val;
}
if (count === 0) {
  min = 0;
  max = 0;
}
mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, id + ".out"),
  count + "\n" + sum + "\n" + min + "\n" + max + "\n",
);
