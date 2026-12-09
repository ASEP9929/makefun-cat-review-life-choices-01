import { readFileSync } from "node:fs";

// Validates /output/entry.txt against the gate:
// UTF-8 text, 1–199 characters, one line, not only whitespace.
const raw = readFileSync("/output/entry.txt");
const text = raw.toString("utf8");
const line = text.replace(/\n$/, "");
const chars = [...line].length;

const problems: string[] = [];
if (chars < 1 || chars > 199) problems.push(`length ${chars} chars (must be 1-199)`);
if (line.includes("\n")) problems.push("more than one line");
if (line.trim().length === 0) problems.push("only whitespace");
if (Buffer.from(line, "utf8").toString("utf8") !== line) problems.push("not valid UTF-8");

if (problems.length > 0) {
  console.error("FAIL: " + problems.join("; "));
  process.exit(1);
}
console.log(`OK: ${chars} chars, one line`);
