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

**What it is not:** an oxygen generator. A 600 W raft cannot inject the kilograms of oxygen a cage uses. Section 10 shows the arithmetic. Its mixing is what matters.

Not a replacement for tidal exchange. Not cheaper than a shore connection. Not a fine-bubble diffuser.

---

## 2. Three models, one ladder

Most open-sea cages are well flushed, so a mixing raft is fixing something that is not broken. What those farms lack is eyes at 4 am.

| Model | Job | Where | Moves? | Build | Price to a farm |
| --- | --- | --- | --- | --- | --- |
| **ShaBot Scout** | Watch one cage: oxygen, temperature, net photos | Any cage or walkway | No | 3,670 AED | 4,500 AED |
| **ShaBot Farm** | Mix four cages in rotation | Low-flush sea cages | Towed, or driven | 24,500 AED towed, 25,950 driven | 30,000 AED |
| **ShaBot Reserve** | Mix one channel mouth | Shallow mangrove channel | No, fixed on ground screws | 29,050 AED | Partnership, not a sale |

The reserve is the biggest unit on purpose. It is fixed, it runs every night of the season, and it has no boat to move it, so it gets the largest pump and the most panel area.

**Farm, headline:**

| Item | Value |
| --- | --- |
| Pumps | 2 x 300 W, 26 m3/h together |
| Solar | 4 x 600 W bifacial = 2,400 Wp, 15 degree tilt |
| Battery | 48 V 160 Ah, 7.68 kWh |
| Night energy | 4.95 kWh |
| Daily yield, clean | 9.24 kWh |
| Water pumped per night | 208 m3 |
| Cage mixed per night | 15 to 30% |
| Cost per night | 35 AED |

**Reserve, headline:** 5 x 660 W = 3,300 Wp, 800 W pump, 200 Ah, 6.52 kWh a night, 42 AED.

**Scout, headline:** 20 W panel, 12 V 6 Ah battery, about 5 AED a night.

### 2.1 A budget build, for a small farm

Two 500 AED pumps, two 550 W panels, an 80 Ah battery, on the same hull: 14,700 AED and 67 m3 a night. Cheap pumps are 15% efficient and the good ones are 35%, which is why the water falls by two thirds for a 10,000 AED saving. The full build is the one to quote.

---

## 3. Why not a paddlewheel, or a diffuser

A paddlewheel is the best aerator for a shallow pond. It is wrong here:

- A surface paddlewheel throws water out through the mesh in the top 30 cm. The fish sit 2 to 4 m down.
- Above-water motors and shafts in 45 PSU salt air and desert dust seize without constant greasing.
- Exposed blades harm turtles, dugongs and birds, and the splash is loud.

A fine diffuser and blower gives the best oxygen per kWh. It is wrong here:

- It clogs in 2 to 3 weeks in warm, salty, biofouling water, and clogged pores burn out the blower.
- It bubbles straight up. Water 2 m to the side stays where it is.

So ShaBot uses pumps that move water, plus a light air injection at the nozzle.

---

## 4. Comparison

| Method | Oxygen per kWh | Water moved per kW | Clog or wear risk | Net cage | Reserve channel |
| --- | --- | --- | --- | --- | --- |
| Paddlewheel | 1.5 to 2.5 kg | High, surface only | High | No: water leaves through the mesh | No: blades and noise |
| Fine diffuser and blower | 1.5 to 3.0 kg | Very low | Very high | Partly: vertical only | Partly |
| Coarse rubber slit hose | 1.0 to 2.0 kg | Very low | Low to medium | Partly | Partly |
| **Pump and aspirated jet (ShaBot)** | **0.3 to 0.8 kg** | **High, at depth** | **Low** | **Yes** | **Yes** |

---

## 5. Core design

### 5.1 Pumps, sized by flow and efficiency

A cheap 500 AED pump turns 15% of its electricity into water. A good 300 W pump turns 35% into water.

- Farm: 2 x 300 W, 26 m3/h together, 600 W.
- Reserve: 1 x 800 W, 34 m3/h, 4 x 75 mm nozzles.

Two pumps on the raft, not one, because a night machine that stops at 3 am is worthless. One fails, the other still moves water.

### 5.2 Pump run window

Farm: 00:00 to 08:00, 600 W for 8 hours, 4.8 kWh. Reserve: 22:00 to 06:00, 800 W for 8 hours, 6.4 kWh. The hours before dawn are the ones that count.

### 5.3 A light air injection

Each nozzle carries a small aspirator ring, 6 L/min, drawn in by the jet itself. More air needs more pressure, and pressure costs flow (section 10).

### 5.4 Nozzle aim

- Farm: two 80 mm nozzles, 0.72 m/s, aimed across the cage at 1.5 to 2.5 m depth, above or beside the shoal.
- Reserve: four 75 mm nozzles along the channel, mid-depth, never at the bed.
- Fixed angle, 15 to 30 degrees off horizontal. No swivel: an underwater joint is a seal and the first thing to foul.
- Never at the net. Flow that hits the mesh scours it and returns as turbulence.

### 5.5 Intake

Screen the intake so approach speed stays under 0.15 m/s. Farm: 0.5 m off the bed, drawing at 3 m. Reserve: 2.5 m. Draw deep, discharge high.

### 5.6 Biofouling

Wide-throat HDPE nozzles that hand-unscrew. Weekly check in month 1, then fortnightly. Zinc anode every 6 months. Pump current is logged, so a blocked nozzle shows before the jet dies.

### 5.7 Electrical rules in salt water

One isolated ground point per unit, not two. Insulation test before anything enters the water. Fuses sized to the cable. 6 mm2 at the pumps, 10 mm2 from the panels, drop under 3%.

---

## 6. The power system

### 6.1 Four panels, tilted, each with its own controller

| Item | Value |
| --- | --- |
| Panels | 4 x 600 W N-type bifacial = 2,400 Wp |
| Panel size | 2.28 x 1.13 m, 2.58 m2 each, 10.3 m2 in total |
| Tilt | 15 degrees, south facing, two rows of two |
| Rear gain off the water | 5 to 10% in bright light |
| Controllers | One MPPT per panel, 30 A each |
| Sun hours, yearly average | 5.2 |
| Derate, tilt and per-panel MPPT | 0.78 |
| Daily yield, clean | 9.24 kWh |
| Daily use | 4.95 kWh |
| Margin, clean | 87% |
| Derate with heavy dust, 0.62 | 7.73 kWh, margin 56% |

One panel per controller removes the biggest solar loss on a raft: one fouled panel dragging the others. The tilt adds 8 to 10% in winter, when the nights are longest.

### 6.2 The hull

| Item | Value |
| --- | --- |
| Deck | 4.6 x 2.8 m, 12.9 m2 |
| Pontoons | 2 x 0.40 m diameter x 4.6 m HDPE |
| Lift | about 1,160 kg |
| Load on the water | about 400 kg |
| Draft | about 0.14 m loaded |
| Freeboard | about 0.26 m |
| Panel rows | Two rows of two, 4.7 m of deck depth, 0.3 m service gap |

A 3.6 x 3.0 m float cannot hold four panels at a tilt with room to work. The panels alone are 10.3 m2, and at 15 degrees in two rows they need 4.7 m of deck depth.

The load sits 1.3 m up, so the frame gets diagonal bracing and the mooring is sized for 40 knots. The 400 kg limit is marked on the hull.

### 6.3 What is not worth fitting

A 6 to 9 W generator looks like free battery life. On a 7.68 kWh pack, 9 W for 12 hours adds 0.1 kWh a day, which is 3 minutes of pumping, and the wiring costs more than the energy.

| Extra source | Real gain here | Verdict |
| --- | --- | --- |
| 9 W trickle panel | 0.1 kWh a day | No |
| Small wind turbine, 300 W | 30 to 80 Wh a day; Gulf mean wind is 3 to 4 m/s | No on a raft: mast is windage |
| Wave or motion generator | Unproven at this size | No |
| Thermoelectric from pump heat | Milliwatts | No |
| Clean panels, monthly | 10 to 25% of yield | Yes, and it is free |

Below about 50 W, a second source costs more than it makes.

### 6.4 Battery

| Item | Value |
| --- | --- |
| Pack | 48 V, 160 Ah LiFePO4, 7.68 kWh |
| Usable at 80% depth of discharge | 6.14 kWh |
| Night load | 4.95 kWh |
| Charge left at dawn | about 1.2 kWh, 15% |
| Cycle life at this duty | about 4,000 cycles, 10 years |
| Low-power floor | 15% state of charge, one pump off |

The pack sits underwater in a sealed box, because air at 48 to 50 C shortens LiFePO4 life and the sea does not. It charges to 90%, not 100%. Leak sensor inside, lifting tether, fuse and breaker on every circuit.

---

## 7. The mixing numbers

A free jet entrains 6 to 8 times its own flow. Near a net wall it loses some, so the honest range is 3 to 6.

Entrained water is not mixed water. The plume carries water along, but the effect stays local and the cage re-stratifies away from it. Against the energy available, a plume of this size mixes 15 to 30% of a cage in one night, and about the same share of a channel.

| Item | Farm unit | Reserve unit |
| --- | --- | --- |
| Pumps | 2 x 300 W | 1 x 800 W |
| Pumped flow | 26 m3/h | 34 m3/h |
| Run window | 00:00 to 08:00 | 22:00 to 06:00 |
| Jet speed | 1.0 m/s | 1.0 m/s |
| Pumped per night | 208 m3 | 274 m3 |
| Water carried in the plume, 3 to 6:1 | 620 to 1,250 m3 | 820 to 1,650 m3 |
| Cage or channel volume | 1,600 m3 | 1,800 m3 |
| **Volume actually mixed** | **15 to 30%** | **15 to 30%** |
| Fast core | about 6 m3 | about 12 m3 |

A dye test in week 6 measures the mixed volume. If it lands above 30%, the document says so afterwards.

---

## 8. Movement, farm unit

**Towed, 24,500 AED.** A tow line and a ring on the bow. No thrusters, no sonar, no fence.

Towing a 4.6 m raft with 10 m2 of panel standing 1.3 m up is a two person job in a breeze. Downwind it is easy. Crosswind it yaws and the line snatches. Plan 25 minutes and a second hand on the boat, not 15 minutes and one person.

**Driven, 25,950 AED.** Two ducted thrusters, 50 W each, and a sonar fence. Maximum 0.2 m/s, set in firmware.

### 8.1 Safety rules in the firmware, driven model

1. **No command, no thrust.** Five seconds without a command and thrust stops.
2. **Cage fence.** Any command within 1.5 m of the net is refused.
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

In warm, salty water, 8 to 15% of the oxygen in the injected air dissolves.

**Farm.** Two aspirators at 6 L/min, for 8 hours, is 5.8 m3 of air a night. That holds about 1.6 kg of oxygen. At 8 to 15%, 0.13 to 0.24 kg dissolves.

**Reserve.** Four aspirators at 6 L/min, 8 hours, is 11.5 m3 of air, about 3.2 kg of oxygen, and 0.26 to 0.48 kg dissolved.

Any document that claims 2 or 3 kg from these units is wrong, because the air is not there to take it from.

**What the mixing does instead.** It lifts low-oxygen water into the top metre, where the air is and where algae still make oxygen. That is the gain, and it is measured as a lift in the plume.

| Item | Farm unit | Reserve unit |
| --- | --- | --- |
| Air injected per night | 5.8 m3 | 11.5 m3 |
| Oxygen in that air | about 1.6 kg | about 3.2 kg |
| Dissolved, 8 to 15% | 0.13 to 0.24 kg | 0.26 to 0.48 kg |
| Water lifted from depth | 208 m3 | 274 m3 |
| Expected lift at dawn, in the plume | 0.3 to 0.6 mg/L | 0.4 to 0.8 mg/L |

**Control targets:** pump on below 4.0 mg/L, off above 4.8, dawn minimum 4.0, alarm below 3.5.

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

Fixed at a channel mouth, where the water is deepest and the tide turns first. It is the largest unit, because it runs every night and cannot be moved to a problem.

| Load | Power | Hours | Energy |
| --- | --- | --- | --- |
| Pump | 800 W | 8.0 | 6.40 kWh |
| Radio and controller | 5 W | 24.0 | 0.12 kWh |
| **Total** | | | **6.52 kWh** |

| Supply | Value |
| --- | --- |
| Panels | 5 x 660 W bifacial = 3,300 Wp, 20 degrees |
| Derate | 0.78 |
| Daily yield | 13.4 kWh, 12.7 after charge loss |
| Margin | 95% clean, 63% dusty |
| Battery | 48 V 200 Ah, 9.60 kWh, 7.68 usable |
| Hull | 4.8 x 3.0 m, two 0.45 m pontoons |
| Mooring | Two ground screws, 40 knots |

| Item | AED |
| --- | --- |
| Brushless propeller pump, 800 W, 34 m3/h at 3 m | 3,200 |
| 4 x HDPE nozzles with aspirator rings, 75 mm | 1,100 |
| 5 x 660 W bifacial panels | 4,250 |
| 5 x MPPT controller, 30 A | 1,750 |
| LiFePO4 48 V 200 Ah, 9.60 kWh | 11,500 |
| HDPE float, 4.8 x 3.0 m, low frame and rack | 2,000 |
| Mooring kit: two ground screws, shackles | 800 |
| Cables, glands, fuses | 800 |
| Controller, GPS, leak sensor | 750 |
| 4G module, antenna and mast | 500 |
| Optical DO probe | 1,400 |
| Assembly and placement labour | 1,000 |
| **Total** | **29,050** |

Cost per night: 29.1 capital + 9.2 battery + 3.4 running = 42 AED. It is a partnership unit, not a farm sale, so the cost per night is shared with the reserve authority.

---

## 13. The scout unit

A 6 kg solar float clamped to the walkway: optical oxygen probe, temperature at three depths, a camera on a hand reel, 4G, and the same dashboard. It reports all night, warns under 3.5 mg/L, shows the top-to-bottom gap, photographs the net weekly, and builds the record a farm needs for a buyer or an inspector.

It cannot fix anything. That is why it is sold as a watch and a record.

**False alarms are the whole risk.** Hysteresis 0.3 mg/L, 10 minute confirm, one alert a day at most.

| Item | Value |
| --- | --- |
| Solar | 20 W panel |
| Battery | 12 V 6 Ah, 72 Wh |
| Solar yield, dirty panel | 20 W x 5.2 x 0.55 = 57 Wh a day |
| Load | 1 W average, 24 Wh a day |
| Margin, dirty | 138% |
| Build | 3,670 AED |
| Price | 4,500 AED |
| Cost per night | about 5 AED |

The 20 W panel replaced the 10 W, which made 13 Wh on a dirty day against a 24 Wh load. The scout now carries two cloudy days.

---

## 14. Control schedule

| Time | Action | Why |
| --- | --- | --- |
| 00:00 to 08:00 | Farm unit, both pumps, 600 W | Oxygen reaches its low point before dawn |
| 22:00 to 06:00 | Reserve unit, 800 W | Same fall, holding the channel mouth |
| All night | Scout, sensing only | Reports every 10 minutes |
| 13:00 to 16:00 | Pump off | Algae make oxygen in the afternoon |
| Any time | Pump on if the sensor reads under 4.0 mg/L | Covers a calm, cloudy day |
| Monthly, 20 minutes | Clean the panels, one person | The biggest single loss on the raft |

**Three software overrides.**

1. **Sensor beats clock.** Above 4.8 mg/L at 1 am, one pump stops, the other at half power. Saves up to 2 kWh.
2. **Feed shift.** The start moves two hours after a logged feed.
3. **Battery floor.** At 15% charge, one pump stops so the other can reach sunrise.

Four alarms: pump current low, battery low, link lost, dawn oxygen under 3.5 mg/L.

---

## 15. Link, dashboard and warnings

4G module and SIM, 300 AED plus 50 AED a month. Controller 400. GPS and compass 200. Dashboard on a phone, free tier to start.

Data moves over MQTT, 300 to 600 ms, which is why the raft never drives itself. Every unit keeps running and logging when the link drops.

**The dashboard:** live map, drive pad, battery, solar input per panel, pump state, oxygen, temperature at three depths, signal, alarms, net photos, CSV log, morning report, two roles.

**Cage size:** typed in, free and exact. Driven raft only: optional sonar sweep, 700 AED.

**Two warnings.** Night forecast at 16:00, 70% of bad nights called, one false alarm a week. Fouling from pump current: a 10% fall names the nozzle to clean.

**Probe rules.** Clean monthly, check against a hand meter monthly, fall back to the clock if it fails.

---

## 16. Where the efficiency is lost

| Loss | Typical size | Fix |
| --- | --- | --- |
| Cheapest pump at 15% efficiency | Half the electrical power | Buy a 35% pump |
| Flat panels on a raft | 8 to 10% in winter | 15 degree tilt |
| One dirty panel dragging a string | Up to 30% of a string | One MPPT per panel |
| Dust and salt on panels | 10 to 25% of yield | Monthly clean, 20 minutes |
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
| 4 x 600 W bifacial panels, N-type | 3,800 |
| 4 x MPPT controller, 30 A | 1,400 |
| Tilt frame with diagonal bracing | 450 |
| LiFePO4 48 V 160 Ah, 7.68 kWh | 9,200 |
| HDPE float, 4.6 x 2.8 m, two 0.40 m pontoons | 1,800 |
| 6 mm2 pump cable, 10 mm2 panel cable, glands, fuses | 850 |
| Controller, GPS, compass, leak sensor | 700 |
| 4G module and antenna | 400 |
| Optical DO probe | 1,400 |
| Assembly labour | 900 |
| **Total, towed model** | **24,500** |
| 2 ducted thrusters with rubber mounts | 750 |
| Sonar range finder and fence | 700 |
| **Total, driven model** | **25,950** |

Without the DO probe: 23,100 and 24,550 AED. On walkway power: about 11,000 AED.

One unit covers up to four cages in rotation, about 6,100 AED per cage, paid once.

### 17.1 Budget build

| Change from the table above | AED |
| --- | --- |
| 2 cheap 250 W pumps instead of 2 x 300 W | -2,000 |
| 2 x 550 W panels instead of 4 x 600 W | -2,100 |
| 2 MPPT instead of 4 | -700 |
| 80 Ah battery instead of 160 Ah | -4,600 |
| **Total, budget build, towed** | **14,700** |

Water: 67 m3 a night, not 208 m3. The saving buys a weaker pump, not a cheaper machine.

### 17.2 Running cost, per unit

| Item | Cost |
| --- | --- |
| SIM data | 50 AED per month |
| Probe membrane and calibration | 20 AED per month |
| Cleaning and checks, 2 hours | 100 AED per month |
| Panel clean, 20 minutes | included above |
| Zinc anode | 40 AED per year |
| Pump service, seals and impeller, every 3 years | 25 AED per month |
| **Season of 4 months** | **about 820 AED** |

No software fee, no licence, no subscription.

### 17.3 Cost per night

| Item | Value |
| --- | --- |
| Capital, 24,500 AED over 1,000 nights | 24.5 AED |
| Battery replacement every 8 years | 7.4 AED |
| Running cost | 3.3 AED |
| **All in** | **about 35 AED per night** |
| Water pumped per AED | about 6 m3 |

A 5 tonne cage of fish at 25 AED per kg is 125,000 AED. One towed unit costs 24,500 AED and covers four cages, about 5% of the fish it protects.

---

## 18. Permits and wildlife

- Apply to the Abu Dhabi Environment Agency before deployment in the reserve.
- Mooring approval: site, mooring type, panel footprint.
- No anchoring in seagrass. Two ground screws on a site the ranger picks.
- Mark the unit for boats, with a reflective band and a shielded light.
- Shroud the intake, approach speed under 0.15 m/s, duct every propeller.
- 0.5 m clearance from the bed, jet at mid-depth.
- Removal plan: unit, mooring and battery leave the water at the end.
- Share data with the reserve rangers.

---

## 19. Build and pilot

### 19.1 Build, weeks 0 to 4

Buy the parts for one scout, one farm unit and one reserve unit. Bench test flow at the duty head, jet speed, air draw, current, cable drop, sound, camera exposure. Assemble, then insulation test before anything enters the water.

Pass mark: farm 26 m3/h from the pair at 3 m head, reserve 34 m3/h at 3 m, jet 0.9 to 1.1 m/s, cable drop under 3%, sound under 55 dB(A) at 1 m, float level with 400 kg on deck and 0.26 m of freeboard.

### 19.2 Pilot, weeks 5 to 16

| Step | Time | What is done | What proves it works |
| --- | --- | --- | --- |
| Scout trial | Weeks 5 to 9 | Four scouts on four cages. | Every dawn on record, alarm before 3.5 mg/L, at most one false alarm a week |
| Cage trial | Weeks 5 to 9 | Farm unit in one cage against a control cage. | Dawn oxygen 0.4 mg/L higher, gap 35% smaller |
| Power trial | Weeks 5 to 9 | Battery, solar input per panel, energy use, logged nightly. | Above 15% every dawn under 5.0 kWh, four cloudy days survived |
| Tow test | Weeks 6 to 9 | Moved between two cages weekly, two people and a boat. | A move under 25 minutes, no net contact, no line snatch |
| Fish test | Weeks 6 to 9 | Feed intake and shoal behaviour after each move and camera drop. | No fall in feed intake, shoal re-forms within 60 seconds |
| Dye test | Week 6 | Dye at the nozzle, filmed from above, with a depth profile before and after. | Mixed volume inside 15 to 30% |
| Net photo test | Weeks 6 to 9 | Weekly photos against a diver's fouling score. | Within one grade on 8 of 10 panels |
| Forecast test | Weeks 7 to 11 | Each 16:00 warning against the night. | 70% of bad nights, one false alarm a week |
| Reserve trial | Weeks 10 to 13 | Ranger fixes the unit at a channel mouth. | No wildlife incident, dawn oxygen 0.4 mg/L higher |
| Cost check | Week 14 | Real spending against sections 12, 13 and 17. | Within 15% of estimate |

---

## 20. Risks

| Risk | Effect | Response |
| --- | --- | --- |
| User expects an oxygen generator | Disappointment | Section 10 first |
| Selling mixing to a well-flushed site | Money wasted | Scout first, flow check before any quote |
| Pump fails at 3 am | Half the flow | Two pumps, one still runs |
| Dust and salt cut solar yield | Battery dies before dawn | Four panels, 56% dusty margin, monthly clean |
| Raft flips in a shamal | Total loss, battery in the sea | 4.6 m hull, low deck, panels stowed, mooring for 40 knots |
| Tow line snatches in wind | Injury, damage to the net | Two people, 25 minutes, tow only in under 15 knots |
| Panels never cleaned | 25% of yield lost, silent | Cleaning is in the schedule and in the running cost |
| Fish near the fast jet | Stress | 6 m3 core, aimed away |
| Warm surface water drawn in | Benefit cancelled | Draw at 3 m, discharge high |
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
| 6 to 9 W trickle generators | 3 minutes of pumping |
| Wave or thermoelectric harvesters | Unproven or milliwatts |
| Underwater camera with lights | Startles fish |
| Autonomous patrol | The link is slow and the farm is not ready |
| Machine learning that sets the schedule | The sensor and the clock are enough |
| Waterborne cleaning robots | A 20 minute wash with a brush does the job |
| App store apps | One web page covers every phone |
| Oxygen cylinders | A cylinder is cheaper if a farm wants kilograms |
| Thrusters on the scout or the reserve | Placed once and stay |

---

## 22. Schematics

### 22.1 Farm unit, side view

```
   4 x 600 W bifacial, two rows of two, 15 degree tilt
   ____________________________________
  /                                   /|
 /___________________________________/ |   <- deck 0.4 m above water
 ~~~~~~~ surface ~~~~~~~~~~~~~~~~~~~~~~~~~~~
  |  hull 4.6 x 2.8 m       [controller]     |
  | [pump A 300 W]     [pump B 300 W]      |
  |     |                    |             |
  |     |                    |  [battery]  |  48 V 160 Ah at 1 m depth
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
   |  [raft 4.6 x 2.8]         |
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
     panels 3,300 Wp, 20 deg tilt
    ________________________________
   /                               /|
  /_______________________________/ |
 ~~~~~~ surface ~~~~~~~~~~~~~~~~~~~~~~~~
   |  hull 4.8 x 3.0 m  [controller]  |
   |  [pump 800 W]  [battery 200 Ah] |
   |        | intake 2.5 m           |
 -- bed 2 m ---- 0.5 m clear ----

  two ground screws, aft

  top view:  [raft] =====> =====> =====>
             4 jets along a 60 m x 15 m channel
```

### 22.5 Power and control

```
 panel 1 --+-- MPPT 30 A --+
 panel 2 --+-- MPPT 30 A --+
 panel 3 --+-- MPPT 30 A --+-- 48 V DC bus
 panel 4 --+-- MPPT 30 A --+        |
                     +--------------+-------------+
                     |              |             |
                48 V 160 Ah      pump A        pump B
                 7.68 kWh        300 W         300 W

   4G <----> controller <----> DO probe, temp x3, camera, GPS
        |
        v
   server (MQTT) ----> dashboard on a phone
```

---

## 23. Why this works

A cage in Al Dhafra stops mixing at night, and the tools that fix ponds do not fit a net in the sea. ShaBot fits the sea: two 300 W pumps moving 26 m3/h at depth, a jet aimed where the fish are not, and a low profile that survives wind. It mixes 15 to 30% of a cage in one night, and it does it for 35 AED a night.

The raft is 4.6 x 2.8 m: big enough for four tilted panels and a walkway, small enough to tow. It carries about 400 kg, floats with 0.26 m of freeboard and draws 0.14 m.

The reserve is the biggest unit, because it is fixed and runs every night: 3,300 Wp, an 800 W pump, 274 m3 a night.

Where the sea already mixes the water, the same platform sells the cheap thing: eyes on the cage for about 5 AED a night, with a net photo once a week.

It does not claim to make the oxygen a cage needs. It claims to move water, or to watch it. Both claims are small enough to prove in sixteen weeks.
