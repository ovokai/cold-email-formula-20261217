import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const formula = `SUBJECT (pick one):
1. {{firstName}}, quick idea for {{company}}
2. {{triggerEvent}} -> one fix
3. 27 seconds?

Hi {{firstName}} - saw {{company}} {{triggerEvent: e.g. opened 3 AE roles}}. Teams at that stage usually lose {{painMetric: e.g. 30% of replies}} to slow follow-up, not bad copy.

We help teams like {{peerCompany}} fix that by {{mechanism: auto-drafting follow-ups reps approve in one click}}. {{peerCompany}} cut response time from {{before}} to {{after}} in {{timeframe}}, no new headcount.

Worth a look? I'll send a 2-minute teardown of your current sequence - no call needed. Reply "send" and it's yours.

- {{senderName}}, {{title}}
P.S. Wrong person? Point me to whoever owns {{area}} and I'll close the loop.

BUMP (day 3, same thread):
{{firstName}} - floating this up. Want the teardown, or should I park it till {{nextQuarter}}?`;

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  if (existsSync("/output")) return "/output";
  return join(process.cwd(), "out");
}

if (formula.length > 1000) {
  throw new Error(`formula too long: ${formula.length} > 1000`);
}

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const target = join(outDir, "entry.txt");
writeFileSync(target, formula + "\n", "utf8");
chmodSync(target, 0o644);
console.log(`wrote ${target} (${formula.length} chars)`);
