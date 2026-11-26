import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Lost Sock Status Update — one status update, exactly as chosen.
// The entry text is fixed: 37 characters, inside the 1-120 gate.
const ENTRY = "MISSING: one sock; washer has priors.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
