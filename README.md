# ShaBot (Shawarma Bot)

**A solar-powered raft that keeps a sea cage, or a mangrove channel, breathing until dawn.**

Design proposal and pilot plan, Al Dhafra, UAE. December 2026.

---

## 1. The proposition

Sea cages in the Gulf go quiet at night. In summer the water holds about 5.3 mg/L of oxygen at full saturation, and fish take it down through the night. The lowest point comes before dawn. A still, warm, cloudy night is when a farm loses fish. A mangrove channel has the same problem, with less flow and no farmer watching.

ShaBot is one design in two builds:

| Model | Job | Where | Moves? |
| --- | --- | --- | --- |
| **ShaBot Farm** | Serves four cages in rotation | Floating sea cages | Yes, driven from the dashboard |
| **ShaBot Reserve** | Serves one channel, all season | Shallow mangrove channel | No, fixed on a mooring |

The two share the same pump, nozzle and controller. They differ in power, size and how they are held in place.

**Farm unit:**

| Item | Value |
| --- | --- |
| Night energy | 2.55 kWh |
| Solar fitted | 1,100 Wp, 28 to 60% margin |
| Oxygen into the cage | 1.5 to 2.5 kg per night |
| Share of night oxygen demand, 5 t cage | 20 to 30% |
| Build cost | 16,350 AED |
| Cost per night | 24 AED |
| Cost per kg of oxygen | 10 to 16 AED |

**Reserve unit:**

| Item | Value |
| --- | --- |
| Night energy | 1.20 kWh |
| Solar fitted | 600 Wp, 85% margin |
| Oxygen into the channel | 0.7 to 1.2 kg per night |
| Build cost | 9,550 AED |
| Cost per night | 15 AED |
| Cost per kg of oxygen | 12 to 20 AED |

**The limits, stated up front:**

- It is not a replacement for tidal exchange. The sea still does most of the work.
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

- Farm: brushless DC pump, 300 W, rated 4.5 m3/h at 10 m head, two injectors. Each injector receives 2.25 m3/h, or 37 L/min, which is inside the range of a 1.5 inch injector.
- Reserve: the same family of pump at 180 W, one injector, one nozzle aimed along the channel.
- Two working injectors beat four starved ones. Do not add injectors to one pump.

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
- Reserve: intake 0.3 m off the bed, jet aimed along the channel at mid-depth, never down at the bed.
- Aim along the cage or channel, not at the net. Flow that hits the mesh scours it and returns as turbulence.

### 4.5 Flow

Bulk flow should stay between 0.1 and 0.2 m/s in a cage. Below that, nothing mixes. Above that, fish swim against the current all night and burn the oxygen the raft is making. In a channel, the target is slower: 0.05 to 0.1 m/s, enough to move the water without washing the bed.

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
- 4 mm2 cable on the pump run up to 10 m, so the drop stays under 3%.
- A leak sensor in the battery box, wired to the alarm.

### 4.8 Solar rules

- Bypass diodes, so one shaded cell does not pull a string down. A mast shadow can cost 20 to 30%.
- Panels clear of the antenna and the frame.
- Monthly clean. Dust and salt haze are silent losses, and the dashboard compares output with expected yield to catch them.

---

## 5. Movement, farm unit only

An anchored raft serves one spot. A raft with thrusters serves a whole farm. One unit across four cages costs a quarter of four units. The reserve unit does not move, and carries no thrusters.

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

A scared fish burns more oxygen. That is the problem ShaBot exists to solve, so stress is a performance issue, not a comfort issue. In the reserve, the same rule protects dugongs, turtles and birds.

### 6.1 In a cage

- **Constant slow motion.** Fish startle at changes, not at steady motion. The thrusters keep a low idle through a move, with no stop-start bursts and no sudden reverse.
- **Noise stopped at the source.** Most noise travels through the frame, not the water. Pump and thrusters sit on rubber or silicone mounts, and the pump is brushless.
- **Habituation.** The raft visits the target cage at the same time for two days before it is needed.
- **Paired with feeding.** Run it at feed time. Food beats fear, and within a week the raft becomes a cue for food.
- **Driven with the current.** Approach from down-current so the raft drifts in. Propellers sit just below the surface, above the shoal at 2 to 4 m.
- **No strobe and no underwater light.** One shielded marker light on top, for boats.

Measured in the pilot: feed intake, and the time the shoal takes to re-form. If the shoal scatters for more than 60 seconds, the speed cap drops.

### 6.2 In the reserve

The reserve unit is fixed, so the wildlife rules are about placement and sound, not driving.

- **Placed by the ranger, once.** No thruster, no wash, no encounter in open water.
- **No anchor in seagrass.** The unit moors to a buoy or a ground screw the reserve supplies, on a site the ranger picks.
- **No exposed propeller.** Nothing spins in the open water. This is why the reserve uses a jet, not a paddlewheel.
- **Sound under 55 dB(A) at 1 m underwater.** Measured on the bench before deployment.
- **Draft limit.** The unit stays 0.5 m off the bed, measured by its depth sensor.
- **No light except a shielded marker.** No strobe, nothing underwater.
- **Seasonal placement rule.** None near a nesting beach from March to July.
- **Reporting.** Every wildlife sighting is logged by the ranger in the dashboard, with date and position.

---

## 7. Energy

### 7.1 Where the energy goes

| Load | Power | Hours | Farm unit | Reserve unit |
| --- | --- | --- | --- | --- |
| Pump | 300 W / 180 W | 8.0 / 6.0 | 2.40 kWh | 1.08 kWh |
| Radio and controller | 5 W | 24.0 | 0.12 kWh | 0.12 kWh |
| Thrusters | 100 W | 0.25 | 0.03 kWh | none |
| **Total** | | | **2.55 kWh** | **1.20 kWh** |

A quiet night, with the sensor override, uses about 1.8 kWh on the farm unit and 0.85 kWh on the reserve.

### 7.2 Supply and margin

| Item | Farm unit | Reserve unit |
| --- | --- | --- |
| Solar fitted | 1,100 Wp | 600 Wp |
| Sun hours, yearly average | 5.2 | 5.2 |
| System derate, clean | 0.75 | 0.75 |
| Daily yield, clean | 4.29 kWh | 2.34 kWh |
| After charge loss of 5% | 4.07 kWh | 2.22 kWh |
| Daily use | 2.55 kWh | 1.20 kWh |
| Margin, clean panels | 60% | 85% |
| Margin, heavy dust | 28% | 46% |

### 7.3 Battery

| Item | Farm unit | Reserve unit |
| --- | --- | --- |
| Pack | 48 V, 80 Ah, 3.84 kWh | 48 V, 40 Ah, 1.92 kWh |
| Usable at 80% depth of discharge | 3.07 kWh | 1.54 kWh |
| Night load | 2.55 kWh | 1.20 kWh |
| Low-power floor | 20% state of charge, pump at 150 W | 20% state of charge, pump at 90 W |

---

## 8. Oxygen: targets and physics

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
| ShaBot energy at night | 2.4 kWh |
| Transfer rate | 1.2 to 1.8 kg O2 per kWh |
| Gross oxygen made | 2.9 to 4.3 kg |
| Stays in the cage, 50 to 60% | 1.5 to 2.5 kg |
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

## 10. The reserve unit

A mangrove channel behind Marawah is shallow, hot and slow. At low tide the flow nearly stops, and the water heats through the day. Oxygen falls overnight, and the juveniles in the channel have no farmer to move them.

The reserve unit is a fixed raft. The ranger places it at the head of a channel at the start of a season, moors it to a supplied buoy or ground screw, and leaves it. It pumps six hours a night and reports in.

### 10.1 How it differs from the farm unit

| Item | Farm unit | Reserve unit | Why it differs |
| --- | --- | --- | --- |
| Pump | 300 W, 2 injectors | 180 W, 1 injector | The channel is 1 to 3 m deep, so less head and less volume |
| Solar | 1,100 Wp | 600 Wp | Lower night load |
| Battery | 3.84 kWh | 1.92 kWh | Six night hours, not eight |
| Thrusters | 2 x 50 W | None | It does not move |
| Fixing | Drives between cages | Mooring buoy or ground screw, placed once | No anchor in seagrass, no wash, no encounters |
| Intake | 0.5 m off the bed | 0.3 m off the bed, approach under 0.15 m/s | Protects juveniles and turtles |
| Speed cap | 0.2 m/s | Not applicable | Nothing moves |
| Light | Shielded marker | Shielded marker only | Nesting and roosting birds |
| Dashboard | Four cages, driving | One site, fixed point | The ranger watches a place, not a vehicle |

### 10.2 What it does

- Mixes a stagnant channel at night, when the tide stops and oxygen falls.
- Runs the same night schedule as the farm unit, on a smaller pump.
- Sends position, oxygen and battery to the ranger post.
- Logs wildlife sightings, so the reserve builds a record of use.

It does not restore a habitat, and it does not replace tidal flushing. It adds mixing where the tide has stopped doing it.

### 10.3 Results it targets

- Night energy 1.20 kWh, with 85% margin on 600 Wp.
- Oxygen delivered: 0.7 to 1.2 kg per night, from 1.08 kWh at 1.2 to 1.8 kg per kWh gross and 50 to 60% retained.
- Measured by the same probe and method as the farm unit, so the two results compare.

---

## 11. Control schedule

Run at night. The dangerous window is 2 to 6 am, not the afternoon.

| Time | Action | Why |
| --- | --- | --- |
| 22:00 to 06:00 | Farm unit, full power | Oxygen falls all night and reaches its low point before dawn |
| 00:00 to 06:00 | Reserve unit, full power | Same fall, on a smaller pump and a smaller budget |
| 13:00 to 16:00 | Pump off by default | Algae make oxygen in the afternoon, so oxygen is usually at its highest |
| Any time | Pump on if the sensor reads under 4.0 mg/L | Covers a calm, cloudy day or a heavy feed |

### 11.1 Three software overrides

The clock is the fallback, not the boss.

1. **Sensor beats clock.** If oxygen is above 4.8 mg/L at 1 am, the pump drops to half power. That saves up to 0.75 kWh on the farm unit and 0.35 kWh on the reserve. It never stops, because a late-night crash costs more than the power it saves.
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

- Live map: the raft, the cage outline or the channel site, a no-go ring.
- Drive pad, farm unit only: hold an arrow to move, release to stop. Speed bar the admin can cap.
- State: battery, solar input, pump state, oxygen, depth, signal.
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

Every loss below is small on its own. Together they decide whether a farm sees a gain.

| Loss | Typical size | Fix |
| --- | --- | --- |
| Dust and salt on panels | 10 to 25% of yield | Monthly clean, output compared with expected |
| Panel heat derate at 50 °C | 8 to 12% | Air gap under the panels, derate already counted |
| Mast or frame shadow | 20 to 30% of one string | Bypass diodes, clear layout |
| Charge and discharge loss | 5 to 8% | MPPT at the duty point, charge to 90% |
| Cable voltage drop | 2 to 5% | 4 mm2, short run, under 3% |
| Small DC pump at the duty point | 40 to 50% of input becomes water power | Choose a pump whose best point is your duty point |
| Injector starved of head | Up to 50% of air draw | 10 m of head at the inlet, two injectors not four |
| Nozzle fouling | 10 to 30% of flow within weeks | Wide throat, current watch, fortnightly clean |
| Jet aimed at the net | Up to 30% of the flow reflected | Aim along the cage |
| Jet aimed down | Warm surface water in the cage | Intake at 2 m, jets slightly up |
| Coarse bubbles leaving the cage | 40 to 50% of the oxygen made | Aim across the cage at 2 to 3 m depth, not upward near the surface |
| Fish swimming against the jet | 10 to 20% more oxygen demand | Bulk flow 0.1 to 0.2 m/s |
| Thruster drag between moves | 2 to 5% of a move | Ducted props, drift with the current |
| Idle radio and controller | 0.12 kWh a night | Sleep between reports |
| Wrong probe reading | 10 to 20% of pump hours wasted | Probe rules (section 12.6) |

Taken together, a careless build loses more than half of the design output. A careful build, using this table and section 4, keeps most of it.

---

## 14. Cost

### 14.1 Build, farm unit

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

### 14.2 Build, reserve unit

Parts cost in AED, VAT left out. No thrusters, no sonar: the unit does not move.

| Item | AED |
| --- | --- |
| Brushless DC pump, 180 W | 900 |
| 1 x HDPE Venturi injector, 1.5 inch | 450 |
| 1 x 600 W panel, with bypass diodes | 900 |
| MPPT charge controller | 550 |
| LiFePO4 48 V 40 Ah, 1.92 kWh | 1,900 |
| HDPE float and frame | 900 |
| Mooring kit: buoy, shackle, ground screw | 400 |
| 4 mm2 cable, glands, fuses, breakers | 450 |
| Controller, GPS, leak sensor | 650 |
| 4G module and antenna | 400 |
| Optical DO probe | 1,400 |
| Assembly and placement labour | 700 |
| **Total** | **9,550** |

Without the DO probe: 8,150 AED.

### 14.3 Running cost

| Item | Cost |
| --- | --- |
| SIM data | 50 AED per month |
| Probe membrane and calibration | 20 AED per month |
| Cleaning and checks, 2 hours | 100 AED per month |
| Zinc anode | 40 AED per year |
| **Season of 4 months, per unit** | **about 700 AED** |

### 14.4 Cost per night and per kg of oxygen

| Item | Farm unit | Reserve unit |
| --- | --- | --- |
| Capital divided over 1,000 nights | 16.4 AED | 9.6 AED |
| Battery replacement every 5 years | 4.6 AED | 1.9 AED |
| Running cost | 3.0 AED | 3.0 AED |
| **All in per night** | **24 AED** | **15 AED** |
| Oxygen delivered | 1.5 to 2.5 kg | 0.7 to 1.2 kg |
| **Cost per kg of oxygen** | **10 to 16 AED** | **12 to 20 AED** |

A 5 tonne cage of fish at 25 AED per kg is 125,000 AED. One farm unit costs 16,350 AED and serves four cages. That is about 3% of the fish it protects.

---

## 15. Permits and wildlife

Marawah is a UNESCO biosphere reserve. The reserve unit deploys only with written approval.

- Apply to the Abu Dhabi Environment Agency before deployment.
- Get mooring approval, and give the exact site and the mooring type.
- No anchoring in seagrass. Use a supplied buoy or a ground screw on a site the ranger picks.
- Mark the unit for boats, with a reflective band and a shielded light.
- Shroud the intake, keep the approach speed under 0.15 m/s, and keep every propeller ducted.
- Keep 0.5 m of clearance from the bed.
- Removal plan: unit, mooring and battery leave the water at the end of the trial.
- Share data with the reserve rangers. That is part of the value to them.

---

## 16. Build and pilot

### 16.1 Build, weeks 0 to 4

1. Buy the pump, injectors, panels, battery and controller.
2. Bench test: flow, head, air draw, current, cable drop, oxygen transfer, sound level.
3. Assemble one farm unit and one reserve unit. Insulation test before either enters the water.

Pass mark: 4.5 m3/h at 10 m head, transfer above 1.2 kg O2 per kWh, cable drop under 3%, sound under 55 dB(A) at 1 m.

### 16.2 Pilot, weeks 5 to 16

| Step | Time | What we do | What proves it worked |
| --- | --- | --- | --- |
| Cage trial | Weeks 5 to 9 | Run in one cage. Log oxygen at 1 m and 3 m against a control cage. | Dawn oxygen at least 0.8 mg/L higher than the control on calm nights |
| Energy check | Weeks 5 to 9 | Log battery state and energy use each night. | Battery above 20% every dawn, night use under 2.6 kWh |
| Link test | Weeks 5 to 9 | Drive the farm unit daily. Log commands, delay and drops. | 95% of commands act, raft stops within 5 seconds of a lost link |
| Move test | Weeks 6 to 9 | Move the farm unit between two cages each week. | A move under 15 minutes, fence never touched |
| Fish test | Weeks 6 to 9 | Record feed intake and shoal behaviour after each move. | No fall in feed intake, shoal re-forms within 60 seconds |
| Forecast test | Weeks 7 to 11 | Compare each 16:00 warning with the night that followed. | 70% of bad nights called, one false alarm a week at most |
| Reserve trial | Weeks 10 to 13 | Ranger places the reserve unit at the head of one channel. | No wildlife incident, dawn oxygen above 4.0 mg/L, mooring sound after 4 weeks |
| Cost check | Week 14 | Compare real spending with section 14. | Within 15% of estimate |
| Report | Week 16 | Cost per kg of oxygen, uptime, fouling rate, maintenance minutes. | Numbers a farm and a ranger can price |

### 16.3 What the report shows

Pump uptime against scheduled hours, oxygen gain at dawn, battery state at dawn, kWh per night, kg of oxygen per kWh, AED per kg of oxygen, command success rate, feed intake after a move, forecast accuracy, maintenance minutes per month, fouling rate, sound level, and any wildlife incident.

---

## 17. Risks

| Risk | Effect | Response |
| --- | --- | --- |
| Pump gives flow but no head | Injectors pull no air | Pressure-rated pump, curve checked at the duty point |
| Dust and heat cut solar yield | Battery dies before dawn | Bypass diodes, monthly clean, output against expected, 28% minimum margin |
| Raft drifts into the net | Damage, escape | Sonar fence, 1.5 m stop, slow speed cap |
| Fish stress from motion or current | Higher oxygen demand, lower feed intake | Constant slow motion, rubber mounts, habituation, 0.1 to 0.2 m/s |
| Hot surface water pushed down | Warmer cage, less oxygen held | Intake at 2 m, jets slightly upward |
| Mooring failure in the reserve | Unit lost on the bed | Ground screw or supplied buoy, shackle checked monthly, tether, removal plan |
| Disturbance to wildlife | Injury or nesting loss | Fixed placement, ducted intake, 55 dB cap, no light, seasonal rule, ranger sighting log |
| DC leak in seawater | Electric field, fish avoid the area, corrosion | One ground point, insulation test, leak sensor |
| Weak signal at the farm or the channel | No remote control | Antenna on a mast, local schedule keeps the unit working, LoRa for the reserve |
| Lost link while moving | Raft keeps going | Hard stop after 5 seconds with no command |
| Bad forecast | Wrong night, wasted move | Two nights of history before any warning, one false alarm a week ceiling |
| Wrong probe reading | The unit acts on bad data | Probe at mid-depth, cleaned and checked monthly, fallback to the clock |
| Biofouling of nozzles | Weak jet | Wide-throat nozzles, current watch, weekly check in month 1 |
| Battery leak or loss in a storm | Cost and pollution | Sealed box, leak sensor, tether, removal plan |
| No permit | Deployment stopped | Apply early, never deploy before approval |
| Farm expects a full oxygen supply | Disappointment | State the mass balance in the first meeting |

---

## 18. Scope: what we build, and what we refuse to build

A judge should see a machine that does one thing well. Every feature below is left out on purpose.

| Not built | Why not |
| --- | --- |
| Underwater camera or fish counting | High cost, poor visibility, no help with the night oxygen problem |
| Autonomous patrol routes | The link is slow and the farm is not ready to trust it |
| Machine learning that sets the schedule | The sensor and the clock are enough, and a person stays in charge |
| Solar tracking or panel cleaning robots | A monthly wash does the same job for almost nothing |
| App store apps | One web page covers every phone |
| Oxygen cylinders or pure oxygen | Expensive, dangerous to store, against the cost goal |
| Thrusters on the reserve unit | It is placed once and stays. Motors and wash are a wildlife risk for no gain |
| Anchors in the reserve | They damage the bed, so the unit moors to a supplied buoy instead |

What it does keep: a pump, a jet, a battery, a link, a schedule, and two warnings. That is the whole product.

---

## 19. Why this works, in one paragraph

A cage in Al Dhafra loses oxygen at night, and the tools that fix ponds do not fit a net in the sea. ShaBot fits the sea: it moves, so one unit serves four cages; it runs on sunlight and holds the night on a battery; it aims its jet where the fish are; and it is slow and quiet enough that the fish ignore it. The same pump and nozzle, smaller and fixed on a mooring, work in a mangrove channel where the tide stops. It costs 16,350 AED on a farm, or 9,550 AED in the reserve, and about 24 and 15 AED a night. The pilot sets the real numbers in sixteen weeks.
