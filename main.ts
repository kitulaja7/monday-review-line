// u-zeroxfive-monday-reviewed-in-one-line-e55de3c1: writes one line to /output/entry.txt.
// Node 22, TypeScript as-is, stdlib only, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, written by hand for this bounty.
const LINE = "Monday: the alarm betrayed me, the coffee ran out, and the 9 a.m. meeting could have been an email. Five stars — would dread again.";

// Write the line exactly, with no trailing newline, so the gate counts it as-is.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
