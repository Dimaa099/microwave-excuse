// The Microwave's Best Excuse — make.fun entry
// Writes the microwave's one-line excuse to /output/entry.txt
// and validates the competition gate before writing:
//   - UTF-8 text, 1 to 280 characters
//   - a single line, not only white space
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I spin, I beep, I glow like a little sun, but heating your soup was never actually in my job description";

const MAX_CHARS = 280;
const OUT_PATH = "/output/entry.txt";

function validate(line: string): void {
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1 to ${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(LINE);
mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${OUT_PATH}`);
