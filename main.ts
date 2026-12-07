import * as fs from "node:fs";
import * as path from "node:path";

const entry =
  "2027: the pawn-shop queue in Cleveland wraps the block, jobless rate hits 11.4%, and a father mutters, 'We can't afford milk anymore.'";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(path.join("/output", "entry.txt"), entry, "utf8");
