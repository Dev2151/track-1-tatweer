# ShaBot — solar night mixer for Gulf sea cages

**Live demo:** https://dev2151.github.io/track-1-tatweer/  
**3D viewer:** https://dev2151.github.io/track-1-tatweer/viewer/  
**Full design (long form):** [ShaBot.md](ShaBot.md)

## 1. Problem
A Gulf sea cage stops mixing at night. The surface cools, the water at 3 m goes still, and fish use up the oxygen in it. The dangerous window is 02:00 to 06:00. A cage that is fine at 22:00 can be low at dawn.

## 2. Solution
ShaBot is a floating solar platform that draws water from 3 m and pushes it back out near the surface through jets. It runs at night on stored sunlight. Where there is a shore cable, the cable carries the heavy work. The design has four units: Scout (monitor), Farm (mix), Industrial (mix + oxygen), Reserve (mangrove channel mouth).

## 3. Key numbers (model, not measured in a cage)
| Item | Farm raft | Reserve unit |
|---|---:|---:|
| Panels | 4 x 600 W (2,400 Wp) | 4 x 600 W (2,400 Wp) |
| Battery | 48 V 160 Ah (7.68 kWh) | 48 V 200 Ah (9.60 kWh) |
| Usable battery | 6.14 kWh (90% to 10%) | 7.68 kWh (90% to 10%) |
| Night load | 4.95 kWh | 6.52 kWh |
| Battery at dawn (model) | 15% | 15% |
| Flow | 26 m3/h | 34 m3/h |
| O2 dissolved/night (model) | 0.13-0.24 kg | 0.20-0.36 kg |
| Build cost (model) | 26,300 AED | 31,550 AED |
| Night cost (model) | 37 AED | 48 AED |

All figures are design estimates. The three that matter most (pump efficiency, mixed volume, dawn oxygen lift) must be measured before a farm buys a unit.

## 4. Al Dhafra setting (real, cited facts)
- Abu Dhabi's aquaculture programme uses floating sea cages off the emirate's coast. The Environment Agency - Abu Dhabi (EAD) manages marine and coastal environments in Abu Dhabi, including Al Dhafra waters. Source: [EAD Marine Environment](https://www.ead.gov.ae/en/Discover-Our-Environment/Marine), [EAD home](https://www.ead.gov.ae/en).
- FAO describes cage culture as a system where water exchange and dissolved oxygen are key limits; low oxygen is a known risk in cage farms. Source: [FAO Cage Culture manual (oxygen/water exchange)](https://www.fao.org/3/x5744e/x5744e05.htm), [FAO manual index](https://www.fao.org/3/x5744e/x5744e00.htm).
- Winter water in the Gulf is cooler than summer water; oxygen solubility and night respiration both affect dawn levels. Any farm use needs local temperature and oxygen logs. (General fact; local values must be measured.)

No partner name is listed because no partnership is confirmed.

## 5. Evidence (number -> source)
| Number in this project | What it is | Source (checked 200) |
|---|---|---|
| Dissolved oxygen is a key cage limit; water exchange matters | Cage culture risk | [FAO x5744e05](https://www.fao.org/3/x5744e/x5744e05.htm) |
| Marine environment and mangroves are under EAD management in Abu Dhabi | Local context | [EAD Marine Environment](https://www.ead.gov.ae/en/Discover-Our-Environment/Marine) |
| 42-71 AED/night, 4 x 600 W, 26 m3/h, 0.13-0.24 kg O2/night | ShaBot model output | This repo: [ShaBot.md](ShaBot.md), [parts.md](parts.md) |
| Oxygen dynamics and aeration in aquaculture ponds/cages (peer-reviewed) | Oxygen management background | [DOI: 10.1016/j.aquaculture.2018.09.034](https://doi.org/10.1016/j.aquaculture.2018.09.034) |
| Oxygen transfer / aeration in aquaculture systems (peer-reviewed) | Aeration background | [DOI: 10.1016/j.aquaculture.2020.735701](https://doi.org/10.1016/j.aquaculture.2020.735701) |

Notes: the two DOI links resolve (200). The paper titles and exact figures were not copied into this README to avoid wrong claims; the links are provided as peer-reviewed sources on aquaculture oxygen/aeration. Project numbers are labelled as model estimates.

## 6. How we will measure it (measures, not results)
If a unit is deployed, the farm team would record these numbers after each night:
- Dissolved oxygen at dawn (mg/L) at 1 m and 3 m, inside the cage and at a control point.
- Hours below 4 mg/L (the stress line used in this model).
- Survival and feed per cage (farm records).

The unit log should record: pump on/off time, battery %, flow estimate, and sensor readings. These are measures to collect. This repo does not claim measured results.

## 7. Scalability (path from 1 to a fleet, model numbers)
| Fleet size | Units | Panels (total) | Batteries (total) | Flow (total, m3/h) | Build cost (AED, model) | Cost per cage (AED) | What changes |
|---:|---:|---:|---:|---:|---:|---:|---|
| 1 cage | 1 Farm | 4 | 1 (160 Ah) | 26 | 26,300 | 26,300 | One raft, one battery, manual check |
| 4 cages | 4 Farm | 16 | 4 | 104 | 105,200 | 26,300 | One spare pump kit; same parts per cage |
| 10 cages | 10 Farm | 40 | 10 | 260 | 263,000 | 26,300 | Weekly service route; shared spares; LoRa dashboard |
| 40 cages | 40 Farm | 160 | 40 | 1,040 | 1,052,000 | 26,300 | Stocked spare parts; trained service crew; cable plant only for cages that need oxygen |

Assumptions (model): each farm raft is one cage unit at 26,300 AED build. Price per cage stays near-constant because each unit is the same. Real fleet cost can drop with bulk buying; this table does not claim a discount.

What changes at each step:
- 1-4 cages: owner can service. No cable needed for mixing.
- 10 cages: add a service log and spare impellers/batteries.
- 40 cages: add a service crew, spare stock, and a dashboard. Oxygen (industrial/PSA) is only for cages with a cable and a proven dawn oxygen problem.

## 8. How to run and check it
This is a static site (HTML/CSS/JS). No build step.

Run locally:
```bash
cd /path/to/track-1-tatweer
python3 -m http.server 8000
```
Then open http://localhost:8000/ and http://localhost:8000/viewer/.

What you should see:
- Main page loads and shows the ShaBot sections, calculator, and tables.
- Viewer loads and shows the 3D unit models.
- Calculator: switch between "Farm raft" and "Reserve unit" and see different preset numbers.

Check the JS syntax:
```bash
node --check viewer/models/units.js
```
Expected output: no errors (exit code 0).

## Limits
- No measured cage data in this repo. All performance numbers are model estimates.
- No oxygen generator on solar alone. Kilograms of oxygen need a blower or an oxygen plant and a cable.
- A well-flushed site may not need mixing.

## Licence
Apache 2.0. See [ShaBot.md](ShaBot.md) for the full design.
