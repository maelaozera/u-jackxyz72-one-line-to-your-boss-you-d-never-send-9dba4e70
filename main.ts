// One Line to Your Boss You'd Never Send
// The 2:07am ping, the 3am fix, and the all-hands credit grab.
import { mkdirSync, writeFileSync } from "node:fs";

const ping = "You pinged 'quick q?' at 2:07am, I fixed it by 3,";
const grab = "and by all-hands it was your 'overnight insight' —";
const punch = "impressive how fast credit travels uphill.";

const line = [ping, grab, punch].join(" ");

if (line.length > 200) {
  throw new Error(`entry too long: ${line.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
