// Run after every change: node check.mjs
// Checks library.json and fills in each file's size and a short code for what's in it, so screens notice a changed clip.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";

const at = new URL("./", import.meta.url);
const library = JSON.parse(readFileSync(new URL("library.json", at), "utf8"));
const wrong = [];
const used = new Set();
const file = (path, where) => {
  used.add(path);
  if (!/^[a-z0-9/-]+\.(mp4|jpg|m4a)$/.test(path)) wrong.push(`${where}: "${path}" can only have small letters, digits and dashes`);
  else if (!existsSync(new URL(path, at))) wrong.push(`${where}: there's no ${path}`);
  else return new URL(path, at);
};
const languages = new Set(library.languages.map((l) => l.id));
const sets = new Set(library.sets.map((s) => s.id));
const words = (of, where) => {
  if (!of.words?.en?.name) wrong.push(`${where} needs an English name`);
  for (const [language, w] of Object.entries(of.words ?? {})) {
    if (!languages.has(language)) wrong.push(`${where} has words in "${language}", which isn't in "languages"`);
    for (const kind of ["audio", "story"]) if (w[kind]) file(w[kind], where);
  }
};
for (const s of library.sets) {
  file(s.cover, s.id);
  words(s, s.id);
}
const ids = new Set();
for (const c of library.cards) {
  if (ids.has(c.id)) wrong.push(`${c.id} is there twice`);
  ids.add(c.id);
  if (!sets.has(c.set)) wrong.push(`${c.id} is in the set "${c.set}", which doesn't exist`);
  if (!(c.ages?.length === 2 && c.ages.every(Number.isInteger) && c.ages[0] <= c.ages[1])) wrong.push(`${c.id} needs "ages": the first and the last, like [2, 5]`);
  words(c, c.id);
  file(c.still, c.id);
  const video = file(c.video, c.id);
  if (!video) continue;
  c.bytes = statSync(video).size;
  c.rev = createHash("sha256").update(readFileSync(video)).digest("hex").slice(0, 8);
}
for (const name of readdirSync(at, { recursive: true }).map(String))
  if (!name.startsWith(".git") && /\.(mp4|jpg|m4a)$/.test(name) && !used.has(name)) wrong.push(`${name} isn't in library.json`);
if (wrong.length) {
  console.error(wrong.join("\n"));
  process.exit(1);
}
const list = (items) => `[\n    ${items.map((x) => JSON.stringify(x)).join(",\n    ")}\n  ]`;
writeFileSync(new URL("library.json", at), `{\n  "version": ${library.version},\n  "languages": ${list(library.languages)},\n  "sets": ${list(library.sets)},\n  "cards": ${list(library.cards)}\n}\n`);
const total = library.cards.reduce((sum, c) => sum + c.bytes, 0);
console.log(`${library.cards.length} cards in ${library.sets.length} sets, ${Math.round(total / 1e6)} MB of video`);
for (let age = 1; age <= 12; age++) console.log(`age ${age}: ${library.cards.filter((c) => c.ages[0] <= age && age <= c.ages[1]).length}`);
