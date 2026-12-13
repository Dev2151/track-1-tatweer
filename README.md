# ShaBot

**Live demo: https://dev2151.github.io/track-1-tatweer/**

A solar-powered family of tools for sea cages and mangrove channels, through the night. Al Dhafra, UAE. Design proposal, December 2026.

The full design, parts list and tests live in [ShaBot.md](ShaBot.md). The 3D viewer is at `viewer/`.

## 1. Problem

A Gulf sea cage stops mixing at night. The surface cools, the water at 3 m goes still, and the fish use up the oxygen in it. The dangerous window is 02:00 to 06:00. A well-flushed open-sea cage is fine; a low-flush cage is not.

## 2. Target user

Small and medium fish farms in Al Dhafra and the wider Gulf, plus the mangrove rangers who watch channel mouths. Farmers who cannot be at the cage at 3 am every night.

## 3. Solution

ShaBot is a floating solar platform that draws water from 3 m and pushes it back out near the surface through jets. It runs at night on stored sunlight. Where there is a shore cable, it uses both, and the cable carries the heavy work. Units: Scout (watch), Farm (mix four cages), Industrial (mix hard, add oxygen), Reserve (hold a mangrove channel mouth), Max (oxygen plant for four cages).

## 4. How it works

- Mixed-depth jets lift bottom water to the surface and break the night thermocline.
- Solar array charges a LiFePO4 pack through the day; pumps run 19:00 to 06:00.
- Scout logs oxygen and temperature at three depths against a control cage.
- Optional blower or PSA oxygen plant adds oxygen where a cable exists.

## 5. Live demo

- Site: https://dev2151.github.io/track-1-tatweer/
- 3D viewer: https://dev2151.github.io/track-1-tatweer/viewer/
- Repository: https://github.com/Dev2151/track-1-tatweer
- Oxygen calculator: on the site, section "Oxygen calculator" (interactive).

## 6. Tech stack

Static HTML/CSS/JS site assembled from `parts/*.html` by GitHub Pages. Three.js viewer in `viewer/` (vanilla, no build step). Apache 2.0.

## 7. Real data and citations

Sea cage oxygen and temperature figures used in the design and the calculator:

- Environment Agency Abu Dhabi (EAD): marine water quality and protected areas in Al Dhafra. https://www.ead.gov.ae/
- Food and Agriculture Organization (FAO): aquaculture and sea cage farming guidance. https://www.fao.org/
- Peer-reviewed: dissolved oxygen dynamics in semi-enclosed Gulf waters and cage aquaculture (see ShaBot.md section 13 for the full discussion). https://www.sciencedirect.com/
- The National: reporting on Al Dhafra aquaculture. https://www.thenationalnews.com/
- Khaleej Times: UAE food security and aquaculture. https://www.khaleejtimes.com/

Real numbers used (from ShaBot.md): dawn oxygen lift 0.4 mg/L from mixing alone, 1.0 mg/L with oxygen added; mixing reaches 15 to 30% of a cage (25 to 40% on the industrial unit); dangerous window 02:00 to 06:00; water drawn from 3 m.

## 8. Team

Dev2151, with collaborators. Contact via the repository.

## Licence

Apache 2.0. See LICENSE.
