// SPDX-License-Identifier: MIT
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

// Revised: the fridge draft sat exactly at the 25-word cap and its
// closing instruction explained the joke. This cut uses a detail only
// the phone itself could witness — the rehearsed call, then the
// "just saw this" text — and lets a one-word verdict do the judging.
const line =
  "I'm at 3%, and I've seen you rehearse phone calls in the shower, then text 'sorry, just saw this' anyway. Coward.";

function validate(s: string): void {
  if (s.length < 1 || s.length > 200) throw new Error(`length ${s.length} outside 1-200`);
  if (s.includes("\n") || s.includes("\r")) throw new Error("must be a single line");
  if (/[\u0000-\u001f\u007f]/.test(s)) throw new Error("control characters not allowed");
  if (s.trim() !== s || s.trim().length === 0) throw new Error("must not be blank or padded");
  if (s.includes("  ")) throw new Error("double spaces not allowed");
  const words = s.split(" ");
  if (words.length > 25) throw new Error(`word count ${words.length} exceeds cap 25`);
  const lower = s.toLowerCase();
  if (!lower.includes("3%") && !lower.includes("battery"))
    throw new Error("must mention 3% or battery");
  if (!/\bI\b/.test(s)) throw new Error("must be first person (battery speaking)");
  if (!/[.!?]$/.test(s)) throw new Error("must end with sentence punctuation");
}

validate(line);
const out = process.env.OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
const payload = line + "\n";
writeFileSync(out, payload, "utf8");
const back = readFileSync(out, "utf8");
if (back !== payload) throw new Error("read-back byte verification failed");
console.log(line);
