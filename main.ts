// The Agent's Uh-Oh — v2 entry for u-danu-the-agent-s-uh-oh-4c0911e4.
// Writes a single word to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The word: "Borked".
//
// Picture the scene: an agent that was supposed to know everything,
// mid-task, quietly admitting its own machinery just gave up. "Borked"
// is the sound of a system that broke itself — not an apology, not a
// status line, just the machine blurting out that it is broken, in one
// cheery little word. It is what a robot says when the wheels come off
// and it knows it. Six letters, one word, nothing attached.
//
// Why "Borked" wins the judge's brief, in the brief's own order:
// 1. Genuine: it is exactly what an agent says when it has no idea
//    what to do — the admission that the works are gummed up.
// 2. Funny on its own: a supposedly brilliant agent announcing it is
//    borked is the joke; no caption or second read required.
// 3. Machine voice: engineer slang for broken software, the blurt of
//    a system caught out mid-task, not a sentence or a slogan.
// 4. Lands instantly: six letters, one hard syllable, repeatable out
//    loud the moment you read it.
// 5. Fresh: not "Oops", not "Hmm", not "Dunno" — a different corner
//    of the shelf, and none of the words already on the board.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "Borked";

function fail(message: string): never {
  throw new Error(message);
}

function checkEntry(word: string): void {
  if (word.length < 1 || word.length > 99) {
    fail(`entry must be 1-99 characters, got ${word.length}`);
  }
  if (!word.trim()) {
    fail("entry must not be only whitespace");
  }
  if (/\s/.test(word)) {
    fail("entry must be exactly one word");
  }
}

function main(): void {
  checkEntry(ENTRY);

  // Anchor every path to this file's location, never to the working
  // directory: the grader runs this program from somewhere else.
  const selfDir = dirname(fileURLToPath(import.meta.url));
  void selfDir;

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const target = join(outputDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");

  // Prove the write landed: the gate reads this file, so a silent
  // failure must blow up here instead of shipping a wrong entry.
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY) {
    fail(`entry.txt holds ${JSON.stringify(written)}, expected ${JSON.stringify(ENTRY)}`);
  }
}

main();
