// Download TSA's "TSA checkpoint travel numbers" pages into archive/, unchanged.
//   node scripts/fetch.mjs        (no dependencies; Node 18+)
//
// Source: Transportation Security Administration (TSA), US Department of Homeland Security.
//   Current year:   https://www.tsa.gov/travel/passenger-volumes
//   Earlier years:  https://www.tsa.gov/travel/passenger-volumes/<year>   (2019 onward; 2018 and earlier are 404)
// The `?year=` query string on the main page is ignored by tsa.gov, so per-year
// pages are fetched by path. TSA updates the current-year page Monday to Friday
// by 9 a.m. (Eastern), so a weekend's days appear on Monday.
//
// Past years are archived too: TSA can revise a past day, and the build reads
// every year from archive/ so a refresh picks up revisions.

import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ARCHIVE = join(dirname(fileURLToPath(import.meta.url)), "..", "archive");
const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
const BASE = "https://www.tsa.gov/travel/passenger-volumes";
const FIRST_YEAR = 2019;
const thisYear = new Date().getUTCFullYear();

async function get(url, allow404 = false) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    if (res.status === 404 && allow404) return null;
    if (attempt >= 3) throw new Error(`${url}: HTTP ${res.status}`);
    await new Promise((r) => setTimeout(r, 5000 * attempt));
  }
}

const out = { retrieved: new Date().toISOString(), user_agent: UA, files: [] };
const pages = [];
for (let y = FIRST_YEAR; y < thisYear; y++) pages.push([`tsa-passenger-volumes-${y}.html`, `${BASE}/${y}`]);
pages.push([`tsa-passenger-volumes-current.html`, BASE]);
for (const [name, url] of pages) {
  // Just after New Year TSA may not yet have a page for the year that just ended
  // (it is still on the main page then), so a 404 is allowed for that year only.
  const buf = await get(url, url.endsWith(`/${thisYear - 1}`));
  if (!buf) { console.log(`${name}: 404, not yet published; skipped`); continue; }
  const text = buf.toString("utf8");
  if (!text.includes("TSA checkpoint travel numbers") || !/<table/i.test(text)) throw new Error(`${name}: no checkpoint table`);
  writeFileSync(join(ARCHIVE, name), buf);
  const sha256 = createHash("sha256").update(buf).digest("hex");
  out.files.push({ name, url, bytes: buf.length, sha256 });
  console.log(`${name}  ${buf.length} bytes  sha256 ${sha256}`);
}
writeFileSync(join(ARCHIVE, "sources.json"), JSON.stringify(out, null, 2) + "\n");
