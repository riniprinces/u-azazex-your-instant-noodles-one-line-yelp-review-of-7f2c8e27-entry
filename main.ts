/**
 * Your Instant Noodles' One-Line Yelp Review of Your Life Choices
 *
 * The reviewer is the packet: emergency rations, boiled for the third
 * time this week at 2:17 a.m. by someone who shushed the kettle and
 * ate standing at the sink so it would not count as dinner. The
 * one-star verdict lands where the setup points — this stopped being
 * an emergency a while ago; it is a subscription now.
 *
 * Writes exactly one line (190 of the allowed 199 characters) to
 * /output/entry.txt. Node standard library only.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 199;

const REVIEW: string =
  "★☆☆☆☆ I'm emergency rations, yet at 2:17 a.m. — third time this week — you shushed the kettle and ate me standing at the sink so it wouldn't count as dinner. Darling, this is a subscription.";

function checkReview(text: string): void {
  if (text.includes("\n")) {
    throw new Error("the review must be a single line");
  }
  if (text.length === 0 || text.length > MAX_CHARACTERS) {
    throw new Error(`review is ${text.length} characters, limit is ${MAX_CHARACTERS}`);
  }
}

function main(): void {
  checkReview(REVIEW);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, REVIEW + "\n", "utf8");
  process.stdout.write(REVIEW + "\n");
  process.stdout.write(`${REVIEW.length} characters, written to ${OUTPUT_PATH}\n`);
}

main();
