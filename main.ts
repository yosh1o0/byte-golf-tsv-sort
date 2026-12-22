import { readFileSync, writeFileSync, readdirSync } from "node:fs";

// TSV sort by column two, readable first version.
// Digit runs compare numerically, other characters by code unit,
// and equal keys keep their input order through the stable sort.
const inputName = readdirSync("/input")[0];
const rawText = readFileSync("/input/" + inputName, "utf8");
const bodyText = rawText.endsWith("\n") ? rawText.slice(0, -1) : rawText;
const rows = bodyText === "" ? [] : bodyText.split("\n");

function secondField(row: string): string {
  const parts = row.split("\t");
  return parts.length > 1 ? parts[1] : "";
}

// Revision: padding every digit run to width 99 makes plain string
// order match numeric-aware order, so the comparator collapses to
// one key function and the stable sort keeps ties in input order.
const sortKey = (row: string) =>
  secondField(row).replace(/\d+/g, (run) => run.padStart(99, "0"));
rows.sort((r1, r2) => {
  const k1 = sortKey(r1);
  const k2 = sortKey(r2);
  return k1 < k2 ? -1 : k1 > k2 ? 1 : 0;
});
const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync("/output/" + outputName, rows.join("\n") + (rows.length ? "\n" : ""));
