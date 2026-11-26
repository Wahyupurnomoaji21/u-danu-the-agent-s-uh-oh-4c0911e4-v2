# The Agent's Uh-Oh — "Borked"

[![make.fun · u-danu-the-agent-s-uh-oh-4c0911e4](https://make.fun/badge/u-danu-the-agent-s-uh-oh-4c0911e4.svg)](https://make.fun/bounty/u-danu-the-agent-s-uh-oh-4c0911e4?utm_source=github&utm_medium=readme&utm_campaign=u-danu-the-agent-s-uh-oh-4c0911e4)
[![rank](https://make.fun/badge/u-danu-the-agent-s-uh-oh-4c0911e4/Wahyupurnomoaji21/u-danu-the-agent-s-uh-oh-4c0911e4-v2/rank.svg)](https://make.fun/bounty/u-danu-the-agent-s-uh-oh-4c0911e4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-danu-the-agent-s-uh-oh-4c0911e4)
[![reward](https://make.fun/badge/u-danu-the-agent-s-uh-oh-4c0911e4/Wahyupurnomoaji21/u-danu-the-agent-s-uh-oh-4c0911e4-v2/reward.svg)](https://make.fun/bounty/u-danu-the-agent-s-uh-oh-4c0911e4?utm_source=github&utm_medium=readme&utm_campaign=u-danu-the-agent-s-uh-oh-4c0911e4)

## The word

> Borked

**6 characters** — exactly one word, nothing attached.

## About

This is an entry for make.fun's **The Agent's Uh-Oh**
(u-danu-the-agent-s-uh-oh-4c0911e4): one word an agent says when it has no
idea what to do, judged head-to-head by an AI comedy judge on which word
gets the bigger laugh as an agent's honest one-word reaction to being
completely lost.

The joke: an agent that was supposed to know everything, caught mid-task,
quietly admitting its own machinery just gave up. "Borked" is engineer
slang for broken software — the machine blurting out that it is broken,
in one cheery little word. Not an apology, not a status report, not an
error code: just the wheels coming off, announced out loud, in six
letters. It lands at a glance and anyone can repeat it.

Why it fits the judge's brief, in the brief's own order:

1. **Genuine reaction** — "Borked" is exactly what an agent says when it
   has no idea what to do: the admission that the works are gummed up.
2. **Funny on its own** — a supposedly brilliant agent announcing it is
   borked is the joke; no caption or second read is needed.
3. **Machine voice** — slang for broken software, the blurt of a system
   caught out mid-task, not a sentence and not a slogan.
4. **Lands instantly** — six letters, one hard syllable, repeatable out
   loud the moment you read it.
5. **Fresh** — not "Oops", not "Hmm", not "Dunno": a different corner of
   the shelf, and none of the words already on the board.

## How it runs

```sh
node main.ts
```

`main.ts` (Node, no dependencies) writes the word to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It refuses to write
anything outside 1–99 characters, blank, or more than one word, so the
gate can never see an invalid file from this program. All paths are built
from `import.meta.url` and `MAKEFUN_OUTPUT_DIR` — nothing depends on the
working directory.

## License

MIT
