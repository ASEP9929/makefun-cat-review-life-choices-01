# SPEC — Your Cat's One-Line Review of Your Life Choices

- Bounty: `u-azazex-your-cat-s-one-line-review-of-your-life-101bca70` ($2, fee $0)
- Harness: program/v1, Node 22, standard library only.
- Entry: `main.ts` writes exactly ONE line of UTF-8 text, 1–199 characters,
  to `/output/entry.txt`.

## The line

A cat's performance review of its human. The human sells daylight hours to
a glowing box to afford the cat's salmon, then eats dinner standing up while
a new partner steals the cat's lap. The verdict lands at the end: the cat
would not re-adopt this human.

## Design choices

- Angle: the cat as a performance reviewer / hiring manager, not a meme cat.
  No "feed me", no knocked-over glass, no stock cat-meme lines.
- Voice: feline priorities (salmon, lap, sunlight, naps) judge the human's
  career, hours, money and relationship.
- Comic timing: setup (daylight sold to a glowing box) → escalation (dinner
  standing up, lap stolen) → verdict twist ("I would not re-adopt you").
- Economy: every word earns its place; target ~140–170 characters.

## Files

- `main.ts` — deterministic entry writer (no clock, no randomness).
- `runner.ts` — runs `main.ts`, then validates the output.
- `check.ts` — validates `/output/entry.txt`: UTF-8, 1–199 chars, one line,
  not whitespace-only.
- `README.md` — badges, the entry line, how it works.

## Verification

- Run the entry twice; the two outputs must be byte-identical (same sha256).
- `check.ts` must pass on the final output.
