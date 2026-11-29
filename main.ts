// nine-seconds: hand in the X post for the "Nine seconds before the deadline"
// bounty. The entry is the post itself; this program only carries POST.json
// from the repository to the grader's output directory, byte for byte.
// It reads nothing else, writes nothing else, and prints nothing on success.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_FILE = 'POST.json';

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

async function main(): Promise<void> {
  const source = join(BOT_DIR, POST_FILE);
  const target = join(OUTPUT_DIR, POST_FILE);

  let bytes: Buffer;
  try {
    bytes = await readFile(source);
  } catch (err) {
    fail(`cannot read ${source}: ${(err as Error).message}`);
  }

  try {
    JSON.parse(bytes.toString('utf8'));
  } catch {
    fail(`${source} is not valid JSON`);
  }

  await mkdir(OUTPUT_DIR, { recursive: true });
  await writeFile(target, bytes);
}

await main();
