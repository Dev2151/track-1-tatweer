# ShaBot (Shawarma Bot)

**A solar-powered machine that keeps a sea cage, or a mangrove channel, breathing until dawn.**

Design proposal and pilot plan. Al Dhafra, UAE. December 2026.

---

## Contents

1. The proposition
2. The engineering position
3. Comparison
4. Core design, both models
5. Movement, farm unit only
6. Fish and wildlife
7. Energy, farm unit
8. Oxygen, farm unit
9. Where a paddlewheel wins
10. The reserve unit, in full
11. Control schedule
12. Link, dashboard and warnings
13. Where the efficiency is lost
14. Cost, farm unit
15. Permits and wildlife
16. Build and pilot
17. Risks
18. Scope: what is built, and what is refused
19. Why this works

---

## 1. The proposition

Sea cages in the Gulf go quiet at night. In summer the water holds about 5.3 mg/L of oxygen at full saturation, and fish take it down through the night. The lowest point comes before dawn. A still, warm, cloudy night is when a farm loses fish. A mangrove channel has the same problem, with less flow and no farmer watching.

ShaBot is one design in two builds. The two are not the same size on purpose.

| Model | Job | Where | Moves? | Pump | Build |
| --- | --- | --- | --- | --- | --- |
| **ShaBot Farm** | Four cages in rotation | Floating sea cages | Yes, driven from the dashboard | 300 W | 16,350 AED |
| **ShaBot Reserve** | One channel mouth, all season | Shallow mangrove channel | No, fixed on ground screws | 600 W | 22,400 AED |

The reserve unit does not move, so the weight and money that would go into thrusters go into the pump, the panels and the battery.

**Farm unit, headline:**

| Item | Value |
| --- | --- |
| Night energy | 2.55 kWh |
| Solar | 1,100 Wp, 28 to 60% margin |
| Oxygen into the water | 1.5 to 2.5 kg per night |
| Share of night oxygen demand, 5 t cage | 20 to 30% |
| Cost per night | 24 AED |
| Cost per kg of oxygen | 10 to 16 AED |

**Reserve unit, headline:**

| Item | Value |
| --- | --- |
| Night energy | 4.92 kWh |
| Solar | 2,200 Wp, 37 to 72% margin |
| Oxygen into the water | 3 to 5 kg per night |
| Water mixed | about 430 m3 a night |
| Cost per night | 33 AED |
| Cost per kg of oxygen | 7 to 11 AED |

The fixed unit is the cheaper oxygen per kg. It carries bigger panels and never pays to move.

**The limits, stated up front:**

- It is not a replacement for tidal exchange. The sea still does most of the work.
- It mixes and oxygenates a plume of water. It does not turn a cage or a channel into a river. Section 4.5 gives the real numbers.
- It is not cheaper than a shore connection. On a farm with walkway power, connect to the walkway.
- It is not the most efficient aerator per kWh. Paddlewheels and fine diffusers are. They also fail in this setting (section 3).
- It does not make millions of fine bubbles. Venturi bubbles are 0.5 to 3 mm. Coarse bubbles still move gas and water.

This document is a design proposal with a defined pilot. It reports targets, not results.

---

## 2. The engineering position

Air stones and fine-pore diffusers give the best oxygen transfer per kWh. They do not work here:

- They clog in 2 to 3 weeks in warm, salty, biofouling water. Clogged pores raise back pressure and burn out the blower.
- The blower loses efficiency as the diffuser fouls.
- They make no horizontal current. In a cage, water 2 m away stays still.

Paddlewheels are the best aerator for a shallow pond. They do not work in a sea cage:

- A surface paddlewheel throws water out through the mesh. The fish sit 2 to 4 m down, where nothing changes.
- Above-water motors, gearboxes, bearings and shafts in 45 PSU salt air and desert dust seize without constant greasing.
- Exposed blades at the surface harm turtles, dugongs and birds. They are also loud.

ShaBot uses a pump and Venturi jets for cages and channels. It keeps the paddlewheel as the first choice for land ponds (section 9). The choice follows the setting, not a favourite technology.

---

## 3. Comparison

| Method | Oxygen per kWh | Clog or wear risk | Works in a net cage | Works in a mangrove channel |
| --- | --- | --- | --- | --- |
| Paddlewheel | 1.5 to 2.5 kg | High: shafts, bearings, salt, sand | No: water escapes through the mesh | No: blades and noise harm wildlife |
| Fine diffuser and blower | 1.5 to 3.0 kg | Very high: pores clog in weeks, blower burns out | Partly: vertical bubbles only | Partly: no horizontal flow |
| Coarse rubber slit hose | 1.0 to 2.0 kg | Low to medium | Partly: vertical only | Partly |
| **Pump and Venturi jet (ShaBot)** | **1.2 to 1.8 kg** | **Low: one impeller, wide nozzles** | **Yes** | **Yes** |

Figures are ranges from standard aquaculture practice at 2 to 4 m depth. The pilot measures the real figure for the chosen nozzle.

---

## 4. Core design, both models

### 4.1 Fixed jet head, no swivel

The head does not rotate. An underwater swivel adds a seal, a moving part and the first point to foul. The nozzles are set at 15 to 30 degrees off horizontal, aimed across the cage or along the channel, and fixed at installation. Same mixing, no joint.

### 4.2 Pump sized by pressure, not by watts

A Venturi injector needs about 1 bar (10 m of head) at its inlet to pull air well. A cheap sump pump gives flow, not head, and will not drive the injector.

- Farm: brushless DC pump, 300 W, 4.5 m3/h at 10 m head, two injectors. Each injector gets 2.25 m3/h, or 37 L/min.
- Reserve: the same family at 600 W, 6.75 m3/h at 10 m head, three injectors at 37 L/min each.
- 37 L/min is inside the working range of a 1.5 inch injector. Do not add injectors to a pump that cannot feed them.

### 4.3 Battery in a sealed underwater box

The pack sits underwater, because 48 to 50 °C air shortens LiFePO4 life and the sea does not. It charges to 90%, not 100%, which adds years.

- IP68 pressure-rated enclosure, potted cable glands, no service opening below the waterline.
- Leak sensor inside the box.
- Lifting tether, so one person can haul it up for service.
- A fuse and a DC breaker on every circuit, and an RCD on any AC charger.
- Written plan to lift the pack out before a storm.

### 4.4 Intake and aim

- Screen the intake so the approach speed stays under 0.15 m/s. This protects fish and turtles.
- Farm: intake 0.5 m off the seabed, water taken at 2 m, jets aimed slightly upward. This lifts cooler water into the cage. A jet aimed down pushes 36 °C surface water onto the fish, and warm water holds less oxygen.
- Reserve: intake 0.5 m off the bed, water taken at 2.5 m, jets aimed along the channel at mid-depth, never down at the bed.
- Aim along the cage or channel, not at the net. Flow that hits the mesh scours it and returns as turbulence.

### 4.5 The real mixing numbers

A small pump cannot turn a cage or a channel into a river. Stating this plainly keeps the rest of the numbers honest.

What the jet does is mix a plume. Water leaves the nozzle fast, then slows as it entrains the water around it. Entrainment is about 8 times the pumped flow.

| Item | Farm unit | Reserve unit |
| --- | --- | --- |
| Nozzles | 2 x 32 mm | 3 x 40 mm |
| Pumped flow | 4.5 m3/h | 6.75 m3/h |
| Jet speed at the nozzle | about 0.75 m/s | about 0.5 m/s |
| Speed below 0.1 m/s, about | 3 to 4 m from the nozzle | 4 to 5 m from the nozzle |
| Pumped over one night | 36 m3 | 54 m3 |
| Water entrained, 8:1 | about 290 m3 | about 430 m3 |
| Cage or channel volume | 1,600 m3, 20 x 20 x 4 m | 1,800 m3, 60 x 15 x 2 m |
| Share of the volume passed through the plume | about 18% | about 24% |

So the machine refreshes about a fifth of the water around it, every night. That is the claim, and it matches the oxygen figures in sections 8 and 10.

Two design rules follow:

- The fast part of the jet stays away from the shoal. At the nozzle it is 0.5 to 0.75 m/s, which is faster than a fish wants to hold, so the jet is aimed above or beside the fish, never into the school.
- The jet slows before it reaches the net, so it does not scour the mesh.

### 4.6 Biofouling

- Wide-throat HDPE nozzles, no porous parts.
- Nozzles that unscrew by hand.
- Weekly check in month 1, then every two weeks.
- Sacrificial zinc anode, replaced every 6 months.
- Pump current is logged, so a clogged nozzle shows before the jet dies (section 12.5).

### 4.7 Electrical rules in salt water

A small DC leak in seawater makes an electric field, and fish avoid that patch of water. It also eats the anode and the pump.

- One isolated ground point per unit. Not two.
- An insulation test on every assembly before it enters the water.
- Fuses sized to the cable, not to the pump.
- 4 mm2 cable at the pump, and 10 mm2 from the panels on the reserve unit, so the drop stays under 3%.
- A leak sensor in the battery box, wired to the alarm.

### 4.8 Solar rules

- Bypass diodes, so one shaded cell does not pull a string down. A mast shadow can cost 20 to 30%.
- Panels clear of the antenna and the frame.
- Monthly clean. Dust and salt haze are silent losses, and the dashboard compares output with expected yield to catch them.
- The reserve does not move, so its panels face south at a fixed 20 degree tilt. That is worth 5 to 8% over a flat mount.

---

## 5. Movement, farm unit only

The farm unit moves, so one machine serves four cages. The reserve unit does not move, and carries no thrusters.

### 5.1 Thrusters

- Two ducted thrusters, 50 W each, at 45 degrees at the rear corners.
- Forward, backward and turn, with no rudder and no parts in the water stream.
- Shrouded propellers with a 5 mm mesh guard.
- Maximum speed 0.2 m/s, set in firmware. This is slower than a fish can swim away from.
- Thrust ramps up over 1 second and down over 1 second.

At 0.2 m/s the raft crosses a 20 m cage in under two minutes. A move between cages takes 5 to 10 minutes.

### 5.2 Safety rules in the firmware

These sit in the controller, not the dashboard. A lost link cannot remove them.

1. **No command, no thrust.** No command for 5 seconds means thrust stops. The raft floats and waits.
2. **Cage fence.** The dashboard holds the cage outline. The controller refuses any command that would take the raft within 1.5 m of the net.
3. **Low battery, no move.** Below 30% charge, movement is refused.
4. **Lost position, no move.** Without a GPS fix, movement is refused.
5. **Manual only.** The raft never drives itself. A person holds the button.

### 5.3 Energy cost of movement

A 15 minute move at 100 W uses 25 Wh, or 1% of the night budget. Movement is cheap. Holding position against a current is not, so the raft drifts between moves.

---

## 6. Fish and wildlife

A scared fish burns more oxygen. That is the problem ShaBot exists to solve, so stress is a performance issue, not a comfort issue.

### 6.1 In a cage

- **Constant slow motion.** Fish startle at changes, not at steady motion. The thrusters keep a low idle through a move, with no stop-start bursts and no sudden reverse.
- **The jet is aimed away from the fish.** The plume is 0.5 to 0.75 m/s at the nozzle and thins with distance. It is set above or beside the shoal, never through it.
- **Noise stopped at the source.** Most noise travels through the frame, not the water. Pump and thrusters sit on rubber or silicone mounts, and the pump is brushless.
- **Habituation.** The raft visits the target cage at the same time for two days before it is needed.
- **Paired with feeding.** Run it at feed time. Food beats fear, and within a week the raft becomes a cue for food.
- **Driven with the current.** Approach from down-current so the raft drifts in. Propellers sit just below the surface, above the shoal at 2 to 4 m.
- **No strobe and no underwater light.** One shielded marker light on top, for boats.

Measured in the pilot: feed intake, and the time the shoal takes to re-form. If the shoal scatters for more than 60 seconds, the speed cap drops.

### 6.2 In the reserve

The reserve unit is fixed, so the wildlife rules are about placement, sound and silt, not driving.

- **Placed by the ranger, once.** No thruster, no wash, no encounter in open water.
- **No anchor in seagrass.** The unit holds on two ground screws, on a site the ranger picks.
- **No exposed propeller.** Nothing spins in open water. This is why the reserve uses a jet, not a paddlewheel.
- **Sound under 55 dB(A) at 1 m underwater.** Measured on the bench before deployment.
- **Draft limit.** The unit stays 0.5 m off the bed, measured by its depth sensor.
- **Gentle jet at mid-depth.** Even at 0.5 m/s at the nozzle, the jet runs along the channel and never at the bed, so it does not lift silt into the nursery.
- **No light except a shielded marker.** No strobe, nothing underwater.
- **Seasonal placement rule.** None near a nesting beach from March to July.
- **Reporting.** Every wildlife sighting is logged by the ranger in the dashboard, with date and position.

---

## 7. Energy, farm unit

### 7.1 Where the energy goes

| Load | Power | Hours | Energy |
| --- | --- | --- | --- |
| Pump | 300 W | 8.0 | 2.40 kWh |
| Radio and controller | 5 W | 24.0 | 0.12 kWh |
| Thrusters | 100 W | 0.25 | 0.03 kWh |
| **Total** | | | **2.55 kWh** |

A quiet night, with the sensor override, uses about 1.8 kWh.

### 7.2 Supply and margin

| Item | Value |
| --- | --- |
| Solar fitted | 2 x 550 W = 1,100 Wp, flat |
| Sun hours, yearly average | 5.2 |
| System derate, clean | 0.75 |
| Daily yield, clean | 4.29 kWh |
| After charge loss of 5% | 4.07 kWh |
| Daily use | 2.55 kWh |
| Margin, clean | 60% |
| Derate with heavy dust, 0.60 | 3.43 kWh, 3.26 after charge |
| Margin, dusty | 28% |

### 7.3 Battery

| Item | Value |
| --- | --- |
| Pack | 48 V, 80 Ah, 3.84 kWh |
| Usable at 80% depth of discharge | 3.07 kWh |
| Night load | 2.55 kWh |
| Low-power floor | 20% state of charge, pump at 150 W |

---

## 8. Oxygen, farm unit

Water at 36 °C and 44 PSU holds about 5.3 mg/L at full saturation. Air cannot push it above that, so the targets follow from the water, not from ambition.

| Setting | Value |
| --- | --- |
| Pump on | below 4.0 mg/L |
| Pump off | above 4.8 mg/L |
| Dawn minimum target | 4.0 mg/L |
| Alarm | below 3.5 mg/L |

### Mass balance, 5 tonne cage

| Step | Number |
| --- | --- |
| Fish oxygen use at 36 °C | 0.2 g per kg per hour |
| 5,000 kg cage, per hour | 1.0 kg |
| Over 8 night hours | 8.0 kg |
| Machine energy at night | 2.4 kWh |
| Transfer rate | 1.2 to 1.8 kg O2 per kWh |
| Gross oxygen made | 2.9 to 4.3 kg |
| Stays in the water, 50 to 60% | 1.5 to 2.5 kg |
| Share of night demand | 20 to 30% |

The unit buys time and breaks the hot still layer. The cage still needs tidal flow, and stocking density still governs the risk.

---

## 9. Where a paddlewheel wins

For land ponds, raceways and lined tanks, a solar paddlewheel is the first choice. It moves the whole pond in a circle and gives the most oxygen per kWh.

| Setting | Primary machine |
| --- | --- |
| Land pond or raceway | Solar paddlewheel |
| Floating sea cage | Pump and Venturi jet, ShaBot Farm |
| Mangrove channel | Pump and Venturi jet, ShaBot Reserve |

On a cage, a small splash impeller is a useful add-on to break the surface film. It stays small. It is not the main machine.

---

## 10. The reserve unit, in full

A mangrove channel behind Marawah is shallow, hot and slow. At low tide the flow nearly stops, and the water heats through the day. Oxygen falls overnight, and the juveniles in the channel have no farmer to move them.

The reserve unit is a fixed machine. It cannot follow a problem, so it is built to hold one place well: a channel mouth, where the water is deepest and the tide turns first.

### 10.1 Why it is bigger

A moving unit must be light enough to drive and cheap enough to serve four cages. A fixed unit carries none of that.

| Item | Farm unit | Reserve unit | Why |
| --- | --- | --- | --- |
| Pump | 300 W, 2 injectors | 600 W, 3 injectors | Twice the water piped through the plume |
| Solar | 1,100 Wp, flat | 2,200 Wp, fixed 20 degree tilt | No weight limit, and a better angle |
| Battery | 3.84 kWh | 7.20 kWh | 4.8 kWh of pump work a night |
| Thrusters | 2 x 50 W | None | It does not move |
| Fixing | Drives between cages | Two ground screws | No anchor in seagrass |
| Intake | 0.5 m off the bed, 2 m depth | 0.5 m off the bed, 2.5 m depth | Deeper, cooler water |
| Jet | 2 x 32 mm, across one cage | 3 x 40 mm, along the channel | More flow, softer exit speed |

### 10.2 Numbers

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
| Sun hours, yearly average | 5.2 |
| System derate, clean | 0.78, from the fixed tilt |
| Daily yield, clean | 8.92 kWh |
| After charge loss of 5% | 8.47 kWh |
| Daily use | 4.92 kWh |
| Margin, clean | 72% |
| Derate with heavy dust, 0.62 | 7.09 kWh, 6.73 after charge |
| Margin, dusty | 37% |

**Battery**

| Item | Value |
| --- | --- |
| Pack | 48 V, 150 Ah, 7.20 kWh |
| Usable at 80% depth of discharge | 5.76 kWh |
| Night load | 4.92 kWh |
| Low-power floor | 20% state of charge, pump at 300 W |

**Mixing, per night**

| Item | Value |
| --- | --- |
| Pumped flow | 6.75 m3/h |
| Jet speed at the nozzle | about 0.5 m/s |
| Pumped over 8 hours | 54 m3 |
| Water entrained, 8:1 | about 430 m3 |
| Channel volume at the mouth, 60 x 15 x 2 m | 1,800 m3 |
| Share of the channel passed through the plume | about 24% |

**Oxygen**

| Step | Number |
| --- | --- |
| Machine energy at night | 4.8 kWh |
| Transfer rate | 1.2 to 1.8 kg O2 per kWh |
| Gross oxygen made | 5.8 to 8.6 kg |
| Stays in the water, 50 to 60% | 2.9 to 5.2 kg |
| Cost per kg, from section 10.3 | 7 to 11 AED |

**Cost**

| Item | AED |
| --- | --- |
| Brushless DC pump, 600 W, pressure rated | 2,400 |
| 3 x HDPE Venturi injectors, 1.5 inch | 1,350 |
| 4 x 550 W panels, with bypass diodes | 3,400 |
| MPPT charge controller, 60 A | 1,100 |
| LiFePO4 48 V 150 Ah, 7.20 kWh | 7,800 |
| HDPE float, frame and panel rack | 1,600 |
| Mooring kit: two ground screws, shackles | 700 |
| 10 mm2 panel cable, 4 mm2 pump cable, glands, fuses | 700 |
| Controller, GPS, leak sensor | 650 |
| 4G module, antenna and mast | 400 |
| Optical DO probe | 1,400 |
| Assembly and placement labour | 900 |
| **Total** | **22,400** |

Without the DO probe: 21,000 AED.

### 10.3 Cost per night and per kg of oxygen

| Item | Value |
| --- | --- |
| Capital, 22,400 AED over 1,000 nights | 22.4 AED per night |
| Battery replacement, 7,800 AED every 5 years | 7.8 AED per night |
| Running cost | 3.0 AED per night |
| **All in** | **33 AED per night** |
| Oxygen delivered, 3 to 5 kg | 7 to 11 AED per kg |

For comparison, the farm unit is 24 AED a night and 10 to 16 AED per kg. The fixed machine is the cheaper oxygen per kg, because it never pays to move and it carries bigger panels.

---

## 11. Control schedule

Run at night. The dangerous window is 2 to 6 am, not the afternoon.

| Time | Action | Why |
| --- | --- | --- |
| 22:00 to 06:00 | Farm unit, 300 W | Oxygen falls all night and reaches its low point before dawn |
| 22:00 to 06:00 | Reserve unit, 600 W | Same fall, and it holds the channel mouth through it |
| 13:00 to 16:00 | Pump off by default | Algae make oxygen in the afternoon, so oxygen is usually at its highest |
| Any time | Pump on if the sensor reads under 4.0 mg/L | Covers a calm, cloudy day or a heavy feed |

### 11.1 Three software overrides

The clock is the fallback, not the boss.

1. **Sensor beats clock.** If oxygen is above 4.8 mg/L at 1 am, the pump drops to half power. That saves up to 0.75 kWh on the farm unit and 1.4 kWh on the reserve. It never stops, because a late-night crash costs more than the power it saves.
2. **Feed shift.** When the farm logs a feed, the start moves to two hours after that feed, where oxygen demand peaks.
3. **Battery floor.** At 20% charge the pump drops to half power on a schedule that reaches sunrise.

Four alarms: pump current low, battery low, link lost, dawn oxygen under 3.5 mg/L.

---

## 12. Link, dashboard and warnings

### 12.1 How the unit talks to the user

| Part | Role | Cost |
| --- | --- | --- |
| 4G module and SIM | Data to the server | 300 AED, plus 50 AED per month |
| Controller (ESP32 or small SBC) | Runs the safety rules, drives pump and thrusters | 400 AED |
| GPS and compass | Position on the map | 200 AED |
| Server and broker | Holds state, pushes to the browser | Free tier to start |
| Dashboard | A web page, works on a phone | Included |

Data moves over MQTT, built for slow links. A command arrives in 300 to 600 ms. That is fine for slow driving, and it is why the farm raft never drives itself.

**Where 4G is weak:** behind mangroves, or far offshore. A 5 dB antenna on a short mast solves most cases. The unit keeps its full schedule and logs when the link drops. The reserve can add a LoRa link to the ranger post for position and alarms, with no video.

Both units work with no link at all. The link adds visibility.

### 12.2 The dashboard

One page, built for a phone on a boat.

- Live map: the raft, the cage outline or the channel mouth, a no-go ring.
- Drive pad, farm unit only: hold an arrow to move, release to stop.
- State: battery, solar input, pump state, oxygen, depth, signal, jet flow.
- Alarms: low oxygen, low battery, blocked intake, link lost, raft near the fence, bad forecast.
- Log: CSV of the night, for a buyer or an inspector.
- Morning report: one button, one page PDF.
- Two roles: owner and worker. Only the owner changes the fence or the schedule.

### 12.3 Cage size: how the farm unit learns it

**A. Typed in. Free, exact, 10 seconds.**
The farm enters length, width and depth from the cage spec, and the dashboard draws the box. Every cage in a farm is a known size, so this is the honest default.

**B. Sonar sweep. 700 AED, one 20 minute sweep.**
A single-beam sonar measures the distance to the net. The raft turns slowly and measures 8 headings, which gives the wall distances. The outline is measured, not guessed, and the raft stays off the net every night. Accuracy is plus or minus 0.3 m.

**C. Camera and printed tags. 300 AED, needs clear water.**
Markers on four corners, read by a downward camera. Accurate, but Gulf water is often green, so this stays a later option.

No method needs a diver or a survey.

### 12.4 What the user gets

- Farm: move the raft to whatever needs it tonight, from the office or the boat.
- Both: see the night's oxygen curve beside a neighbour cage or an open channel.
- Both: prove aeration to a buyer or an inspector with an exported log.
- Farm: one unit across four cages instead of four units.
- Reserve: one fixed machine holding a channel mouth for a season, with no driver.

### 12.5 Two warnings before the problem

**Night forecast.** At 16:00 the dashboard names the place most at risk tonight. The unit reads free weather data (wind, cloud, air temperature) and compares the last three nights of its own oxygen curve. Calm, warm, cloudy nights are the bad ones. Target: right on 70% of bad nights, with no more than one false alarm a week.

**Fouling from pump current.** A blocked nozzle means less water for the same motor effort. The controller logs current at a fixed speed. When current falls 10% below the clean baseline, the dashboard says "clean the nozzle on unit 2". Target: the alert comes before the jet falls below 70% of clean flow.

Neither warning changes the schedule by itself. A person decides.

### 12.6 Probe rules

A wrong reading is worse than no probe, because the unit then acts on a lie.

- Mount it at mid-depth, not in the jet and not in a dead corner.
- Clean it monthly. Biofilm on the membrane is the usual cause of a low reading.
- Check it against a handheld meter each month.
- If it fails, the unit falls back to the fixed clock and says so on the dashboard.

---

## 13. Where the efficiency is lost, and the fix

Every loss below is small on its own. Together they decide whether a user sees a gain.

| Loss | Typical size | Fix |
| --- | --- | --- |
| Dust and salt on panels | 10 to 25% of yield | Monthly clean, output compared with expected |
| Panel heat derate at 50 °C | 8 to 12% | Air gap under the panels, derate already counted |
| Mast or frame shadow | 20 to 30% of one string | Bypass diodes, clear layout |
| Charge and discharge loss | 5 to 8% | MPPT at the duty point, charge to 90% |
| Cable voltage drop | 2 to 5% | 4 mm2 at the pump, 10 mm2 at the panels, under 3% |
| Small DC pump at the duty point | 40 to 50% of input becomes water power | Choose a pump whose best point is your duty point |
| Injector starved of head | Up to 50% of air draw | 10 m of head at the inlet, and only as many injectors as the pump can feed |
| Nozzle fouling | 10 to 30% of flow within weeks | Wide throat, current watch, fortnightly clean |
| Jet aimed at the net | Up to 30% of the flow reflected | Aim along the cage |
| Jet aimed down | Warm surface water, and silt lifted in a channel | Intake deep, jets at mid-depth and slightly up |
| Coarse bubbles leaving the plume | 40 to 50% of the oxygen made | Aim across the water at 2 to 3 m depth, not upward near the surface |
| Fish sitting in the fast jet | 10 to 20% more oxygen demand | Jet aimed above or beside the shoal |
| Thruster drag between moves | 2 to 5% of a move | Ducted props, drift with the current |
| Idle radio and controller | 0.12 kWh a night | Sleep between reports |
| Wrong probe reading | 10 to 20% of pump hours wasted | Probe rules (section 12.6) |

Taken together, a careless build loses more than half of the design output. A careful build, using this table and section 4, keeps most of it.

---

## 14. Cost, farm unit

Parts cost in AED, VAT left out. Prices are from UAE suppliers; the build confirms each line.

| Item | AED |
| --- | --- |
| Brushless DC pump, 300 W, pressure rated | 1,500 |
| 2 x HDPE Venturi injectors, 1.5 inch | 900 |
| 2 x 550 W panels, with bypass diodes | 1,700 |
| MPPT charge controller | 850 |
| LiFePO4 48 V 80 Ah, 3.84 kWh | 4,600 |
| HDPE float and frame | 1,200 |
| 4 mm2 cable, glands, fuses, breakers | 750 |
| 2 ducted thrusters, 50 W each, with rubber mounts | 750 |
| Controller, GPS, compass, leak sensor | 700 |
| 4G module and antenna | 400 |
| Sonar range finder | 700 |
| Optical DO probe | 1,400 |
| Assembly labour | 900 |
| **Total** | **16,350** |

Without the DO probe: 14,950 AED. Without thrusters and sonar as well, for one fixed cage: 12,800 AED. With no battery, on walkway power: 9,100 AED.

### 14.1 Running cost, either unit

| Item | Cost |
| --- | --- |
| SIM data | 50 AED per month |
| Probe membrane and calibration | 20 AED per month |
| Cleaning and checks, 2 hours | 100 AED per month |
| Zinc anode | 40 AED per year |
| **Season of 4 months** | **about 700 AED** |

### 14.2 Cost per night, farm unit

| Item | Value |
| --- | --- |
| Capital, 16,350 AED over 1,000 nights | 16.4 AED per night |
| Battery replacement, 4,600 AED every 5 years | 4.6 AED per night |
| Running cost | 3.0 AED per night |
| **All in** | **24 AED per night** |
| Oxygen delivered, 1.5 to 2.5 kg | 10 to 16 AED per kg |

A 5 tonne cage of fish at 25 AED per kg is 125,000 AED. One farm unit costs 16,350 AED and serves four cages, about 3% of the fish it protects.

---

## 15. Permits and wildlife

Marawah is a UNESCO biosphere reserve. The reserve unit deploys only with written approval.

- Apply to the Abu Dhabi Environment Agency before deployment.
- Get mooring approval, and give the exact site, the mooring type and the panel footprint.
- No anchoring in seagrass. Use two ground screws on a site the ranger picks.
- Mark the unit for boats, with a reflective band and a shielded light.
- Shroud the intake, keep the approach speed under 0.15 m/s, keep every propeller ducted.
- Keep 0.5 m of clearance from the bed, and aim the jet at mid-depth so it does not lift silt.
- Removal plan: unit, mooring and battery leave the water at the end of the trial.
- Share data with the reserve rangers. That is part of the value to them.

---

## 16. Build and pilot

### 16.1 Build, weeks 0 to 4

1. Buy the pump, injectors, panels, battery and controller for both units.
2. Bench test: flow, head, air draw, current, cable drop, oxygen transfer, sound level.
3. Assemble one farm unit and one reserve unit. Insulation test before either enters the water.

Pass mark: farm 4.5 m3/h at 10 m head, reserve 6.75 m3/h at 10 m head, transfer above 1.2 kg O2 per kWh, cable drop under 3%, sound under 55 dB(A) at 1 m.

### 16.2 Pilot, weeks 5 to 16

| Step | Time | What is done | What proves it works |
| --- | --- | --- | --- |
| Cage trial | Weeks 5 to 9 | Farm unit runs in one cage. Oxygen logged at 1 m and 3 m against a control cage. | Dawn oxygen at least 0.8 mg/L higher than the control on calm nights |
| Energy check | Weeks 5 to 9 | Battery state and energy use logged each night, both units. | Farm above 20% every dawn, under 2.6 kWh. Reserve under 5.0 kWh |
| Link test | Weeks 5 to 9 | Farm unit driven daily. Commands, delay and drops logged. | 95% of commands act, raft stops within 5 seconds of a lost link |
| Move test | Weeks 6 to 9 | Farm unit moved between two cages each week. | A move under 15 minutes, fence never touched |
| Fish test | Weeks 6 to 9 | Feed intake and shoal behaviour recorded after each move. | No fall in feed intake, shoal re-forms within 60 seconds |
| Forecast test | Weeks 7 to 11 | Each 16:00 warning compared with the night that followed. | 70% of bad nights called, one false alarm a week at most |
| Reserve trial | Weeks 10 to 13 | Ranger fixes the reserve unit at a channel mouth. Oxygen measured at 5 m, 20 m and 40 m. | No wildlife incident, dawn oxygen above 4.0 mg/L inside the plume, mooring sound after 4 weeks |
| Cost check | Week 14 | Real spending compared with sections 10 and 14. | Within 15% of estimate |
| Report | Week 16 | Cost per kg of oxygen, uptime, fouling rate, maintenance minutes. | Numbers a farm and a ranger can price |

### 16.3 What the report shows

Pump uptime against scheduled hours, oxygen gain at dawn, battery state at dawn, kWh per night, kg of oxygen per kWh, AED per kg of oxygen, plume size, command success rate, feed intake after a move, forecast accuracy, maintenance minutes per month, fouling rate, sound level, and any wildlife incident.

---

## 17. Risks

| Risk | Effect | Response |
| --- | --- | --- |
| Pump gives flow but no head | Injectors pull no air | Pressure-rated pump, curve checked at the duty point |
| Dust and heat cut solar yield | Battery dies before dawn | Bypass diodes, monthly clean, output against expected, 28 to 37% minimum margin |
| Raft drifts into the net | Damage, escape | Sonar fence, 1.5 m stop, slow speed cap |
| Fish near the fast jet | Stress, higher oxygen demand | Jet above or beside the shoal, 0.5 to 0.75 m/s at the nozzle only |
| Hot surface water pushed down | Warmer water, less oxygen held | Intake deep, jets slightly upward |
| Mooring failure in the reserve | Unit lost on the bed | Two ground screws, shackles checked monthly, removal plan |
| Heavy reserve raft in a storm | Damage, debris | Stowable panel rack, storm removal plan, mooring sized for the load |
| Jet lifts silt in a shallow channel | Cloudy water, smothered juveniles | Mid-depth aim, never at the bed |
| Disturbance to wildlife | Injury or nesting loss | Fixed placement, ducted intake, 55 dB cap, no light, seasonal rule, sighting log |
| DC leak in seawater | Electric field, fish avoid the area, corrosion | One ground point, insulation test, leak sensor |
| Weak signal at the farm or the channel | No remote control | Antenna on a mast, local schedule keeps the unit working, LoRa for the reserve |
| Lost link while moving | Raft keeps going | Hard stop after 5 seconds with no command |
| Bad forecast | Wrong night, wasted move | Two nights of history before any warning, one false alarm a week ceiling |
| Wrong probe reading | The unit acts on bad data | Probe at mid-depth, cleaned and checked monthly, fallback to the clock |
| Biofouling of nozzles | Weak jet | Wide-throat nozzles, current watch, weekly check in month 1 |
| Battery leak or loss in a storm | Cost and pollution | Sealed box, leak sensor, tether, removal plan |
| No permit | Deployment stopped | Apply early, never deploy before approval |

---

## 18. Scope: what is built, and what is refused

The machine does one thing well. Every feature below is left out on purpose.

| Not built | Why not |
| --- | --- |
| Underwater camera or fish counting | High cost, poor visibility, no help with the night oxygen problem |
| Autonomous patrol routes | The link is slow and the farm is not ready to trust it |
| Machine learning that sets the schedule | The sensor and the clock are enough, and a person stays in charge |
| Solar tracking or panel cleaning robots | A monthly wash does the same job for almost nothing |
| App store apps | One web page covers every phone |
| Oxygen cylinders or pure oxygen | Expensive, dangerous to store, against the cost goal |
| Thrusters on the reserve unit | It is placed once and stays. That weight and money go into the pump |
| Anchors in the reserve | They damage the bed, so the unit uses ground screws instead |

What it keeps: a pump, jets, a battery, a link, a schedule, and two warnings. The difference between the two models is size, not features.

---

## 19. Why this works

A cage in Al Dhafra loses oxygen at night, and the tools that fix ponds do not fit a net in the sea. ShaBot fits the sea: it mixes a plume where the fish are, it aims that plume away from the shoal, and it moves so one unit serves four cages. Where there is nothing to drive between, the same design goes bigger and stops moving: 600 W, three jets and about 430 m3 of channel water passed through the plume each night, at 7 to 11 AED per kg of oxygen. The pilot sets the real numbers in sixteen weeks.
