// A Dog's One-Line Yelp Review — u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9
// Writes one short, funny Yelp review, written by a dog about the vacuum,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";

const review =
  "Gave the vacuum 1 star for eating my favorite ball — then 4 more for eating the sock I hated. 5 stars. Still peed on it.";

function main(): void {
  // MAKEFUN_OUTPUT_DIR may name the file itself (e.g. /output/entry.txt)
  // or its directory (e.g. /tmp/dog-grade-1); a path whose last segment
  // has no file extension, or that already exists as a directory, is a
  // directory, and the review goes in entry.txt inside it.
  const raw = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
  let outPath = raw;
  const last = raw.split("/").pop() ?? "";
  if (
    raw.endsWith("/") ||
    !last.includes(".") ||
    (existsSync(raw) && statSync(raw).isDirectory())
  ) {
    outPath = join(raw, "entry.txt");
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, review, "utf8");
}

main();
