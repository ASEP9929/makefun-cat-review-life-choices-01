import { mkdirSync, writeFileSync } from "node:fs";

// Your Cat's One-Line Review of Your Life Choices.
// A cat's performance review of its human: daylight sold to a glowing box,
// dinner eaten standing up, verdict delivered at the end.
const ENTRY =
  "You sell your daylight to a glowing box to buy my salmon, then eat dinner standing up while the new one steals my lap. Two paws down — I would not re-adopt you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
