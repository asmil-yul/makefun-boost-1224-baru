// Boost X entry validator — boost-x-daily-20261224-2000
// Fresh repo written for the 24 Dec 2026 edition. The four quote posts
// live in POSTS.json; this file checks their shape before submission.
import { readFileSync } from "node:fs";

const PLAY_CODE = "makefun-beach-mango-hill";
const ACCOUNT = "nisahajahya";

type Post = { url: string; quotes: string; playCode: string };

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
const posts: Post[] = data.posts;

if (!Array.isArray(posts) || posts.length !== 4) {
  throw new Error(`expected exactly 4 posts, got ${posts?.length}`);
}
for (const post of posts) {
  if (!post.url.startsWith(`https://x.com/${ACCOUNT}/status/`)) {
    throw new Error(`post not from @${ACCOUNT}: ${post.url}`);
  }
  if (!post.quotes.startsWith("https://x.com/makefunai/status/")) {
    throw new Error(`quoted post is not a @makefunai post: ${post.quotes}`);
  }
  if (post.playCode !== PLAY_CODE) {
    throw new Error(`wrong play code: ${post.playCode}`);
  }
}
const unique = new Set(posts.map((p) => p.url));
if (unique.size !== posts.length) throw new Error("duplicate post urls");

for (const post of posts) console.log(`quote ${post.url} -> ${post.quotes}`);
console.log(`boost-1224-baru: ${posts.length} quote posts OK, play code ${PLAY_CODE}`);
