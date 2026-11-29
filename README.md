How many people the Transportation Security Administration (TSA) screens at US airport security checkpoints each day, from 1 January 2019 to the latest day TSA has published. One row per day, as published on TSA's "TSA checkpoint travel numbers" pages, with no gaps: 2,888 days from 1 January 2019 to 27 November 2026 in the first edition. Numbers quoted below are for data to 27 November 2026 (fetched 29 November 2026).

Updated weekly by a scheduled job that fetches TSA's pages and rebuilds the table; `archive/sources.json` gives the time of the latest fetch.

## What stands out

The busiest day in the series (1 January 2019 to 27 November 2026) was Sunday 30 November 2025, the Sunday after Thanksgiving, when TSA screened 3,134,613 people. In every year except 2020 the Sunday after Thanksgiving was the busiest day of that year: 2,882,915 in 2019, 2,458,325 in 2021, 2,639,616 in 2022, 2,908,785 in 2023, 3,088,836 in 2024 and 3,134,613 in 2025. (In 2020 the busiest day was 14 February, before the pandemic.)

Around Thanksgiving 2026 (26 November) the picture is mixed. The Wednesday before, 25 November 2026, TSA screened 2,818,714 people, 2.4% more than the Wednesday before Thanksgiving 2025 (2,753,036) and the most for that day in any year since 2019. On Thanksgiving Day itself it screened 1,394,436, 10.6% fewer than on Thanksgiving Day 2025 (1,559,165). TSA expected "more than 3 million" on Sunday 29 November 2026 (press release, 24 November 2026); that day is not in this edition. The busiest 2026 day so far is Thursday 18 June, 2,988,204, 4.9% short of the November 2025 high.

## Data

`data/checkpoint-numbers.csv`: one row per day, from 2019-01-01 to the latest day TSA has published (2,888 rows to 2026-11-27 in the first edition).

- `date`: the day (YYYY-MM-DD), as TSA dates it.
- `weekday`: day of the week (Mon to Sun), worked out from the date for convenience.
- `screened`: TSA's daily "Numbers" for that day, the national total of people screened at TSA security checkpoints, as published on TSA's "TSA checkpoint travel numbers" page for the year.

No days are missing between 1 January 2019 and 27 November 2026. TSA's pages start in 2019; the earlier year pages return "not found".

## Caveats

- **Screenings, not travellers or trips.** The number counts people passing through TSA checkpoints, not passengers on flights. A round trip usually counts twice (once at each end). Passengers connecting between flights without leaving the secure area are not screened again, so they count once per departure airport, not once per flight. Passengers arriving on international flights who connect to a US flight are generally screened again, and so are counted. Airline passenger counts (for example from the Bureau of Transportation Statistics) are higher and are not comparable.
- **TSA publishes no definition on the page.** The page labels the figures only as "Numbers" under the title "TSA checkpoint travel numbers", and TSA's press releases call the same people "air travelers" and "passengers". TSA does not say there whether airline crew, airport and airline staff, or other non-travellers who pass through checkpoints are included, or exactly which lanes are counted. Nor does it say whether crew who use TSA's separate Crewmember Access Point (Known Crewmember) entrances are counted. The total includes all screening lanes at TSA checkpoints (standard and TSA PreCheck); there is no breakdown by lane, airport or hour here. TSA publishes hourly, airport and checkpoint figures as weekly PDF files in its FOIA reading room (https://www.tsa.gov/foia/readingroom), which this dataset does not use.
- **Coverage of airports.** The page gives one national total and does not list the airports behind it, or say whether airports that use private screeners under TSA's Screening Partnership Program are included.
- **Values as published.** TSA does not mark figures as provisional or revised. Its page says that numbers "during holiday weeks though may be slightly delayed". Each refresh re-reads every year, so any revision TSA makes to a past day is picked up and shows in the git history.
- **Weekday and holiday effects are large.** Compare like with like: the same weekday a year (364 days) earlier, or the same day relative to a holiday. Thanksgiving falls on a different date each year.
- **2020 and 2021 reflect the COVID-19 pandemic**: the lowest day is 14 April 2020, at 113,147.

## Source and licence

Transportation Security Administration (TSA), US Department of Homeland Security, "TSA checkpoint travel numbers":

- Current year: https://www.tsa.gov/travel/passenger-volumes
- Earlier years: https://www.tsa.gov/travel/passenger-volumes/2019 to https://www.tsa.gov/travel/passenger-volumes/2025
- TSA press release, 24 November 2026, "TSA Is Ready for Thanksgiving Passenger Volumes, Urges Travelers to Plan Ahead": https://www.tsa.gov/news/press/releases/2026/11/24/tsa-ready-for-thanksgiving-passenger-volumes-urges-travelers-plan

Licence: public domain (US-PD). These are figures published by a US federal agency as part of its official duties; under 17 U.S.C. § 105 copyright protection "is not available for any work of the United States Government", and daily counts are facts in any case. TSA's site has no separate licence statement for this page; see `archive/PROVENANCE.md`. Please cite: Source: Transportation Security Administration, TSA checkpoint travel numbers.

`scripts/fetch.mjs` downloads the TSA pages into `archive/` and `scripts/build.mjs` rebuilds the CSV from them.
