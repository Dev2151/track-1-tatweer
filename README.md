# ShaBot (Shawarma Bot)

**A solar-powered mixing raft for sea cages and mangrove channels, in the hours before dawn.**

Design proposal and pilot plan. Al Dhafra, UAE. December 2026.

---

## Contents

1. What this is, and what it is not
2. Why not a paddlewheel, or a diffuser
3. Comparison
4. Core design
5. The mixing numbers
6. Movement, farm unit
7. Fish and wildlife
8. Energy, farm unit
9. Dissolved oxygen, honestly
10. Where a paddlewheel wins
11. The reserve unit, in full
12. Control schedule
13. Link, dashboard and warnings
14. Where the efficiency is lost
15. Cost, farm unit
16. Permits and wildlife
17. Build and pilot
18. Risks
19. Scope: what is built, and what is refused
20. Schematics
21. Why this works

---

## 1. What this is, and what it is not

A sea cage in the Gulf stratifies at night. The surface cools, the deeper water stops moving, and the water at 3 m sits still while the fish use up the oxygen in it. A mangrove channel does the same, with less help from the tide.

ShaBot moves that water. It pulls it from depth and puts it back near the surface, where it can take oxygen from the air and from the algae. It runs at night, on sunlight stored in a battery, and it moves between cages.

**What it is:** a quiet mixing machine with a small air injection, in two builds.

| Model | Job | Where | Moves? | Pump | Build |
| --- | --- | --- | --- | --- | --- |
| **ShaBot Farm** | Four cages in rotation | Floating sea cages | Yes, driven from the dashboard | 300 W, 13 m3/h | 16,050 AED |
| **ShaBot Reserve** | One channel mouth, all season | Shallow mangrove channel | No, fixed on ground screws | 600 W, 26 m3/h | 21,950 AED |

**What it is not, in plain words:**

- It is not an oxygen generator. A 300 W machine cannot inject enough air to make the kilograms of oxygen a cage uses. Section 9 shows the arithmetic. Its oxygen addition is 0.1 to 0.3 kg a night. Its mixing is what matters.
- It is not a replacement for tidal exchange, or for lower stocking density.
- It is not cheaper than a shore connection. On a farm with walkway power, connect to the walkway.
- It does not make millions of fine bubbles. Aspirated bubbles are 0.5 to 3 mm, and the air volume is small on purpose.

**Headline, farm unit:**

| Item | Value |
| --- | --- |
| Night energy | 2.55 kWh |
| Water moved per night | about 830 m3, 52% of a 20 x 20 x 4 m cage |
| Oxygen added direct | 0.1 to 0.3 kg |
| Expected oxygen lift in the plume at dawn | 0.3 to 0.8 mg/L |
| Cost per night | 24 AED |
| Cost per m3 of water mixed | 0.03 AED |

**Headline, reserve unit:**

| Item | Value |
| --- | --- |
| Night energy | 4.92 kWh |
| Water moved per night | about 1,660 m3, most of a 60 x 15 x 2 m channel |
| Cost per night | 33 AED |
| Cost per m3 of water mixed | 0.02 AED |

This document is a design proposal with a defined pilot. It reports targets, not results.

---

## 2. Why not a paddlewheel, or a diffuser

A paddlewheel is the best aerator for a shallow pond. It is wrong for a net cage and wrong for a reserve channel:

- In a net cage, a surface paddlewheel throws water out through the mesh in the top 30 cm. The fish sit 2 to 4 m down.
- Above-water motors, gearboxes and shafts in 45 PSU salt air and desert dust seize without constant greasing.
- Exposed blades harm turtles, dugongs and birds, and the splash is loud.

A fine diffuser and blower gives the best oxygen transfer per kWh. It is wrong here:

- It clogs in 2 to 3 weeks in warm, salty, biofouling water. Clogged pores raise back pressure and burn out the blower.
- It needs a blower that loses efficiency as the diffuser fouls.
- It bubbles straight up. Water 2 m to the side stays where it is.

So ShaBot uses a pump that moves water, plus a light air injection at the nozzle. It is a mixing machine first. That is the honest role for a small solar unit.

---

## 3. Comparison

| Method | Oxygen per kWh | Water moved per kW | Clog or wear risk | Works in a net cage | Works in a reserve channel |
| --- | --- | --- | --- | --- | --- |
| Paddlewheel | 1.5 to 2.5 kg | High, surface only | High: shafts, bearings, salt | No: water leaves through the mesh | No: blades and noise |
| Fine diffuser and blower | 1.5 to 3.0 kg | Very low | Very high: pores clog in weeks | Partly: vertical bubbles only | Partly: no horizontal flow |
| Coarse rubber slit hose | 1.0 to 2.0 kg | Very low | Low to medium | Partly: vertical only | Partly |
| **Pump and aspirated jet (ShaBot)** | **0.3 to 0.8 kg** | **High, at depth** | **Low: one impeller, wide nozzles** | **Yes** | **Yes** |

ShaBot is last on oxygen per kWh and first on moving water where the fish are. That is the trade it makes, and the document does not hide it.

---

## 4. Core design

### 4.1 Pump sized by flow, not by pressure

An earlier instinct is to spend a pump's power on pressure to feed a Venturi injector. That is the wrong trade for mixing. A Venturi at 10 m of head gives 4.5 m3/h. A propeller pump at 3 m of head gives 13 m3/h for the same watts.

- Farm: 300 W brushless propeller pump, 13 m3/h at 3 m head.
- Reserve: 600 W, 26 m3/h at 3 m head.
- Two to three nozzles, sized so the exit speed lands at 0.6 to 0.8 m/s. Faster than that scours and startles, slower than that does not reach.

### 4.2 A light air injection, not a Venturi injector

Each nozzle carries a small aspirator ring: air is drawn in at the throat by the water jet. The air volume is small, 6 to 8 L/min per nozzle, and that is deliberate. More air would need more pressure, and pressure costs flow (section 9).

### 4.3 Nozzle aim

- Fixed, 15 to 30 degrees off horizontal. No swivel: an underwater joint is a seal and the first thing to foul.
- Farm: aimed across the cage at 1.5 to 2.5 m depth, above or beside the shoal, never into the school.
- Reserve: aimed along the channel at mid-depth, never at the bed.
- Never at the net. Flow that hits the mesh scours it and returns as turbulence.

### 4.4 Intake

- Screen the intake so the approach speed stays under 0.15 m/s. This protects fish and turtles.
- Farm: intake 0.5 m off the bed, drawing at 3 m. Reserve: 0.5 m off the bed, drawing at 2.5 m.
- Draw deep, discharge high. That is what destratifies. The reverse makes the cage hotter.

### 4.5 Battery in a sealed underwater box

The pack sits underwater, because 48 to 50 °C air shortens LiFePO4 life and the sea does not. It charges to 90%, not 100%, which adds years.

- IP68 pressure-rated enclosure, potted cable glands, no service opening below the waterline.
- Leak sensor inside the box.
- Lifting tether, so one person can haul it up for service.
- A fuse and a DC breaker on every circuit, and an RCD on any AC charger.
- Written plan to lift the pack out before a storm.

### 4.6 Biofouling

- Wide-throat HDPE nozzles, no porous parts.
- Nozzles that unscrew by hand.
- Weekly check in month 1, then every two weeks.
- Sacrificial zinc anode, replaced every 6 months.
- Pump current is logged, so a blocked nozzle shows before the jet dies (section 13.5).

### 4.7 Electrical rules in salt water

A small DC leak in seawater makes an electric field, and fish avoid that patch of water. It also eats the anode and the pump.

- One isolated ground point per unit. Not two.
- An insulation test on every assembly before it enters the water.
- Fuses sized to the cable, not to the pump.
- 4 mm2 cable at the pump, 10 mm2 from the panels on the reserve unit, so the drop stays under 3%.

### 4.8 Solar and wind

- Bypass diodes, so one shaded cell does not pull a string down.
- Panels clear of the antenna and the frame.
- Monthly clean. Dust and salt haze are silent losses, and the dashboard compares output with expected yield to catch them.
- Low profile. Panels sit 0.4 m above the water on a short rack, not 1.5 m up. Windage is the main loss of a raft in a shamal, and a tall rack is a sail.

---

## 5. The mixing numbers

A jet entrains about 8 times its own flow before it slows. That multiple is what turns a small pump into a large mixed volume.

| Item | Farm unit | Reserve unit |
| --- | --- | --- |
| Pumped flow | 13 m3/h | 26 m3/h |
| Nozzles | 2 x 55 mm | 3 x 70 mm |
| Jet speed at the nozzle | about 0.76 m/s | about 0.63 m/s |
| Speed falls below 0.1 m/s at | 4 to 5 m | 5 to 7 m |
| Pumped in 8 hours | 104 m3 | 208 m3 |
| Water entrained, 8:1 | about 830 m3 | about 1,660 m3 |
| Cage or channel volume | 1,600 m3 | 1,800 m3 |
| Share of the volume passed through the plume | about 52% | about 92% |
| Volume of the fast core, near the nozzle | about 4 m3 | about 12 m3 |

Two things follow. First, the machine touches about half of a cage each night, or most of a channel. Second, the fast core is small, so the fish only need to avoid 4 to 12 m3, not the whole cage. Aim the jet away from the school and the rest of the cage is calm.

---

## 6. Movement, farm unit

The farm unit moves, so one machine serves four cages. The reserve unit does not move, and carries no thrusters.

### 6.1 Thrusters

- Two ducted thrusters, 50 W each, at 45 degrees at the rear corners.
- Shrouded propellers with a 5 mm mesh guard.
- Maximum speed 0.2 m/s, set in firmware. Slower than a fish can swim away from.
- Thrust ramps up over 1 second and down over 1 second.

A move between cages takes 5 to 10 minutes, with one person on the boat and a tow line.

### 6.2 Safety rules in the firmware

These sit in the controller, not the dashboard. A lost link cannot remove them.

1. **No command, no thrust.** No command for 5 seconds means thrust stops.
2. **Cage fence.** The controller refuses any command that would take the raft within 1.5 m of the net.
3. **Low battery, no move.** Below 30% charge, movement is refused.
4. **Lost position, no move.** Without a GPS fix, movement is refused.
5. **Manual only.** The raft never drives itself.

### 6.3 Energy cost of movement

A 15 minute move at 100 W uses 25 Wh, or 1% of the night budget.

---

## 7. Fish and wildlife

A stressed fish uses more oxygen. That is the problem ShaBot exists to ease, so stress is a performance issue, not a comfort issue.

### 7.1 In a cage

- **The jet goes where the fish are not.** The fast core is 4 m3. It is aimed above or beside the shoal.
- **Constant slow motion.** Fish startle at changes, not at steady motion. No stop-start bursts while moving, no sudden reverse.
- **Noise stopped at the source.** Pump and thrusters sit on rubber mounts, and the pump is brushless.
- **Habituation.** The raft visits the target cage at the same time for two days before it is needed.
- **Paired with feeding.** Run it at feed time. Food beats fear.
- **No strobe and no underwater light.** One shielded marker light on top, for boats.

Measured in the pilot: feed intake, and the time the shoal takes to re-form. If the shoal scatters for more than 60 seconds, the speed cap drops.

### 7.2 In the reserve

- **Placed by the ranger, once.** No thruster, no wash, no encounter in open water.
- **No anchor in seagrass.** Two ground screws, on a site the ranger picks.
- **No exposed propeller.** Nothing spins in open water.
- **Sound under 55 dB(A) at 1 m underwater.** Measured on the bench before deployment.
- **Draft limit.** The unit stays 0.5 m off the bed.
- **Mid-depth jet.** It runs along the channel and never at the bed, so it does not lift silt into the nursery.
- **No light except a shielded marker.**
- **Seasonal rule.** None near a nesting beach from March to July.
- **Reporting.** Every wildlife sighting is logged in the dashboard.

---

## 8. Energy, farm unit

| Load | Power | Hours | Energy |
| --- | --- | --- | --- |
| Pump | 300 W | 8.0 | 2.40 kWh |
| Radio and controller | 5 W | 24.0 | 0.12 kWh |
| Thrusters | 100 W | 0.25 | 0.03 kWh |
| **Total** | | | **2.55 kWh** |

A quiet night, with the sensor override, uses about 1.8 kWh.

### 8.1 Supply and margin

| Item | Value |
| --- | --- |
| Solar fitted | 2 x 550 W = 1,100 Wp, low rack |
| Sun hours, yearly average | 5.2 |
| System derate, clean | 0.75 |
| Daily yield, clean | 4.29 kWh |
| After charge loss of 5% | 4.07 kWh |
| Daily use | 2.55 kWh |
| Margin, clean | 60% |
| Derate with heavy dust, 0.60 | 3.26 kWh |
| Margin, dusty | 28% |

### 8.2 Battery

| Item | Value |
| --- | --- |
| Pack | 48 V, 80 Ah, 3.84 kWh |
| Usable at 80% depth of discharge | 3.07 kWh |
| Night load | 2.55 kWh |
| Low-power floor | 20% state of charge, pump at 150 W |

---

## 9. Dissolved oxygen, honestly

This is the section that decides whether the project is real, so the arithmetic is shown in full.

**The air limit.** To dissolve 1 kg of oxygen you must pass far more oxygen past the bubbles than ends up in the water. In a warm, salty, shallow column, 8 to 15% of the oxygen in the injected air dissolves.

**What the machine injects.** Two aspirators at 6 L/min each, for 8 hours, is 5.8 m3 of air a night. That air holds about 1.6 kg of oxygen. At 8 to 15% absorption, 0.13 to 0.25 kg dissolves.

So the direct oxygen addition is 0.1 to 0.3 kg a night. Any document that claims 2 to 3 kg from a 300 W pump is wrong, because the air is not there to take it from.

**What the mixing does instead.** The machine moves low-oxygen water up into the top metre, where the air is and where algae are still making oxygen. That is where the gain comes from, and it is measured as a lift in the plume, not as a mass of oxygen.

| Item | Farm unit | Reserve unit |
| --- | --- | --- |
| Air injected per night | 5.8 m3 | 8.6 m3 |
| Oxygen in that air | about 1.6 kg | about 2.4 kg |
| Dissolved, 8 to 15% | 0.13 to 0.25 kg | 0.19 to 0.36 kg |
| Water lifted from 3 m to the top metre | 104 m3 | 208 m3 |
| Expected oxygen lift at dawn, in the plume | 0.3 to 0.8 mg/L | 0.3 to 0.8 mg/L |

### 9.1 Control targets

Water at 36 °C and 44 PSU holds about 5.3 mg/L at saturation, so the targets sit under that, not above it.

| Setting | Value |
| --- | --- |
| Pump on | below 4.0 mg/L |
| Pump off | above 4.8 mg/L |
| Dawn minimum target | 4.0 mg/L |
| Alarm | below 3.5 mg/L |

### 9.2 What the product promises

The promise is narrow and provable: a plume of better-mixed, slightly more oxygenated water, in the hours when the cage is coldest and stillest. It is not a promise of zero losses, and it is not a replacement for the tide or for sensible stocking.

---

## 10. Where a paddlewheel wins

For land ponds, raceways and lined tanks, a solar paddlewheel is the first choice. It moves the whole pond in a circle and gives the most oxygen per kWh.

| Setting | Primary machine |
| --- | --- |
| Land pond or raceway | Solar paddlewheel |
| Floating sea cage | Pump and jet, ShaBot Farm |
| Mangrove channel | Pump and jet, ShaBot Reserve |

On a cage, a small splash impeller is a useful add-on to break the surface film. It stays small. It is not the main machine.

---

## 11. The reserve unit, in full

A mangrove channel behind Marawah is shallow, hot and slow. At low tide the flow nearly stops, and the water heats through the day. Oxygen falls overnight, and the juveniles in the channel have no farmer to move them.

The reserve unit is fixed. It cannot follow a problem, so it is built to hold one place well: a channel mouth, where the water is deepest and the tide turns first.

### 11.1 Why it is bigger

| Item | Farm unit | Reserve unit | Why |
| --- | --- | --- | --- |
| Pump | 300 W, 13 m3/h | 600 W, 26 m3/h | Twice the water, twice the mixed volume |
| Solar | 1,100 Wp, low rack | 2,200 Wp, fixed 20 degree tilt | No weight limit, better angle |
| Battery | 3.84 kWh | 7.20 kWh | 4.8 kWh of pump work a night |
| Thrusters | 2 x 50 W | None | It does not move |
| Fixing | Drives between cages | Two ground screws | No anchor in seagrass |
| Intake | 3 m depth | 2.5 m depth | Channel is shallow |
| Jet | 2 x 55 mm, across one cage | 3 x 70 mm, along the channel | More flow, softer exit speed |

### 11.2 Numbers

**Energy, per night**

| Load | Power | Hours | Energy |
| --- | --- | --- | --- |
| Pump | 600 W | 8.0 | 4.80 kWh |
| Radio and controller | 5 W | 24.0 | 0.12 kWh |
| **Total** | | | **4.92 kWh** |

With the sensor override, a quiet night uses about 3.4 kWh.

**Supply and margin**

| Item | Value |
| --- | --- |
| Solar fitted | 4 x 550 W = 2,200 Wp, fixed 20 degree tilt |
| System derate, clean | 0.78 |
| Daily yield, clean | 8.92 kWh |
| After charge loss of 5% | 8.47 kWh |
| Daily use | 4.92 kWh |
| Margin, clean | 72% |
| Margin, dusty, derate 0.62 | 37% |

**Battery**

| Item | Value |
| --- | --- | --- |
| Pack | 48 V, 150 Ah, 7.20 kWh |
| Usable at 80% depth of discharge | 5.76 kWh |
| Night load | 4.92 kWh |
| Low-power floor | 20% state of charge, pump at 300 W |

**Mixing, per night**

| Item | Value |
| --- | --- |
| Pumped flow | 26 m3/h |
| Pumped in 8 hours | 208 m3 |
| Water entrained, 8:1 | about 1,660 m3 |
| Channel volume at the mouth, 60 x 15 x 2 m | 1,800 m3 |
| Share of the channel passed through the plume | about 92% |

**Cost**

| Item | AED |
| --- | --- |
| Brushless propeller pump, 600 W, 26 m3/h at 3 m | 2,400 |
| 3 x HDPE nozzles with aspirator rings, 70 mm | 900 |
| 4 x 550 W panels, with bypass diodes | 3,400 |
| MPPT charge controller, 60 A | 1,100 |
| LiFePO4 48 V 150 Ah, 7.20 kWh | 7,800 |
| HDPE float, low frame and panel rack | 1,600 |
| Mooring kit: two ground screws, shackles | 700 |
| 10 mm2 panel cable, 4 mm2 pump cable, glands, fuses | 700 |
| Controller, GPS, leak sensor | 650 |
| 4G module, antenna and mast | 400 |
| Optical DO probe | 1,400 |
| Assembly and placement labour | 900 |
| **Total** | **21,950** |

Without the DO probe: 20,550 AED.

### 11.3 Cost per night

| Item | Value |
| --- | --- |
| Capital over 1,000 nights | 22.0 AED |
| Battery replacement every 5 years | 7.8 AED |
| Running cost | 3.0 AED |
| **All in** | **33 AED per night** |
| Water mixed per AED | about 50 m3 |

---

## 12. Control schedule

Run at night. The dangerous window is 2 to 6 am, not the afternoon.

| Time | Action | Why |
| --- | --- | --- |
| 22:00 to 06:00 | Farm unit, 300 W | Water cools and stops mixing; oxygen falls to its low point before dawn |
| 22:00 to 06:00 | Reserve unit, 600 W | Same fall, holding the channel mouth |
| 13:00 to 16:00 | Pump off by default | Algae make oxygen in the afternoon; the water is already mixed by wind |
| Any time | Pump on if the sensor reads under 4.0 mg/L | Covers a calm, cloudy day |

### 12.1 Three software overrides

The clock is the fallback, not the boss.

1. **Sensor beats clock.** If oxygen is above 4.8 mg/L at 1 am, the pump drops to half power. That saves up to 0.75 kWh on the farm unit and 1.4 kWh on the reserve.
2. **Feed shift.** When the farm logs a feed, the start moves to two hours after that feed, where oxygen demand peaks.
3. **Battery floor.** At 20% charge the pump drops to half power on a schedule that reaches sunrise.

Four alarms: pump current low, battery low, link lost, dawn oxygen under 3.5 mg/L.

---

## 13. Link, dashboard and warnings

### 13.1 How the unit talks to the user

| Part | Role | Cost |
| --- | --- | --- |
| 4G module and SIM | Data to the server | 300 AED, plus 50 AED per month |
| Controller (ESP32 or small SBC) | Runs the safety rules, drives pump and thrusters | 400 AED |
| GPS and compass | Position on the map | 200 AED |
| Server and broker | Holds state, pushes to the browser | Free tier to start |
| Dashboard | A web page, works on a phone | Included |

Data moves over MQTT. A command arrives in 300 to 600 ms. That is fine for slow driving, and it is why the raft never drives itself.

**Where 4G is weak:** behind mangroves, or far offshore. A 5 dB antenna solves most cases. The unit keeps its full schedule and logs when the link drops. The reserve can add a LoRa link to the ranger post for position and alarms.

Both units work with no link at all. The link adds visibility.

### 13.2 The dashboard

- Live map: the raft, the cage outline or channel mouth, a no-go ring.
- Drive pad, farm unit only: hold an arrow to move, release to stop.
- State: battery, solar input, pump state, oxygen, depth, signal, jet flow.
- Alarms: low oxygen, low battery, blocked intake, link lost, raft near the fence, bad forecast.
- Log: CSV of the night, for a buyer or an inspector.
- Morning report: one button, one page PDF.
- Two roles: owner and worker. Only the owner changes the fence or the schedule.

### 13.3 Cage size

**A. Typed in. Free, exact, 10 seconds.** Length, width and depth from the cage spec. This is the default, because every cage in a farm is a known size.

**B. Sonar sweep. 700 AED, one 20 minute sweep.** The raft turns slowly and measures the distance to the net in 8 headings. The outline is measured, not guessed, and the raft stays off the net. Accuracy about 0.3 m.

**C. Camera and printed tags. 300 AED, needs clear water.** Kept as a later option.

### 13.4 What the user gets

- Farm: move the raft to whatever needs it tonight.
- Both: see the night's oxygen curve beside a neighbour cage.
- Both: prove mixing to a buyer or an inspector with an exported log.
- Farm: one unit across four cages.
- Reserve: one fixed machine holding a channel mouth for a season, with no driver.

### 13.5 Two warnings before the problem

**Night forecast.** At 16:00 the dashboard names the place most at risk tonight, from free weather data (wind, cloud, air temperature) and the last three nights of its own curve. Target: right on 70% of bad nights, one false alarm a week at most.

**Fouling from pump current.** A blocked nozzle means less water for the same motor effort. When current falls 10% below its clean baseline, the dashboard says "clean the nozzle on unit 2". Target: before the jet falls below 70% of clean flow.

Neither warning changes the schedule by itself. A person decides.

### 13.6 Probe rules

A wrong reading is worse than no probe.

- Mount at mid-depth, not in the jet and not in a dead corner.
- Clean monthly; biofilm is the usual cause of a false low.
- Check against a handheld meter each month.
- If it fails, fall back to the fixed clock and say so.

---

## 14. Where the efficiency is lost

| Loss | Typical size | Fix |
| --- | --- | --- |
| Dust and salt on panels | 10 to 25% of yield | Monthly clean, output against expected |
| Panel heat derate at 50 °C | 8 to 12% | Air gap under the panels |
| Mast or frame shadow | 20 to 30% of one string | Bypass diodes, clear layout |
| Charge and discharge loss | 5 to 8% | MPPT at the duty point, charge to 90% |
| Cable voltage drop | 2 to 5% | 4 mm2 at the pump, 10 mm2 at the panels |
| Pump running off its best point | 10 to 20% of flow | Buy for the duty point, 3 m head |
| Pressure spent on a Venturi | Up to 60% of flow lost | Flow pump plus a light aspirator ring |
| Nozzle fouling | 10 to 30% of flow in weeks | Wide throat, current watch, fortnightly clean |
| Jet aimed at the net | Up to 30% of flow reflected | Aim along the cage |
| Drawing warm surface water | Destroys the benefit | Draw deep, discharge high |
| Fish sitting in the fast jet | 10 to 20% more oxygen demand | Jet above or beside the shoal |
| Idle radio and controller | 0.12 kWh a night | Sleep between reports |
| Wrong probe reading | 10 to 20% of pump hours wasted | Probe rules (section 13.6) |

---

## 15. Cost, farm unit

Parts cost in AED, VAT left out. Prices are from UAE suppliers; the build confirms each line.

| Item | AED |
| --- | --- |
| Brushless propeller pump, 300 W, 13 m3/h at 3 m | 1,500 |
| 2 x HDPE nozzles with aspirator rings, 55 mm | 600 |
| 2 x 550 W panels, with bypass diodes | 1,700 |
| MPPT charge controller | 850 |
| LiFePO4 48 V 80 Ah, 3.84 kWh | 4,600 |
| HDPE float, low frame and panel rack | 1,200 |
| 4 mm2 cable, glands, fuses, breakers | 750 |
| 2 ducted thrusters, 50 W each, with rubber mounts | 750 |
| Controller, GPS, compass, leak sensor | 700 |
| 4G module and antenna | 400 |
| Sonar range finder | 700 |
| Optical DO probe | 1,400 |
| Assembly labour | 900 |
| **Total** | **16,050** |

Without the DO probe: 14,650 AED. Without thrusters and sonar as well, for one fixed cage: 12,500 AED. With no battery, on walkway power: 8,800 AED.

### 15.1 Running cost, either unit

| Item | Cost |
| --- | --- |
| SIM data | 50 AED per month |
| Probe membrane and calibration | 20 AED per month |
| Cleaning and checks, 2 hours | 100 AED per month |
| Zinc anode | 40 AED per year |
| **Season of 4 months** | **about 700 AED** |

### 15.2 Cost per night, farm unit

| Item | Value |
| --- | --- |
| Capital over 1,000 nights | 16.1 AED |
| Battery replacement every 5 years | 4.6 AED |
| Running cost | 3.0 AED |
| **All in** | **24 AED per night** |
| Water mixed per AED | about 35 m3 |

A 5 tonne cage of fish at 25 AED per kg is 125,000 AED. One farm unit costs 16,050 AED and serves four cages, about 3% of the fish it protects.

---

## 16. Permits and wildlife

Marawah is a UNESCO biosphere reserve. The reserve unit deploys only with written approval.

- Apply to the Abu Dhabi Environment Agency before deployment.
- Get mooring approval, with the exact site, the mooring type and the panel footprint.
- No anchoring in seagrass. Two ground screws on a site the ranger picks.
- Mark the unit for boats, with a reflective band and a shielded light.
- Shroud the intake, keep the approach speed under 0.15 m/s, keep every propeller ducted.
- Keep 0.5 m of clearance from the bed, and aim the jet at mid-depth.
- Removal plan: unit, mooring and battery leave the water at the end of the trial.
- Share data with the reserve rangers. That is part of the value to them.

---

## 17. Build and pilot

### 17.1 Build, weeks 0 to 4

1. Buy the pump, nozzles, panels, battery and controller for both units.
2. Bench test: flow at 3 m head, jet speed, air draw, current, cable drop, sound level.
3. Assemble both units. Insulation test before either enters the water.

Pass mark: farm 13 m3/h at 3 m head, reserve 26 m3/h at 3 m head, jet speed 0.6 to 0.8 m/s, cable drop under 3%, sound under 55 dB(A) at 1 m.

### 17.2 Pilot, weeks 5 to 16

| Step | Time | What is done | What proves it works |
| --- | --- | --- | --- |
| Cage trial | Weeks 5 to 9 | Farm unit runs in one cage. Oxygen and temperature logged at 0.5 m, 2 m and 3.5 m against a control cage. | Dawn oxygen 0.3 mg/L higher than control, and the top-to-bottom temperature gap 30% smaller |
| Energy check | Weeks 5 to 9 | Battery state and energy use logged each night, both units. | Farm above 20% every dawn, under 2.6 kWh. Reserve under 5.0 kWh |
| Link test | Weeks 5 to 9 | Farm unit driven daily. Commands, delay and drops logged. | 95% of commands act, raft stops within 5 seconds of a lost link |
| Move test | Weeks 6 to 9 | Farm unit moved between two cages each week, by one person and a boat. | A move under 15 minutes, fence never touched |
| Fish test | Weeks 6 to 9 | Feed intake and shoal behaviour recorded after each move. | No fall in feed intake, shoal re-forms within 60 seconds |
| Forecast test | Weeks 7 to 11 | Each 16:00 warning compared with the night that followed. | 70% of bad nights called, one false alarm a week at most |
| Reserve trial | Weeks 10 to 13 | Ranger fixes the reserve unit at a channel mouth. Oxygen measured at 5 m, 20 m and 40 m. | No wildlife incident, dawn oxygen 0.3 mg/L higher inside the plume, mooring sound after 4 weeks |
| Cost check | Week 14 | Real spending compared with sections 11 and 15. | Within 15% of estimate |
| Report | Week 16 | Cost per night, water mixed, oxygen lift, uptime, fouling rate. | Numbers a farm and a ranger can price |

### 17.3 What the report shows

Pump uptime, kWh per night, water mixed per night, plume size, dawn oxygen lift, top-to-bottom temperature gap, command success rate, feed intake after a move, forecast accuracy, maintenance minutes per month, fouling rate, sound level, and any wildlife incident.

---

## 18. Risks

| Risk | Effect | Response |
| --- | --- | --- |
| User expects an oxygen generator | Disappointment, lost trust | Section 9 is read before the price discussion |
| Dust and heat cut solar yield | Battery dies before dawn | Bypass diodes, monthly clean, output against expected, 28% minimum margin |
| Raft drifts into the net | Damage, escape | Sonar fence, 1.5 m stop, slow speed cap |
| Fish near the fast jet | Stress | Fast core is 4 m3, jet aimed above or beside the shoal |
| Warm surface water drawn in | The benefit is cancelled | Draw at 3 m, discharge at the top |
| Wind load on the panels | Raft flips or mooring pulls | Low rack, stowed panels before a shamal, mooring sized for 40 knots |
| Mooring failure in the reserve | Unit lost on the bed | Two ground screws, shackles checked monthly, removal plan |
| Jet lifts silt in a shallow channel | Cloudy water, smothered juveniles | Mid-depth aim, never at the bed |
| Disturbance to wildlife | Injury or nesting loss | Fixed placement, ducted intake, 55 dB cap, no light, seasonal rule |
| DC leak in seawater | Electric field, fish avoid the area | One ground point, insulation test, leak sensor |
| Weak signal | No remote control | Antenna on a mast, local schedule keeps the unit working |
| Farm trusts the alarm and stops watching | A worse loss when the pump fails | Weekly physical check written into the contract |
| No permit | Deployment stopped | Apply early, never deploy before approval |

---

## 19. Scope: what is built, and what is refused

| Not built | Why not |
| --- | --- |
| Bigger air injection | Pressure costs flow, and flow is what this machine sells (section 9) |
| Underwater camera or fish counting | High cost, poor visibility, no help at night |
| Autonomous patrol | The link is slow and the farm is not ready to trust it |
| Machine learning that sets the schedule | The sensor and the clock are enough, and a person stays in charge |
| Solar tracking or cleaning robots | A monthly wash does the same job for almost nothing |
| App store apps | One web page covers every phone |
| Oxygen cylinders or pure oxygen | If a farm wants kilograms of oxygen, a cylinder is cheaper. ShaBot sells mixing, not gas |
| Thrusters on the reserve unit | It is placed once and stays |
| Anchors in the reserve | They damage the bed; ground screws instead |

What it keeps: a pump, jets, a battery, a link, a schedule and two warnings. The difference between the two models is size, not features.

---

## 20. Schematics

### 20.1 Farm unit, side view

```
            panels, low rack (1,100 Wp)
        ___________________________
       /                           \        <- 0.4 m above water
  ____/_____________________________\____
 ~~~~~~~ surface ~~~~~~~~~~~~~~~~~~~~~~~~
  |  float, HDPE      [controller box]  |
  |                                     |
  |  [pump 300 W]      [battery box]    |
  |     |                  |            |   battery at 1 m depth, sealed
  |     |  intake at 3 m   |            |
  |     |                  |            |
  v     v                  v            v
 ---- seabed, 4 m ---- intake 0.5 m clear ----

  jets: 2 x 55 mm, aimed across the cage
  at 1.5 to 2.5 m depth, away from the shoal
```

### 20.2 Farm unit, plan view

```
        cage net 20 x 20 m
   +---------------------------+
   |                           |
   |         shoal             |
   |           o o o           |
   |          o o o o          |
   |                           |
   |   =====>  jet 1           |
   |  [raft]                   |
   |   =====>  jet 2           |
   |                           |
   +---------------------------+
       1.5 m stand-off from the net
```

### 20.3 Reserve unit

```
      panels 2,200 Wp, 20 deg tilt
    ______________________________
   /                              \
  /________________________________\
 ~~~~~~ surface ~~~~~~~~~~~~~~~~~~~~~~~~~~~
   |  float    [controller]      |
   |  [pump 600 W]   [battery]   |
   |        |                    |
   |        | intake 2.5 m       |
   |        v                    v
 -- bed 2 m ---- 0.5 m clear ----

  two ground screws, aft

  top view of channel:
  +----------------------------------------+
  |  channel mouth                         |
  |   [raft]  =====> =====> =====>          |
  |          3 jets along the channel      |
  |                                        |
  +----------------------------------------+
        60 m long, 15 m wide
```

### 20.4 Power and control

```
 panels 1,100 or 2,200 Wp
        |
        v
   MPPT controller ----> 48 V bus
                            |
            +---------------+---------------+
            |               |               |
        battery pack     pump driver     thrusters (farm only)
        48 V LiFePO4     PWM, 300/600 W  2 x 50 W
                            |
                        pump + nozzles

   4G module <----> controller <----> DO probe, depth, GPS
        |
        v
   server (MQTT) ----> dashboard on a phone
```

---

## 21. Why this works

A cage in Al Dhafra stops mixing at night, and the tools that fix ponds do not fit a net in the sea. ShaBot fits the sea: a pump that moves 13 m3/h at depth, a jet aimed where the fish are not, and a low profile that survives wind. It touches about half a cage a night, or most of a channel, at 0.02 to 0.03 AED per cubic metre of water mixed.

It does not claim to make the oxygen a cage needs. It claims to move the water so the cage can take that oxygen from the air and from the algae, in the hours when nothing else does. That claim is small enough to prove in sixteen weeks.
