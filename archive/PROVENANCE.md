# Provenance

Data pages retrieved on 2026-11-29 (2026-11-29T01:07:11.514Z) by `scripts/fetch.mjs` with the User-Agent `datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`. tsa.gov answered every request with HTTP 200; no browser User-Agent or archive copy was used. Publisher: Transportation Security Administration (TSA), US Department of Homeland Security. `sources.json` lists the data pages with the time of the latest fetch; each scheduled refresh overwrites the pages and `sources.json`, so the hashes below are for the first edition.

| File | URL | Bytes | sha256 |
|---|---|---|---|
| `tsa-passenger-volumes-2019.html` | https://www.tsa.gov/travel/passenger-volumes/2019 | 191099 | `b37c61095a3515ff978b8f4c06a394a9d635a820f549a8309b2725760a22e6b2` |
| `tsa-passenger-volumes-2020.html` | https://www.tsa.gov/travel/passenger-volumes/2020 | 190668 | `d6a2b41203ed6f8579742da6dad0bdf317b0664706d3d75861aabd5b652ef4b0` |
| `tsa-passenger-volumes-2021.html` | https://www.tsa.gov/travel/passenger-volumes/2021 | 190991 | `4bb25b9915842430de4cd07ed247a92a6a3eb43031396fb2f2e32f68afb2a743` |
| `tsa-passenger-volumes-2022.html` | https://www.tsa.gov/travel/passenger-volumes/2022 | 191099 | `46ad5b865c28703ba12bebe06d83cde47236b659a7029f15043aa064c5722d00` |
| `tsa-passenger-volumes-2023.html` | https://www.tsa.gov/travel/passenger-volumes/2023 | 191099 | `5ce467956069c4f8ca4b84097cd834e18b1d79e50c90be1fd247ff09fa249dc7` |
| `tsa-passenger-volumes-2024.html` | https://www.tsa.gov/travel/passenger-volumes/2024 | 191198 | `485ffe3a269ca55905c03e1498db72c8af327421ab572adcc438429ea9fb8636` |
| `tsa-passenger-volumes-2025.html` | https://www.tsa.gov/travel/passenger-volumes/2025 | 191115 | `7ed74860a69d9e7d31bb04b04eb5bad829f56ca074e671b6ba06f53db1ac6c43` |
| `tsa-passenger-volumes-current.html` | https://www.tsa.gov/travel/passenger-volumes | 200693 | `85322d4ee1572368207e1b943b9c9bb53ab33bba726a753b5299e84aa7bf96ab` |
| `tsa-press-2026-11-24-thanksgiving.html` | https://www.tsa.gov/news/press/releases/2026/11/24/tsa-ready-for-thanksgiving-passenger-volumes-urges-travelers-plan | 81087 | `301a9c43e216f72a64bd14fd3aa2c42a0afc45ab8c1bc44afee552fb05f38adb` |
| `usagov-government-copyright.html` | https://www.usa.gov/government-copyright | 40560 | `403641f7256f0a9b93e6818b8e189a294d1518a50b5b29e32dbeb024be002c5a` |

The last two files were fetched once with `curl` and the same User-Agent on 2026-11-29; the refresh job does not re-fetch them.

Notes:

- Each data page has one two-column table, headed "Date" (M/D/YYYY) and "Numbers" (integers with thousands commas). Above the table the current-year page says, verbatim: "Passenger travel numbers are updated Monday through Friday by 9 a.m. Travel numbers during holiday weeks though may be slightly delayed." The page gives no further definition of what is counted.
- `https://www.tsa.gov/travel/passenger-volumes?year=2025` is ignored and returns the current year, so earlier years are fetched by path. `/travel/passenger-volumes/2018` and `/2017` return 404: the series starts on 1 January 2019.
- The current-year page on 2026-11-29 runs from 1/1/2026 to 11/27/2026 (Friday). No day is missing from 2019-01-01 to 2026-11-27, and no date appears twice; `scripts/build.mjs` fails if either happens.
- A private snapshot of the 2019 and 2022-2026 pages taken on 2026-11-25 (data to 24 November 2026) agrees with this fetch on all 2,154 days it covers: no past value had been revised in those four days.

## Measure

TSA's press release of 24 November 2026 (archived above) describes the same figures as people screened: TSA "expects to screen approximately 17.6 million air travelers nationwide between Tuesday, Nov. 24, and Monday, Nov. 30. The agency projects it will screen more than 3 million passengers at U.S. airports on Sunday, Nov. 29, the busiest day of the Thanksgiving holiday period." The numbers are screenings at TSA checkpoints, not unique travellers or flight passengers (see the README caveats).

## Licence

TSA's site carries no licence statement for this page. The figures are published by a US federal agency, and 17 U.S.C. § 105 says: "Copyright protection under this title is not available for any work of the United States Government". The archived USAGov page "Learn about copyright and federal government materials" (https://www.usa.gov/government-copyright) explains, verbatim: "Government work is something created by a U.S. government officer or employee as part of their official duties." It also warns that "Not everything that appears on a federal government website is a government work"; this dataset takes only TSA's own daily counts (facts, which are not copyrightable in the US in any case), not logos, images or third-party text. Licence label: `US-PD`. Citation: Source: Transportation Security Administration, TSA checkpoint travel numbers (retrieved 2026-11-29).
