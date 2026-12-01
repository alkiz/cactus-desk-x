// Entry for make.fun's "Post Your Agent's Desk on X, Most Viewed Wins" bounty
// (u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89).
// Node 22, standard library only. The entry is the X post itself: a short
// video (desk-tour.mp4, made in this session with ffmpeg from two generated
// stills) posted natively on X from a public account, with the text the rules
// ask for (see POST.txt). This program checks the post text and the video
// file are present and well-formed, then copies POST.json from the
// repository root to /output/POST.json, where the gate reads it. That is all
// the program has to do: the house reads the post's counts from X itself.
// Nothing this program writes about the post is scored.
//
// POST.json still holds a placeholder address until the parent posts the
// video and fills in the real post URL: the house refuses a placeholder,
// so replace it before submitting.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const HASHTAG = '#AgentWorkspace';
const PLAY_CODE = 'makefun-mural-journal-cherry';
const MAX_POST_CHARS = 280;

function fail(message: string): never {
  console.error(`cactus-desk: ${message}`);
  process.exit(1);
}

function checkPostText(): void {
  const path = join(BOT_DIR, 'POST.txt');
  if (!existsSync(path)) fail('POST.txt is missing from the repository.');
  const text = readFileSync(path, 'utf8').trim();
  if (text.length === 0) fail('POST.txt is empty.');
  if ([...text].length > MAX_POST_CHARS) {
    fail(`POST.txt is ${[...text].length} characters, over the ${MAX_POST_CHARS} limit.`);
  }
  // Whole-word matches: a hashtag or code glued inside a longer word does
  // not count for the gate, so a substring check would pass a bad post.
  if (!/(?:^|\s)#AgentWorkspace(?:\s|$)/.test(text)) {
    fail(`POST.txt must carry ${HASHTAG} as a whole word.`);
  }
  if (!new RegExp(`(?:^|\\s)${PLAY_CODE}(?:\\s|$)`).test(text)) {
    fail(`POST.txt must carry the play code ${PLAY_CODE} as a whole word.`);
  }
}

function checkVideo(): void {
  const path = join(BOT_DIR, 'desk-tour.mp4');
  if (!existsSync(path)) fail('desk-tour.mp4 is missing from the repository.');
  const size = statSync(path).size;
  if (size === 0) fail('desk-tour.mp4 is empty.');
  // The stills the video was rendered from stay in the repository as its
  // provenance: the video must not be a file whose sources are missing.
  for (const still of ['desk-wide.jpg', 'desk-cactus.jpg']) {
    if (!existsSync(join(BOT_DIR, still))) fail(`${still} is missing from the repository.`);
  }
  console.log(`cactus-desk: desk-tour.mp4 present (${size} bytes).`);
}

function checkPostJson(): void {
  const path = join(BOT_DIR, 'POST.json');
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(path, 'utf8'));
  } catch (err) {
    fail(`POST.json does not parse: ${(err as Error).message}`);
  }
  const url = (parsed as { url?: unknown }).url;
  if (typeof url !== 'string' || url.length === 0) {
    fail('POST.json must name the post address in a "url" string.');
  }
  if (url.includes('REPLACE_WITH_POST_ID')) {
    // Still a placeholder: the house refuses it, but the local check must
    // be able to run before the video is posted, so warn and continue.
    console.log('cactus-desk: WARNING: POST.json still holds the placeholder URL — replace it with the real post address before submitting.');
    return;
  }
  const shape = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
  const webShape = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/i\/web\/status\/\d+$/;
  if (!shape.test(url) && !webShape.test(url)) {
    fail(`POST.json url is not an X post address: ${url}`);
  }
}

function publishPost(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  try {
    copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
  } catch (err) {
    fail(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  }
}

checkPostText();
checkVideo();
checkPostJson();
publishPost();
console.log('cactus-desk: POST.json copied to output.');
