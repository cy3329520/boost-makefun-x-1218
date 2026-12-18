// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261217-2000). Node 22, standard library only, no network.
// The entry is the list of X posts in POSTS.json at the repository root.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const parsed: unknown = JSON.parse(raw);
const posts =
  parsed !== null && typeof parsed === 'object' && 'posts' in parsed
    ? (parsed as { posts: unknown }).posts
    : null;
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  !posts.every(
    (p) => typeof p === 'string' && /^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(p),
  )
) {
  console.error('POSTS.json must hold 1 to 4 x.com status addresses');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw, 'utf8');
