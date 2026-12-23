import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One line, at most 160 characters: the excuse itself.
const line =
  "I missed my bus holding coffee in both hands, so I couldn't wave it down—I just stood there applauding it.";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
