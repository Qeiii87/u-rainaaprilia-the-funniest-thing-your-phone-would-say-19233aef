import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// The entry lives next to this program; resolve it from the module URL
// because the grader runs `node /bot/main.ts` with cwd `/`, never /bot.
const entryPath = fileURLToPath(new URL("./entry.txt", import.meta.url));
const line = readFileSync(entryPath, "utf8").trimEnd();

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, line, "utf8");
console.log(`Wrote ${line.length} characters to ${outPath}`);
