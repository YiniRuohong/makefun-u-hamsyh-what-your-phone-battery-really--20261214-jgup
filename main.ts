import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

import { entry } from "./sentence.ts";

const outputPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${entry.length}`);
}

if (entry !== entry.trimEnd()) {
  throw new Error("entry must not end with whitespace");
}

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${entry}\n`, "utf8");

console.log(entry.length);