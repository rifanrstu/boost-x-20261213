// Courier for the boost-x entry dated 13 December 2026.
//
// The four quote posts are the entry; this program only has to hand
// their addresses over intact. It reads POSTS.json, sanity-checks the
// list, drops a byte-identical copy into the output folder, and then
// proves the copy matches by reading it back and comparing buffers.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourceDir = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

const raw = readFileSync(join(sourceDir, "POSTS.json"));
if (raw.length === 0) {
  throw new Error("POSTS.json is empty, nothing to deliver");
}

type PostFile = { posts?: unknown };
const parsed = JSON.parse(raw.toString("utf8")) as PostFile;

if (!Array.isArray(parsed.posts)) {
  throw new Error("POSTS.json must hold a posts array");
}

const addresses: string[] = [];
for (const item of parsed.posts) {
  if (typeof item !== "string") {
    throw new Error("every post address must be a string");
  }
  const match = /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/.exec(
    item,
  );
  if (!match) {
    throw new Error(`not an X post address: ${item}`);
  }
  addresses.push(item);
}

if (addresses.length < 1 || addresses.length > 4) {
  throw new Error(`expected between one and four posts, got ${addresses.length}`);
}

const seen = new Set<string>();
for (const address of addresses) {
  if (seen.has(address)) {
    throw new Error(`duplicate post address: ${address}`);
  }
  seen.add(address);
}

mkdirSync(outputDir, { recursive: true });
const destination = join(outputDir, "POSTS.json");
writeFileSync(destination, raw);

const delivered = readFileSync(destination);
if (!delivered.equals(raw)) {
  throw new Error("the delivered POSTS.json differs from the source bytes");
}

console.log(`delivered ${addresses.length} post addresses to ${destination}`);
