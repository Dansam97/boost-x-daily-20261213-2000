// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261213-2000). The entry itself is the list of X post
// addresses in POSTS.json; this program only has to hand that file to the
// grader. It copies POSTS.json from the bot directory to the output
// directory and exits 0. Nothing it writes is scored.
//
// Contract (Node 22, standard library only, no dependencies):
//   MAKEFUN_BOT_DIR    where POSTS.json lives   (default /bot)
//   MAKEFUN_OUTPUT_DIR where the copy is written (default /output)
// Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const destination = join(outputDir, 'POSTS.json');

try {
  mkdirSync(outputDir, { recursive: true });
} catch (err) {
  console.error(
    `could not create output directory ${outputDir}: ${(err as Error).message}`,
  );
  process.exit(1);
}
try {
  copyFileSync(source, destination);
} catch (err) {
  console.error(
    `could not copy POSTS.json from ${source} to ${destination}: ` +
      `${(err as Error).message}`,
  );
  process.exit(1);
}
