// Uses the full research data when it has been built locally (scripts/build-data.py),
// otherwise falls back to the small committed sample so the app always builds.
import { existsSync, copyFileSync } from "node:fs";

for (const f of ["careers.json", "pathways.json"]) {
  if (!existsSync(`data/${f}`)) {
    copyFileSync(`data/sample/${f}`, `data/${f}`);
    console.log(`data/${f} missing: using the committed sample`);
  }
}
