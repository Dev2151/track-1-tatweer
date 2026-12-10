# ShaBot (Shawarma Bot)

A solar-powered floating pump and Venturi aerator for sea cages and mangrove channels in Al Dhafra, UAE.

**From still water to steady oxygen.** A strategic project proposal. Concept document | December 2026.

---

## 1. Summary

ShaBot is a small floating raft. A DC pump pulls water from 2 m depth and pushes it through two Venturi injectors. Each injector pulls air down a snorkel and shoots a horizontal jet of water and bubbles across the cage. The raft runs at night on a battery that the sun charges by day.

It has no anchor. Two small ducted thrusters move it, so one unit serves four cages in a season. The farm drives it from a web dashboard over the mobile network, and sees its position, battery and oxygen on the same page.

It also warns the farm before a bad night, and it tells the farm when the nozzle needs a clean.

It does one job. It keeps a cage or a channel from going still and stale in the hours before dawn, when oxygen is lowest.

**Headline numbers:**

| Item | Value |
| --- | --- |
| Night energy | 2.55 kWh |
| Solar fitted | 1,100 Wp |
| Energy margin | 28 to 60%, depending on dust |
| Oxygen delivered to a cage | 1.5 to 2.5 kg per night |
| Cover of night oxygen demand, 5 t cage | 20 to 30% |
| Build cost per unit | 16,250 AED |
| Cost per night, all in | about 25 AED |
| Cost per kg of oxygen | about 10 to 20 AED |

**What it is not:**

- It is not a replacement for tidal exchange. The sea still does most of the work.
- It is not cheaper than a shore connection. If a farm has power on the walkway, use it.
- It is not the most efficient aerator per kWh. Paddlewheels and fine diffusers beat it. They also fail in this setting (section 3).
- It does not make millions of fine bubbles. Venturi bubbles are 0.5 to 3 mm. That is coarse, and it is enough to move gas and water.

---

## 2. The engineering position

Air stones and fine-pore diffusers give the best oxygen transfer per kWh. They do not suit this site:

- They clog in 2 to 3 weeks in warm, salty, biofouling water. Clogged pores raise back pressure and burn out the blower.
- They need a blower that loses efficiency as the diffuser fouls.
- They make no horizontal current. In a cage, water 2 m away stays still.

Paddlewheels are the best aerator for a shallow pond. They do not suit a sea cage:

- In a net cage, a surface paddlewheel throws water out through the mesh. The fish sit 2 to 4 m down, where nothing changes.
- Above-water motors, gearboxes, bearings and shafts in 45 PSU salt air and desert dust seize without constant greasing.
- Exposed blades at the surface are a hazard for turtles, dugongs and birds. They are also loud.

So ShaBot uses a pump and Venturi jets for cages and channels, and a paddlewheel for land ponds (section 7b). This is a choice of tool for a setting. It is not a claim that Venturi is the best aerator.

---

## 3. Comparison

| Method | Oxygen per kWh | Clog or wear risk | Works in a net cage | Works in a mangrove channel |
| --- | --- | --- | --- | --- |
| Paddlewheel | High, 1.5 to 2.5 kg/kWh | High: shafts, bearings, salt, sand | No: water escapes through the mesh | No: blades and noise harm wildlife |
| Fine diffuser and blower | High, 1.5 to 3.0 kg/kWh | Very high: pores clog in weeks, blower burns out | Partly: vertical bubbles only | Partly: no horizontal flow |
| Coarse rubber slit hose | Medium, 1.0 to 2.0 kg/kWh | Low to medium | Partly: vertical only | Partly |
| Pump and Venturi jet (ShaBot) | Low to medium, 1.2 to 1.8 kg/kWh | Low: one impeller, wide nozzles | Yes | Yes |

Figures are ranges from standard aquaculture aeration practice, at 2 to 4 m depth. The pilot measures the real number for the chosen nozzle.

---

## 4. Core design

### 4.1 Fixed jet head, no swivel

The nozzle head does not rotate. An underwater swivel adds a seal, a moving part and the first point that fouls. ShaBot uses 2 fixed nozzles set at 15 to 30 degrees off horizontal, aimed across the cage. The aim is set at installation. This gives the same mixing with no joint.

### 4.2 Pump sized by pressure, not by watts

A Venturi injector needs about 1 bar (10 m of head) at its inlet to pull air well. A cheap submersible sump pump gives flow, not head. It will not drive the injectors.

- Pump: brushless DC, 300 W, rated 4.5 m3/h at 10 m head.
- Each injector receives 2.25 m3/h, which is 37 L/min. That is inside the working range of a 1.5 inch injector.
- Two working injectors beat four starved ones. Do not add injectors to this pump.

### 4.3 Battery in a sealed underwater box

Keep the battery underwater, because 48 to 50 °C air shortens LiFePO4 life. The sea keeps it cool. Charge to 90%, not 100%, to add years to the pack.

- IP68 pressure-rated enclosure and potted cable glands. No service opening below the waterline.
- A leak sensor inside the box.
- A lifting tether, so one person can haul it up for service.
- A fuse and a DC breaker on every circuit, and an RCD on any AC charger.
- A written plan to lift the pack out before a storm.

### 4.4 Intake and aim

- Screen the intake so the approach speed stays under 0.15 m/s. That protects fish and turtles.
- Raise the intake 0.5 m off the seabed. It must not lift mud.
- Take water at about 2 m, and aim the jets slightly upward. This lifts cooler water into the cage. A jet aimed down pushes 36 °C surface water onto the fish, and warm water holds less oxygen.
- Aim the jets along the cage, not at the net. Flow that hits the mesh scours it and returns as turbulence in the cage.

### 4.5 Water flow in the cage

Bulk flow through the cage should stay between 0.1 and 0.2 m/s. Below that, nothing mixes. Above that, fish swim against the current all night and burn the oxygen the raft is making.

The controller holds this in two ways:

- The pump runs at a set speed, so flow does not surge.
- During a move, both thrusters hold a low idle instead of pulsing on and off.

The target is measured once in the pilot with a cheap flow meter, then fixed for that cage size.

### 4.6 Biofouling

Barnacles and tube worms arrive in weeks in the Gulf. The design works with that:

- Wide-throat HDPE nozzles, with no porous parts.
- Nozzles that unscrew by hand.
- A weekly check in month 1, then every two weeks.
- A sacrificial zinc anode, replaced every 6 months.
- The pump current is watched, so a clogged nozzle shows up before the jet dies (section 9.5).

### 4.7 Electrical rules in salt water

A small DC leak in seawater makes an electric field, and fish avoid that patch of water. It also eats the anode and the pump.

- One isolated ground point per unit. Not two.
- An insulation test on every assembly before it goes in the water.
- Fuses sized to the cable, not to the pump.
- Cable sized for current: 4 mm2 on the pump run up to 10 m, so the drop stays under 3%. At 48 V and 7 A, 10 m of 4 mm2 loses about 60 W. That is 2.5% of the load, and it is the reason for the cable size.
- A leak sensor in the battery box, wired to the alarm.

### 4.8 Solar rules

- Bypass diodes, so one shaded cell does not pull a string down. A mast shadow can cost 20 to 30%.
- Panels mounted clear of the antenna and the frame.
- Monthly clean. Salt haze and dust are silent losses, and the dashboard compares output with expected yield to catch them.

### 4.9 Design rules that protect the result

Each rule is cheap, and each one decides whether the pilot shows a gain.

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

An anchored raft serves one spot. A raft with thrusters serves a whole farm. That is the difference between one unit per cage and one unit per farm.

### 5.1 Thrusters

- Two ducted thrusters, about 50 W each, mounted at 45 degrees at the rear corners.
- Together they give forward, backward and turn. No rudder, no moving parts in the water stream.
- Shrouded propellers with a 5 mm mesh guard. Nothing exposed.
- Maximum speed set at 0.2 m/s in firmware. This is slow by design. It is slower than a fish can swim away from.
- Thrust ramps up over 1 second and down over 1 second. No sudden surge near a shoal.

At 0.2 m/s the raft crosses a 20 m cage in under two minutes. A full move between cages takes 5 to 10 minutes.

### 5.2 Safety rules in the firmware

These rules are in the controller, not in the dashboard. A lost link must not remove them.

1. **No command, no thrust.** If no command arrives for 5 seconds, thrust stops. The raft floats and waits.
2. **Cage fence.** The dashboard holds the cage outline. The controller refuses any command that would take the raft within 1.5 m of the net.
3. **Low battery, no move.** Below 30% charge, movement is refused and the raft stays put.
4. **Lost position, no move.** Without a GPS fix, movement is refused.
5. **Reserve mode.** In a mangrove channel, maximum speed drops to 0.1 m/s and the depth limit stops the raft from touching the bed.
6. **Manual only.** The raft never drives itself. A person holds the button.

### 5.3 What this costs in energy

A move of 15 minutes at 100 W uses 25 Wh. That is 1% of the night budget. Movement is cheap. Holding position against current is not, so the raft drifts and only drives when someone moves it.

### 5.4 Fish and the raft

A scared fish burns more oxygen. That is the exact problem ShaBot exists to solve, so stress is not a comfort issue here. It is a performance issue.

Five design answers:

- **Constant slow motion.** Fish startle at changes, not at steady motion. The thrusters keep a low idle through a move, with no stop-start bursts and no sudden reverse.
- **Stop the noise at the source.** Most noise travels through the frame, not the water. The pump and thrusters sit on rubber or silicone mounts, and the pump is brushless.
- **Habituation.** The raft visits the target cage at the same time for two days before it is needed. Fish learn a regular visitor is harmless within days.
- **Pair it with feeding.** Run the raft at feed time. Food beats fear, and within a week the raft becomes a cue for food.
- **Drive with the current.** Approach from down-current, so the raft drifts in. Keep the propellers just below the surface, above the shoal at 2 to 4 m.

No strobe and no underwater light. One shielded marker light on top, for boats only.

These are measured in the pilot: feed intake, and how long the shoal takes to re-form after a move. If the shoal scatters for more than 60 seconds, the speed cap drops.

---

## 6. Energy budget

### 6.1 Where the energy goes, farm unit

| Load | Power | Hours | Energy |
| --- | --- | --- | --- |
| Pump | 300 W | 8.0 | 2.40 kWh |
| Radio and controller | 5 W | 24.0 | 0.12 kWh |
| Thrusters | 100 W | 0.25 | 0.03 kWh |
| **Total** | | | **2.55 kWh** |

With the sensor-led override, a quiet night uses about 1.8 kWh instead.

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
| Derate with heavy dust, 0.60 | yield 3.43 kWh, 3.26 after charge |
| Margin, dusty panels | 28% |

So two panels cover the night in summer and winter, with margin. A third panel is needed only for 10 hour nights or for a north-facing site.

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
| Pump | 180 W, 6 hours = 1.08 kWh |
| Radio | 0.12 kWh |
| Total | 1.20 kWh |
| Solar | 600 Wp, yield 2.34 kWh clean, 2.22 after charge |
| Margin | 85% |
| Battery | 48 V, 40 Ah, 1.92 kWh |

---

## 7. Oxygen targets and limits

Water at 36 °C and 44 PSU holds about 5.3 mg/L of oxygen at full saturation. Air cannot push it above that. The control targets follow from this.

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
| Oxygen that stays in the cage, 50 to 60% | 1.5 to 2.5 kg |
| Share of night demand covered | 20 to 30% |

This is the claim ShaBot makes. It buys time and breaks the hot still layer. It does not supply all the oxygen. A cage still needs tidal flow, and stocking density still matters.

---

## 7b. Where a paddlewheel wins

For land ponds, raceways and lined tanks, a solar paddlewheel is the first choice. It moves the whole pond in a circle and adds the most oxygen per kWh.

| Setting | Primary machine |
| --- | --- |
| Land pond or raceway | Solar paddlewheel |
| Floating sea cage | Pump and Venturi jet (ShaBot Farm) |
| Mangrove channel | Pump and Venturi jet (ShaBot Reserve) |

On a cage, a small splash impeller is a useful add-on to break the surface film. It stays small. It is not the main machine.

---

## 8. Control schedule

Run at night. The dangerous window is 2 to 6 am, not the afternoon.

| Time | Action | Why |
| --- | --- | --- |
| 22:00 to 06:00 | Pump on, full power | Oxygen falls all night and reaches its low point before dawn |
| 13:00 to 16:00 | Pump off by default | Algae make oxygen in the afternoon, so oxygen is usually at its highest |
| Any time | Pump on if the sensor reads under 4.0 mg/L | Covers a calm, cloudy day or a heavy feed |

### 8.1 Three software overrides

The clock is the fallback, not the boss.

1. **Sensor beats clock.** If oxygen is above 4.8 mg/L at 1 am, the pump drops to half power, 150 W. That saves up to 0.75 kWh a night. It never stops, because a late-night crash costs more than the power it saves.
2. **Feed shift.** When the farm logs a feed, the start time moves to two hours after that feed. Oxygen demand peaks in that window.
3. **Battery floor.** At 20% charge the pump drops to 150 W and a schedule that will last until sunrise. It does not run flat at 5 am.

Four alarms: pump current low, battery low, link lost, and dawn oxygen under 3.5 mg/L.

---

## 9. Link and dashboard

### 9.1 How the raft talks to the farm

Nothing exotic. The raft is a node on the mobile network.

| Part | Role | Cost guide |
| --- | --- | --- |
| 4G module and SIM | Sends data to the server | 300 AED, plus about 50 AED per month |
| Controller (ESP32 or small SBC) | Runs the safety rules, drives the pump and thrusters | 400 AED |
| GPS and compass | Position and heading on the map | 200 AED |
| Server and broker | Holds state, pushes to the browser | Free tier to start |
| Dashboard | A web page, works on a phone | Included |

Data moves over MQTT, a light message protocol built for slow links. A command takes about 300 to 600 ms to arrive. That is fine for slow driving, and it is why the raft never drives itself.

**Where 4G is weak:** in a channel behind mangroves, or far offshore. Add one of these:

- A 5 dB antenna on a short mast. Cheap, and it solves most cases.
- A local fallback: the raft keeps its schedule and logs when the link drops. It does not stop working.
- For the reserve, a LoRa link to the ranger post at the channel mouth, for position and alarms only. No video, no remote driving.

The raft must be useful with no link at all. The link adds control and visibility. It is not the heart of the unit.

### 9.2 The dashboard

One page, built for a phone on a boat.

- Live map: the raft, the cage outline, the channel, and a no-go ring around the net.
- Drive pad: hold an arrow to move, release to stop. A speed bar that the admin can cap.
- State: battery, solar input, pump on or off, oxygen, depth, signal strength.
- Alarms: low oxygen, low battery, blocked intake, link lost, raft near the fence, bad night forecast.
- Log: download a CSV of the night, so a farm can show it to a buyer or an inspector.
- Morning report: one button that makes a one-page PDF of the night.
- Two roles: owner and worker. The worker can drive and acknowledge alarms. Only the owner changes the fence or the schedule.

### 9.3 Cage size: how the raft learns it

Three ways. Start with the first, and add the second when the farm will pay for it.

**A. Type it in. Free, exact, done in 10 seconds.**
The farm enters length, width and depth from the cage spec. The dashboard draws the box. This works because every cage in a farm is a known size.

**B. Sonar sweep. About 700 AED, plus a 20 minute sweep.**
A single-beam sonar measures the distance to the net. The raft turns slowly on the spot and measures 8 headings. That gives the wall distances around it, so the outline is measured, not guessed. It also keeps the raft off the net every night. Accuracy is about plus or minus 0.3 m, which is enough.

**C. Camera and printed tags. About 300 AED, needs clear water.**
Printed markers on the four corners, read by a downward camera. Accurate, but Gulf water is often green. Keep this as a later option.

No method needs a diver or a survey. The farm types the size, the sonar checks it, and the fence protects the net.

### 9.4 What the farm does with it

- Move the raft to the cage that needs it tonight, from the office or the boat.
- See the night's oxygen curve next to the neighbour cage.
- Prove aeration to a buyer or an inspector with an exported log.
- Run one unit across four cages instead of buying four units.

### 9.5 Two warnings before the problem

Both use data the raft already records. Neither adds a new job to the machine.

**Night forecast.** At 16:00 the dashboard says which cage looks worst tonight. The raft reads free weather data (wind speed, cloud cover, air temperature) and compares the last three nights of its own oxygen curve. Calm, warm, cloudy nights are the bad ones, because nothing mixes the water. The farm then moves the unit before the risk, not after the alarm.

Target for the pilot: the 16:00 warning is right on 70% of bad nights, and it does not cry wolf more than once a week.

**Fouling from pump current.** A partly blocked nozzle means less water for the same motor effort. The controller logs motor current at a fixed speed. When current falls 10% below its clean baseline, the dashboard says "clean the nozzle on unit 2". No new sensor, no guesswork.

Target for the pilot: the alert comes before the jet drops below 70% of its clean flow.

Neither warning changes the pump schedule by itself. A person decides. That keeps the one job under human control.

### 9.6 Probe rules

A wrong reading is worse than no probe, because the raft then acts on a lie.

- Mount it mid-cage at about 2 m, not in the jet and not in a dead corner.
- Clean it monthly. Biofilm on the membrane is the usual cause of a low reading.
- Check it against a handheld meter each month.
- If it fails, the raft falls back to the fixed clock and says so on the dashboard.

---

## 10. Cost

### 10.1 Farm unit

Indicative parts cost, VAT left out. Each line is confirmed with a supplier quote before the build. Expect plus or minus 15%.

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

Without the DO probe: 14,950 AED. Without thrusters and sonar too, for a single fixed cage: 12,800 AED. With no battery at all, on walkway power: 9,100 AED.

### 10.2 Running cost

| Item | Cost |
| --- | --- |
| SIM data | 50 AED per month |
| Probe membrane and calibration | 20 AED per month |
| Cleaning and checks, 2 hours a month | 100 AED per month |
| Zinc anode | 40 AED per year |
| **Season of 4 months** | **about 700 AED** |

### 10.3 Cost per night and per kg of oxygen

| Item | Value |
| --- | --- |
| Capital, 16,350 AED | 1,000 nights over 5 years, 200 nights a year |
| Capital per night | 16.4 AED |
| Battery replacement, 4,600 AED every 5 years | 4.6 AED per night |
| Running cost | 3.0 AED per night |
| **All in** | **about 24 AED per night** |
| Oxygen delivered, 1.5 to 2.5 kg | 10 to 16 AED per kg |

For context, a 5 tonne cage of fish at 25 AED per kg is 125,000 AED. One unit costs 16,350 AED. It serves four cages, so the cost is about 3% of the fish it protects.

---

## 11. Permits and wildlife

Marawah is a UNESCO biosphere reserve. The project deploys there only with written approval.

- Apply to the Abu Dhabi Environment Agency before deployment.
- Get mooring approval, even for a moving unit, and report its route.
- No anchoring in seagrass. The reserve unit drifts and drives, and does not drop an anchor.
- Mark the unit for boats, with a reflective band and a shielded light.
- Shroud the intake and every propeller, and keep the approach speed under 0.15 m/s.
- Cap speed at 0.1 m/s in reserve channels.
- Write a removal plan: the unit and its battery leave the water at the end of the trial.
- Share the data with the reserve rangers. That is part of the value to them.

---

## 12. Pilot

Three months, one farm, one reserve channel.

| Step | Time | What we do | What proves it worked |
| --- | --- | --- | --- |
| 1. Bench test | Week 1 | Build one unit. Measure flow, air draw, current, cable drop and oxygen transfer at the duty point. | Pump meets 4.5 m3/h at 10 m head. Transfer above 1.2 kg O2 per kWh. Drop under 3%. |
| 2. Cage trial | Weeks 2 to 6 | Run in one cage. Log oxygen at 1 m and 3 m depth against a control cage. | Dawn oxygen at least 0.8 mg/L higher than the control on calm nights. |
| 3. Energy check | Weeks 2 to 6 | Log battery state each dawn and energy used each night. | Battery above 20% every dawn. Night use under 2.6 kWh. |
| 4. Link test | Weeks 2 to 6 | Drive it daily from the dashboard. Log commands, delay and dropped links. | 95% of commands arrive and act. The raft stops within 5 seconds of a lost link. |
| 5. Move test | Weeks 3 to 6 | Move the unit between two cages each week. | A full move takes under 15 minutes, and the fence is never touched. |
| 6. Fish test | Weeks 3 to 6 | Record feed intake and shoal behaviour for an hour after each move. | No fall in feed intake, and the shoal re-forms within 60 seconds. |
| 7. Forecast test | Weeks 4 to 8 | Compare each 16:00 warning with what the night did. | 70% of bad nights were called, with one false alarm a week at most. |
| 8. Reserve trial | Weeks 7 to 10 | Quiet unit in one mangrove channel, with rangers. | No wildlife incident, and the rangers report flow at the channel mouth. |
| 9. Cost check | Week 12 | Compare real spending with section 10. | Within 15% of the estimate. |

Reported measures: pump uptime as a share of scheduled hours, oxygen gain at dawn, battery state at dawn, kWh used per night, kg of oxygen per kWh, AED per kg of oxygen, command success rate, feed intake after a move, forecast accuracy, maintenance minutes per month, fouling rate and any wildlife incident.

---

## 13. Risks

| Risk | Effect | Response |
| --- | --- | --- |
| Pump gives flow but no head | Injectors pull no air | Pressure-rated pump, curve checked at the duty point |
| Dust and heat cut solar yield | Battery dies before dawn | Bypass diodes, monthly clean, output compared with expected, 28% minimum margin |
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
| No permit | Deployment stopped | Apply early, and never deploy before approval |
| Farm expects a full oxygen supply | Disappointment | State the mass balance in the first meeting |

---

## 14. Next steps

1. Confirm the pump model, its curve and its price with a supplier in the UAE.
2. Measure oxygen transfer of the chosen injector at 1 bar, and measure bulk flow in a real cage.
3. Test the 4G signal at the two candidate sites, at surface level.
4. Confirm the fish weight and stocking density of one cage in Al Dhafra.
5. Confirm which agency approval each site needs, and how long it takes.
6. Run an insulation test on the first assembly, and log the result.
7. Agree who services the unit, how often, and at what cost.
