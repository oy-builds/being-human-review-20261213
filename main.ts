// Being Human: a one-line product review, assembled from its complaints.
import { mkdirSync, writeFileSync } from "node:fs";

const opening = "No manual";
const battery = "charges eight hours nightly but never reaches 100%";
const feelings = "leaks feelings without warning";
const warranty = "the back warranty expired at thirty";
const stars = "★★☆☆☆";

const review = `${opening}, ${battery}, ${feelings}, and ${warranty}. ${stars}`;

// The kit caps the review at 200 characters; fail loudly rather than truncate.
if ([...review].length > 200) {
  throw new Error(`review is ${[...review].length} chars, over the 200 cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
