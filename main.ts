// A one-star review, delivered at full volume before sunrise.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "One star: it screams at 6 AM, ignores four snoozes, and still expects gratitude for ruining a perfectly good dream.";

if (review.length > 140) {
  throw new Error(`Review is ${review.length} characters; the limit is 140.`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
console.log(`Wrote ${review.length} characters to entry.txt`);
