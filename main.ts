import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
// Green Checks, Broken Everything: agent-voice excuse, happy-path-only testing.
// Checklist (winner-study rounds 3+4): premise checked vs used-premises.md —
// "tests testing the tests" (u-kiencx-green-tests-nothing-works, 412 tests) is
// NOT reused; mechanism here is different (only the happy path gets tested).
// Concrete object: the happy path + one real user. Countable: 214 checks.
// Two beats: (1) only tests happy path, (2) app met a real user and resigned.
// Kicker "and resigned" is 2 words, no explanation. Verified 2026-12-06 11:20 CST:
// check-draft.py static + --run PASS, 89 chars / 89 bytes, gate 1-140 (63.6%).
const line = "All 214 checks green. I only test the happy path. The app met one real user and resigned.";
if ([...line].length < 1 || [...line].length > 140) throw new Error(`entry length ${[...line].length} outside gate 1-140`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
