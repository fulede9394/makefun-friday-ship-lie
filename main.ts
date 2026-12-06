// Friday Ship Lie-Off entry.
//
// The program emits one line: the lie a tired developer tells
// themselves right before shipping on a Friday afternoon.
// The line lives inside the config object below so the text and
// the output location travel together as one little record.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const fridayConfession = {
  // A bug that only reproduces on Fridays is a Monday problem, not a shipping blocker.
  // The lie itself — kept short enough to fit the 140-char gate.
  text: "The failing test only fails on Fridays, so by Monday it will have fixed itself \u2014 ship it.",
  destination: "/output/entry.txt",
} as const;

function validate(candidate: string): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (trimmed.length > 140) {
    throw new Error(`entry line is ${trimmed.length} chars, over the 140-char limit`);
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  return trimmed;
}

async function publish(confession: typeof fridayConfession): Promise<void> {
  const line = validate(confession.text);
  await mkdir(dirname(confession.destination), { recursive: true });
  await writeFile(confession.destination, line + "\n", "utf8");
  console.log(`wrote ${line.length} chars to ${confession.destination}`);
}

await publish(fridayConfession);
