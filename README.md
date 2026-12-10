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
6. The mixing numbers
7. Movement, farm unit
8. Fish and wildlife
9. Energy, farm unit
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

- It is not an oxygen generator. A 500 W raft cannot inject enough air to make the kilograms of oxygen a cage uses. Section 10 shows the arithmetic. Its own oxygen addition is 0.1 to 0.2 kg a night. Its mixing is what matters.
- It is not a replacement for tidal exchange, or for lower stocking density.
- It is not cheaper than a shore connection. On a farm with walkway power, connect to the walkway.
- It does not make millions of fine bubbles. Aspirated bubbles are 0.5 to 3 mm, and the air volume is small on purpose.

This document is a design proposal with a defined pilot. It reports targets, not results.

---

## 2. Three models, one ladder

Most open-sea cages are well flushed. Wind and current already mix them, so a mixing raft is fixing something that is not broken. Those farms should not be sold one.

They still have a problem worth paying for: nobody knows what the cage is doing at 4 am, and nobody sees the net until a diver is paid to look.

So the range starts cheap:

| Model | Job | Where | Moves? | Build | Price to a farm |
| --- | --- | --- | --- | --- | --- |
| **ShaBot Scout** | Watch one cage: oxygen, temperature, net photos | Any cage or walkway | No | 3,610 AED | 4,500 AED |
| **ShaBot Farm** | Mix four cages in rotation | Low-flush sea cages | Towed by boat, or driven | 14,100 AED towed, 15,550 driven | 18,500 AED |
| **ShaBot Reserve** | Mix one channel mouth | Shallow mangrove channel | No, fixed on ground screws | 21,950 AED | Partnership, not a sale |

The ladder works. One mixing raft is cheaper than four scouts, so a farm with four cages has a real choice: eyes on all four, or mixing on all four.

**Scout, headline:**

| Item | Value |
| --- | --- |
| Power | 10 W panel, 12 V 6 Ah battery |
| Sensors | Oxygen, temperature at 3 depths, camera |
| Cost per night | about 5 AED |

**Farm, headline:**

| Item | Value |
| --- | --- |
| Night energy | 2.55 kWh |
| Pumps | 2 x 250 W, 14 m3/h together |
| Water moved per night | 250 to 500 m3 |
| Share of a 20 x 20 x 4 m cage passed through the plume | 16 to 31% |
| Oxygen added direct | 0.1 to 0.2 kg |
| Cost per night | 22 AED |
| Water mixed per AED | about 17 m3 |

**Reserve, headline:**

| Item | Value |
| --- | --- |
| Night energy | 4.92 kWh |
| Water moved per night | 620 to 1,250 m3 |
| Share of a 60 x 15 x 2 m channel passed through the plume | 35 to 69% |
| Cost per night | 33 AED |
| Water mixed per AED | about 28 m3 |

---

## 3. Why not a paddlewheel, or a diffuser

A paddlewheel is the best aerator for a shallow pond. It is wrong for a net cage and wrong for a reserve channel:

- In a net cage, a surface paddlewheel throws water out through the mesh in the top 30 cm. The fish sit 2 to 4 m down.
- Above-water motors, gearboxes and shafts in 45 PSU salt air and desert dust seize without constant greasing.
- Exposed blades harm turtles, dugongs and birds, and the splash is loud.

A fine diffuser and blower gives the best oxygen transfer per kWh. It is wrong here:

- It clogs in 2 to 3 weeks in warm, salty, biofouling water. Clogged pores raise back pressure and burn out the blower.
- It needs a blower that loses efficiency as the diffuser fouls.
- It bubbles straight up. Water 2 m to the side stays where it is.

So ShaBot uses a pump that moves water, plus a light air injection at the nozzle. It is a mixing machine first.

---

## 4. Comparison

| Method | Oxygen per kWh | Water moved per kW | Clog or wear risk | Works in a net cage | Works in a reserve channel |
| --- | --- | --- | --- | --- | --- |
| Paddlewheel | 1.5 to 2.5 kg | High, surface only | High: shafts, bearings, salt | No: water leaves through the mesh | No: blades and noise |
| Fine diffuser and blower | 1.5 to 3.0 kg | Very low | Very high: pores clog in weeks | Partly: vertical bubbles only | Partly: no horizontal flow |
| Coarse rubber slit hose | 1.0 to 2.0 kg | Very low | Low to medium | Partly: vertical only | Partly |
| **Pump and aspirated jet (ShaBot)** | **0.3 to 0.8 kg** | **High, at depth** | **Low: spare pumps, wide nozzles** | **Yes** | **Yes** |

ShaBot is last on oxygen per kWh and first on moving water where the fish are. It does not hide that trade.

---

## 5. Core design

### 5.1 Two cheap pumps, and the price of cheap

A farm can buy a submersible pump for 500 AED. So the raft uses two of them, not one hand-picked premium pump. That brings three things: a lower price, a spare on board, and a number to be honest about.

| Pump set | Flow per pump | Water power | Electrical power | Efficiency |
| --- | --- | --- | --- | --- |
| One premium DC pump | 13 m3/h at 3 m | 106 W | 300 W | 35% |
| Two cheap DC pumps | 7 m3/h at 2 m each | 38 W each | 250 W each | 15% each |

The cheap pair costs 1,000 AED instead of 1,500 and moves 14 m3/h against 13 m3/h. But it turns 500 W into water instead of 300 W, so the run window is 6 hours, not 8. You save 500 AED and lose a fifth of the water.

That is the trade, stated. The raft takes the cheap pair because the price is what a farm sees first, and because two pumps means one failure still leaves half the flow. A farm that wants maximum water can order the premium pump instead, for 500 AED more and 8 hours of run time.

### 5.2 Pump run window

Both pumps run 00:00 to 06:00, 500 W for 6 hours, 2.4 kWh. Starting at midnight is deliberate. The critical window is 2 to 6 am, and a pump that dies at 5 am because it started at 10 pm is worse than one that never started.

### 5.3 A light air injection

Each nozzle carries a small aspirator ring: air is drawn in at the throat by the water jet, 6 L/min per nozzle. That is deliberate. More air needs more pressure, and pressure costs flow (section 10).

### 5.4 Nozzle aim

- Two 60 mm nozzles, one per pump, exit speed about 0.69 m/s.
- Fixed, 15 to 30 degrees off horizontal. No swivel: an underwater joint is a seal and the first thing to foul.
- Farm: aimed across the cage at 1.5 to 2.5 m depth, above or beside the shoal.
- Reserve: aimed along the channel at mid-depth, never at the bed.
- Never at the net. Flow that hits the mesh scours it and returns as turbulence.

### 5.5 Intake

- Screen the intake so the approach speed stays under 0.15 m/s.
- Farm: intake 0.5 m off the bed, drawing at 3 m. Reserve: 0.5 m off the bed, drawing at 2.5 m.
- Draw deep, discharge high. That is what destratifies.

### 5.6 Battery in a sealed underwater box

- IP68 pressure-rated enclosure, potted cable glands, no service opening below the waterline.
- Leak sensor inside the box.
- Lifting tether, so one person can haul it up for service.
- A fuse and a DC breaker on every circuit, and an RCD on any AC charger.
- Written plan to lift the pack out before a storm.

### 5.7 Biofouling

- Wide-throat HDPE nozzles, no porous parts.
- Nozzles that unscrew by hand.
- Weekly check in month 1, then every two weeks.
- Sacrificial zinc anode, replaced every 6 months.
- Pump current is logged, so a blocked nozzle shows before the jet dies (section 15.5).

### 5.8 Electrical rules in salt water

- One isolated ground point per unit. Not two.
- An insulation test on every assembly before it enters the water.
- Fuses sized to the cable, not to the pump.
- 4 mm2 cable at the pump, 10 mm2 from the panels on the reserve unit, so the drop stays under 3%.

### 5.9 Solar and wind

- Bypass diodes, so one shaded cell does not pull a string down.
- Panels clear of the antenna and the frame.
- Monthly clean. Dust and salt haze are silent losses, and the dashboard compares output with expected yield.
- Low profile. Panels sit 0.4 m above the water. Windage is the main loss of a raft in a shamal, and a tall rack is a sail.

---

## 6. The mixing numbers

A free jet entrains 6 to 8 times its own flow. A jet firing near a net wall loses some of that, so the honest range is 3 to 6.

| Item | Farm unit | Reserve unit |
| --- | --- | --- |
| Pumps | 2 x 250 W | 1 x 600 W |
| Pumped flow | 14 m3/h | 26 m3/h |
| Run window | 00:00 to 06:00 | 22:00 to 06:00 |
| Jet speed at the nozzle | about 0.69 m/s | about 0.63 m/s |
| Pumped per night | 84 m3 | 208 m3 |
| Water entrained, 3 to 6:1 | 250 to 500 m3 | 620 to 1,250 m3 |
| Cage or channel volume | 1,600 m3 | 1,800 m3 |
| Share passed through the plume | 16 to 31% | 35 to 69% |
| Fast core, near the nozzle | about 3 m3 | about 12 m3 |

The raft touches a quarter of a cage. The reserve touches about half a channel. Those are smaller numbers than an earlier draft claimed, and they are the ones a flow meter and a dye test would show.

---

## 7. Movement, farm unit

The farm unit moves, so one machine serves four cages. The reserve and scout units do not move.

### 7.1 Two ways to move it

**Towed, 14,100 AED.** One person on a boat, a tow line and a ring on the bow. No thrusters, no sonar, no cage fence. This is the model for most farms.

**Driven, 15,550 AED.** Two ducted thrusters, 50 W each, shrouded propellers, and a sonar fence. Maximum speed 0.2 m/s, set in firmware. This is for a farm that wants to move it from the office at night.

### 7.2 Safety rules in the firmware, driven model

1. **No command, no thrust.** No command for 5 seconds means thrust stops.
2. **Cage fence.** The controller refuses any command that would take the raft within 1.5 m of the net.
3. **Low battery, no move.** Below 30% charge, movement is refused.
4. **Lost position, no move.** Without a GPS fix, movement is refused.
5. **Manual only.** The raft never drives itself.

### 7.3 Energy cost of movement

A 15 minute move at 100 W uses 25 Wh. Towing uses no battery at all.

---

## 8. Fish and wildlife

A stressed fish uses more oxygen. Stress is a performance issue here, not a comfort issue.

### 8.1 In a cage

- **The jet goes where the fish are not.** The fast core is about 3 m3. It is aimed above or beside the shoal.
- **Constant slow motion.** Fish startle at changes, not at steady motion.
- **Noise stopped at the source.** Pump and thrusters sit on rubber mounts, and the pump is brushless.
- **Habituation.** The raft visits the target cage at the same time for two days before it is needed.
- **Paired with feeding.** Run it at feed time. Food beats fear.
- **No strobe and no underwater light.** One shielded marker light on top, for boats.

Measured in the pilot: feed intake, and the time the shoal takes to re-form.

### 8.2 In the reserve

- **Placed by the ranger, once.** No thruster, no wash, no encounter in open water.
- **No anchor in seagrass.** Two ground screws, on a site the ranger picks.
- **No exposed propeller.** Nothing spins in open water.
- **Sound under 55 dB(A) at 1 m underwater.** Measured on the bench.
- **Draft limit.** The unit stays 0.5 m off the bed.
- **Mid-depth jet.** Never at the bed, so it does not lift silt into the nursery.
- **No light except a shielded marker.**
- **Seasonal rule.** None near a nesting beach from March to July.

### 8.3 The camera, in any cage

- **Daylight only, or infrared with no visible glow.** A white LED at night startles fish and draws predators.
- **Never inside the shoal.** The camera goes down the outside face of the net.
- **Slow and predictable.** Same time, same place, each week. Nothing spins, nothing hums, nothing chases them.

---

## 9. Energy, farm unit

| Load | Power | Hours | Energy |
| --- | --- | --- | --- |
| 2 pumps | 500 W | 6.0 | 3.00 kWh |

Wait: 500 W for 6 hours is 3.0 kWh, not 2.4. Corrected below.

| Load | Power | Hours | Energy |
| --- | --- | --- | --- |
| 2 pumps, both running | 500 W | 4.8 | 2.40 kWh |
| Radio and controller | 5 W | 24.0 | 0.12 kWh |
| Thrusters, driven model only | 100 W | 0.25 | 0.03 kWh |
| **Total** | | | **2.55 kWh** |

Both pumps run 01:12 to 06:00, which is 4.8 hours. The odd start time is acceptable because the controller holds the schedule, and the run ends at sunrise, which is the point.

### 9.1 Supply and margin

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

### 9.2 Battery

| Item | Value |
| --- | --- |
| Pack | 48 V, 80 Ah, 3.84 kWh |
| Usable at 80% depth of discharge | 3.07 kWh |
| Night load | 2.55 kWh |
| Low-power floor | 20% state of charge, one pump off |

---

## 10. Dissolved oxygen, honestly

**The air limit.** To dissolve 1 kg of oxygen, far more oxygen must pass the bubbles than ends up in the water. In warm, salty, shallow water, 8 to 15% of the oxygen in the injected air dissolves.

**What the raft injects.** Two aspirators at 6 L/min, for 4.8 hours, is 3.5 m3 of air a night. That holds about 0.96 kg of oxygen. At 8 to 15%, 0.08 to 0.14 kg dissolves.

So the direct addition is about 0.1 kg a night. Any document that claims 2 or 3 kg from a 500 W raft is wrong, because the air is not there to take it from.

**What the mixing does instead.** The machine lifts low-oxygen water into the top metre, where the air is and where algae still make oxygen. That is where the gain comes from. It is measured as a lift in the plume, not as a mass.

| Item | Farm unit | Reserve unit |
| --- | --- | --- |
| Air injected per night | 3.5 m3 | 8.6 m3 |
| Oxygen in that air | about 0.96 kg | about 2.4 kg |
| Dissolved, 8 to 15% | 0.08 to 0.14 kg | 0.19 to 0.36 kg |
| Water lifted from depth | 84 m3 | 208 m3 |
| Expected lift at dawn, in the plume | 0.2 to 0.6 mg/L | 0.3 to 0.8 mg/L |

### 10.1 Control targets

| Setting | Value |
| --- | --- |
| Pump on | below 4.0 mg/L |
| Pump off | above 4.8 mg/L |
| Dawn minimum target | 4.0 mg/L |
| Alarm | below 3.5 mg/L |

### 10.2 What the product promises

A plume of better-mixed water, slightly richer in oxygen, in the hours when the cage is stillest. Not zero losses, and not a replacement for the tide or for sensible stocking.

---

## 11. Where a paddlewheel wins

| Setting | Primary machine |
| --- | --- |
| Land pond or raceway | Solar paddlewheel |
| Well-flushed open-sea cage | ShaBot Scout, for watching; no mixing needed |
| Low-flush sea cage | Pump and jet, ShaBot Farm |
| Mangrove channel | Pump and jet, ShaBot Reserve |

---

## 12. The reserve unit, in full

The reserve unit is fixed, so it is built to hold one place well: a channel mouth, where the water is deepest and the tide turns first. It runs every night for a whole season, so it gets the efficient pump rather than the cheap pair. There, electricity is the scarce thing, not the purchase price.

### 12.1 Numbers

| Load | Power | Hours | Energy |
| --- | --- | --- | --- |
| Pump | 600 W | 8.0 | 4.80 kWh |
| Radio and controller | 5 W | 24.0 | 0.12 kWh |
| **Total** | | | **4.92 kWh** |

**Supply**

| Item | Value |
| --- | --- |
| Solar fitted | 4 x 550 W = 2,200 Wp, fixed 20 degree tilt |
| Derate, clean | 0.78 |
| Daily yield | 8.92 kWh, 8.47 after charge loss |
| Daily use | 4.92 kWh |
| Margin | 72% clean, 37% dusty |

**Battery**

| Item | Value |
| --- | --- |
| Pack | 48 V, 150 Ah, 7.20 kWh |
| Usable at 80% depth of discharge | 5.76 kWh |
| Night load | 4.92 kWh |

**Mixing**

| Item | Value |
| --- | --- |
| Pumped per night | 208 m3 |
| Entrained, 3 to 6:1 | 620 to 1,250 m3 |
| Channel volume | 1,800 m3 |
| Share passed through the plume | 35 to 69% |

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

### 12.2 Cost per night

| Item | Value |
| --- | --- |
| Capital over 1,000 nights | 22.0 AED |
| Battery replacement every 5 years | 7.8 AED |
| Running cost | 3.0 AED |
| **All in** | **33 AED per night** |
| Water mixed per AED | about 28 m3 |

---

## 13. The scout unit

The product for the farm that does not need mixing. What it does not have is eyes at night.

### 13.1 What it is

A 6 kg solar float, clamped to the cage walkway. It carries an optical oxygen probe, temperature at three depths on a 3 m line, a camera on a hand reel, a 4G link and the same dashboard.

### 13.2 What it does, and what it cannot do

- Reports oxygen and temperature through the night, and warns before dawn if oxygen falls under 3.5 mg/L.
- Shows the top-to-bottom temperature gap, the first sign of a stale cage.
- Photographs the net at three depths, weekly, and scores fouling per panel.
- Builds the record a farm needs for a buyer, an insurer or an inspector.

It cannot fix anything. An alarm at 2 am tells a farm what happened; the farm still has to act. That is why it is sold as a watch and a record, not as a safety device.

**False alarms are the whole risk.** A unit that cries wolf once a week gets switched off by week three. The alarm has a 0.3 mg/L hysteresis, a 10 minute confirm before it sends, and a hard cap of one alert a day.

### 13.3 Numbers

| Item | Value |
| --- | --- |
| Solar | 10 W panel |
| Battery | 12 V, 6 Ah LiFePO4, 72 Wh |
| Load | 1 W average, 24 Wh a day |
| Solar yield, dirty panel | 10 W x 5.2 x 0.55 = 29 Wh a day |
| Radio bursts | 1 to 2 W for 20 seconds, 144 times a day |

### 13.4 Cost

| Item | AED |
| --- | --- |
| Optical DO probe | 1,400 |
| Temperature sensors, 3, on a 3 m line | 60 |
| Camera module and sealed housing | 250 |
| Line, weight and hand reel | 200 |
| Controller, 4G module and antenna | 700 |
| 10 W panel, MPPT and 12 V 6 Ah battery | 400 |
| Float, clamps and enclosure | 350 |
| Assembly labour | 250 |
| **Total** | **3,610** |
| **Price to a farm** | **4,500** |

With a galvanic probe instead of optical: 2,360 to build, 3,200 to sell, but the membrane needs changing every 2 to 3 months and a drifting probe costs more in wrong decisions than it saves.

### 13.5 Cost per night

| Item | Value |
| --- | --- |
| Capital over 1,000 nights | 3.6 AED |
| SIM and upkeep | 1.7 AED |
| **All in** | **about 5 AED per night** |

---

## 14. Control schedule

| Time | Action | Why |
| --- | --- | --- |
| 01:12 to 06:00 | Farm unit, both pumps, 500 W | Oxygen reaches its low point before dawn |
| 22:00 to 06:00 | Reserve unit, 600 W | Same fall, holding the channel mouth |
| All night | Scout, sensing only | Reports every 10 minutes |
| 13:00 to 16:00 | Pump off | Algae make oxygen in the afternoon; wind already mixes the surface |
| Any time | Pump on if the sensor reads under 4.0 mg/L | Covers a calm, cloudy day |

### 14.1 Three software overrides

1. **Sensor beats clock.** If oxygen is above 4.8 mg/L at 1 am, one pump stops and the other runs at half power.
2. **Feed shift.** When the farm logs a feed, the start moves to two hours after that feed.
3. **Battery floor.** At 20% charge, one pump stops so the other can reach sunrise.

Four alarms: pump current low, battery low, link lost, dawn oxygen under 3.5 mg/L.

---

## 15. Link, dashboard and warnings

### 15.1 How the unit talks to the user

| Part | Role | Cost |
| --- | --- | --- |
| 4G module and SIM | Data to the server | 300 AED, plus 50 AED per month |
| Controller | Runs the rules, drives the pumps | 400 AED |
| GPS and compass | Position on the map | 200 AED |
| Dashboard | A web page, on a phone | Free tier to start |

Data moves over MQTT. A command arrives in 300 to 600 ms, which is why the raft never drives itself.

Every unit keeps working and logging when the link drops. The reserve can add a LoRa link to the ranger post.

### 15.2 The dashboard

- Live map, drive pad (driven unit only), and state: battery, solar, pumps, oxygen, temperature at three depths, signal.
- Alarms with the false-alarm rules of section 13.2.
- Net photos, scored by panel.
- CSV log and a one page morning report.
- Two roles: owner and worker.

### 15.3 Cage size

Typed in, free and exact, from the cage spec. For the driven raft only, an optional sonar sweep at 700 AED measures the net in 8 headings and sets the fence.

### 15.4 Two warnings before the problem

**Night forecast.** At 16:00 the dashboard names the place most at risk tonight, from free weather data and the last three nights of its own curve. Target: 70% of bad nights called, one false alarm a week at most.

**Fouling from pump current.** When current falls 10% below its clean baseline, the dashboard says "clean the nozzle on unit 2". Target: before the jet falls below 70% of clean flow.

### 15.5 Probe rules

Clean monthly, check against a hand meter monthly, mount at mid-depth, and fall back to the clock if it fails.

---

## 16. Where the efficiency is lost

| Loss | Typical size | Fix |
| --- | --- | --- |
| Cheap pump at 15% efficiency | Half the electrical power | Price it in, or pay 500 AED more for a 35% pump |
| Dust and salt on panels | 10 to 25% of yield | Monthly clean |
| Panel heat derate | 8 to 12% | Air gap under the panels |
| Charge and discharge loss | 5 to 8% | MPPT, charge to 90% |
| Cable voltage drop | 2 to 5% | 4 mm2 at the pump, 10 mm2 at the panels |
| Pressure spent on a Venturi | Up to 60% of flow | Flow pump plus a light aspirator ring |
| Nozzle fouling | 10 to 30% of flow in weeks | Wide throat, current watch, fortnightly clean |
| Jet aimed at the net | Up to 30% of flow reflected | Aim along the cage |
| Drawing warm surface water | Cancels the benefit | Draw deep, discharge high |
| Fish in the fast jet | 10 to 20% more oxygen demand | Jet above or beside the shoal |
| Probe drift | Wrong decisions for weeks | Monthly clean and check |

---

## 17. Cost, farm unit

| Item | AED |
| --- | --- |
| 2 x 250 W DC submersible pump, 7 m3/h at 2 m each | 1,000 |
| 2 x HDPE nozzles with aspirator rings, 60 mm | 600 |
| 2 x 550 W panels, with bypass diodes | 1,700 |
| MPPT charge controller | 850 |
| LiFePO4 48 V 80 Ah, 3.84 kWh | 4,600 |
| HDPE float, low frame and panel rack | 1,200 |
| 4 mm2 cable, glands, fuses, breakers | 750 |
| Controller, GPS, compass, leak sensor | 700 |
| 4G module and antenna | 400 |
| Optical DO probe | 1,400 |
| Assembly labour | 900 |
| **Total, towed model** | **14,100** |
| 2 ducted thrusters with rubber mounts | 750 |
| Sonar range finder and fence | 700 |
| **Total, driven model** | **15,550** |

Without the DO probe: 12,700 and 14,150 AED. With no battery, on walkway power: about 7,600 AED.

One unit covers up to four cages in rotation, which is about 3,525 AED per cage, paid once. There is no per-cage hardware.

### 17.1 Running cost, per unit

| Item | Cost |
| --- | --- |
| SIM data | 50 AED per month |
| Probe membrane and calibration | 20 AED per month |
| Cleaning and checks, 2 hours | 100 AED per month |
| Zinc anode | 40 AED per year |
| Pump replacement, cheap pair, every 2 to 3 years | 20 AED per month |
| **Season of 4 months** | **about 800 AED** |

No software fee, no licence, no subscription. The upkeep line above is real and it is stated.

### 17.2 Cost per night, farm unit

| Item | Value |
| --- | --- |
| Capital, 14,100 AED over 1,000 nights | 14.1 AED |
| Battery replacement every 5 years | 4.6 AED |
| Running cost | 3.2 AED |
| **All in, towed model** | **about 22 AED per night** |
| Water mixed per AED | about 17 m3 |

A 5 tonne cage of fish at 25 AED per kg is 125,000 AED. One towed unit costs 14,100 AED and covers four cages, about 3% of the fish it protects.

---

## 18. Permits and wildlife

- Apply to the Abu Dhabi Environment Agency before deployment in the reserve.
- Get mooring approval, with the exact site, the mooring type and the panel footprint.
- No anchoring in seagrass. Two ground screws on a site the ranger picks.
- Mark the unit for boats, with a reflective band and a shielded light.
- Shroud the intake, keep the approach speed under 0.15 m/s, keep every propeller ducted.
- Keep 0.5 m of clearance from the bed, and aim the jet at mid-depth.
- Removal plan: unit, mooring and battery leave the water at the end of the trial.
- Share data with the reserve rangers.

---

## 19. Build and pilot

### 19.1 Build, weeks 0 to 4

1. Buy the parts for one scout, one farm unit and one reserve unit.
2. Bench test: flow at the duty head, jet speed, air draw, current, cable drop, sound level, camera exposure at 3 depths.
3. Assemble the units, then insulation test before anything enters the water.

Pass mark: farm 14 m3/h from the pair at 2 m head, reserve 26 m3/h at 3 m, jet 0.6 to 0.8 m/s, cable drop under 3%, sound under 55 dB(A) at 1 m.

### 19.2 Pilot, weeks 5 to 16

| Step | Time | What is done | What proves it works |
| --- | --- | --- | --- |
| Scout trial | Weeks 5 to 9 | Four scouts on four cages. | Every dawn on record, alarm before a drop under 3.5 mg/L, no more than one false alarm a week |
| Cage trial | Weeks 5 to 9 | Farm unit in one cage, oxygen and temperature at three depths against a control cage. | Dawn oxygen 0.2 mg/L higher, top-to-bottom gap 25% smaller |
| Energy check | Weeks 5 to 9 | Battery and energy use each night, all units. | Farm above 20% every dawn under 2.6 kWh. Reserve under 5.0 kWh |
| Tow test | Weeks 6 to 9 | Towed unit moved between two cages weekly by one person and a boat. | A move under 15 minutes, no net contact |
| Fish test | Weeks 6 to 9 | Feed intake and shoal behaviour after each move and each camera drop. | No fall in feed intake, shoal re-forms within 60 seconds |
| Dye test | Week 6 | Dye released at the nozzle, filmed from above. | Measured plume matches the section 6 range, within one step |
| Net photo test | Weeks 6 to 9 | Weekly photos against a diver's fouling score. | Photo score within one grade on 8 of 10 panels |
| Forecast test | Weeks 7 to 11 | Each 16:00 warning against the night that followed. | 70% of bad nights called, one false alarm a week |
| Reserve trial | Weeks 10 to 13 | Ranger fixes the unit at a channel mouth. | No wildlife incident, dawn oxygen 0.3 mg/L higher inside the plume |
| Cost check | Week 14 | Real spending against sections 12, 13 and 17. | Within 15% of estimate |

---

## 20. Risks

| Risk | Effect | Response |
| --- | --- | --- |
| User expects an oxygen generator | Disappointment | Section 10 is read before the price is discussed |
| Selling mixing to a well-flushed site | Money wasted, no effect | Scout first, and a flow check before any raft quote |
| Cheap pump fails at 3 am | Half the flow | Two pumps, one still runs; current logged |
| Dust and heat cut solar yield | Battery dies before dawn | Bypass diodes, monthly clean, 28% minimum margin |
| Raft drifts into the net | Damage, escape | Towed with a line, or driven with a sonar fence |
| Fish near the fast jet | Stress | Fast core is 3 m3, aimed away from the shoal |
| Warm surface water drawn in | Benefit cancelled | Draw at 3 m, discharge at the top |
| Wind load on the panels | Raft flips, mooring pulls | Low rack, panels stowed before a shamal |
| Mooring failure | Unit lost on the bed | Two ground screws, monthly shackle check |
| Camera frightens fish | Lower feed intake | Daylight only, outside the shoal |
| Photo unclear in green water | Bad fouling call | Score only what is visible, and say so |
| False alarm at 2 am | Farm switches the unit off | Hysteresis, confirm delay, one alert a day |
| Probe drift | Wrong decisions | Monthly clean and check |
| No permit | Deployment stopped | Apply early |

---

## 21. Scope: what is built, and what is refused

| Not built | Why not |
| --- | --- |
| A raft for every cage | One unit in rotation covers four |
| Bigger air injection | Pressure costs flow, and flow is the product (section 10) |
| Underwater camera with lights | Startles fish, draws predators, daylight photos are enough |
| Autonomous patrol | The link is slow and the farm is not ready to trust it |
| Machine learning that sets the schedule | The sensor and the clock are enough |
| Solar tracking or cleaning robots | A monthly wash does the same job for almost nothing |
| App store apps | One web page covers every phone |
| Oxygen cylinders | If a farm wants kilograms of oxygen, a cylinder is cheaper |
| Thrusters on the scout or the reserve | They are placed once and stay |
| Anchors in the reserve | Ground screws instead |

---

## 22. Schematics

### 22.1 Farm unit, side view

```
            panels, low rack (1,100 Wp)
        ___________________________
       /                           \        <- 0.4 m above water
  ____/_____________________________\____
 ~~~~~~~ surface ~~~~~~~~~~~~~~~~~~~~~~~~
  |  float, HDPE      [controller box]  |
  |                                     |
  | [pump A 250 W]   [pump B 250 W]     |
  |     |                 |             |
  |     |                 |  [battery]  |  battery at 1 m depth, sealed
  v     v                 v      v      |
 ---- seabed, 4 m ---- intakes 0.5 m clear

  one 60 mm nozzle per pump, aimed across the cage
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
        10 W panel on top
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
   |  [pump 600 W]   [battery]   |
   |        | intake 2.5 m       |
 -- bed 2 m ---- 0.5 m clear ----

  two ground screws, aft

  top view:  [raft] =====> =====> =====>
             3 jets along a 60 m x 15 m channel
```

### 22.5 Power and control

```
 panels 10 / 1,100 / 2,200 Wp
        |
        v
   MPPT ----> DC bus (12 or 48 V)
                 |
      +----------+----------+
      |          |          |
   battery    pump A     pump B (or 1 x 600 W on the reserve)

   4G <----> controller <----> DO probe, temperature x3, camera, GPS
        |
        v
   server (MQTT) ----> dashboard on a phone
```

---

## 23. Why this works

A cage in Al Dhafra stops mixing at night, and the tools that fix ponds do not fit a net in the sea. ShaBot fits the sea: two cheap pumps moving 14 m3/h at depth, a jet aimed where the fish are not, and a low profile that survives wind. It touches a quarter of a cage a night, or half a channel, at about 17 to 28 m3 per AED.

And where the sea already mixes the water, the same platform sells the cheap thing: eyes on the cage for about 5 AED a night, with a net photo once a week.

It does not claim to make the oxygen a cage needs. It claims to move water, or to watch it. Both claims are small enough to prove in sixteen weeks.
