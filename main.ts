import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't make you late—I was holding your dreams hostage. And after nine hours of your drool, I'm the real victim here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
