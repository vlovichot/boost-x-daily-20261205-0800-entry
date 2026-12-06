// main.ts — entrypoint for boost-x-daily-20261205-0800.
//
// The entry is four quote posts on X, all from @sjwlowic, each quoting a
// different new @makefunai post. This program's job is small on purpose:
// read POSTS.json out of the repository, make sure the list is well formed,
// copy it into the output directory, and read the copy back to prove the
// bytes survived the trip. It prints one line per post and exits 0 when
// everything checks out, 1 when anything is wrong.
//
// Node 22, standard library only, no network. Outside the grader, run it
// with MAKEFUN_BOT_DIR pointing at the repository and MAKEFUN_OUTPUT_DIR
// at an empty directory:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const FILE_NAME = "POSTS.json";

// The address forms X hands out for a post. The first capture group is the
// id of an /i/web/status/<id> link; the second and third are the handle
// and id of a /<handle>/status/<id> link. A trailing query or fragment
// is allowed and ignored.
const POST_ADDRESS =
  /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/(\d+)|([A-Za-z0-9_]{1,15})\/status\/(\d+))(?:[?#].*)?$/;

// X post ids are snowflakes: 19 digits today. Anything outside 15-20
// digits cannot be a post id, so reject it rather than guess.
const ID_SHAPE = /^\d{15,20}$/;

// Parse one list item into { handle, id } or record why it is unusable.
// Returns null for a bad item; every problem goes into `problems` so the
// caller can report all of them at once instead of stopping at the first.
function parseItem(raw, index, problems) {
  if (typeof raw !== "string" || raw.trim().length === 0) {
    problems.push(`posts[${index}]: expected a non-empty string`);
    return null;
  }
  const text = raw.trim();
  const match = POST_ADDRESS.exec(text);
  if (match === null) {
    problems.push(`posts[${index}]: not an X post address: ${text}`);
    return null;
  }
  const id = match[1] ?? match[3];
  const handle = match[2] ?? null;
  if (!ID_SHAPE.test(id)) {
    problems.push(`posts[${index}]: status id is not 15-20 digits: ${id}`);
    return null;
  }
  return { handle, id, index, raw: text };
}

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main() {
  let sourceText;
  try {
    sourceText = readFileSync(join(BOT_DIR, FILE_NAME), "utf8");
  } catch (err) {
    fail(`cannot read ${FILE_NAME} in ${BOT_DIR}: ${err.message}`);
  }

  let data;
  try {
    data = JSON.parse(sourceText);
  } catch (err) {
    fail(`${FILE_NAME} is not valid JSON: ${err.message}`);
  }
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    fail(`${FILE_NAME} must be a JSON object shaped {"posts": [...]}`);
  }
  if (!Array.isArray(data.posts)) {
    fail(`${FILE_NAME} must hold a "posts" array`);
  }

  const problems = [];
  if (data.posts.length < 1 || data.posts.length > 4) {
    problems.push(
      `posts: expected 1 to 4 posts, found ${data.posts.length}`,
    );
  }

  const parsed = data.posts.map((raw, i) => parseItem(raw, i, problems));

  // The whole list must come from a single X account. Handles compare
  // case-insensitively: X treats @SJWLOWIC and @sjwlowic as one account,
  // so a list mixing cases must not read as two accounts.
  const handles = new Set(
    parsed
      .filter((p) => p !== null && p.handle !== null)
      .map((p) => p.handle.toLowerCase()),
  );
  if (handles.size > 1) {
    problems.push(
      `posts: posts from more than one X account: ${[...handles].join(", ")}`,
    );
  }
  const handleless = parsed.filter((p) => p !== null && p.handle === null);
  if (handleless.length > 0 && handles.size > 0) {
    problems.push(
      `posts: ${handleless.length} post(s) use the /i/web/status/ form, ` +
        `which names no account, so the single-account check cannot cover them`,
    );
  }

  // One status id, one list slot, whatever address form it wears.
  const seenIds = new Map();
  for (const p of parsed) {
    if (p === null) continue;
    if (seenIds.has(p.id)) {
      problems.push(
        `posts: status ${p.id} listed twice (posts[${seenIds.get(p.id)}] and posts[${p.index}])`,
      );
    } else {
      seenIds.set(p.id, p.index);
    }
  }

  // A short summary per post, so the run log shows what was checked.
  // The handle prints as written in POSTS.json, not lowercased.
  for (const p of parsed) {
    if (p === null) continue;
    console.log(
      `post ${p.index + 1}/${parsed.length}: @${p.handle ?? "?"} status ${p.id}`,
    );
  }

  if (problems.length > 0) {
    for (const problem of problems) console.error(`error: ${problem}`);
    console.error(`validation failed: ${problems.length} problem(s)`);
    process.exit(1);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  const outPath = join(OUTPUT_DIR, FILE_NAME);
  writeFileSync(outPath, sourceText);
  const readBack = readFileSync(outPath, "utf8");
  if (readBack !== sourceText) {
    fail(`${outPath} read back differs from ${FILE_NAME}`);
  }
  console.log(
    `OK: ${parsed.length} post(s) from @${[...handles][0] ?? "?"} copied to ` +
      `${outPath} (${Buffer.byteLength(sourceText, "utf8")} bytes, verified)`,
  );
}

main();
