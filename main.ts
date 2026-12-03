// One Pound, One Perfect Banana Cake — the whole five-pound recipe on
// one line: a pound each of flour, butter, sugar, eggs and very ripe
// bananas, mashed, mixed, baked in a loaf tin, sliced, and shared with
// nobody. Writes the recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR),
// then chmods it 0644 so the grader can read it whatever the umask is.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = [
  "Flour 1lb/454g, butter 1lb/454g, sugar 1lb/454g, eggs 1lb/454g,",
  "very ripe bananas 1lb/454g: mash, mix, bake 175\u00b0C in a loaf tin",
  "for 60 minutes, slice, deny sharing.",
].join(" ");

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, line + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(file, 0o644);
