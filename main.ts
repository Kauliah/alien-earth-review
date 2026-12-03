// One-Star Earth: An Alien's Verdict.
//
// A small TypeScript program that writes a two-sentence one-star review of
// planet Earth, filed by a disappointed alien tourist, to /output/entry.txt
// (UTF-8, 1-250 characters) for the make.fun bounty of the same name.
//
// The review: the brochure promised a blue paradise, but the air tastes of
// exhaust and the locals commute in metal boxes that honk at each other.
// The verdict: one star, no return visit — and the gift shop sold the
// tourist a snow globe of a planet that is melting.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The brochure promised a blue paradise, but the air tastes of exhaust and the locals commute in metal boxes that honk at each other. One star; I will not return, and the gift shop sold me a snow globe of a melting planet.";

if (REVIEW.length < 1 || REVIEW.length > 250) {
  throw new Error(`Review must be 1-250 characters, got ${REVIEW.length}`);
}

if (REVIEW.trim().length === 0) {
  throw new Error("Review must not be only whitespace");
}

const sentenceEnds = REVIEW.match(/[.!?]/g) ?? [];
if (sentenceEnds.length !== 2) {
  throw new Error(
    `Review must be exactly two sentences, found ${sentenceEnds.length} sentence-ending marks`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} characters to ${join(outputDir, "entry.txt")}`);
