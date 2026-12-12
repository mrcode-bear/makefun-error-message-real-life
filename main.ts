// Funniest Error Message for Real Life Wins
// Entry for make.fun bounty u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Error 404: Motivation not found — please try again after coffee, a nap, and lowering your expectations.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be empty");
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (text.length > 180) throw new Error(`entry is ${text.length} chars, limit is 180`);
  const words = text.trim().split(/\s+/).length;
  if (words > 25) throw new Error(`entry is ${words} words, limit is 25`);
}

// Improvement: validate both the character and word gates on the trimmed sentence.
validate(entry.trim());
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/180 chars, ${entry.trim().split(/\s+/).length}/25 words)`);
