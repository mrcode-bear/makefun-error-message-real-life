#!/bin/sh
# Gate test: real-life error message, one sentence, at most 25 words and 180 chars.
set -eu
cd "$(dirname "$0")"
node main.ts
python3 - <<'PY'
text = open("/output/entry.txt", encoding="utf-8").read().strip()
assert text, "entry is empty"
assert "\n" not in text, "entry must be one line"
assert len(text) <= 180, f"entry is {len(text)} chars, limit 180"
words = text.split()
assert len(words) <= 25, f"entry is {len(words)} words, limit 25"
assert "error" in text.lower(), "entry should read like an error message"
print(f"PASS error-message gate ({len(text)}/180 chars, {len(words)}/25 words)")
PY
