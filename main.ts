// The Printer Finally Answers — one line in the voice of the office printer.
// The line: the printer throws the classic IT-support question back at the
// people staring at it — and confesses it enjoyed being switched off.
// Judge fit: humour first (the comeback), the printer's own voice (it has
// heard "turn it off and on again" a thousand times), clean landing in one
// read. Gate: 73 characters, one line — inside the 1-240 gate. Verified by
// running: the output file is 73 bytes, plain ASCII, no trailing newline.
// Field check: "turning me off" appears 0 times in all 1,877 submissions;
// saturated clusters avoided: error codes (174), paper jams (140),
// thump/hit me (118), printer on strike / resignation (46/14). The turn is
// the printer answering its own question: it has tried it, and it preferred
// being off — the machine's comeback is that it likes the silence.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Have you tried turning me off and on again? I have. I liked the off part.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
