import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 160;
const line =
  "I didn't make you late—I was holding your dreams hostage. Nine hours in your drool later, I'm lawyering up and suing for damages.";

if (line.length === 0 || line.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
