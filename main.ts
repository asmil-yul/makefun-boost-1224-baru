// Boost X entry — boost-x-daily-20261224-2000, fresh repo.
// The entry is the four quote posts in POSTS.json (account @nisahajahya,
// each quoting a @makefunai post and carrying @makefunai, make.fun and
// the play code makefun-beach-mango-hill). This program validates the
// list, then copies POSTS.json to the output directory for the grader.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ACCOUNT = "nisahajahya";

const data = JSON.parse(readFileSync(join(BOT_DIR, "POSTS.json"), "utf8"));
const posts: string[] = data.posts;
if (!Array.isArray(posts) || posts.length !== 4) {
  throw new Error(`expected exactly 4 posts, got ${posts?.length}`);
}
for (const url of posts) {
  if (!url.startsWith(`https://x.com/${ACCOUNT}/status/`)) {
    throw new Error(`post not from @${ACCOUNT}: ${url}`);
  }
}
if (new Set(posts).size !== posts.length) throw new Error("duplicate post urls");

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json"));
for (const url of posts) console.log(`quote ${url}`);
console.log(`boost-1224-baru: ${posts.length} quote posts OK baru-final-submit, play code makefun-beach-mango-hill`);
