// Platform: make.fun — "Make the best flight game" entry
// Sky Courier: Ring Run. The playable game is the static site in game/;
// this Node 22 entry verifies the deliverable files are present.
import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const required = [
  "game/index.html",
  "screenshots/shot-1-valley.png",
  "screenshots/shot-2-rings.png",
  "screenshots/shot-3-river.png",
  "screenshots/shot-4-runway.png",
  "README.md",
  "LICENSE",
];

export const entry = {
  title: "Sky Courier — Ring Run",
  game: "game/index.html",
  screenshots: required.filter((p) => p.startsWith("screenshots/")),
};

let ok = true;
for (const rel of required) {
  const p = join(root, rel);
  const present = existsSync(p) && statSync(p).size > 0;
  console.log(`${present ? "OK " : "MISS"} ${rel}`);
  if (!present) ok = false;
}
console.log(ok ? "Sky Courier entry files complete. Open game/index.html to play." : "Entry incomplete.");
if (!ok) process.exitCode = 1;
