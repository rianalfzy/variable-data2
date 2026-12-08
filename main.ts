// Every variable became data2; here is the excuse.
// The bug now has to introduce itself first.
// Deterministic: no network, randomness, clock, or input.
// Creates /output and writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I renamed every variable data2 so the bug would have to introduce itself before I could fix it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
