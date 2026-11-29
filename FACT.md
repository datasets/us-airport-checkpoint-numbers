# Fact check: us-airport-checkpoint-numbers

Claim (README "What stands out", data to 2026-11-27): the busiest day in the series (2019-01-01 to 2026-11-27) was Sunday 30 November 2025, the Sunday after Thanksgiving, 3,134,613 screened. In every completed year from 2019 through 2025 except 2020 the Sunday after Thanksgiving was that year's busiest day (2019 2,882,915; 2021 2,458,325; 2022 2,639,616; 2023 2,908,785; 2024 3,088,836; 2025 3,134,613); 2020's busiest day was 14 February. Wednesday 25 November 2026: 2,818,714, +2.4% on the Wednesday before Thanksgiving 2025 (2,753,036) and the highest Wednesday-before-Thanksgiving since 2019. Thanksgiving Day 2026: TSA reported 1,394,436, 10.6% below 2025 (1,559,165); treat the figure and comparison as provisional because holiday-week reporting may be delayed and the figure may be revised. Busiest 2026 day so far: Thursday 18 June, 2,988,204, 4.7% below the 3,134,613 high. Also in the README: 2,888 days, none missing; lowest day 14 April 2020, 113,147.

The command filters to dates up to 2026-11-27, so it gives the same output after weekly refreshes add new days (unless TSA revises a past day). Thanksgiving is computed as the fourth Thursday of November.

Recompute (run in the dataset root):

```sh
node -e 'const R=require("fs").readFileSync("data/checkpoint-numbers.csv","utf8").trim().split("\n").slice(1).map(l=>{const[d,w,n]=l.split(",");return{d,w,n:+n}}).filter(r=>r.d<="2026-11-27");const D=Object.fromEntries(R.map(r=>[r.d,r.n]));const add=(d,k)=>new Date(Date.parse(d+"T00:00:00Z")+k*864e5).toISOString().slice(0,10);const thx=y=>{let d=new Date(Date.UTC(y,10,1));while(d.getUTCDay()!==4)d=new Date(+d+864e5);return add(d.toISOString().slice(0,10),21)};const pct=(a,b)=>(100*(a/b-1)).toFixed(1);const top=[...R].sort((a,b)=>b.n-a.n).slice(0,5).map(r=>`${r.d} ${r.w} ${r.n}`);const years=[];for(let y=2019;y<=2026;y++){const ys=R.filter(r=>r.d.startsWith(y));const mx=ys.reduce((p,q)=>q.n>p.n?q:p);const t=thx(y);years.push({y,thanksgiving:t,wedBefore:D[add(t,-1)],thanksgivingDay:D[t],sunAfter:D[add(t,3)]??null,yearMax:`${mx.d} ${mx.n}`,sunAfterIsYearMax:mx.d===add(t,3),daysOver3m:ys.filter(r=>r.n>=3e6).length})}console.log({rows:R.length,first:R[0].d,last:R.at(-1).d,missingDays:(Date.parse(R.at(-1).d)-Date.parse(R[0].d))/864e5+1-R.length,top5:top});console.table(years);const w=D["2026-11-25"],w25=D["2025-11-26"],t26=D["2026-11-26"],t25=D["2025-11-27"];console.log({wed2026:w,wed2025:w25,wedChange:pct(w,w25),wedPrevMax:Math.max(...years.slice(0,7).map(x=>x.wedBefore)),thx2026:t26,thx2025:t25,thxChange:pct(t26,t25),best2026:years[7].yearMax,best2026VsRecord:pct(+years[7].yearMax.split(" ")[1],3134613)})'
node -e 'const R=require("fs").readFileSync("data/checkpoint-numbers.csv","utf8").trim().split("\n").slice(1).map(l=>l.split(",")).filter(r=>r[0]<="2026-11-27");console.log(R.reduce((p,q)=>+q[2]<+p[2]?q:p))'
```

Output:

```
{
  rows: 2888,
  first: '2019-01-01',
  last: '2026-11-27',
  missingDays: 0,
  top5: [
    '2025-11-30 Sun 3134613',
    '2025-06-22 Sun 3096797',
    '2024-12-01 Sun 3088836',
    '2025-07-20 Sun 3043973',
    '2025-07-06 Sun 3041954'
  ]
}
┌─────────┬──────┬──────────────┬───────────┬─────────────────┬──────────┬──────────────────────┬───────────────────┬────────────┐
│ (index) │ y    │ thanksgiving │ wedBefore │ thanksgivingDay │ sunAfter │ yearMax              │ sunAfterIsYearMax │ daysOver3m │
├─────────┼──────┼──────────────┼───────────┼─────────────────┼──────────┼──────────────────────┼───────────────────┼────────────┤
│ 0       │ 2019 │ '2019-11-28' │ 2624250   │ 1591158         │ 2882915  │ '2019-12-01 2882915' │ true              │ 0          │
│ 1       │ 2020 │ '2020-11-26' │ 1074824   │ 562697          │ 1179933  │ '2020-02-14 2507588' │ false             │ 0          │
│ 2       │ 2021 │ '2021-11-25' │ 2331880   │ 1383501         │ 2458325  │ '2021-11-28 2458325' │ true              │ 0          │
│ 3       │ 2022 │ '2022-11-24' │ 2465337   │ 1426195         │ 2639616  │ '2022-11-27 2639616' │ true              │ 0          │
│ 4       │ 2023 │ '2023-11-23' │ 2741610   │ 1547419         │ 2908785  │ '2023-11-26 2908785' │ true              │ 0          │
│ 5       │ 2024 │ '2024-11-28' │ 2726845   │ 1551896         │ 3088836  │ '2024-12-01 3088836' │ true              │ 2          │
│ 6       │ 2025 │ '2025-11-27' │ 2753036   │ 1559165         │ 3134613  │ '2025-11-30 3134613' │ true              │ 8          │
│ 7       │ 2026 │ '2026-11-26' │ 2818714   │ 1394436         │ null     │ '2026-06-18 2988204' │ false             │ 0          │
└─────────┴──────┴──────────────┴───────────┴─────────────────┴──────────┴──────────────────────┴───────────────────┴────────────┘
{
  wed2026: 2818714,
  wed2025: 2753036,
  wedChange: '2.4',
  wedPrevMax: 2753036,
  thx2026: 1394436,
  thx2025: 1559165,
  thxChange: '-10.6',
  best2026: '2026-06-18 2988204',
  best2026VsRecord: '-4.7'
}
[ '2020-04-14', 'Tue', '113147' ]
```

Things to check: the 2025-11-30, 2026-11-25 and 2026-11-26 values against https://www.tsa.gov/travel/passenger-volumes and /2025 (or the archived pages); the TSA press-release quote in archive/PROVENANCE.md; the Thanksgiving Day 2026 figure (1,394,436) and its 10.6% decline must be described as provisional wherever retained; an unchanged re-fetch does not establish that the figure is final; the licence (no TSA licence statement; US-PD inferred from 17 U.S.C. 105).
