# ShaBot (Shawarma Bot)

**A solar-powered family of tools for sea cages and mangrove channels, through the night.**

Design proposal and pilot plan. Al Dhafra, UAE. December 2026.

---

## Contents

1. What this is, and what it is not
2. Three models, one ladder
3. Why not a paddlewheel, or a diffuser
4. Comparison
5. Core design
6. The power system
7. The mixing numbers
8. Movement, farm unit
9. Fish and wildlife
10. Dissolved oxygen, honestly
11. Where a paddlewheel wins
12. The reserve unit, in full
13. The scout unit
14. Control schedule
15. Link, dashboard and warnings
16. Where the efficiency is lost
17. Cost, farm unit
18. Permits and wildlife
19. Build and pilot
20. Risks
21. Scope: what is built, and what is refused
22. Schematics
23. Why this works

---

## 1. What this is, and what it is not

A sea cage in the Gulf stratifies at night. The surface cools, the deeper water stops moving, and the water at 3 m sits still while the fish use up the oxygen in it. A mangrove channel does the same, with less help from the tide.

ShaBot moves that water. It pulls it from depth and puts it back near the surface, where it can take oxygen from the air and from the algae. It runs at night, on sunlight stored in a battery.

**What it is:** a mixing machine, plus two smaller products that watch the same water.

**What it is not, in plain words:**

- It is not an oxygen generator. A 600 W raft cannot inject enough air to make the kilograms of oxygen a cage uses. Section 10 shows the arithmetic.
- It is not a replacement for tidal exchange, or for lower stocking density.
- It is not cheaper than a shore connection. On a farm with walkway power, connect to the walkway.
- It does not make millions of fine bubbles. Aspirated bubbles are 0.5 to 3 mm, and the air volume is small on purpose.

---

## 2. Three models, one ladder

Most open-sea cages are well flushed, so a mixing raft is fixing something that is not broken. Those farms should not be sold one. What they lack is eyes at 4 am.

| Model | Job | Where | Moves? | Build | Price to a farm |
| --- | --- | --- | --- | --- | --- |
| **ShaBot Scout** | Watch one cage: oxygen, temperature, net photos | Any cage or walkway | No | 3,610 AED | 4,500 AED |
| **ShaBot Farm** | Mix four cages in rotation | Low-flush sea cages | Towed by boat, or driven | 19,650 AED towed, 21,100 driven | 24,500 AED |
| **ShaBot Reserve** | Mix one channel mouth | Shallow mangrove channel | No, fixed on ground screws | 21,950 AED | Partnership, not a sale |

**Farm, headline:**

| Item | Value |
| --- | --- | --- |
| Pumps | 2 x 300 W, 26 m3/h together |
| Solar | 3 x 600 W bifacial = 1,800 Wp, 15 degree tilt |
| Battery | 48 V 120 Ah, 5.76 kWh |
| Night energy | 3.75 kWh |
| Daily yield, clean | 7.29 kWh |
| Water pumped per night | 156 m3 |
| Water moved with entrained flow | 470 to 940 m3 |
| Share of a 20 x 20 x 4 m cage | 29 to 59% |
| Cost per night | 29 AED |

**Reserve, headline:** 4 x 550 W = 2,200 Wp, 150 Ah, 4.92 kWh a night, 33 AED.

**Scout, headline:** 10 W panel, 12 V 6 Ah battery, about 5 AED a night.

### 2.1 A budget build

The same hull with two 500 AED pumps, two panels and an 80 Ah battery costs 14,100 AED and moves 67 m3 a night. Cheap pumps are 15% efficient, the good ones are 35%. The full build is the one to quote; the budget build keeps a door open for a small farm.

---

## 3. Why not a paddlewheel, or a diffuser

A paddlewheel is the best aerator for a shallow pond. It is wrong for a net cage and wrong for a reserve channel:

- A surface paddlewheel throws water out through the mesh in the top 30 cm. The fish sit 2 to 4 m down.
- Above-water motors and shafts in 45 PSU salt air and desert dust seize without constant greasing.
- Exposed blades harm turtles, dugongs and birds, and the splash is loud.

A fine diffuser and blower gives the best oxygen transfer per kWh. It is wrong here:

- It clogs in 2 to 3 weeks in warm, salty, biofouling water, and clogged pores burn out the blower.
- It bubbles straight up. Water 2 m to the side stays where it is.

So ShaBot uses pumps that move water, plus a light air injection at the nozzle.

---

## 4. Comparison

| Method | Oxygen per kWh | Water moved per kW | Clog or wear risk | Works in a net cage | Works in a reserve channel |
| --- | --- | --- | --- | --- | --- |
| Paddlewheel | 1.5 to 2.5 kg | High, surface only | High | No: water leaves through the mesh | No: blades and noise |
| Fine diffuser and blower | 1.5 to 3.0 kg | Very low | Very high | Partly: vertical bubbles only | Partly |
| Coarse rubber slit hose | 1.0 to 2.0 kg | Very low | Low to medium | Partly | Partly |
| **Pump and aspirated jet (ShaBot)** | **0.3 to 0.8 kg** | **High, at depth** | **Low** | **Yes** | **Yes** |

---

## 5. Core design

### 5.1 Two pumps, sized by flow and efficiency

A cheap 500 AED pump turns 15% of its electricity into water. A good 300 W pump turns 35% into water. The battery sets how much energy there is, so efficiency is the cheapest way to get more water from the same sun.

| Pump set | Flow per pump | Water power | Electrical power | Efficiency |
| --- | --- | --- | --- | --- |
| 2 cheap DC pumps, budget build | 7 m3/h at 2 m | 38 W | 250 W | 15% |
| 2 good DC pumps, full build | 13 m3/h at 3 m | 106 W | 300 W | 35% |

The full build moves 26 m3/h against 14 m3/h, for 600 W against 500 W. Two pumps, not one, because a night machine that stops at 3 am is worthless.

### 5.2 Pump run window

Both pumps run 00:00 to 06:00, 600 W for 6 hours, 3.6 kWh. The critical window is 2 to 6 am, and the run ends at sunrise.

### 5.3 A light air injection

Each nozzle carries a small aspirator ring, 6 L/min, drawn in by the jet itself. More air needs more pressure, and pressure costs flow (section 10).

### 5.4 Nozzle aim

- Two 80 mm nozzles, one per pump, exit speed about 0.72 m/s.
- Fixed, 15 to 30 degrees off horizontal. No swivel: an underwater joint is a seal and the first thing to foul.
- Farm: across the cage at 1.5 to 2.5 m depth, above or beside the shoal.
- Reserve: 3 x 70 mm nozzles along the channel, never at the bed.
- Never at the net. Flow that hits the mesh scours it and returns as turbulence.

### 5.5 Intake

Screen the intake so the approach speed stays under 0.15 m/s. Farm: intake 0.5 m off the bed, drawing at 3 m. Reserve: at 2.5 m. Draw deep, discharge high.

### 5.6 Biofouling

Wide-throat HDPE nozzles that hand-unscrew. Weekly check in month 1, then every two weeks. Zinc anode every 6 months. Pump current is logged, so a blocked nozzle shows before the jet dies.

### 5.7 Electrical rules in salt water

One isolated ground point per unit, not two. An insulation test before anything enters the water. Fuses sized to the cable. 6 mm2 cable at the pumps, 10 mm2 from the panels, so the drop stays under 3%.

---

## 6. The power system

### 6.1 Panels: bifacial, tilted, each with its own controller

Flat panels on a raft lose two ways. They sit at the wrong angle for a low winter sun, and one shaded or dirty panel pulls its whole string down. Both are fixed here.

| Item | Value |
| --- | --- |
| Panels | 3 x 600 W N-type bifacial = 1,800 Wp |
| Tilt | 15 degrees, south facing |
| Rear gain off the water | 5 to 10% in bright light |
| Controllers | One MPPT per panel, 30 A each |
| Sun hours, yearly average | 5.2 |
| Derate, tilt and per-panel MPPT | 0.78 |
| Daily yield, clean | 7.29 kWh |
| Daily use | 3.75 kWh |
| Margin, clean | 94% |
| Derate with heavy dust, 0.62 | 5.80 kWh, margin 55% |

Three separate controllers cost about the same as one large one and they remove the biggest solar loss on a raft: one fouled panel dragging three. The tilt adds 8 to 10% in winter, when the nights are also longest.

### 6.2 What is not worth fitting

A small generator of 6 to 9 W looks like free battery life. It is not. On a 5.76 kWh pack, 9 W for 12 hours adds 0.1 kWh a day, which is 2% of the battery and 3 minutes of pumping. The wiring and the mounting cost more than the energy is worth.

| Extra source | Real gain here | Verdict |
| --- | --- | --- |
| 9 W trickle panel | 0.1 kWh a day, 3 minutes of pump | No |
| Small wind turbine, 300 W | 30 to 80 Wh a day; Gulf mean wind is 3 to 4 m/s | No on a raft: mast is windage |
| Wave or motion generator | Unproven at this size | No |
| Thermoelectric from pump heat | Milliwatts | No |
| Clean panels, monthly | 10 to 25% of yield | Yes, and it is free |

Below about 50 W, a second source costs more than it makes. The gain comes from the panels you already have: bigger, tilted, separate controllers, and clean.

### 6.3 Battery

| Item | Value |
| --- | --- |
| Pack | 48 V, 120 Ah LiFePO4, 5.76 kWh |
| Usable at 80% depth of discharge | 4.61 kWh |
| Night load | 3.75 kWh |
| Charge left at dawn | about 0.9 kWh, 15% |
| Cycle life at this duty | about 4,000 cycles, 10 years |
| Low-power floor | 15% state of charge, one pump off |

The pack sits underwater in a sealed box, because air at 48 to 50 C shortens LiFePO4 life and the sea does not. It charges to 90%, not 100%, which adds years. Leak sensor inside, lifting tether, fuse and breaker on every circuit.

### 6.4 Cheap ways to save energy instead

- Radio sleeps between reports: 0.12 kWh a night instead of 0.3.
- Sensor override: above 4.8 mg/L, one pump stops. Saves up to 1.5 kWh.
- No dashboard screen on the raft, only on the phone.
- No underwater light, ever.

---

## 7. The mixing numbers

A free jet entrains 6 to 8 times its own flow. Near a net wall it loses some, so the honest range is 3 to 6.

| Item | Farm unit | Reserve unit |
| --- | --- | --- |
| Pumps | 2 x 300 W | 1 x 600 W |
| Pumped flow | 26 m3/h | 26 m3/h |
| Run window | 00:00 to 06:00, 6 h | 22:00 to 06:00, 8 h |
| Jet speed | about 0.72 m/s | about 0.63 m/s |
| Pumped per night | 156 m3 | 208 m3 |
| Water moved, 3 to 6:1 | 470 to 940 m3 | 620 to 1,250 m3 |
| Cage or channel volume | 1,600 m3 | 1,800 m3 |
| Share passed through the plume | 29 to 59% | 35 to 69% |
| Fast core | about 6 m3 | about 12 m3 |

The raft passes a third to half of a cage through its plume in one night. A dye test in week 6 checks it.

---

## 8. Movement, farm unit

The farm unit moves, so one machine serves four cages.

**Towed, 19,650 AED.** One person on a boat, a tow line, a ring on the bow. No thrusters, no sonar, no fence. The model for most farms.

**Driven, 21,100 AED.** Two ducted thrusters, 50 W each, and a sonar fence. Maximum 0.2 m/s, set in firmware.

### 8.1 Safety rules in the firmware, driven model

1. **No command, no thrust.** No command for 5 seconds means thrust stops.
2. **Cage fence.** The controller refuses any command within 1.5 m of the net.
3. **Low battery, no move.** Below 30% charge.
4. **Lost position, no move.** Without a GPS fix.
5. **Manual only.** The raft never drives itself.

A 15 minute move at 100 W uses 25 Wh, under 1% of the night.

---

## 9. Fish and wildlife

A stressed fish uses more oxygen. Stress is a performance issue here, not a comfort issue.

### 9.1 In a cage

- **The jet goes where the fish are not.** The fast core is about 6 m3, aimed above or beside the shoal.
- **Constant slow motion.** Fish startle at changes, not at steady motion.
- **Noise stopped at the source.** Brushless pumps on rubber mounts.
- **Habituation.** The raft visits the target cage at the same time for two days first.
- **Paired with feeding.** Food beats fear.
- **No strobe and no underwater light.** One shielded marker light on top, for boats.

### 9.2 In the reserve

Placed by the ranger, once. No thruster, no wash. Two ground screws, never an anchor in seagrass. No exposed propeller. Sound under 55 dB(A) at 1 m. 0.5 m clear of the bed, mid-depth jet. No unit near a nesting beach from March to July.

### 9.3 The camera, in any cage

Daylight only, or infrared with no visible glow. Down the outside face of the net, never inside the shoal. Same time, same place, each week.

---

## 10. Dissolved oxygen, honestly

**The air limit.** In warm, salty water, 8 to 15% of the oxygen in the injected air dissolves.

**What the raft injects.** Two aspirators at 6 L/min, for 6 hours, is 4.3 m3 of air a night. That holds about 1.2 kg of oxygen. At 8 to 15%, 0.1 to 0.18 kg dissolves.

So the direct addition is about 0.1 kg a night. Any document that claims 2 or 3 kg from a 600 W raft is wrong, because the air is not there to take it from.

**What the mixing does instead.** It lifts low-oxygen water into the top metre, where the air is and where algae still make oxygen. That is the gain, and it is measured as a lift in the plume.

| Item | Farm unit | Reserve unit |
| --- | --- | --- |
| Air injected per night | 4.3 m3 | 8.6 m3 |
| Oxygen in that air | about 1.2 kg | about 2.4 kg |
| Dissolved, 8 to 15% | 0.10 to 0.18 kg | 0.19 to 0.36 kg |
| Water lifted from depth | 156 m3 | 208 m3 |
| Expected lift at dawn, in the plume | 0.2 to 0.5 mg/L | 0.3 to 0.8 mg/L |

**Control targets:** pump on below 4.0 mg/L, off above 4.8, dawn minimum 4.0, alarm below 3.5.

The promise is a plume of better-mixed water, slightly richer in oxygen, in the hours when the cage is stillest. Not zero losses, and not a replacement for the tide.

---

## 11. Where a paddlewheel wins

| Setting | Primary machine |
| --- | --- |
| Land pond or raceway | Solar paddlewheel |
| Well-flushed open-sea cage | ShaBot Scout |
| Low-flush sea cage | Pump and jet, ShaBot Farm |
| Mangrove channel | Pump and jet, ShaBot Reserve |

---

## 12. The reserve unit, in full

Fixed, at a channel mouth where the water is deepest and the tide turns first.

| Load | Power | Hours | Energy |
| --- | --- | --- | --- |
| Pump | 600 W | 8.0 | 4.80 kWh |
| Radio and controller | 5 W | 24.0 | 0.12 kWh |
| **Total** | | | **4.92 kWh** |

Supply: 4 x 550 W = 2,200 Wp at 20 degrees, 8.92 kWh a day clean, 8.47 after charge loss, 72% clean margin and 37% dusty. Battery 48 V 150 Ah, 7.20 kWh, 5.76 usable.

| Item | AED |
| --- | --- |
| Brushless propeller pump, 600 W, 26 m3/h at 3 m | 2,400 |
| 3 x HDPE nozzles with aspirator rings, 70 mm | 900 |
| 4 x 550 W panels, with bypass diodes | 3,400 |
| MPPT charge controller, 60 A | 1,100 |
| LiFePO4 48 V 150 Ah, 7.20 kWh | 7,800 |
| HDPE float, low frame and panel rack | 1,600 |
| Mooring kit: two ground screws, shackles | 700 |
| Cables, glands, fuses | 700 |
| Controller, GPS, leak sensor | 650 |
| 4G module, antenna and mast | 400 |
| Optical DO probe | 1,400 |
| Assembly and placement labour | 900 |
| **Total** | **21,950** |

Cost per night: 22.0 capital + 7.8 battery + 3.0 running = 33 AED. Water mixed per AED: about 28 m3.

---

## 13. The scout unit

The product for the farm that does not need mixing. What it lacks is eyes at night.

A 6 kg solar float clamped to the walkway: optical oxygen probe, temperature at three depths on a 3 m line, a camera on a hand reel, 4G, and the same dashboard. It reports all night, warns under 3.5 mg/L, shows the top-to-bottom gap, photographs the net weekly, and builds the record a farm needs for a buyer or an inspector.

It cannot fix anything. That is why it is sold as a watch and a record, not a safety device.

**False alarms are the whole risk.** Hysteresis 0.3 mg/L, 10 minute confirm, one alert a day at most.

| Item | Value |
| --- | --- |
| Solar | 10 W panel |
| Battery | 12 V 6 Ah, 72 Wh |
| Solar yield, dirty panel | 13 Wh a day at 0.55 derate |
| Load | 1 W average, 24 Wh a day |
| Build | 3,610 AED |
| Price | 4,500 AED |
| Cost per night | about 5 AED |

The scout's panel is its one weak point. On a dirty panel it makes 13 Wh against a 24 Wh load. The fix is a 20 W panel for 60 AED more, and that is the version to build.

---

## 14. Control schedule

| Time | Action | Why |
| --- | --- | --- |
| 00:00 to 06:00 | Farm unit, both pumps, 600 W | Oxygen reaches its low point before dawn |
| 22:00 to 06:00 | Reserve unit, 600 W | Same fall, holding the channel mouth |
| All night | Scout, sensing only | Reports every 10 minutes |
| 13:00 to 16:00 | Pump off | Algae make oxygen in the afternoon |
| Any time | Pump on if the sensor reads under 4.0 mg/L | Covers a calm, cloudy day |

**Three software overrides.**

1. **Sensor beats clock.** Above 4.8 mg/L at 1 am, one pump stops, the other at half power. Saves up to 1.5 kWh.
2. **Feed shift.** The start moves two hours after a logged feed.
3. **Battery floor.** At 15% charge, one pump stops so the other can reach sunrise.

Four alarms: pump current low, battery low, link lost, dawn oxygen under 3.5 mg/L.

---

## 15. Link, dashboard and warnings

| Part | Role | Cost |
| --- | --- | --- |
| 4G module and SIM | Data to the server | 300 AED, plus 50 AED per month |
| Controller | Runs the rules | 400 AED |
| GPS and compass | Position on the map | 200 AED |
| Dashboard | A web page, on a phone | Free tier to start |

Data moves over MQTT, 300 to 600 ms, which is why the raft never drives itself. Every unit keeps running and logging when the link drops.

**The dashboard:** live map, drive pad, battery, solar input per panel, pump state, oxygen, temperature at three depths, signal, alarms, net photos, CSV log, morning report, two roles.

**Cage size:** typed in, free and exact. Driven raft only: an optional sonar sweep at 700 AED sets the fence.

**Two warnings before the problem.** Night forecast at 16:00, 70% of bad nights called, one false alarm a week. Fouling from pump current: a 10% fall below baseline names the nozzle to clean.

**Probe rules.** Clean monthly, check against a hand meter monthly, mount at mid-depth, fall back to the clock if it fails.

---

## 16. Where the efficiency is lost

| Loss | Typical size | Fix |
| --- | --- | --- |
| Cheapest pump at 15% efficiency | Half the electrical power | Buy a 35% pump |
| Flat panels on a raft | 8 to 10% in winter | 15 degree tilt |
| One dirty panel dragging a string | Up to 30% of a string | One MPPT per panel |
| Dust and salt on panels | 10 to 25% of yield | Monthly clean |
| Panel heat derate at 55 C | 8 to 12% | Air gap under the panels |
| Charge and discharge loss | 5 to 8% | MPPT, charge to 90% |
| Cable voltage drop | 2 to 5% | 6 mm2 at the pumps, 10 mm2 at the panels |
| Pressure spent on a Venturi | Up to 60% of flow | Flow pump plus a light aspirator ring |
| Nozzle fouling | 10 to 30% of flow | Wide throat, current watch, fortnightly clean |
| Jet aimed at the net | Up to 30% of flow reflected | Aim along the cage |
| Drawing warm surface water | Cancels the benefit | Draw deep, discharge high |
| Idle radio | 0.1 kWh a night | Sleep between reports |

---

## 17. Cost, farm unit

| Item | AED |
| --- | --- |
| 2 x 300 W DC submersible pump, 13 m3/h at 3 m each | 3,000 |
| 2 x HDPE nozzles with aspirator rings, 80 mm | 700 |
| 3 x 600 W bifacial panels, N-type | 2,850 |
| 3 x MPPT controller, 30 A, one per panel | 1,050 |
| Tilt frame and adjustable legs | 350 |
| LiFePO4 48 V 120 Ah, 5.76 kWh | 6,900 |
| HDPE float, low frame and panel deck | 1,400 |
| 6 mm2 pump cable, 10 mm2 panel cable, glands, fuses | 850 |
| Controller, GPS, compass, leak sensor | 700 |
| 4G module and antenna | 400 |
| Optical DO probe | 1,400 |
| Assembly labour | 900 |
| **Total, towed model** | **19,650** |
| 2 ducted thrusters with rubber mounts | 750 |
| Sonar range finder and fence | 700 |
| **Total, driven model** | **21,100** |
| **Budget build, towed, cheap pumps, 2 panels, 80 Ah** | **14,100** |

Without the DO probe: 18,250 and 19,700 AED. On walkway power: about 8,000 AED.

One unit covers up to four cages in rotation, about 4,900 AED per cage, paid once.

### 17.1 Running cost, per unit

| Item | Cost |
| --- | --- |
| SIM data | 50 AED per month |
| Probe membrane and calibration | 20 AED per month |
| Cleaning and checks, 2 hours | 100 AED per month |
| Zinc anode | 40 AED per year |
| Pump service, seals and impeller, every 3 years | 25 AED per month |
| **Season of 4 months** | **about 820 AED** |

No software fee, no licence, no subscription. The upkeep line is real and it is stated.

### 17.2 Cost per night

| Item | Value |
| --- | --- |
| Capital, 19,650 AED over 1,000 nights | 19.7 AED |
| Battery replacement every 8 years | 5.8 AED |
| Running cost | 3.3 AED |
| **All in** | **about 29 AED per night** |
| Water mixed per AED | about 24 m3 |

A 5 tonne cage of fish at 25 AED per kg is 125,000 AED. One towed unit costs 19,650 AED and covers four cages, about 4% of the fish it protects.

---

## 18. Permits and wildlife

- Apply to the Abu Dhabi Environment Agency before deployment in the reserve.
- Mooring approval: exact site, mooring type, panel footprint.
- No anchoring in seagrass. Two ground screws on a site the ranger picks.
- Mark the unit for boats, with a reflective band and a shielded light.
- Shroud the intake, approach speed under 0.15 m/s, duct every propeller.
- 0.5 m clearance from the bed, jet at mid-depth.
- Removal plan: unit, mooring and battery leave the water at the end.
- Share data with the reserve rangers.

---

## 19. Build and pilot

### 19.1 Build, weeks 0 to 4

Buy the parts for one scout, one farm unit and one reserve unit. Bench test flow at the duty head, jet speed, air draw, current, cable drop, sound, and camera exposure. Assemble, then insulation test before anything enters the water.

Pass mark: farm 26 m3/h from the pair at 3 m head, reserve 26 m3/h at 3 m, jet 0.6 to 0.8 m/s, cable drop under 3%, sound under 55 dB(A) at 1 m.

### 19.2 Pilot, weeks 5 to 16

| Step | Time | What is done | What proves it works |
| --- | --- | --- | --- |
| Scout trial | Weeks 5 to 9 | Four scouts on four cages. | Every dawn on record, alarm before 3.5 mg/L, at most one false alarm a week |
| Cage trial | Weeks 5 to 9 | Farm unit in one cage against a control cage. | Dawn oxygen 0.3 mg/L higher, gap 30% smaller |
| Power trial | Weeks 5 to 9 | Battery, solar input per panel, energy use, logged nightly. | Above 15% every dawn under 3.8 kWh, three cloudy days survived, tilt gain measured against a flat panel |
| Tow test | Weeks 6 to 9 | Moved between two cages weekly, one person and a boat. | A move under 15 minutes, no net contact |
| Fish test | Weeks 6 to 9 | Feed intake and shoal behaviour after each move and camera drop. | No fall in feed intake, shoal re-forms within 60 seconds |
| Dye test | Week 6 | Dye at the nozzle, filmed from above. | Measured plume matches section 7, within one step |
| Net photo test | Weeks 6 to 9 | Weekly photos against a diver's fouling score. | Within one grade on 8 of 10 panels |
| Forecast test | Weeks 7 to 11 | Each 16:00 warning against the night. | 70% of bad nights, one false alarm a week |
| Reserve trial | Weeks 10 to 13 | Ranger fixes the unit at a channel mouth. | No wildlife incident, dawn oxygen 0.3 mg/L higher |
| Cost check | Week 14 | Real spending against sections 12, 13 and 17. | Within 15% of estimate |

---

## 20. Risks

| Risk | Effect | Response |
| --- | --- | --- |
| User expects an oxygen generator | Disappointment | Section 10 first |
| Selling mixing to a well-flushed site | Money wasted | Scout first, flow check before any quote |
| Pump fails at 3 am | Half the flow | Two pumps, one still runs |
| Dust and heat cut solar yield | Battery dies before dawn | Tilt, per-panel MPPT, 55% dusty margin |
| Raft drifts into the net | Damage, escape | Towed line, or sonar fence |
| Fish near the fast jet | Stress | 6 m3 core, aimed away |
| Warm surface water drawn in | Benefit cancelled | Draw at 3 m, discharge high |
| Wind load on the panels | Raft flips | Low frame, 15 degree tilt, stow before a shamal |
| Mooring failure | Unit lost | Two ground screws, monthly check |
| Camera frightens fish | Lower feed intake | Daylight only, outside the shoal |
| Green water hides the net | Bad fouling call | Score only what is visible |
| False alarm at 2 am | Farm switches it off | Hysteresis, confirm delay, one a day |
| Probe drift | Wrong decisions | Monthly clean and check |
| No permit | Deployment stopped | Apply early |

---

## 21. Scope: what is built, and what is refused

| Not built | Why not |
| --- | --- |
| A raft for every cage | One unit in rotation covers four |
| Bigger air injection | Pressure costs flow |
| Wind turbine on the raft | Gulf wind is 3 to 4 m/s, and a mast is windage |
| 6 to 9 W trickle generators | 2% of the battery, and the wiring costs more |
| Wave or thermoelectric harvesters | Unproven or milliwatts |
| Underwater camera with lights | Startles fish |
| Autonomous patrol | The link is slow and the farm is not ready |
| Machine learning that sets the schedule | The sensor and the clock are enough |
| Waterborne cleaning robots | A monthly wash does the job |
| App store apps | One web page covers every phone |
| Oxygen cylinders | A cylinder is cheaper if a farm wants kilograms |
| Thrusters on the scout or the reserve | Placed once and stay |
| Anchors in the reserve | Ground screws |

---

## 22. Schematics

### 22.1 Farm unit, side view

```
       3 x 600 W bifacial, 15 degree tilt
        ______________________________
       /                             /|
  ____/_____________________________/ |   <- deck 0.4 m above water
 ~~~~~~~ surface ~~~~~~~~~~~~~~~~~~~~~~
  |  float, HDPE        [controller box]    |
  | [pump A 300 W]     [pump B 300 W]      |
  |     |                    |             |
  |     |                    |  [battery]  |  48 V 120 Ah at 1 m depth
  v     v                    v      v      |
 ---- seabed, 4 m ---- intakes 0.5 m clear ---

  one 80 mm nozzle per pump, aimed across the cage
```

### 22.2 Farm unit, plan view

```
        cage net 20 x 20 m
   +---------------------------+
   |                           |
   |         shoal             |
   |           o o o           |
   |          o o o o          |
   |                           |
   |   =====>  jet A           |
   |  [raft]                   |
   |   =====>  jet B           |
   |                           |
   +---------------------------+
       1.5 m stand-off from the net
```

### 22.3 Scout unit

```
        20 W panel on top
      _______________
     /               \
  __/_________________\__
 ~~~ surface ~~~~~~~~~~~~~~~
  |  float 6 kg        |
  | [controller, 4G,  |
  |  12 V 6 Ah]        |
  |        | 3 m line  |
  |        | T sensors at 0.5, 2, 3.5 m
  |   [DO probe at 2 m]
  |   [camera on a hand reel, weekly]
  v
 ------- net face, outside the shoal -------
```

### 22.4 Reserve unit

```
      panels 2,200 Wp, 20 deg tilt
    ______________________________
   /                              \
  /________________________________\
 ~~~~~~ surface ~~~~~~~~~~~~~~~~~~~~~~~~~~~
   |  float    [controller]      |
   |  [pump 600 W]  [battery 150 Ah] |
   |        | intake 2.5 m       |
 -- bed 2 m ---- 0.5 m clear ----

  two ground screws, aft

  top view:  [raft] =====> =====> =====>
             3 jets along a 60 m x 15 m channel
```

### 22.5 Power and control

```
 panel 1 --+-- MPPT 30 A --+
 panel 2 --+-- MPPT 30 A --+-- 48 V DC bus
 panel 3 --+-- MPPT 30 A --+        |
                     +--------------+-------------+
                     |              |             |
                48 V 120 Ah      pump A        pump B
                 5.76 kWh        300 W         300 W

   4G <----> controller <----> DO probe, temp x3, camera, GPS
        |
        v
   server (MQTT) ----> dashboard on a phone
```

---

## 23. Why this works

A cage in Al Dhafra stops mixing at night, and the tools that fix ponds do not fit a net in the sea. ShaBot fits the sea: two 300 W pumps moving 26 m3/h at depth, a jet aimed where the fish are not, and a low profile that survives wind. It passes a third to half of a cage through its plume each night, at about 24 m3 per AED.

The power system is sized for a bad week, not a good day: 1,800 Wp of tilted bifacial panels, each with its own controller, and 5.76 kWh of battery carry 3.75 kWh of night load with 55% margin after heavy dust.

Where the sea already mixes the water, the same platform sells the cheap thing: eyes on the cage for about 5 AED a night, with a net photo once a week.

It does not claim to make the oxygen a cage needs. It claims to move water, or to watch it. Both claims are small enough to prove in sixteen weeks.
