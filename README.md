# ShaBot (Shawarma Bot)

**A solar-powered raft that keeps a sea cage breathing until dawn.**

Design proposal and pilot plan, Al Dhafra, UAE. December 2026.

---

## 1. The proposition

Sea cages in the Gulf go quiet at night. In summer the water holds about 5.3 mg/L of oxygen at full saturation, and fish take it down through the night. The lowest point comes before dawn. A still, warm, cloudy night is when a farm loses fish.

ShaBot is one machine that answers one question: how do you keep that cage from going still before dawn, in water you cannot pipe air into?

A 300 W pump takes water from 2 m and drives two Venturi injectors. The injectors pull air down a snorkel and shoot water and bubbles across the cage. A battery carries the night, and the sun refills it. Two small thrusters let one unit serve four cages instead of one.

**The numbers:**

| Item | Value |
| --- | --- |
| Night energy | 2.55 kWh |
| Solar fitted | 1,100 Wp, 28 to 60% margin |
| Oxygen into the cage | 1.5 to 2.5 kg per night |
| Share of night oxygen demand, 5 t cage | 20 to 30% |
| Build cost | 16,350 AED per unit |
| Cost per night | 24 AED |
| Cost per kg of oxygen | 10 to 16 AED |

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

ShaBot uses a pump and Venturi jets for cages and channels. It keeps the paddlewheel as the first choice for land ponds (section 8). The choice follows the setting, not a favourite technology.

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

## 4. Core design

### 4.1 Fixed jet head, no swivel

The head does not rotate. An underwater swivel adds a seal, a moving part and the first point to foul. Two nozzles are set at 15 to 30 degrees off horizontal, aimed across the cage, and fixed at installation. Same mixing, no joint.

### 4.2 Pump sized by pressure, not by watts

A Venturi injector needs about 1 bar (10 m of head) at its inlet to pull air well. A cheap sump pump gives flow, not head, and will not drive the injectors.

- Brushless DC pump, 300 W, rated 4.5 m3/h at 10 m head.
- Each injector receives 2.25 m3/h, which is 37 L/min. That is inside the working range of a 1.5 inch injector.
- Two working injectors beat four starved ones. Do not add injectors to this pump.

### 4.3 Battery in a sealed underwater box

The pack sits underwater, because 48 to 50 °C air shortens LiFePO4 life and the sea does not. It charges to 90%, not 100%, which adds years.

- IP68 pressure-rated enclosure, potted cable glands, no service opening below the waterline.
- Leak sensor inside the box.
- Lifting tether, so one person can haul it up for service.
- A fuse and a DC breaker on every circuit, and an RCD on any AC charger.
- Written plan to lift the pack out before a storm.

### 4.4 Intake and aim

- Screen the intake so the approach speed stays under 0.15 m/s. This protects fish and turtles.
- Hold the intake 0.5 m off the seabed. It must not lift mud.
- Take water at 2 m and aim the jets slightly upward. This lifts cooler water into the cage. A jet aimed down pushes 36 °C surface water onto the fish, and warm water holds less oxygen.
- Aim along the cage, not at the net. Flow that hits the mesh scours it and returns as turbulence.

### 4.5 Flow in the cage

Bulk flow should stay between 0.1 and 0.2 m/s. Below that, nothing mixes. Above that, fish swim against the current all night and burn the oxygen the raft is making.

The controller keeps flow steady in two ways: the pump runs at a set speed, and during a move both thrusters hold a low idle instead of pulsing.

### 4.6 Biofouling

Barnacles and tube worms arrive in weeks in the Gulf. The design works with that:

- Wide-throat HDPE nozzles, no porous parts.
- Nozzles that unscrew by hand.
- Weekly check in month 1, then every two weeks.
- Sacrificial zinc anode, replaced every 6 months.
- Pump current is logged, so a clogged nozzle shows before the jet dies (section 10.5).

### 4.7 Electrical rules in salt water

A small DC leak in seawater makes an electric field, and fish avoid that patch of water. It also eats the anode and the pump.

- One isolated ground point per unit. Not two.
- An insulation test on every assembly before it enters the water.
- Fuses sized to the cable, not to the pump.
- 4 mm2 cable on the pump run up to 10 m, so the drop stays under 3%. At 48 V and 7 A, 10 m of 4 mm2 loses about 60 W, or 2.5% of load.
- A leak sensor in the battery box, wired to the alarm.

### 4.8 Solar rules

- Bypass diodes, so one shaded cell does not pull a string down. A mast shadow can cost 20 to 30%.
- Panels clear of the antenna and the frame.
- Monthly clean. Dust and salt haze are silent losses, and the dashboard compares output with expected yield to catch them.

### 4.9 Design rules that protect the result

| Rule | Type | What it saves |
| --- | --- | --- |
| Run to the sensor, not to the clock | Software | Up to 0.75 kWh a night |
| Start two hours after the last feed | Software | Covers the worst hour after a feed |
| Hold a 20% battery floor and drop to low power | Software | The pump survives to dawn |
| Keep bulk flow at 0.1 to 0.2 m/s | Software and pump setting | Fish do not burn energy fighting the jet |
| Aim jets along the cage, slightly upward | Hardware | Cooler water in the cage, no net scour |
| Rubber mounts on pump and thrusters | Hardware | Less noise, less startle |
| One ground point and an insulation test | Hardware | No electric field, no corrosion |
| 4 mm2 cable and bypass diodes | Hardware | 5 to 30% of the energy budget |
| Probe mid-cage at 2 m, cleaned monthly | Hardware | Honest oxygen readings |

---

## 5. Moving without an anchor

An anchored raft serves one spot. A raft with thrusters serves a whole farm. One unit across four cages costs a quarter of four units.

### 5.1 Thrusters

- Two ducted thrusters, 50 W each, at 45 degrees at the rear corners.
- Together they give forward, backward and turn. No rudder, no parts in the water stream.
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
5. **Reserve mode.** In a mangrove channel, speed drops to 0.1 m/s and a depth limit keeps the raft off the bed.
6. **Manual only.** The raft never drives itself. A person holds the button.

### 5.3 Energy cost of movement

A 15 minute move at 100 W uses 25 Wh, or 1% of the night budget. Movement is cheap. Holding position against a current is not, so the raft drifts between moves.

### 5.4 Fish and the raft

A scared fish burns more oxygen. That is the problem ShaBot exists to solve, so stress is a performance issue, not a comfort issue.

- **Constant slow motion.** Fish startle at changes, not at steady motion. The thrusters keep a low idle through a move, with no stop-start bursts and no sudden reverse.
- **Noise stopped at the source.** Most noise travels through the frame, not the water. Pump and thrusters sit on rubber or silicone mounts, and the pump is brushless.
- **Habituation.** The raft visits the target cage at the same time for two days before it is needed. Fish learn a regular visitor is harmless.
- **Paired with feeding.** Run it at feed time. Food beats fear, and within a week the raft becomes a cue for food.
- **Driven with the current.** Approach from down-current so the raft drifts in. Propellers sit just below the surface, above the shoal at 2 to 4 m.

No strobe and no underwater light. One shielded marker light on top, for boats.

Measured in the pilot: feed intake, and the time the shoal takes to re-form. If the shoal scatters for more than 60 seconds, the speed cap drops.

---

## 6. Energy

### 6.1 Where the energy goes, farm unit

| Load | Power | Hours | Energy |
| --- | --- | --- | --- |
| Pump | 300 W | 8.0 | 2.40 kWh |
| Radio and controller | 5 W | 24.0 | 0.12 kWh |
| Thrusters | 100 W | 0.25 | 0.03 kWh |
| **Total** | | | **2.55 kWh** |

A quiet night, with the sensor override, uses about 1.8 kWh.

### 6.2 Supply and margin

| Item | Value |
| --- | --- |
| Solar fitted | 2 x 550 W = 1,100 Wp |
| Sun hours, yearly average | 5.2 |
| System derate, clean panels | 0.75 |
| Daily yield, clean | 1.1 x 5.2 x 0.75 = 4.29 kWh |
| After charge loss of 5% | 4.07 kWh |
| Daily use | 2.55 kWh |
| Margin, clean panels | 60% |
| Derate with heavy dust, 0.60 | 3.43 kWh, 3.26 after charge |
| Margin, dusty panels | 28% |

Two panels cover the night in summer and winter. A third panel is needed only for 10 hour nights or a north-facing site.

### 6.3 Battery

| Item | Value |
| --- | --- |
| Pack | 48 V, 80 Ah, 3.84 kWh |
| Usable at 80% depth of discharge | 3.07 kWh |
| Night load | 2.55 kWh |
| Spare | 0.5 kWh |
| Low-power floor | 20% state of charge, pump drops to 150 W |

### 6.4 Reserve unit

| Item | Value |
| --- | --- |
| Pump | 180 W for 6 hours = 1.08 kWh |
| Radio | 0.12 kWh |
| Total | 1.20 kWh |
| Solar | 600 Wp, 2.34 kWh clean, 2.22 after charge |
| Margin | 85% |
| Battery | 48 V, 40 Ah, 1.92 kWh |

---

## 7. Oxygen: targets and physics

Water at 36 °C and 44 PSU holds about 5.3 mg/L at full saturation. Air cannot push it above that, so the targets follow from the water, not from ambition.

| Setting | Value |
| --- | --- |
| Pump on | below 4.0 mg/L |
| Pump off | above 4.8 mg/L |
| Dawn minimum target | 4.0 mg/L |
| Alarm | below 3.5 mg/L |

### Mass balance for a 5 tonne cage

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

## 8. Where a paddlewheel wins

For land ponds, raceways and lined tanks, a solar paddlewheel is the first choice. It moves the whole pond in a circle and gives the most oxygen per kWh.

| Setting | Primary machine |
| --- | --- |
| Land pond or raceway | Solar paddlewheel |
| Floating sea cage | Pump and Venturi jet (ShaBot Farm) |
| Mangrove channel | Pump and Venturi jet (ShaBot Reserve) |

On a cage, a small splash impeller is a useful add-on to break the surface film. It stays small. It is not the main machine.

---

## 9. Control schedule

Run at night. The dangerous window is 2 to 6 am, not the afternoon.

| Time | Action | Why |
| --- | --- | --- |
| 22:00 to 06:00 | Pump on, full power | Oxygen falls all night and reaches its low point before dawn |
| 13:00 to 16:00 | Pump off by default | Algae make oxygen in the afternoon, so oxygen is usually at its highest |
| Any time | Pump on if the sensor reads under 4.0 mg/L | Covers a calm, cloudy day or a heavy feed |

### 9.1 Three software overrides

The clock is the fallback, not the boss.

1. **Sensor beats clock.** If oxygen is above 4.8 mg/L at 1 am, the pump drops to 150 W. That saves up to 0.75 kWh. It never stops, because a late-night crash costs more than the power it saves.
2. **Feed shift.** When the farm logs a feed, the start moves to two hours after that feed, where oxygen demand peaks.
3. **Battery floor.** At 20% charge the pump drops to 150 W on a schedule that reaches sunrise. It does not run flat at 5 am.

Four alarms: pump current low, battery low, link lost, dawn oxygen under 3.5 mg/L.

---

## 10. Link, dashboard and warnings

### 10.1 How the raft talks to the farm

The raft is a node on the mobile network. Nothing exotic.

| Part | Role | Cost |
| --- | --- | --- |
| 4G module and SIM | Data to the server | 300 AED, plus 50 AED per month |
| Controller (ESP32 or small SBC) | Runs the safety rules, drives pump and thrusters | 400 AED |
| GPS and compass | Position and heading | 200 AED |
| Server and broker | Holds state, pushes to the browser | Free tier to start |
| Dashboard | A web page, works on a phone | Included |

Data moves over MQTT, built for slow links. A command arrives in 300 to 600 ms. That is fine for slow driving, and it is why the raft never drives itself.

**Where 4G is weak:** behind mangroves, or far offshore.

- A 5 dB antenna on a short mast solves most cases.
- The raft keeps its full schedule and logs when the link drops. It does not stop working.
- For the reserve, a LoRa link to the ranger post carries position and alarms. No video, no remote driving.

The raft works with no link at all. The link adds control and visibility.

### 10.2 The dashboard

One page, built for a phone on a boat.

- Live map: the raft, the cage outline, the channel, a no-go ring around the net.
- Drive pad: hold an arrow to move, release to stop. Speed bar the admin can cap.
- State: battery, solar input, pump state, oxygen, depth, signal.
- Alarms: low oxygen, low battery, blocked intake, link lost, raft near the fence, bad forecast.
- Log: CSV of the night, for a buyer or an inspector.
- Morning report: one button, one page PDF.
- Two roles: owner and worker. A worker can drive and acknowledge alarms. Only the owner changes the fence or the schedule.

### 10.3 Cage size: how the raft learns it

Three methods, in order of cost.

**A. Typed in. Free, exact, 10 seconds.**
The farm enters length, width and depth from the cage spec, and the dashboard draws the box. Every cage in a farm is a known size, so this is the honest default.

**B. Sonar sweep. 700 AED, one 20 minute sweep.**
A single-beam sonar measures the distance to the net. The raft turns slowly and measures 8 headings, which gives the wall distances around it. The outline is then measured, not guessed. It also keeps the raft off the net every night. Accuracy is plus or minus 0.3 m.

**C. Camera and printed tags. 300 AED, needs clear water.**
Markers on the four corners, read by a downward camera. Accurate, but Gulf water is often green, so this stays a later option.

No method needs a diver or a survey. The farm types the size, the sonar checks it, and the fence protects the net.

### 10.4 What the farm gets

- Move the raft to the cage that needs it tonight, from the office or the boat.
- See the night's oxygen curve beside the neighbour cage.
- Prove aeration to a buyer or an inspector with an exported log.
- One unit across four cages instead of four units.

### 10.5 Two warnings before the problem

Both use data the raft already records. Neither adds a job to the machine.

**Night forecast.** At 16:00 the dashboard names the cage most at risk tonight. The raft reads free weather data (wind, cloud, air temperature) and compares the last three nights of its own oxygen curve. Calm, warm, cloudy nights are the bad ones. The farm moves the unit before the risk, not after the alarm. Target: right on 70% of bad nights, with no more than one false alarm a week.

**Fouling from pump current.** A blocked nozzle means less water for the same motor effort. The controller logs current at a fixed speed. When current falls 10% below the clean baseline, the dashboard says "clean the nozzle on unit 2". No new sensor, no guesswork. Target: the alert comes before the jet falls below 70% of clean flow.

Neither warning changes the schedule by itself. A person decides.

### 10.6 Probe rules

A wrong reading is worse than no probe, because the raft then acts on a lie.

- Mount it mid-cage at 2 m, not in the jet and not in a dead corner.
- Clean it monthly. Biofilm on the membrane is the usual cause of a low reading.
- Check it against a handheld meter each month.
- If it fails, the raft falls back to the fixed clock and says so on the dashboard.

---

## 11. Cost

### 11.1 Build, farm unit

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

### 11.2 Running cost

| Item | Cost |
| --- | --- |
| SIM data | 50 AED per month |
| Probe membrane and calibration | 20 AED per month |
| Cleaning and checks, 2 hours | 100 AED per month |
| Zinc anode | 40 AED per year |
| **Season of 4 months** | **about 700 AED** |

### 11.3 Cost per night and per kg of oxygen

| Item | Value |
| --- | --- |
| Capital, 16,350 AED over 1,000 nights | 16.4 AED per night |
| Battery replacement, 4,600 AED every 5 years | 4.6 AED per night |
| Running cost | 3.0 AED per night |
| **All in** | **24 AED per night** |
| Oxygen delivered, 1.5 to 2.5 kg | 10 to 16 AED per kg |

A 5 tonne cage of fish at 25 AED per kg is 125,000 AED. One unit costs 16,350 AED, and it serves four cages. That is about 3% of the fish it protects.

---

## 12. Permits and wildlife

Marawah is a UNESCO biosphere reserve. The unit deploys there only with written approval.

- Apply to the Abu Dhabi Environment Agency before deployment.
- Get mooring approval, even for a moving unit, and report its route.
- No anchoring in seagrass. The reserve unit drifts and drives, and drops no anchor.
- Mark the unit for boats, with a reflective band and a shielded light.
- Shroud the intake and every propeller, and keep the approach speed under 0.15 m/s.
- Cap speed at 0.1 m/s in reserve channels.
- Removal plan: unit and battery leave the water at the end of the trial.
- Share data with the reserve rangers. That is part of the value to them.

---

## 13. Build and pilot

### 13.1 Build, weeks 0 to 4

1. Buy the pump, injectors, panels, battery and controller.
2. Bench test: flow, head, air draw, current, cable drop, oxygen transfer.
3. Assemble one farm unit. Insulation test before it enters the water.

Pass mark: 4.5 m3/h at 10 m head, transfer above 1.2 kg O2 per kWh, cable drop under 3%.

### 13.2 Pilot, weeks 5 to 16

Three months, one farm, one reserve channel.

| Step | Time | What we do | What proves it worked |
| --- | --- | --- | --- |
| Cage trial | Weeks 5 to 9 | Run in one cage. Log oxygen at 1 m and 3 m against a control cage. | Dawn oxygen at least 0.8 mg/L higher than the control on calm nights |
| Energy check | Weeks 5 to 9 | Log battery state and energy use each night. | Battery above 20% every dawn, night use under 2.6 kWh |
| Link test | Weeks 5 to 9 | Drive it daily from the dashboard. Log commands, delay and drops. | 95% of commands act, raft stops within 5 seconds of a lost link |
| Move test | Weeks 6 to 9 | Move it between two cages each week. | A move under 15 minutes, fence never touched |
| Fish test | Weeks 6 to 9 | Record feed intake and shoal behaviour after each move. | No fall in feed intake, shoal re-forms within 60 seconds |
| Forecast test | Weeks 7 to 11 | Compare each 16:00 warning with the night that followed. | 70% of bad nights called, one false alarm a week at most |
| Reserve trial | Weeks 10 to 13 | Quiet unit in one mangrove channel, with rangers. | No wildlife incident, rangers report flow at the channel mouth |
| Cost check | Week 14 | Compare real spending with section 11. | Within 15% of estimate |
| Report | Week 16 | Cost per kg of oxygen, uptime, fouling rate, maintenance minutes. | Numbers a farm can price |

### 13.3 What the report shows

Pump uptime against scheduled hours, oxygen gain at dawn, battery state at dawn, kWh per night, kg of oxygen per kWh, AED per kg of oxygen, command success rate, feed intake after a move, forecast accuracy, maintenance minutes per month, fouling rate, and any wildlife incident.

---

## 14. Risks

| Risk | Effect | Response |
| --- | --- | --- |
| Pump gives flow but no head | Injectors pull no air | Pressure-rated pump, curve checked at the duty point |
| Dust and heat cut solar yield | Battery dies before dawn | Bypass diodes, monthly clean, output against expected, 28% minimum margin |
| Raft drifts into the net | Damage, escape | Sonar fence, 1.5 m stop, slow speed cap |
| Fish stress from motion or current | Higher oxygen demand, lower feed intake | Constant slow motion, rubber mounts, habituation, 0.1 to 0.2 m/s |
| Hot surface water pushed down | Warmer cage, less oxygen held | Intake at 2 m, jets slightly upward |
| DC leak in seawater | Electric field, fish avoid the area, corrosion | One ground point, insulation test, leak sensor |
| Weak signal at the farm | No remote control | Antenna on a mast, local schedule keeps the raft working |
| Lost link while moving | Raft keeps going | Hard stop after 5 seconds with no command |
| Bad forecast | Wrong night, wasted move | Two nights of history before any warning, one false alarm a week ceiling |
| Wrong probe reading | The raft acts on bad data | Probe mid-cage, cleaned and checked monthly, fallback to the clock |
| Biofouling of nozzles | Weak jet | Wide-throat nozzles, current watch, weekly check in month 1 |
| Battery leak or loss in a storm | Cost and pollution | Sealed box, leak sensor, tether, removal plan |
| No permit | Deployment stopped | Apply early, never deploy before approval |
| Farm expects a full oxygen supply | Disappointment | State the mass balance in the first meeting |

---

## 15. Why this works, in one paragraph

A cage in Al Dhafra loses oxygen at night, and the tools that fix ponds do not fit a net in the sea. ShaBot fits the sea: it moves, so one unit serves four cages; it runs on sunlight and holds the night on a battery; it aims its jet where the fish are; and it is slow and quiet enough that the fish ignore it. It costs 16,350 AED, or about 24 AED a night, and it delivers 1.5 to 2.5 kg of oxygen to the cage at dawn, when it matters. The pilot sets the real numbers in sixteen weeks.
