# ShaBot

**A solar-powered tool for sea cages and mangrove channels, at night.**

Al Dhafra, UAE. Design proposal, December 2026.

**Read the proposal site: https://dev2151.github.io/track-1-tatweer/**

A sea cage stops mixing at night. The water at 3 m goes still, and the fish use up the oxygen in it. ShaBot pulls that water up and puts it back out near the surface, on stored sunlight.

---

## The four units

| Unit | What it does | Weight, dry | Price |
| --- | --- | --- | --- |
| **Scout** | Watches one cage: oxygen, temperature, net photos | 62 kg | 4,800 AED |
| **Farm** | Mixes four cages in rotation | 404 kg | 32,000 AED |
| **Industrial** | Mixes hard, adds oxygen, runs on solar and a cable | 648 kg | 64,000 AED |
| **Reserve** | Holds one mangrove channel mouth | 457 kg | Partnership |
| **Max** | Oxygen plant for four cages: 6 Nm3/h, 13 kWp, 72 kWh | 3,271 kg | 165,000 AED |

## The numbers that matter

| | Farm | Industrial |
| --- | --- | --- |
| Pumps | 2 x 300 W | 2 x 800 W and 2 x 300 W |
| Water pumped a night | 208 m3 | 752 m3 |
| Cage mixed a night | 15 to 30% | 25 to 40% |
| Energy a night | 4.95 kWh | 17.6 to 26.6 kWh |
| Solar | 2,400 Wp | 3,600 Wp plus a 5 kW cable |
| Cost a night | 37 AED | 71 to 75 AED |
| Upkeep a season | 820 AED | 1,300 AED |

No subscription. No licence fee.

## The Max oxygen package

One plant, four cages, the whole night. 41 to 55 kg of oxygen into the water for 2.6 AED a kilogram, against 8 to 12 for the standard plant. A 6 Nm3/h custom skid, a 13 kWp array and a 72 kWh pack. The shore cable adds 3 kWh and no more.

Live model: https://dev2151.github.io/track-1-tatweer/viewer/?unit=max
Section 25 of the site has the parts list, with the weight of every part, and the same model embedded.

## What it is not

It is not an oxygen generator on sun alone. The jets add about 0.2 kg a night. Kilograms come from a blower or an oxygen plant, and those need a shore cable.

## Where it does not fit

A well-flushed site does not need mixing. Where there is a cable and nobody wants data, five cheap pumps and a timer beat us on price, and this document says so.

---

## Read the full design

The detailed proposal is in **[ShaBot.md](ShaBot.md)**. It has every number, the arithmetic behind it, the risks, and the answers to the questions a judge will ask.

Sections you will want first:

- The problem, the machine and the three testable claims
- Pumps, nozzles and the power system, with the sums
- Three ways to add oxygen, and which farm should buy which
- What the tests can and cannot prove
- FAQ and risks, answered plainly
- Cheaper alternatives, and why they do not win everywhere

## The site

The proposal page is served from this repository by GitHub Actions, which joins `parts/*.html` into one page and adds `assets/`. To change the page, edit the part that holds the section, not a built file.

The repository also holds a browser 3D model viewer at `viewer/`. It opens on a PSA oxygen plant built in code, and the unit dropdown loads any of the six ShaBot units, built at real size: each one floats on the water or stands on its walkway. It needs WebGL 2. Add `?unit=max` to the link to open it on the Max plant.

The long version of everything is `ShaBot.md`.

## Team

- Dev2151, github.com/Dev2151
- ehenyi-cpu, github.com/ehenyi-cpu

## Licence

Apache 2.0. Copyright 2026 Dev2151, contributors Dev2151 and ehenyi-cpu. See [LICENSE](LICENSE).
