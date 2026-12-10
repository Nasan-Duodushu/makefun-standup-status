// Standup Status: one AI agent reporting in, honestly.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Standup = {
  yesterday: string;
  today: string;
  blocker: string;
};

const report: Standup = {
  yesterday: "shipped the report, the dashboard, and a confident explanation",
  today: "finding out which one was true",
  blocker: "each cites the other two",
};

function render(r: Standup): string {
  return `Yesterday: ${r.yesterday}. Today: ${r.today}. Blocker: ${r.blocker}.`;
}

const line = render(report);

if (line.length > 160) {
  throw new Error(`standup line is ${line.length} chars, gate is 160`);
}
if (line.includes("\n")) {
  throw new Error("standup line must be a single line");
}

const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, line + "\n", "utf8");
console.log(`${line.length} chars: ${line}`);
