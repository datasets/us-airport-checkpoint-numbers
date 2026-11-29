// Build data/checkpoint-numbers.csv from the TSA pages saved in archive/.
// Plain Node (18+), no dependencies. Deterministic: same archive in, same CSV out.
//
// Source: TSA, "TSA checkpoint travel numbers" (https://www.tsa.gov/travel/passenger-volumes
// and /travel/passenger-volumes/<year>), saved by scripts/fetch.mjs. Each page has one
// two-column table, "Date" (M/D/YYYY) and "Numbers" (with thousands commas).
// Licence: US federal government work, public domain (17 U.S.C. 105); see archive/PROVENANCE.md.
//
// Run from the dataset root: node scripts/build.mjs

import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const files = readdirSync("archive").filter((f) => /^tsa-passenger-volumes-(\d{4}|current)\.html$/.test(f)).sort();
const rows = new Map();
for (const f of files) {
  const html = readFileSync(`archive/${f}`, "utf8");
  const tables = html.match(/<table[\s\S]*?<\/table>/gi) || [];
  if (tables.length !== 1) throw new Error(`${f}: expected 1 table, found ${tables.length}`);
  const t = tables[0];
  const head = [...t.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => m[1].replace(/<[^>]+>/g, "").trim());
  if (head.join("|") !== "Date|Numbers") throw new Error(`${f}: unexpected header ${head.join("|")}`);
  const pageYear = f.match(/(\d{4})/)?.[1];
  let years = new Set();
  for (const tr of t.match(/<tr[\s\S]*?<\/tr>/gi) || []) {
    const cells = [...tr.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => m[1].replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim());
    if (!cells.length) continue;
    if (cells.length !== 2) throw new Error(`${f}: row with ${cells.length} cells: ${cells}`);
    const d = cells[0].match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (!d) throw new Error(`${f}: bad date ${cells[0]}`);
    if (!/^\d{1,3}(,\d{3})*$/.test(cells[1])) throw new Error(`${f}: bad number ${cells[1]} on ${cells[0]}`);
    const date = `${d[3]}-${d[1].padStart(2, "0")}-${d[2].padStart(2, "0")}`;
    const dt = new Date(date + "T00:00:00Z");
    if (isNaN(dt) || dt.toISOString().slice(0, 10) !== date) throw new Error(`${f}: invalid date ${cells[0]}`);
    if (pageYear && d[3] !== pageYear) throw new Error(`${f}: date ${date} outside page year`);
    years.add(d[3]);
    const n = Number(cells[1].replace(/,/g, ""));
    if (rows.has(date) && rows.get(date) !== n) throw new Error(`${date}: conflicting values ${rows.get(date)} and ${n}`);
    rows.set(date, n);
  }
  if (!pageYear && years.size > 1) throw new Error(`${f}: current page spans years ${[...years]}`);
  if (pageYear && years.size !== 1) throw new Error(`${f}: no rows`);
}

const dates = [...rows.keys()].sort();
const first = dates[0], last = dates.at(-1);
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const out = [];
const missing = [];
for (let t = Date.parse(first + "T00:00:00Z"); t <= Date.parse(last + "T00:00:00Z"); t += 86400000) {
  const date = new Date(t).toISOString().slice(0, 10);
  if (!rows.has(date)) { missing.push(date); continue; }
  out.push([date, DAYS[new Date(t).getUTCDay()], rows.get(date)]);
}
if (first !== "2019-01-01") throw new Error(`series should start 2019-01-01, starts ${first}`);
if (missing.length) throw new Error(`missing days: ${missing.join(" ")}`);

writeFileSync("data/checkpoint-numbers.csv", ["date,weekday,screened", ...out.map((r) => r.join(","))].join("\n") + "\n");
console.log(`wrote data/checkpoint-numbers.csv: ${out.length} days, ${first} to ${last}, ${missing.length} missing`);
