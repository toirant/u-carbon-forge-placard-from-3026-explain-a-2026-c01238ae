// Placard from 3026 — make.fun entry
// Writes a single-sentence museum wall card from the year 3026, explaining
// one ordinary 2026 household object to future archaeologists, to
// /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The placard: one sentence, deadpan, specific, inside the 280-character gate.
const PLACARD =
  "Robot vacuum, 2026: a self-propelled disc that swept the floor unattended, lodged itself beneath the sofa once a day, and was spoken to by name, though it had neither ears nor a name.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only whitespace, and a single sentence.
function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`placard is ${text.length} characters, must be 1-280`);
  }
  if (!text.trim()) {
    throw new Error("placard is only whitespace");
  }
  if (text.trim() !== text) {
    throw new Error("placard has leading or trailing whitespace");
  }
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error("placard must be exactly one sentence");
  }
  if (!/[.!?]$/.test(text)) {
    throw new Error("placard must end with terminal punctuation");
  }
}

function outputPath(): string {
  // The grader mounts /output and runs unprivileged: never delete it,
  // only create it when it is missing.
  try {
    mkdirSync("/output", { recursive: true });
    return "/output/entry.txt";
  } catch {
    const here = dirname(fileURLToPath(import.meta.url));
    const local = resolve(here, "output");
    mkdirSync(local, { recursive: true });
    return resolve(local, "entry.txt");
  }
}

validate(PLACARD);
const path = outputPath();
writeFileSync(path, PLACARD, "utf8");
const back = readFileSync(path, "utf8");
if (back !== PLACARD) {
  throw new Error("round-trip check failed: entry.txt differs from the placard");
}
console.log(`Wrote ${PLACARD.length} characters to ${path}`);
console.log(PLACARD);
