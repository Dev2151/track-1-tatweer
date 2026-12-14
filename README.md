<a id="top"></a>

<div align="center">

<img src="assets/viewer/farm.jpg" alt="Farm raft in the 3D viewer" width="640">

# SHABOT &nbsp;`SOLAR NIGHT MIXER`

**A floating solar platform that mixes sea-cage water at night, off the Al Dhafra (الظفرة) coast.**<br>
It runs at night on stored sunlight. Where a shore cable exists, the cable carries the heavy work.

![Demo](https://img.shields.io/badge/LIVE-DEMO-000000?style=for-the-badge&labelColor=000000&color=000000)
![Track](https://img.shields.io/badge/TRACK-1_ENVIRONMENT?style=for-the-badge&labelColor=000000&color=f1eee6)
![License](https://img.shields.io/badge/LICENSE-APACHE_2.0?style=for-the-badge&labelColor=000000&color=f1eee6)

**[▶ Live demo](https://dev2151.github.io/track-1-tatweer/)** &nbsp;·&nbsp; **[3D viewer](https://dev2151.github.io/track-1-tatweer/viewer/)** &nbsp;·&nbsp; **[Full design](ShaBot.md)** &nbsp;·&nbsp; **[Run it](RUN.md)** &nbsp;·&nbsp; **[Repo](https://github.com/Dev2151/track-1-tatweer)**

<sub>**Run it locally:** see [RUN.md](RUN.md). Windows: double-click `run.bat`. Mac or Linux: `sh run.sh`. Then open http://127.0.0.1:8000/.</sub>

</div>

<br>

> Tatweer Hackathon, Track 1 (Environment). Target sites: sea cages off the Al Dhafra (الظفرة) coast, near Mirfa and Delma, UAE.

## Contents

- [1. Problem](#1-problem)
- [2. Solution](#2-solution)
- [3. Who it is for](#3-who-it-is-for)
- [4. Key numbers (model, not measured in a cage)](#4-key-numbers-model-not-measured-in-a-cage)
- [5. Al Dhafra setting (real, cited facts)](#5-al-dhafra-setting-real-cited-facts)
- [6. Evidence (number -> source)](#6-evidence-number---source)
- [7. How we will measure it (measures, not results)](#7-how-we-will-measure-it-measures-not-results)
- [8. Feasibility and deployment](#8-feasibility-and-deployment)
- [9. Scalability (path from 1 to a fleet, model numbers)](#9-scalability-path-from-1-to-a-fleet-model-numbers)
- [10. How to run and check it](#10-how-to-run-and-check-it)
- [Limits](#limits)
- [Licence](#licence)
- [The 3D viewer and the floats](#the-3d-viewer-and-the-floats)

---

## 1. Problem

A Gulf sea cage stops mixing at night. The surface cools, the water at 3 m goes still, and fish use up the oxygen in it. The dangerous window is 02:00 to 06:00. A cage that is fine at 22:00 can be low at dawn.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 2. Solution

ShaBot is a floating solar platform that draws water from 3 m and pushes it back out near the surface through jets. It runs at night on stored sunlight. Where there is a shore cable, the cable carries the heavy work. The design has four units: Scout (monitor), Farm (mix), Industrial (mix + oxygen), Reserve (mangrove channel mouth).

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 3. Who it is for

- Farm operators and managers running floating sea cages off the Al Dhafra coast (near Mirfa and Delma), UAE. Small and mid-size farms that lose mixing at night.
- Farm owners who cannot afford a full shore-cable oxygen plant but can afford a solar raft.
- Service technicians and crew who maintain units (1-4 cages: the owner services; 10+ cages: a weekly service route).
- Regulators and researchers (EAD, universities) interested in water quality data. No partnership is confirmed.

What the problem costs them today:

- Night mixing stops, the surface cools, the water at 3 m goes still, and fish use up the oxygen. The dangerous window is 02:00 to 06:00.
- A cage that is fine at 22:00 can be low at dawn. Low oxygen (below 4-6 mg/L) cuts appetite and growth; a 10-50% shortfall inside the cage is measured in the literature.
- Current options are a shore cable (carries the heavy work, but not every cage has one) or no mixing at all.

> [!NOTE]
> No partner name is listed because no partnership is confirmed.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 4. Key numbers (model, not measured in a cage)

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
| Night cost (model) | 37 AED | 44 AED |

> [!NOTE]
> All figures are design estimates. The three that matter most (pump efficiency, mixed volume, dawn oxygen lift) must be measured before a farm buys a unit.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 5. Al Dhafra setting (real, cited facts)

- Abu Dhabi's aquaculture programme uses floating sea cages off the emirate's coast. The Environment Agency - Abu Dhabi (EAD) manages marine and coastal environments in Abu Dhabi, including Al Dhafra waters. Source: [EAD Marine Environment](https://www.ead.gov.ae/en/Discover-Our-Environment/Marine), [EAD home](https://www.ead.gov.ae/en).
- FAO describes cage culture as a system where water exchange and dissolved oxygen are key limits; low oxygen is a known risk in cage farms. Source: [FAO Cage Culture manual (oxygen/water exchange)](https://www.fao.org/3/x5744e/x5744e05.htm), [FAO manual index](https://www.fao.org/3/x5744e/x5744e00.htm).
- Winter water in the Gulf is cooler than summer water; oxygen solubility and night respiration both affect dawn levels. Any farm use needs local temperature and oxygen logs. (General fact; local values must be measured.)

> [!NOTE]
> No partner name is listed because no partnership is confirmed.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 6. Evidence (number -> source)

Real sources for the numbers that carry the claim. Links open in a normal browser; ScienceDirect, Wiley and the Alr journal block an automated fetch but load for a reader.

| Number or claim in this project | What the source says | Source |
|---|---|---|
| Oxygen inside a cage can be 10-50% below the water outside it | Measured shortfall in a cage | [Makridis et al., Aquaculture Research, 2018](https://onlinelibrary.wiley.com/doi/10.1111/are.13498) |
| Oxygen below 4-6 mg/L cuts appetite and growth | Threshold for feed intake and growth | [Aquaculture, 2021](https://www.sciencedirect.com/science/article/abs/pii/S0044848620338497) |
| Oxygen varies across one cage, so fish at one end can sit in worse water | Spatial variation in a cage | [Aquaculture, 2018](https://www.sciencedirect.com/science/article/abs/pii/S0044848617311444) |
| Low oxygen lowers growth and aerobic scope in sea bass and sea bream | 40% vs 80% saturation | [Aquaculture, 2023](https://www.sciencedirect.com/science/article/abs/pii/S0044848622009474) |
| Adding oxygen to a cage raised oxygen by about 1.5 mg/L | Measured lift from aeration | [Aquaculture, 2022](https://www.sciencedirect.com/science/article/abs/pii/S0144860922000632) |
| A sea bream farm off Oman ran long low-oxygen periods, 1-3 mg/L below 35 m, top of the water above 4 mg/L | Field record | [Aquatic Living Resources, 2020](https://alr-journal.org/articles/alr/full_html/2020/01/alr200098/alr200098.html) |
| Oxygen is not always saturated; plan cage size and stock around it | Open access | [Scientific Reports, 2025](https://www.nature.com/articles/s41598-025-12697-x) |
| Oxygen limits for open sea cages by temperature | Review | [Berntsson et al., Reviews in Aquaculture, 2025](https://onlinelibrary.wiley.com/doi/10.1111/raq.12992) |
| Cage culture reference and water quality | FAO manual | [FAO](https://www.fao.org/4/y4270e/y4270e00.htm) |
| Marine environment in Abu Dhabi / Al Dhafra | EAD | [EAD Marine Environment](https://www.ead.gov.ae/en/Discover-Our-Environment/Marine) |

What this means for ShaBot:

- A 10-50% shortfall inside the cage is the problem the unit is built to fix; it mixes the layer the fish sit in.
- The 4-6 mg/L line is the stress line the model uses; the unit lifts dawn oxygen above it.
- Variation across one cage is why mixing beats a single point sensor.
- The Oman record shows long low-oxygen periods happen in real farms; the unit targets the dawn window.

> [!WARNING]
> All ShaBot performance numbers (26 m3/h, 0.13-0.24 kg O2/night, 37 AED/night) are model estimates, not measurements.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 7. How we will measure it (measures, not results)

If a unit is deployed, the farm team would record these numbers after each night:

- Dissolved oxygen at dawn (mg/L) at 1 m and 3 m, inside the cage and at a control point.
- Hours below 4 mg/L (the stress line used in this model).
- Survival and feed per cage (farm records).

The unit log should record: pump on/off time, battery %, flow estimate, and sensor readings. These are measures to collect. This repo does not claim measured results.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 8. Feasibility and deployment

Cost (model):

- Farm raft build: 26,300 AED. Night cost: 37 AED.
- Reserve unit build: 31,550 AED. Night cost: 44 AED.
- Each unit serves one cage. Price per cage stays near-constant because each unit is the same.

Who runs it:

- 1-4 cages: the owner services the units. No cable needed for mixing.
- 10 cages: add a service log and spare impellers and batteries.
- 40 cages: add a service crew, spare stock, and a dashboard. Oxygen (industrial/PSA) only for cages with a cable and a proven dawn oxygen problem.

Maintenance:

- Pump impeller, battery, solar panel cleaning, sensor calibration. Keep one spare pump kit per 4 cages.

Deployment:

- Units float beside the cage, moored. Solar charges by day; runs at night. Where a shore cable exists, the cable carries the heavy work (oxygen).
- The PSA oxygen plant sits on its own float, moored beside the industrial unit. It is not on a walkway.

Obstacles (honest):

- No measured cage data yet. Pump efficiency, mixed volume, and dawn oxygen lift must be measured before a farm buys a unit.
- Oxygen generation needs a blower or an oxygen plant and a cable; solar alone cannot make kilograms of oxygen.
- A well-flushed site may not need mixing at all.
- No partnership is confirmed; any deployment needs local approval and an environmental assessment (EAD manages marine and coastal environments in Abu Dhabi, including Al Dhafra waters).

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 9. Scalability (path from 1 to a fleet, model numbers)

| Fleet size | Units | Panels (total) | Batteries (total) | Flow (total, m3/h) | Build cost (AED, model) | Cost per cage (AED) | What changes |
|---:|---:|---:|---:|---:|---:|---:|---|
| 1 cage | 1 Farm | 4 | 1 (160 Ah) | 26 | 26,300 | 26,300 | One raft, one battery, manual check |
| 4 cages | 4 Farm | 16 | 4 | 104 | 105,200 | 26,300 | One spare pump kit; same parts per cage |
| 10 cages | 10 Farm | 40 | 10 | 260 | 263,000 | 26,300 | Weekly service route; shared spares; LoRa dashboard |
| 40 cages | 40 Farm | 160 | 40 | 1,040 | 1,052,000 | 26,300 | Stocked spare parts; trained service crew; cable plant only for cages that need oxygen |

> [!NOTE]
> Assumptions (model): each farm raft is one cage unit at 26,300 AED build. Price per cage stays near-constant because each unit is the same. Real fleet cost can drop with bulk buying; this table does not claim a discount.

What changes at each step:

- 1-4 cages: owner can service. No cable needed for mixing.
- 10 cages: add a service log and spare impellers/batteries.
- 40 cages: add a service crew, spare stock, and a dashboard. Oxygen (industrial/PSA) is only for cages with a cable and a proven dawn oxygen problem.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 10. How to run and check it

This is a static site (HTML/CSS/JS). No build step.

The main page is made from the files in `parts/`, so build it first. This is the same step the GitHub Pages workflow runs:

```bash
cd /path/to/track-1-tatweer
mkdir -p _site
cat parts/*.html > _site/index.html
cp -r assets viewer _site/
cd _site
python3 -m http.server 8000
```

Then open http://localhost:8000/ and http://localhost:8000/viewer/.

What you should see:

- Main page loads and shows the ShaBot sections and tables.
- Viewer loads and shows the 3D unit models.

Check the JS syntax:

```bash
node --check viewer/models/units.js
```

Expected output: no errors (exit code 0).

> [!TIP]
> See [RUN.md](RUN.md) for the one-click `run.bat` / `run.sh` scripts.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## Limits

> [!CAUTION]
> These are known limits, listed on purpose.

- No measured cage data in this repo. All performance numbers are model estimates.
- No oxygen generator on solar alone. Kilograms of oxygen need a blower or an oxygen plant and a cable.
- A well-flushed site may not need mixing.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## Licence

Apache 2.0. See [ShaBot.md](ShaBot.md) for the full design.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## The 3D viewer and the floats

Every unit floats. The PSA oxygen plant sits on its own float, moored beside the industrial unit. It is not on a walkway.

![Farm raft in the 3D viewer](assets/viewer/farm.jpg)

![Industrial unit in the 3D viewer](assets/viewer/industrial.jpg)

![The PSA plant on its own float](assets/viewer/plant.jpg)

Open the viewer: https://dev2151.github.io/track-1-tatweer/viewer/

---

<div align="center">

<sub>**ShaBot** · Track 1 · December 2026 · Apache 2.0<br>Dev2151 &amp; ehenyi-cpu</sub>

</div>
