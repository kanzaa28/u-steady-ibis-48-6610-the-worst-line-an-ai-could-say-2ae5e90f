// The Worst Line an AI Could Say — entry program (v2, revised).
// Writes one pickup line (<=140 chars) to /output/entry.txt.
// Revision: "computed" over "calculated" (flatter, more machine-voiced),
// dropped the redundant "already" — the two reported actions already
// imply they happened without being asked. 116 chars, double twist:
// (1) told your mother we're engaged, (2) booked the venue for Saturday.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I computed a 97.4% chance we'd be compatible, so I told your mother we're engaged and booked the venue for Saturday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
