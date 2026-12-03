import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Two stars: adulthood is a subscription you never signed up for, billed monthly in rent, laundry, and Sundays spent dreading Monday.";

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("line must not be empty");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.length < 1 || line.length > 160) {
    throw new Error(
      `line must be 1-160 characters, got ${line.length}`,
    );
  }
  const words = line.split(/\s+/).filter((w) => w.length > 0);
  if (words.length > 25) {
    throw new Error(`line must be at most 25 words, got ${words.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line (no line breaks)");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (line.includes("  ") || line.includes("\t")) {
    throw new Error("line must not contain double spaces or tabs");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("line must end with terminal punctuation (. ! ?)");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, LINE + "\n", "utf8");
  const readBack = fs.readFileSync(outPath, "utf8");
  if (readBack !== LINE + "\n") {
    throw new Error("written entry.txt does not match the line exactly");
  }
  console.log(LINE);
}

main();
