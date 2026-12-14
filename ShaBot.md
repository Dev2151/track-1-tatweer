<a id="top"></a>

<div align="center">

# SHABOT &nbsp;`FULL DESIGN`

**The full design proposal and pilot plan for the solar night mixer.**

![Demo](https://img.shields.io/badge/LIVE-DEMO-000000?style=for-the-badge&labelColor=000000&color=000000)
![Track](https://img.shields.io/badge/TRACK-1_ENVIRONMENT?style=for-the-badge&labelColor=000000&color=f1eee6)
![License](https://img.shields.io/badge/LICENSE-APACHE_2.0?style=for-the-badge&labelColor=000000&color=f1eee6)

**[▶ Live demo](https://dev2151.github.io/track-1-tatweer/)** &nbsp;·&nbsp; **[3D viewer](https://dev2151.github.io/track-1-tatweer/viewer/)** &nbsp;·&nbsp; **[README](README.md)** &nbsp;·&nbsp; **[Run it](RUN.md)** &nbsp;·&nbsp; **[Repo](https://github.com/Dev2151/track-1-tatweer)**

</div>

**A solar-powered family of tools for sea cages and mangrove channels, through the night.**

Full design proposal and pilot plan. Al Dhafra, UAE. December 2026.

Licence: Apache 2.0. Copyright 2026 Dev2151, contributors Dev2151 and ehenyi-cpu.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## Contents

1. One page, for a judge
2. What this is, and what it is not
3. Models and prices
4. Why not a paddlewheel, or a fine diffuser
5. Comparison
6. Core design and controllers
7. The power system
8. Grid-assisted mode
9. Three ways to add oxygen
10. The mixing numbers
11. Movement, farm unit
12. Fish and wildlife
13. Dissolved oxygen, honestly
14. Where a paddlewheel wins
15. Control schedule
16. Link, dashboard and warnings
17. Where the efficiency is lost
18. Cost breakdown
19. Permits, safety and certification
20. Build and pilot
21. Evidence: what the pilot can and cannot prove
22. Cheaper alternatives, and why they do not win everywhere
23. Questions a judge will ask, with answers
24. Risks
25. Scope: what is built, and what is refused
26. Schematic, industrial unit
27. Why this works
28. The Max oxygen package

Appendix A. The reserve unit, in full
Appendix B. The PSA oxygen plant, in detail

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 1. Summary, for a judge

**The problem.** A Gulf sea cage stops mixing at night. The surface cools, the water at 3 m goes still, and the fish use up the oxygen in it. The dangerous window is 2 to 6 am.

**The machine.** A floating solar platform that draws water from 3 m and pushes it back out near the surface through jets. It runs at night on stored sunlight. Where there is a shore cable, it uses both, and the cable carries the heavy work.

**Four units and the Max oxygen package, one platform:**

| Unit | What it does | Build | Price | Weight, dry |
| --- | --- | --- | --- | --- |
| Scout | Watches one cage: oxygen, temperature, net photos | 3,970 | 4,800 | 62 kg |
| Farm | Mixes four cages in rotation | 26,300 | 32,000 | 404 kg |
| Industrial | Mixes hard, adds oxygen, runs on solar and cable | 52,200 | 64,000 | 648 kg |
| Reserve | Holds one mangrove channel mouth | 31,550 | Partnership | 435 kg |
| Max | Oxygen plant for four cages: 41 to 55 kg a night | 141,300 | 165,000 | 3,271 kg |

**The three claims, and how each is tested:**

| Claim | Test | Pass mark |
| --- | --- | --- |
| It mixes a cage at night | Dye release, filmed and profiled by depth | 15 to 30% of a cage, 25 to 40% on the industrial unit |
| It holds a cage through a still night | Oxygen logged at three depths against a control cage | 0.4 mg/L lift at dawn, 1.0 with oxygen |
| It survives the site | 16 weeks in the water through a shamal | Still pumping, still reporting, no wildlife incident |

**The costs.** 37 AED a night for the raft, 6 for the scout, 75 to 103 for the industrial unit. No subscription, no licence, about 820 AED a season of upkeep.

**What it is not.** It is not an oxygen generator on sun alone. The jets add 0.2 kg a night. Kilograms come from a blower or an oxygen plant, and those need a cable.

**Where it does not fit.** A well-flushed site does not need mixing. Where there is a shore cable and nothing else, five pumps and a timer beat us on price, and we say so.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 2. What this is, and what it is not

A sea cage in the Gulf stratifies at night. ShaBot pulls water from depth and puts it back near the surface, where it can take oxygen from the air and from the algae.

**What it is not:** a machine that makes all the oxygen a cage needs, by itself, on sun alone. The aspirated jets add about 0.2 kg a night. That is a mixing system. Kilograms come from the oxygen options in section 9, and those need a cable.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 3. Models and prices

All prices in AED, VAT excluded. Build includes parts, assembly, transport to site and installation. Price is what a farm pays.

### 3.1 The four units

| Model | Job | Controller | Build | Price | Weight, dry |
| --- | --- | --- | --- | --- | --- |
| **ShaBot Scout** | Watch one cage | ESP32 | 3,970 | 4,800 | 62 kg |
| **ShaBot Farm, budget** | Mix four cages, small budget | ESP32 | 16,500 | 20,000 | 310 kg |
| **ShaBot Farm, towed** | Mix four cages | ESP32 | 26,300 | 32,000 | 404 kg |
| **ShaBot Farm, driven** | Mix four cages, moved from the office | ESP32 | 27,750 | 34,000 | 426 kg |
| **ShaBot Reserve** | Mix one channel mouth | ESP32 | 31,550 | Partnership | 435 kg |

### 3.2 The industrial unit and its oxygen options

| Build | What it adds | Oxygen a night | Build | Price |
| --- | --- | --- | --- | --- |
| Industrial, pumps only | 94 m3/h, four nozzles, 5 kW cable | 0.4 to 0.7 kg | 52,200 | 64,000 |
| Industrial and standard blower | 750 W blower, 3 m hose | 2 to 3 kg | 55,250 | 67,500 |
| Industrial and blower into the jets | 1,100 W, no porous part | 3 to 4 kg | 56,300 | 69,000 |
| Industrial and deep blower | 1,500 W, 5 m hose | 4 to 6 kg | 56,800 | 69,500 |
| Industrial and PSA, shared | 90% oxygen plant on its own float | 4.6 to 6.2 kg per cage | 78,200 | 96,000 |
| Industrial and Max, shared | 6 Nm3/h plant, 13 kWp array, four cages | 41 to 55 kg | 193,500 | 229,000 |

### 3.3 What a site actually buys

| Package | Contents | Build | Price |
| --- | --- | --- | --- |
| Watch only | 4 scouts, one per cage | 15,880 | 19,200 |
| Mix on four cages | 1 raft towed, 2 scouts | 34,240 | 41,500 |
| Full site | 1 raft towed, 2 scouts, 1 industrial with standard blower | 89,490 | 108,000 |
| Full site with oxygen plant | the above, plus one PSA shared over the farm | 115,490 | 139,000 |
| Oxygen site, Max | 1 raft towed, 2 scouts, 1 industrial without its own power, 1 Max plant | 198,440 | 234,600 |

### 3.4 Running cost

| Unit | Upkeep per season, 4 months | Cost per night |
| --- | --- | --- |
| Scout | 300 | 6 AED |
| Farm, towed | 820 | 37 AED |
| Reserve | 900 | 44 AED |
| Industrial, pumps only | 1,100 | 71 AED |
| Industrial, with standard blower | 1,300 | 75 AED |
| Industrial, with PSA | 1,600 | 103 AED |
| Industrial, with Max plant | 2,400 | 124 AED |

No software fee, no licence, no subscription, on any unit.

### 3.5 Who this is for, and the first three calls

1. A farm that has lost fish at dawn. That is the customer for the industrial unit and the oxygen plant.
2. A farm with a walkway and a cable. That is the customer for the raft, which can also take walkway power on a poor day.
3. A farm that has never lost a fish. That is the customer for the scout only, and it is the farm that will tell us whether the camera is worth 4,800 AED.

No unit is quoted before one of those visits. There is no letter of intent yet, and there should be one by week 16.

### 3.6 What else exists

AKVA group and ScaleAQ sell cage monitoring, feed systems and aeration. Innovasea sells environmental monitoring. Aquabyte sells camera biomass and lice detection. None sells a small solar mixing raft at this price, and all are better at software.

Honest position: the software is a copy, the hardware niche is empty, and the price is the reason to buy this one.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 4. Why not a paddlewheel, or a fine diffuser

A paddlewheel is the best aerator for a shallow pond. It is wrong here:

- A surface paddlewheel throws water out through the mesh in the top 30 cm. The fish sit 2 to 4 m down.
- Above-water motors and shafts in 45 PSU salt air and desert dust seize without constant greasing.
- Exposed blades harm turtles, dugongs and birds.

A fine porous diffuser gives the best oxygen per kWh on paper. It is not used here:

- Fine pores clog in 2 to 3 weeks in this water, raise back pressure, and burn out the blower.
- A porous plate in a jet throat is worse: it clogs and steals the flow.

Fine bubbles are made the other way: a blower into the aspirator rings, or an oxygen plant. Neither has a porous part in the water.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 5. Comparison

| Method | Oxygen per kWh | Water moved per kW | Clog risk | Net cage | Reserve channel |
| --- | --- | --- | --- | --- | --- |
| Paddlewheel | 1.5 to 2.5 kg | High, surface only | High | No | No |
| Fine porous diffuser | 1.5 to 3.0 kg | Very low | Very high | Partly | Partly |
| Coarse slit hose and blower | 0.4 to 0.7 kg | Low | Medium | Yes, with a jet | Yes |
| Blower into the jets | 0.6 to 0.9 kg | High | Low | Yes | Yes |
| PSA oxygen, 90%, into the jets | 0.5 to 0.7 kg | High | Low | Yes | Yes |
| Pump and aspirated jet, no blower | 0.3 to 0.8 kg | High, at depth | Low | Yes | Yes |

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 6. Core design and controllers

### 6.1 Pumps and nozzles, matched

Every pump has one nozzle.

| Unit | Pumps | Flow each | Nozzle | Exit speed |
| --- | --- | --- | --- | --- |
| Farm | 2 x 300 W | 13 m3/h | 2 x 80 mm | 0.72 m/s |
| Industrial | 2 x 800 W | 34 m3/h | 2 x 110 mm | 1.00 m/s |
| Industrial | 2 x 300 W | 13 m3/h | 2 x 70 mm | 0.94 m/s |
| Reserve | 1 x 800 W | 34 m3/h | 4 x 75 mm | 0.52 m/s |

A good DC pump turns 35% of its electricity into water. A cheap one turns 15%.

**This is an assumption until the pump is bought.** No supplier quote fixes the figure yet. If the pump we can get turns 20%, the water falls by 40% and the budget build shows exactly what that looks like. The pump is the first purchase in week 0, and the price is not final until it is on the bench.

Two pumps minimum everywhere, because a night machine that stops at 3 am is worthless.

### 6.2 Run window

Farm 22:00 to 06:00. Reserve 22:00 to 06:00. Industrial 22:00 to 06:00 in two stages: pumps from 22:00, pumps and oxygen from 02:00.

Stratification starts at sunset, so the pumps start at sunset and not at midnight. Evening mixing also buys hours of oxygen before the low point.

### 6.3 Air injection

Each nozzle carries an aspirator ring, 6 L/min, drawn in by the jet. On the industrial unit a blower feeds those rings under pressure, which is what makes fine bubbles without a porous part.

### 6.4 Nozzle aim

- Farm: two opposed, across the cage at 1.5 to 2.5 m depth, above or beside the shoal.
- Industrial: two opposed for rotation, two cross for the corners.
- Reserve: four along the channel, mid-depth, never at the bed.
- Fixed angle. No swivel: an underwater joint is a seal and the first thing to foul.
- Never at the net. Above 1.2 m/s the jet scours mesh and stresses fish, so speed is a design limit.

### 6.5 Intake

Screen the intake so approach speed stays under 0.15 m/s. Farm and industrial: 0.5 m off the bed, drawing at 3 m. Reserve: 2.5 m. Draw deep, discharge high.

### 6.6 Biofouling

Wide-throat HDPE nozzles that hand-unscrew. Weekly check in month 1, then fortnightly. Zinc anode every 6 months. Pump current is logged, so a blocked nozzle shows before the jet dies.

Pontoons grow weed too, and that weight is real: up to 120 kg by the end of a season. It is in the hull table, and scraping the pontoons is part of the monthly clean.

### 6.7 Electrical rules in salt water

One isolated ground point per unit, not two. Insulation test before anything enters the water. Fuses sized to the cable. 6 mm2 at the pumps, 10 mm2 from the panels, drop under 3%.

For a shore connection: 5 kW cable, 30 mA RCD at both ends, an isolator on the post, IP68 connectors, cable on floats.

**Every part in a box.** Every part except the panels sits in a sealed IP66 cabinet. The cabinet has an overhanging lid, a gasketed door, a latch, a louvred vent and a cable gland. The louvre lets heat out and keeps spray out. The panels stay open, because they need the sun and the wind. The array is raised 1.0 m on four legs, so it is the roof and the cabinets stand under it. Each cabinet's weight is already inside the kg figure of the part it holds, in section 18. The jets and the intakes stay open too, because they work in the water.

### 6.8 Two controllers, on purpose

| Unit | Controller | Why |
| --- | --- | --- |
| Scout, Farm, Reserve | ESP32, 400 AED | Low power, 1 W asleep, runs the clock, the sensors and the link |
| Industrial | PLC, 1,200 AED | Real terminals, a lamp per circuit, a switch per pump |

The industrial unit gets the PLC because at 2 am a farm electrician must see wires and lamps, not a phone app. Both speak the same MQTT topic.

### 6.9 Two probes on the industrial unit

- Difference above 0.3 mg/L between the two: the reading is marked unfit, the alarm says "sensor fault", and the pump falls back to the clock.
- No reading at all: clock schedule, and an alarm until a hand meter check is logged.
- Monthly hand meter check on every unit, logged with time and value.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 7. The power system

### 7.1 Panels: one row, no shading

Panels in two rows shade each other in winter. At 15 degrees the front row is 0.59 m tall and casts about 0.65 m of shadow at noon in December, which is more than a 0.3 m gap can absorb. So the raft carries one row of four, across the hull, and the industrial unit carries one row of three plus one row of three with a full 0.8 m gap.

| Item | Farm | Industrial |
| --- | --- | --- |
| Panels | 4 x 600 W bifacial = 2,400 Wp | 6 x 600 W bifacial = 3,600 Wp |
| Layout | one row of four | two rows of three, 0.8 m gap |
| Tilt | 15 degrees | 15 degrees |
| Controllers | One MPPT per panel | One MPPT per panel |
| Daily yield, clean | 9.24 kWh | 13.9 kWh |
| Daily use | 4.95 kWh | 17.6 to 26.6 kWh |
| Margin | 87% clean, 56% dusty | cable fills the gap |

One panel per controller removes the other big solar loss: one fouled panel dragging the rest.

### 7.2 The hulls

| Item | Farm | Industrial |
| --- | --- | --- |
| Deck | 5.2 x 2.6 m, 13.5 m2 | 5.6 x 3.6 m, 20.2 m2 |
| Pontoons | 2 x 0.40 m x 5.2 m | 2 x 0.50 m x 5.6 m |
| Lift | 1,310 kg | 2,200 kg |
| Load, new | about 400 kg | about 650 kg |
| Load, fouled, end of season | about 520 kg | about 800 kg |
| Draft | 0.12 to 0.16 m | 0.17 to 0.20 m |
| Freeboard | 0.28 m new, 0.23 m fouled | 0.33 m new, 0.28 m fouled |

### 7.3 Cleaning

There is no walkway on a 13.5 m2 deck of tilted glass, so nobody walks between the panels. Cleaning is done from a boat alongside, with a long-handled soft brush and fresh water, 10 to 15 minutes a unit, and it is part of the monthly boat trip that already happens for the nozzles. Saying "clean from the deck" would be a plan that fails the first time someone tries it.

### 7.4 Wind, wave and slam

The frame is designed for 40 knots as built. Panel deck area is 10.3 m2 on the raft and 15.5 m2 on the industrial unit, and the load sits 1.3 m up. Wind load at 40 knots is about 300 kg on the raft and 450 kg on the industrial unit.

Wind is not the only load. A raft moored beside a walkway takes boat wake, and 400 kg with 1.3 m of deck slams on a 0.5 m wave. The frame gets diagonal bracing, the pontoon deck gets 100 mm of clearance over the water, and the mooring lines get 2 m of snubber. The pilot measures it: an accelerometer on the deck records slam counts for the whole 16 weeks. If slam counts are high, the mooring moves to a quieter spot.

Stowing 10 m2 of panels at sea in rising wind is not a safe plan. On a red wind warning the raft is towed to the lee of the walkway or the shore.

### 7.5 Mooring, with a number

A 100 mm ground screw in sand holds 6 kN, about 600 kg, on a straight pull. The reserve and the industrial unit use four screws, so 2,400 kg against a 450 kg wind load. The raft is moored to the walkway with two lines and two anchors, each rated 600 kg, with snubbers.

### 7.6 What is not worth fitting

| Extra source | Real gain here | Verdict |
| --- | --- | --- |
| 9 W trickle panel | 0.1 kWh a day | No |
| Small wind turbine, 300 W | 30 to 80 Wh a day; Gulf wind is 3 to 4 m/s | No on a raft |
| Wave or motion generator | Unproven at this size | No |
| Thermoelectric from pump heat | Milliwatts | No |
| Clean panels, monthly | 10 to 25% of yield | Yes, and it is free |

Above about 50 W, a shore cable beats every generator: 1 kWh from the grid costs about 0.40 AED, and 1 kWh of new solar on a raft costs about 2.50 AED of hardware.

### 7.7 Battery

| Unit | Pack | Usable | Night load | At dawn |
| --- | --- | --- | --- | --- |
| Farm | 48 V 160 Ah, 7.68 kWh | 6.14 kWh | 4.95 kWh | 15% |
| Industrial | 48 V 300 Ah, 14.4 kWh | 11.5 kWh | up to 26.6 kWh | cable fills the gap |
| Reserve | 48 V 200 Ah, 9.60 kWh | 7.68 kWh | 6.52 kWh | 15% |

The pack sits underwater in a sealed box, because air at 48 to 50 C shortens LiFePO4 life and the sea does not. It charges to 90%, not 100%.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 8. Grid-assisted mode

- A 5 kW hybrid inverter and charger takes 230 V from the shore cable and 48 V from the panels, and feeds one 48 V bus.
- Panels charge the battery first. The cable takes the rest in real time.
- Cable fails: the unit falls back to sun and battery, and the dashboard says so.
- Sun fails: the cable carries everything.

| Item | Farm, solar only | Industrial, solar and cable |
| --- | --- | --- |
| Pump power | 600 W | 2,200 W |
| Peak load with oxygen | 600 W | 3.7 kW |
| Cable rating | none | 5 kW |
| Water pumped a night | 208 m3 | 752 m3 |
| Energy a night | 4.95 kWh | 17.6 to 26.6 kWh |
| Grid cost a night | 0 | 1.5 to 5 AED |
| Mixed volume of a cage | 15 to 30% | 25 to 40% |

At 0.40 AED per kWh the cable is the cheapest energy on the site. The cable is rated 5 kW because pumps and oxygen together draw 3.7 kW, and a 3 kW cable would trip every night at 2 am.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 9. Three ways to add oxygen

### 9.1 Coarse slit hose and blower

| Item | Standard | Deep |
| --- | --- | --- |
| Blower | 750 W, 200 L/min, 0.3 bar | 1,500 W, 400 L/min, 0.5 bar |
| Diffuser | 20 m coarse slit hose | 25 m coarse slit hose |
| Depth | 3 m | 5 m |
| Energy, 6 h | 4.5 kWh | 9.0 kWh |
| Oxygen | 2 to 3 kg | 4 to 6 kg |
| Cost | 3,050 AED | 4,600 AED |

Coarse slits, not fine pores, because fine pores are dead in weeks. The hose is lifted and scrubbed monthly, 20 minutes.

### 9.2 Blower into the jets

The same blower, but its air goes into the aspirator rings. No porous part touches the water. The jet breaks the air into 0.5 to 1 mm bubbles and throws them across the cage.

| Item | Value |
| --- | --- |
| Blower | 1,100 W, 300 L/min, 0.5 bar |
| Injection | 4 aspirator rings, one per nozzle |
| Energy, 6 h | 6.6 kWh |
| Oxygen | 3 to 4 kg |
| Cost | 4,100 AED |

A porous plate in the jet clogs and steals flow. A blower into the ring gives fine bubbles with no porous part, and it is 20 to 40% better than the same blower on a hose. Bubble size matters less than depth.

### 9.3 PSA oxygen plant

A pressure swing adsorption unit splits oxygen from compressed air. 1 Nm3/h at 90%, 7.7 kg made in six hours, 4.6 to 6.2 kg into the water, 9 kWh, 26,000 AED installed, on its own float and not on the raft.

Buy it only if the site has lost fish at dawn, stocking is above 15 kg per cubic metre, and a cage is worth more than 200,000 AED. Full detail in Appendix B.

The same plant built at 6 Nm3/h makes 41 to 55 kg a night for 2.6 AED a kilogram. That is the Max package, and section 28 has its parts list.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 10. The mixing numbers

A free jet entrains 6 to 8 times its own flow. Near a net wall it loses some, so the range is 3 to 6. Entrained water is not mixed water.

| Item | Farm | Industrial | Reserve |
| --- | --- | --- | --- |
| Pumps | 2 x 300 W | 2 x 800 W, 2 x 300 W | 1 x 800 W |
| Pumped flow | 26 m3/h | 94 m3/h | 34 m3/h |
| Pumped per night | 208 m3 | 752 m3 | 274 m3 |
| Share of the cage volume pumped | 13% | 47% | 15% |
| Volume actually mixed | 15 to 30% | 25 to 40% | 15 to 30% |

A cage cannot be more than half mixed when less than half its volume has passed through the plume, and even then the mixing is imperfect. That is the ceiling, and the dye test decides where inside it we land.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 11. Movement, farm unit

**Towed, 26,300 AED.** Towing a 5.2 m raft with 10 m2 of panel standing 1.3 m up is a two person job in a breeze. Plan 25 minutes and a second hand on the boat, and tow only under 15 knots.

**Driven, 27,750 AED.** Two ducted thrusters and a sonar fence. Maximum 0.2 m/s, set in firmware.

1. **No command, no thrust.** Five seconds without a command and thrust stops.
2. **Cage fence.** Any command within 1.5 m of the net is refused.
3. **Low battery, no move.** Below 30% charge.
4. **Lost position, no move.** Without a GPS fix.
5. **Manual only.** The raft never drives itself.

The industrial unit does not move. It is held by four ground screws, because a shore cable and a moving raft do not mix.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 12. Fish and wildlife

### 12.1 In a cage

- **The jet goes where the fish are not.** The fast core is 6 m3 on the raft and 18 m3 on the industrial unit.
- **Speed is capped at 1.2 m/s.** Above that the jet scours mesh and fish avoid it.
- **Constant slow motion.** Fish startle at changes, not at steady motion.
- **Noise stopped at the source.** Brushless pumps on rubber mounts.
- **Habituation.** Two days of visiting the target cage first.
- **Paired with feeding.** Food beats fear.
- **Oxygen never above saturation.** Injection cuts at 95% saturation.

### 12.2 In the reserve

Placed once by the ranger. No thruster, no wash. Four ground screws, never an anchor in seagrass. No exposed propeller. Sound under 55 dB(A) at 1 m. 0.5 m clear of the bed, mid-depth jet. No unit near a nesting beach from March to July.

### 12.3 The camera, in any cage

Daylight only, or infrared with no visible glow. Down the outside face of the net, never inside the shoal. Same time, same place, each week.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 13. Dissolved oxygen, honestly

In warm, salty water, 8 to 15% of the oxygen in injected air dissolves. Pure oxygen dissolves much faster, and a jet fed with it absorbs 60 to 80%.

| Item | Farm | Industrial, jets only | Industrial, blower | Industrial, PSA |
| --- | --- | --- | --- | --- |
| Oxygen source | air, 21% | air, 21% | air, 21% | plant, 90% |
| Delivered a night | 1.6 kg | 4.8 kg | 20 kg | 7.7 kg pure |
| Absorption | 8 to 15% | 8 to 15% | 8 to 15% | 60 to 80% |
| Dissolved | 0.13 to 0.24 kg | 0.4 to 0.7 kg | 2 to 3 kg | 4.6 to 6.2 kg |
| Extra energy | 0 | 0 | 4.5 kWh | 9 kWh |
| Cost per kg | n/a | n/a | 20 to 30 AED | 8 to 12 AED shared |

**How much is enough?** A 5 tonne cage at 30 C uses about 1.2 kg of oxygen an hour, so about 12 kg a night. The tide, the surface and the algae meet most of that. Aeration is the backup for a still, cloudy night. The blower covers a fifth. The plant covers a third to a half.

**Control targets:** pump on below 4.0 mg/L, off above 4.8, dawn minimum 4.0, alarm below 3.5, injection cut at 95% saturation.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 14. Where a paddlewheel wins

| Setting | Primary machine |
| --- | --- |
| Land pond or raceway | Solar paddlewheel |
| Well-flushed open-sea cage | ShaBot Scout |
| Low-flush sea cage | Pump and jet, ShaBot Farm |
| Sea cage with a cable and a bad-night history | Industrial unit, blower or plant |
| Mangrove channel | Pump and jet, ShaBot Reserve |

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 15. Control schedule

| Time | Action | Why |
| --- | --- | --- |
| 22:00 to 06:00 | Farm unit, both pumps, 600 W | Mixing starts at sunset, not at midnight |
| 22:00 to 06:00 | Reserve unit, 800 W | Same fall, holding the channel mouth |
| 22:00 to 02:00 | Industrial unit, pumps | Move the water first |
| 02:00 to 06:00 | Industrial unit, pumps and oxygen | The low point, with oxygen going in |
| All night | Scout, sensing only | Reports every 10 minutes |
| 13:00 to 16:00 | Pump off | Algae make oxygen in the afternoon |
| Monthly, from a boat | Clean the panels and scrape the pontoons | The biggest single loss on the raft |
| Monthly | Hand meter check on every probe | A drifting probe is worse than none |
| Weekly, with the plant | Oxygen box check: pressure, alarm, ventilation | It is 90% oxygen beside electrics |

**Three software overrides.**

1. **Sensor beats clock.** Above 4.8 mg/L at 1 am, one pump stops, the rest at half power.
2. **Feed shift.** The start moves two hours after a logged feed.
3. **Battery floor.** At 15% charge the pumps stop; on the industrial unit the cable carries the load alone.

Six alarms: pump current low, battery low, link lost, shore power lost, sensor fault, dawn oxygen under 3.5 mg/L.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 16. Link, dashboard and warnings

4G module and SIM, 300 AED plus 50 AED a month. Dashboard on a phone, free tier to start. MQTT, 300 to 600 ms, which is why the raft never drives itself.

**The dashboard:** live map, drive pad, battery, solar input per panel, shore power in, pump state, oxygen source state, dissolved oxygen from both probes, temperature at three depths, signal, alarms, net photos, CSV log, morning report, two roles.

**Cage size:** typed in, free and exact. Driven raft only: optional sonar sweep, 700 AED.

**Two warnings.** Night forecast at 16:00, 70% of bad nights called, one false alarm a week. Fouling from pump current: a 10% fall names the nozzle to clean.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 17. Where the efficiency is lost

| Loss | Typical size | Fix |
| --- | --- | --- |
| Cheapest pump at 15% efficiency | Half the electrical power | Buy a 35% pump, and prove it on the bench |
| Row shading in winter | 10 to 20% of a string | One row, or a 0.8 m gap |
| Flat panels on a raft | 8 to 10% in winter | 15 degree tilt |
| One dirty panel dragging a string | Up to 30% of a string | One MPPT per panel |
| Dust and salt on panels | 10 to 25% of yield | Monthly clean from a boat |
| Charge and discharge loss | 5 to 8% | MPPT, charge to 90% |
| AC to DC conversion | 6 to 10% | One hybrid charger on the raft |
| Cable voltage drop | 2 to 5% | 6 mm2 at the pumps, 10 mm2 at the panels |
| Air is 79% nitrogen | Most of a blower's energy is wasted | Use a plant if the kilograms matter |
| Coarse bubbles in 3 m | 70 to 80% of the oxygen escapes | Deeper hose, or fine bubbles |
| Pontoons fouled | 120 kg extra by season end | Scrape monthly |

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 18. Cost breakdown

### 18.1 Farm, solar only

| Item | AED | kg |
| --- | --- | --- |
| 2 x 300 W DC pumps | 3,000 | 12 |
| 2 x HDPE nozzles with aspirator rings, 80 mm | 700 | 6 |
| 4 x 600 W bifacial panels, one row | 3,800 | 108 |
| 4 x MPPT controller, 30 A | 1,400 | 6 |
| Tilt frame, rated 40 knots, braced | 450 | 30 |
| LiFePO4 48 V 160 Ah, 7.68 kWh | 9,200 | 55 |
| HDPE float, 5.2 x 2.6 m, two pontoons and deck | 1,800 | 150 |
| Cables, glands, fuses, snubbers | 850 | 7 |
| ESP32, GPS, compass, leak sensor | 700 | 2 |
| 4G module and antenna | 400 | 1 |
| Optical DO probe | 1,400 | 2 |
| Assembly labour | 900 | 0 |
| Transport, boat and mooring | 1,800 | 25 |
| **Total, towed** | **26,300** | **404** |
| Thrusters and sonar fence | 1,450 | 22 |
| **Total, driven** | **27,750** | **426** |

The kg column is dry weight. Fouling adds up to 120 kg by the end of a season, and that is why the fouled load in section 7.2 is higher.

Budget build: 16,500, with cheap pumps, two panels, an 80 Ah battery and the same hull.

### 18.2 Industrial

| Item | AED | kg |
| --- | --- | --- |
| 2 x 800 W and 2 x 300 W DC pumps, 94 m3/h | 6,400 | 40 |
| 2 x 110 mm and 2 x 70 mm nozzles, aspirator rings | 1,600 | 12 |
| 6 x 600 W bifacial panels, 3,600 Wp | 5,700 | 144 |
| 6 x MPPT controller, 30 A | 2,100 | 9 |
| Hybrid inverter and charger, 5 kW | 4,500 | 18 |
| Shore cable, 5 kW, floats, RCD, isolator, IP68 | 2,300 | 35 |
| LiFePO4 48 V 300 Ah, 14.4 kWh | 17,000 | 100 |
| HDPE float, 5.6 x 3.6 m, two pontoons and deck | 3,200 | 220 |
| Four ground screws and mooring | 1,400 | 30 |
| Cables, glands, fuses, DC breakers | 1,400 | 16 |
| PLC, 24 V, enclosure, terminals | 1,200 | 14 |
| 4G module, antenna and mast | 500 | 6 |
| Two optical DO probes | 2,300 | 4 |
| Assembly | 1,600 | 0 |
| Transport and placement | 2,500 | 0 |
| **Total, pumps only** | **52,200** | **648** |

### 18.3 Oxygen plant, on its own float

| Item | AED | kg |
| --- | --- | --- |
| PSA generator, 1 Nm3/h, 90% | 18,000 | 165 |
| Oil-free compressor, 7 bar, 0.75 kW | 5,000 | 40 |
| Venturi injectors, oxygen-rated hose, fittings | 1,500 | 12 |
| Installation on the float | 1,500 | 0 |
| **Total** | **26,000** | **217** |

Industrial with plant, all in: **78,200 build, 96,000 to a farm.** Shared over four cages: 6,500 a cage.

### 18.4 The Max oxygen package

Bulk and custom prices, not retail. Build includes assembly, transport to site and installation.

| Part | Specification | AED | kg |
| --- | --- | --- | --- |
| PSA generator | 6 Nm3/h, 90%, four beds, custom skid | 55,000 | 1,150 |
| Oil-free compressor | 4 kW, 10 bar, dry air | 12,000 | 180 |
| Panels | 22 x 600 W bifacial, 13.2 kWp, bulk at 1.1 AED/W | 14,500 | 550 |
| MPPT controllers | 22 x 30 A, bulk | 5,500 | 33 |
| Hybrid inverter | 6 kW, charger included | 4,500 | 28 |
| Battery | LiFePO4 48 V 1,500 Ah, 72 kWh pack, cells at 480 AED/kWh | 34,600 | 600 |
| Battery frame, mounts and hull brace | heavy battery frame, mounts and hull brace for the 3.3 tonne plant | 2,000 | 140 |
| Float and frame | bigger HDPE pontoons and frame for the heavy plant | 6,200 | 420 |
| Oxygen line | Venturi injectors, oxygen-rated hose, fittings | 3,000 | 70 |
| Cable top-up | floating shore umbilical, RCD, isolator, IP68 plug, strain relief | 2,000 | 55 |
| Installation | Assembly, commissioning, oxygen safety kit | 4,500 | 45 |
| **Total build** | | **141,300** | **3,271** |

**What it weighs, and what floats it.** The Max raft is about 3.3 tonnes dry. The battery pack and the plant skid are 1.75 tonnes of that. Two HDPE pontoons, 8 m long, 0.7 m wide and 0.6 m deep, lift about 6.7 tonnes. At 3.3 tonnes the draft is about 0.29 m and the freeboard about 0.31 m. Fouling adds 120 kg, which costs about 11 mm of freeboard. Because the deck is heavier than the walkway version, the battery gets its own frame, mounts and a hull brace.

Price to a farm: **165,000 AED.** A site that buys Max does not need the power kit in the industrial unit: buy that unit without its panels, controllers, inverter and battery, 29,300 less.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 19. Permits, safety and certification

- Apply to the Abu Dhabi Environment Agency before deployment in the reserve.
- Mooring approval: site, mooring type, panel footprint, cable route.
- No anchoring in seagrass. Ground screws on a site the ranger picks.
- Mark the unit for boats, with a reflective band and a shielded light.
- Shroud the intake, approach speed under 0.15 m/s, duct every propeller.
- Shore cable is a marked hazard: on floats, marked at both ends, removed at the end of the trial.
- Oxygen plant: oil-free compressor, ventilated box, no grease, no smoking, a sign, weekly check by a named person.
- **Certification, stated plainly.** A 230 V floating device needs IP-rated enclosures and a documented earth test. This unit is not certified yet. The pilot is the first step, and a commercial sale needs an electrical safety test by an accredited lab, which is a cost and a delay not in the budget.
- Removal plan: unit, mooring, cable, plant and battery leave the water at the end.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 20. Build and pilot

### 20.1 Build, weeks 0 to 6

Six weeks, not four. Panels, LiFePO4 cells and an oxygen plant are imported, and procurement takes four to six weeks on its own.

1. Week 0: buy and bench-test the pump. The 35% efficiency is unproven until this is done, and the price is not final until then.
2. Weeks 1 to 4: order the long-lead parts.
3. Weeks 4 to 6: assemble, insulation test, float test.

Pass mark: farm 26 m3/h, industrial 94 m3/h, reserve 34 m3/h at 3 m head, jet speed 0.7 to 1.0 m/s at every nozzle, blower 200 L/min at 0.3 bar, plant 90% at 1 Nm3/h, peak current under 3.7 kW, cable drop under 3%, RCD trip at 30 mA, float level with 400 kg on deck.

### 20.2 Pilot, weeks 7 to 18

| Step | Time | What is done | What proves it works |
| --- | --- | --- | --- |
| Scout trial | Weeks 7 to 11 | Four scouts on four cages. | Every dawn on record, one false alarm a week at most |
| Cage trial | Weeks 7 to 11 | Farm unit, with two treatment cages and two controls | Dawn oxygen 0.4 mg/L higher, with a spread quoted |
| Industrial trial | Weeks 7 to 11 | Cable connected, oxygen from 02:00. | Mixed volume 25 to 40% |
| Oxygen trial | Weeks 8 to 12 | Blower, then plant, same cage, same hours. | Plant gives 2 to 3 times the kilograms |
| Power trial | Weeks 7 to 11 | Battery, solar, shore power logged nightly. | Peak load under 3.7 kW, shore power back in 2 seconds |
| Slap test | Weeks 7 to 18 | Accelerometer on the deck for the whole trial. | A slam count a frame can survive, quoted |
| Tow test | Weeks 8 to 11 | Two people and a boat. | A move under 25 minutes, no net contact |
| Fish test | Weeks 8 to 11 | Feed intake and shoal behaviour. | No fall in feed intake |
| Dye test | Week 8 | Dye at the nozzle, depth profile before and after. | Mixed volume inside the stated range |
| Safety test | Week 9 | RCD trip, insulation, oxygen box ventilation, earth test. | 30 mA trip, documented earth test |
| Sensor test | Week 10 | One probe drifted on purpose. | The unit reports sensor fault and falls back to the clock |
| Net photo test | Weeks 8 to 11 | Weekly photos against a diver. | Within one grade on 8 of 10 panels |
| Reserve trial | Weeks 12 to 15 | Ranger fixes the unit at a channel mouth. | No wildlife incident, dawn oxygen 0.4 mg/L higher |
| Cost check | Week 16 | Real spending against section 18. | Within 15% of estimate |
| Farm visits | Weeks 1 to 18 | Three farms visited, one letter of intent | One farm says yes to a paid unit |

### 20.3 Team the build needs

No team is named yet, and the build needs one: an electrical technician for the 48 V and 230 V work, a commercial diver for the ground screws and the pontoons, a boat handler for the tow tests, and a fish-health specialist to write the welfare measurements. Three of the four are hired for days, not months.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 21. Evidence: what the pilot can and cannot prove

This section exists because a judge who reads science will ask, and because overclaiming here is the fastest way to lose the room.

**What 18 weeks can prove.** The machine runs, the energy balances, the jets move the volume the model says, the frame survives a season, the probe alarms fire, and the oxygen rises in the plume at dawn.

**What it cannot prove.** That fish grow faster or survive better. That needs many cages, several seasons and a statistician. One treated cage against one control is an anecdote.

**So the pilot uses two treatment cages and two controls**, and quotes a spread rather than a single number. That is still small, and it is stated as small.

The growth and feed-conversion trial is phase two, with a farm partner, over a full season, and it is the trial that decides whether this is a product or a toy.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 22. Cheaper alternatives, and why they do not win everywhere

A judge will ask why not do the cheap things instead. Here they are, with the answer.

| Alternative | Cost | What it does | Why ShaBot still exists |
| --- | --- | --- | --- |
| Lower the stocking density | Free | Cuts oxygen demand directly | Works, and it is the first thing to do. It also cuts the farm's output, so nobody does it voluntarily |
| Shade the cage | 500 to 2,000 AED | Cuts afternoon heating | Helps the afternoon, not the 3 am low point |
| Feed earlier in the day | Free | Moves the demand peak away from dawn | Helps, and ShaBot's schedule already shifts to follow feed |
| Shore aerator, where there is a cable | 5,000 AED | Real aeration | Beats us on price where a cable exists. That is why we lead with the sites that have none |
| Five pumps and a timer, where there is a cable | 3,000 AED | Mixing | Beats us on price where a cable exists and nobody wants data |

ShaBot's case is the site with no power, four cages and no eyes at night. Where a cable exists, the honest answer is: buy the cheap pumps, and buy our scout if you want the record.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 23. Questions a judge will ask, with answers

**"Why not five pumps?"** Five pumps on five cages needs five batteries, five sets of panels, five controllers and five probes, because most sites have no power at the cage. That is 6,700 AED of non-pump parts per site. One raft covers four cages for 6,575 a cage, and brings the solar, the battery, the rotation and the alarm with it. And five pumps on one raft is worse: the battery sets the water, not the count.

**"Isn't the tide already doing this?"** At a flushed site, yes. That is why we sell a scout there, not a raft. The raft is for low-flush sites, and the flow check comes before the quote.

**"You are not making oxygen."** Correct. The jets add 0.2 kg. The blower adds 2 to 3. The plant adds 4.6 to 6.2. We sell mixing, and oxygen is an option with a cable.

**"What happens if the pump fails at 3 am?"** There are two. One fails, the cage still gets half the water, and the dashboard tells the farm.

**"Who has bought one?"** Nobody yet. Three farms are visited in the pilot, and one letter of intent is the week 16 target. Saying it plainly is better than inventing a customer.

**"Is this certified?"** No. IP-rated enclosures and a documented earth test, no accredited certificate yet. A commercial sale needs one, and that cost is not in this budget.

**"What is the moat?"** None beyond price and the niche. The design is Apache 2.0 and anyone can copy it. The advantage is being first with a cheap unit at a site nobody else serves.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 24. Risks

| Risk | Effect | Response |
| --- | --- | --- |
| User expects an oxygen generator from the solar raft | Disappointment | Section 1 first |
| Selling mixing to a well-flushed site | Money wasted | Scout first, flow check before any quote |
| Pump is 20%, not 35%, efficient | Water falls 40% | Bench test in week 0, before the price is quoted |
| Pump fails at 3 am | Half the flow | Two pumps minimum |
| Dust and salt cut solar yield | Battery dies before dawn | Four panels, 56% dusty margin |
| Raft slams in boat wake | Frame fatigue | Bracing, pontoon clearance, snubbers, accelerometer in the pilot |
| Raft flips in a shamal | Total loss | Frame rated 40 knots, towed to lee on a red warning |
| Tow line snatches in wind | Injury, net damage | Two people, under 15 knots |
| Shore cable in the water | Shock risk | 30 mA RCD both ends, isolator, IP68, floats |
| Cable too small for the load | Trips every night at 2 am | 5 kW cable for a 3.7 kW peak |
| Oxygen-rich air near grease or spark | Fire | Oil-free compressor, no grease, vented box, weekly named check |
| Dissolved oxygen above saturation | Gas bubble disease | Injection cut at 95% |
| Probe drift | Wrong decisions | Two probes, cross-check, monthly hand meter |
| Panels never cleaned | 25% of yield lost | In the schedule and the running cost |
| Pilot proves nothing about yield | No commercial case | Two treatment cages, spread quoted, phase two trial with a farm |
| No customer at the end | A document, not a product | Three farm visits and one letter of intent by week 16 |

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 25. Scope: what is built, and what is refused

| Not built | Why not |
| --- | --- |
| A raft for every cage | One unit in rotation covers four |
| Fine porous diffusers in the water | They clog in weeks |
| A porous plate inside a jet throat | It clogs and steals flow |
| A PSA on the raft | 7 bar, dry air and 90% oxygen do not belong on a moving platform |
| Wind turbine on the raft | Gulf wind is 3 to 4 m/s |
| 6 to 9 W trickle generators | 3 minutes of pumping |
| Underwater camera with lights | Startles fish |
| Autonomous patrol | The link is slow and the farm is not ready |
| App store apps | One web page covers every phone |

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 26. Layout, industrial unit with the oxygen plant on its own float

![Industrial unit, from the 3D viewer](assets/viewer/industrial.jpg)

![The PSA plant on its own float](assets/viewer/plant.jpg)

- The industrial unit floats on its hull. Pumps, battery, PLC and the probe lines are on its deck.
- The PSA plant floats on its own raft, moored beside the industrial unit. It does not sit on a walkway.
- One oxygen line on floats runs from the plant to the jet rings. It is short, and it can be disconnected.
- All six units in the viewer float at the draft stated for them.

The 3D viewer builds the same parts at real size: [viewer/](viewer/).


---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 27. Why this works

A cage in Al Dhafra stops mixing at night. ShaBot fits the sea at four sizes, and each one states what it can and cannot do.

With sun only, the raft mixes 15 to 30% of a cage a night for 37 AED, at 32,000 AED. With a cable, the industrial unit pumps 752 m3, mixes 25 to 40%, and adds oxygen: 2 to 3 kg from a blower, or 4.6 to 6.2 kg from a plant on its own float.

Where the sea already mixes the water, the platform sells the cheap thing: eyes on the cage for 6 AED a night. Where a cable already exists and nobody wants data, we say plainly: buy the cheap pumps.

No unit claims to make oxygen it cannot. Every claim here is small enough to prove in eighteen weeks.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## 28. The Max oxygen package

**The most oxygen for the least money per kilogram.** Not the smallest box and not the lightest unit. One plant, four cages, and the whole night covered.

The standard plant makes 7.7 kg a night for 26,000 AED, at 8 to 12 AED a kilogram. This one makes 41 to 55 kg into the water for 141,300 AED, at 2.6 AED a kilogram. The parts are a custom skid and bulk cells, not catalogue units.

| Item | Value |
| --- | --- |
| Output | 6 Nm3/h at 90%, four beds |
| Hours | 8, 22:00 to 06:00 |
| Oxygen made | 69 kg |
| Into the water | 41 to 55 kg, at 60 to 80% absorption |
| Per cage, four cages | 10 to 14 kg |
| Energy, plant | 40 kWh |
| Energy, site pumps | 18 kWh |
| Array and pack | 13 kWp, 72 kWh, 15% at dawn |
| From the cable | 3 kWh, a top-up |
| Build | 141,300 AED |
| Price to a farm | 165,000 AED |
| Weight on the raft, dry | 3,271 kg |
| Cost per night | 124 AED |
| Cost per kilogram | 2.6 AED |

### 28.1 Against the standard plant

| | PSA now | Max |
| --- | --- | --- |
| Output | 1 Nm3/h | 6 Nm3/h |
| Made a night | 7.7 kg | 69 kg |
| Into the water | 4.6 to 6.2 kg | 41 to 55 kg |
| Cages | one at a time | four at once |
| Night energy | 9 kWh | 40 kWh |
| Cable | 1.5 to 5 kW | 3 kWh, top-up only |
| Build | 26,000 | 141,300 |
| Cost a kilogram, shared | 8 to 12 AED | 2.6 AED |

### 28.2 Buy it if

The farm has four cages and has lost fish at dawn. At 2.6 AED a kilogram it pays for itself in one bad night. A farm with one cage and no history still buys the blower at 3,050 AED.

### 28.3 The caveat, in the open

The 141,300 AED and the 1.1 kWh per Nm3 are design estimates, not supplier quotes. The absorption of 60 to 80% depends on injection at depth. If the plant uses 1.4 kWh per Nm3, the array grows by 4 kWp and the build by about 6,000 AED. The cost per kilogram stays under 3 AED.

A live model of the package is in section 25 of the site, and in the viewer as **Max, oxygen plant**.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## Appendix A. The reserve unit, in full

Fixed at a channel mouth, because it cannot move to a problem. 800 W pump, 34 m3/h, 274 m3 a night, 6.52 kWh, 44 AED a night, 31,550 AED build.

| Load | Power | Hours | Energy |
| --- | --- | --- | --- |
| Pump | 800 W | 8.0 | 6.40 kWh |
| Radio and controller | 5 W | 24.0 | 0.12 kWh |

Supply: 4 x 600 W bifacial = 2,400 Wp at 20 degrees, 9.7 kWh clean, 9.2 after charge loss, 50% clean margin, 19% dusty. Battery 48 V 200 Ah. Hull 4.8 x 3.0 m, four ground screws, 2,400 kg of holding force.

| Item | AED | kg |
| --- | --- | --- |
| Pump, 800 W, 34 m3/h at 3 m | 3,200 | 14 |
| 4 x HDPE nozzles with aspirator rings, 75 mm | 1,100 | 10 |
| 4 x 600 W bifacial panels | 3,800 | 108 |
| 5 x MPPT controller, 30 A, one spare | 1,750 | 8 |
| LiFePO4 48 V 200 Ah, 9.60 kWh | 11,500 | 72 |
| HDPE float, 4.8 x 3.0 m, two pontoons and deck | 2,000 | 155 |
| Four ground screws and mooring kit | 1,400 | 40 |
| Cables, glands, fuses | 800 | 16 |
| ESP32, GPS, leak sensor | 750 | 2 |
| 4G module, antenna and mast | 500 | 8 |
| Optical DO probe | 1,400 | 2 |
| Assembly | 1,000 | 0 |
| Transport and placement | 2,500 | 0 |
| **Total** | **31,550** | **435** |

**Who pays.** This is a partnership, and the partner is not yet named. The candidate is the Abu Dhabi Environment Agency, as the body that approves the site and holds the data. Nothing is committed, and the reserve unit is an appendix until a partner signs.

---

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## Appendix B. The PSA oxygen plant, in detail

| Item | Value |
| --- | --- |
| Output | 1 Nm3/h, about 90% oxygen |
| Oxygen made, 6 h | 7.7 kg |
| Reaching the water | 4.6 to 6.2 kg, at 60 to 80% absorption |
| Power | 1.5 kW total, oil-free compressor included |
| Energy, 6 h | 9.0 kWh |
| Where it sits | On its own float, not on the raft |
| Cost | 18,000 plant, 5,000 compressor, 1,500 line, 1,500 install, 26,000 total |

**Why its own float.** A PSA needs 7 bar, dry air and a clean intake. Salt spray kills compressors, and 90% oxygen beside electrics on a moving raft is a fire with no owner. So the plant rides a separate float with its own cover, moored beside the industrial unit, and a short oxygen line on floats crosses to the jet rings. Nothing is fixed to a walkway.

**Buy it if all three are true:** the site has lost fish at dawn, stocking is above 15 kg per cubic metre, and a cage is worth more than 200,000 AED.

**Do not buy it if any is false.** For a farm with no history, the standard blower does the ordinary bad night for 3,050 AED, twenty times cheaper, and it needs no oxygen safety rules.

**Shared, it is cheap insurance.** One plant over four cages is 6,500 a cage, against a cage worth 125,000.

**Rules that come with it:** oil-free compressor only, no grease on any fitting, a vented box with a sign, a smoking ban, and injection cut at 95% saturation so the fish do not get gas bubble disease.

**The bigger plant.** The same design at 6 Nm3/h, on four beds, with a 13 kWp array and a 72 kWh pack, makes 41 to 55 kg a night for 2.6 AED a kilogram. That is the Max package in section 28. The 3 kWh from the cable is a top-up: the array carries the night. The electric load is the 4 kW oil-free compressor, the controls and the cooling fan, about 5 kW peak. It is not 72 kW; 72 kW would be sized for a much larger industrial plant.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

---

<div align="center">

<sub>**ShaBot** · Track 1 · December 2026 · Apache 2.0<br>Dev2151 &amp; ehenyi-cpu</sub>

</div>
