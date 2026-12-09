import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE = "I started a to-do list, but writing 'do nothing' on it felt like showing off.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error("entry line must be 1-200 characters");
}

for (const ch of LINE) {
  const cp = ch.codePointAt(0) as number;
  if (cp === 10 || cp === 13) {
    throw new Error("entry line must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : resolve("/output");
const targetDir = isAbsolute(outDir) ? outDir : join(process.cwd(), outDir);
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), LINE, "utf8");
chmodSync(join(targetDir, "entry.txt"), 0o644);
console.log(LINE);
