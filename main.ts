import { mkdirSync, writeFileSync } from "node:fs";

// One-liner entry: the Friday afternoon alibi.
const LINE =
  "Friday 4:52 PM: the garbage collector took prod. Next run: Monday. Ticket #4821: 'expected behavior'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
