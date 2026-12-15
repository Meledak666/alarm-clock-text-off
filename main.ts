import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Morning! Past you promised we'd do this at 5, I kept my side perfectly, and your bed was never consulted.";

if (line.length < 1 || line.length > 140 || line.includes("\n") || !line.endsWith(".")) {
  throw new Error(`entry must be one line of 1-140 characters ending with a period, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
