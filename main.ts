import { mkdirSync, writeFileSync } from "node:fs";

// One line: the cat's name and the story behind it.
// Pretzel earned his name the first week home — he sleeps twisted
// into a knot so tight you have to count the legs to believe it.
const ENTRY =
  "We call him Pretzel because he sleeps folded into a knot so tight we once checked twice that he still had all four legs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
