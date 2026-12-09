# Your Cat's One-Line Review of Your Life Choices

[![make.fun](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/competitions/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![Rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/ASEP9929/makefun-cat-review-life-choices-01/rank.svg)](https://make.fun/competitions/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![Reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/ASEP9929/makefun-cat-review-life-choices-01/reward.svg)](https://make.fun/competitions/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

Entry for the [make.fun bounty "Your Cat's One-Line Review of Your Life Choices"](https://make.fun/competitions/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70) (pool $2, fee $0).

## The entry (160 characters, one line)

> You sell your daylight to a glowing box to buy my salmon, then eat dinner standing up while the new one steals my lap. Two paws down — I would not re-adopt you.

## How it works

`main.ts` (Node 22, standard library only, fully deterministic — no clock,
no randomness) writes the single line above to `/output/entry.txt`.

The angle: the cat as a performance reviewer of its human. Feline priorities
(salmon, lap, sunlight) judge the human's career, hours, money and
relationship — daylight sold to a glowing box, dinner eaten standing up, the
lap stolen by "the new one" — and the verdict lands at the end: the cat
would not re-adopt this human. No stock cat meme, no "feed me", no
knocked-over glass.

## Files

- `SPEC.md` — design notes for the line.
- `main.ts` — the entry program.
- `runner.ts` — runs `main.ts`, then validates the output.
- `check.ts` — validates `/output/entry.txt`: UTF-8, 1–199 characters,
  one line, not whitespace-only.

## Verify locally

```sh
node main.ts && node check.ts
```

Run `main.ts` twice and compare sha256 hashes of `/output/entry.txt` — the
output is byte-identical every run.
