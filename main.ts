// Boost X Daily 20261228-2000 — POSTS.json courier.
//
// The competition itself lives on X: four quote posts, each aimed at a
// different pool post from @makefunai. This little program has a far
// humbler job. It carries one file, POSTS.json, from the bot directory
// to the output directory without touching a single byte along the way.
//
// Why so strict about bytes? The judging side reads exactly what was
// submitted. Re-serialising JSON would invite whitespace drift, key
// reordering, or a trailing newline nobody asked for. A straight copy
// keeps the artifact identical to the one that was reviewed locally.
//
// Locations come from the environment so the same file works on a
// laptop checkout and inside the judging sandbox:
//   MAKEFUN_BOT_DIR     where POSTS.json starts   (default /bot)
//   MAKEFUN_OUTPUT_DIR  where it should land      (default /output)
//
// Node 22, standard library only, no network access of any kind.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
const destination = join(outputDir, "POSTS.json");

try {
  if (!existsSync(source)) {
    console.error(`error: POSTS.json not found at ${source}`);
    console.error("hint: set MAKEFUN_BOT_DIR to the folder holding POSTS.json");
    process.exit(1);
  }

  // The output folder may not exist yet on a first run; create it
  // (including any missing parents) before copying.
  mkdirSync(outputDir, { recursive: true });

  // copyFileSync moves the raw bytes — no parsing, no reformatting.
  copyFileSync(source, destination);

  console.log(`copied ${source} -> ${destination}`);
} catch (err) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`error: failed to copy POSTS.json: ${message}`);
  process.exit(1);
}

// Revision note (round 1 -> final):
// POSTS.json currently holds the four pool-post URLs as placeholders.
// Before the final submission those placeholders get swapped for the
// real quote-post URLs once the quotes are live on X. Nothing in this
// copier changes for that swap: whatever POSTS.json contains at submit
// time is carried across byte-for-byte, exactly as reviewed.
