// Funniest Error Message for Real Life Wins
// Entry for make.fun bounty u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b.
// Writes exactly one text (at most 180 characters) to /output/entry.txt.
// The text is the whole entry: no trailing newline, so the file's
// character count is exactly the text's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "ERROR 0x00000409: Your motivation failed to start because Monday loaded before coffee, so please restart your willpower and try again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
