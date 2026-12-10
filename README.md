# ShaBot (Shawarma Bot)

**A solar-powered family of tools for sea cages and mangrove channels, through the night.**

Design proposal and pilot plan. Al Dhafra, UAE. December 2026.

---

## Contents

1. What this is, and what it is not
2. Four models, one ladder
3. Why not a paddlewheel, or a fine diffuser
4. Comparison
5. Core design
6. The power system
7. Grid-assisted mode, and the industrial unit
8. The optional aerator package
9. The mixing numbers
10. Movement, farm unit
11. Fish and wildlife
12. Dissolved oxygen, honestly
13. Where a paddlewheel wins
14. The reserve unit, in full
15. The scout unit
16. Control schedule
17. Link, dashboard and warnings
18. Where the efficiency is lost
19. Cost, farm unit
20. Permits and wildlife
21. Build and pilot
22. Risks
23. Scope: what is built, and what is refused
24. Schematics
25. Why this works

---

## 1. What this is, and what it is not

A sea cage in the Gulf stratifies at night. The surface cools, the deeper water stops moving, and the water at 3 m sits still while the fish use up the oxygen in it. A mangrove channel does the same, with less help from the tide.

ShaBot moves that water. It pulls it from depth and puts it back near the surface, where it can take oxygen from the air and from the algae. It runs at night, on sunlight stored in a battery, or on sunlight and shore power together.

**What it is not:** a machine that makes the oxygen a cage needs by itself. The aspirated jets add about 0.2 kg of oxygen a night. That is a mixing system, not an aerator. Where a farm wants kilograms, the aerator package in section 8 does that, and it needs shore power.

Not a replacement for tidal exchange. Not cheaper than a shore connection.

---

## 2. Four models, one ladder

Most open-sea cages are well flushed, so a mixing raft is fixing something that is not broken. What those farms lack is eyes at 4 am.

| Model | Job | Power | Build | Price to a farm |
| --- | --- | --- | --- | --- |
| **ShaBot Scout** | Watch one cage: oxygen, temperature, net photos | 20 W panel | 3,670 AED | 4,500 AED |
| **ShaBot Farm** | Mix four cages in rotation | Solar, 2,400 Wp | 24,500 AED towed, 25,950 driven | 30,000 AED |
| **ShaBot Farm Industrial** | Mix and aerate one cage hard, or hold a site | Solar plus shore power, 3,600 Wp and 5 kW grid | 47,800 AED | 55,000 AED |
| **ShaBot Reserve** | Mix one channel mouth | Solar, 3,300 Wp | 29,050 AED | Partnership, not a sale |

The ladder matters. The scout is affordable for every farm and earns trust. The raft covers four cages in rotation. The industrial unit is for the site that already has a cable and expects real aeration.

**Farm, headline:** 2 x 300 W pumps, 208 m3 a night, 4.95 kWh, 35 AED a night.

**Industrial, headline:** 2 x 800 W and 2 x 300 W pumps, 2,200 W, 17.6 kWh a night shared between solar and shore power, aerator package optional, 94 m3/h.

**Reserve, headline:** 800 W pump, 274 m3 a night, 6.52 kWh, 42 AED.

**Scout, headline:** 20 W panel, 12 V 6 Ah battery, about 5 AED a night.

### 2.1 A budget build

Two 500 AED pumps, two 550 W panels, an 80 Ah battery, same hull: 14,700 AED, and 67 m3 a night against 208. The full build is the one to quote.

---

## 3. Why not a paddlewheel, or a fine diffuser

A paddlewheel is the best aerator for a shallow pond. It is wrong here:

- A surface paddlewheel throws water out through the mesh in the top 30 cm. The fish sit 2 to 4 m down.
- Above-water motors and shafts in 45 PSU salt air and desert dust seize without constant greasing.
- Exposed blades harm turtles, dugongs and birds, and the splash is loud.

A fine diffuser and blower gives the best oxygen per kWh, and it is offered here as an option. It is not the default, for three reasons:

- Fine pores clog in 2 to 3 weeks in warm, salty, biofouling water. Clogged pores raise back pressure and burn out the blower.
- A blower without mixing bubbles straight up. Water 2 m to the side stays where it is.
- The blower is a 750 W load. A solar raft alone cannot carry it.

So the default ShaBot is pumps that move water, with a light air injection at the nozzle. The blower belongs to the industrial unit, where there is a cable.

---

## 4. Comparison

| Method | Oxygen per kWh | Water moved per kW | Clog or wear risk | Net cage | Reserve channel |
| --- | --- | --- | --- | --- | --- |
| Paddlewheel | 1.5 to 2.5 kg | High, surface only | High | No: water leaves through the mesh | No: blades and noise |
| Fine diffuser and blower | 1.5 to 3.0 kg | Very low | Very high | Partly: vertical only | Partly |
| Coarse slit hose and blower | 1.0 to 1.8 kg | Low | Medium | Yes, with a mixing jet | Yes |
| **Pump and aspirated jet (ShaBot)** | **0.3 to 0.8 kg** | **High, at depth** | **Low** | **Yes** | **Yes** |
| **Both together (industrial unit)** | **1.0 to 1.8 kg** | **High** | **Medium** | **Yes** | **Yes** |

---

## 5. Core design

### 5.1 Pumps, sized by flow and efficiency

A cheap 500 AED pump turns 15% of its electricity into water. A good DC pump turns 35%.

| Unit | Pumps | Flow | Electrical |
| --- | --- | --- | --- |
| Farm | 2 x 300 W | 26 m3/h | 600 W |
| Industrial | 2 x 800 W and 2 x 300 W | 94 m3/h | 2,200 W |
| Reserve | 1 x 800 W | 34 m3/h | 800 W |

Two pumps minimum everywhere, because a night machine that stops at 3 am is worthless.

### 5.2 Run window

Farm 00:00 to 08:00. Reserve 22:00 to 06:00. Industrial 22:00 to 06:00, in two stages: pumps only after 22:00, pumps and blower from 02:00, which is the low point.

### 5.3 Air injection

Each nozzle carries an aspirator ring, 6 L/min, drawn in by the jet. The industrial unit adds the blower package of section 8 on top.

### 5.4 Nozzle aim

- Farm: two 80 mm nozzles, aimed across the cage at 1.5 to 2.5 m depth, above or beside the shoal.
- Industrial: six nozzles in three directions, 90 degrees apart, so the cage gets a slow rotation and not one straight current.
- Reserve: four 75 mm nozzles along the channel, mid-depth, never at the bed.
- Fixed angle, 15 to 30 degrees off horizontal. No swivel: an underwater joint is a seal and the first thing to foul.
- Never at the net.

### 5.5 Intake

Screen the intake so approach speed stays under 0.15 m/s. Farm and industrial: 0.5 m off the bed, drawing at 3 m. Reserve: 2.5 m. Draw deep, discharge high.

### 5.6 Biofouling

Wide-throat HDPE nozzles that hand-unscrew. Weekly check in month 1, then fortnightly. Zinc anode every 6 months. Pump current is logged, so a blocked nozzle shows before the jet dies.

### 5.7 Electrical rules in salt water

One isolated ground point per unit, not two. Insulation test before anything enters the water. Fuses sized to the cable. 6 mm2 at the pumps, 10 mm2 from the panels, drop under 3%.

For any shore connection: 30 mA RCD on the cable, an isolator on the shore post, IP68 connectors, and the cable carried on floats so it never lies in the mud.

---

## 6. The power system

### 6.1 Four panels, tilted, each with its own controller

| Item | Value |
| --- | --- |
| Panels | 4 x 600 W bifacial = 2,400 Wp |
| Panel size | 2.28 x 1.13 m, 2.58 m2 each, 10.3 m2 in total |
| Tilt | 15 degrees, south facing, two rows of two |
| Rear gain off the water | 5 to 10% in bright light |
| Controllers | One MPPT per panel, 30 A each |
| Daily yield, clean | 9.24 kWh |
| Daily use | 4.95 kWh |
| Margin | 87% clean, 56% after heavy dust |

One panel per controller removes the biggest solar loss on a raft: one fouled panel dragging the others.

### 6.2 The hull

| Item | Value |
| --- | --- |
| Deck | 4.6 x 2.8 m, 12.9 m2 |
| Pontoons | 2 x 0.40 m diameter x 4.6 m HDPE |
| Lift | about 1,160 kg |
| Load on the water | about 400 kg |
| Draft | 0.14 m |
| Freeboard | 0.26 m |

The industrial unit gets a 5.6 x 3.2 m hull with 0.50 m pontoons, 1,800 kg of lift and a 650 kg load, because it carries twice the battery and twice the pumps.

### 6.3 What is not worth fitting

A 6 to 9 W generator looks like free battery life. On a 7.68 kWh pack, 9 W for 12 hours adds 0.1 kWh a day, which is 3 minutes of pumping, and the wiring costs more than the energy.

| Extra source | Real gain here | Verdict |
| --- | --- | --- |
| 9 W trickle panel | 0.1 kWh a day | No |
| Small wind turbine, 300 W | 30 to 80 Wh a day; Gulf mean wind is 3 to 4 m/s | No on a raft: mast is windage |
| Wave or motion generator | Unproven at this size | No |
| Thermoelectric from pump heat | Milliwatts | No |
| Clean panels, monthly | 10 to 25% of yield | Yes, and it is free |

Below about 50 W, a second source costs more than it makes. Above that, a shore cable beats every generator: 1 kWh from the grid costs about 0.40 AED, and 1 kWh of new solar on a raft costs about 2.50 AED of hardware.

### 6.4 Battery

| Unit | Pack | Usable | Night load | Left at dawn |
| --- | --- | --- | --- | --- |
| Farm | 48 V 160 Ah, 7.68 kWh | 6.14 kWh | 4.95 kWh | 15% |
| Industrial | 48 V 300 Ah, 14.4 kWh | 11.5 kWh | 17.6 kWh with grid, 6.0 kWh without | grid tops up |
| Reserve | 48 V 200 Ah, 9.60 kWh | 7.68 kWh | 6.52 kWh | 15% |

The pack sits underwater in a sealed box, because air at 48 to 50 C shortens LiFePO4 life and the sea does not. It charges to 90%, not 100%. Leak sensor inside, lifting tether, fuse and breaker on every circuit.

---

## 7. Grid-assisted mode, and the industrial unit

This is the answer to "a unit this size should aerate seriously". The raft never has to choose between sun and cable. It uses both, and the cable does the heavy work.

### 7.1 How the two sources combine

- A 5 kW hybrid inverter and charger sits on the raft. It takes 230 V from the shore cable and 48 V from the panels, and feeds one 48 V bus.
- The panels charge the battery first. The cable takes the rest of the load, in real time.
- If the cable fails, the unit falls back to solar and battery automatically, and the dashboard says so.
- If the sun fails, the cable carries everything. No switching by hand, ever.

### 7.2 What the extra power buys

| Item | Farm, solar only | Industrial, solar and grid |
| --- | --- | --- |
| Pump power | 600 W | 2,200 W |
| Pumped flow | 26 m3/h | 94 m3/h |
| Hours of pumping | 8 | 8 |
| Water pumped a night | 208 m3 | 752 m3 |
| Nozzles | 2 | 6, in three directions |
| Air injection | 12 L/min | 36 L/min, plus the blower option |
| Energy a night | 4.95 kWh | 17.6 kWh |
| Solar share of that | all of it | about 14 kWh, the rest from the cable |
| Grid cost a night | 0 | about 1.5 AED |
| Mixed volume of a cage | 15 to 30% | 40 to 60% |

### 7.3 Grid cost is small, and that is the point

At 0.40 AED per kWh, the whole night of pumping from the cable costs about 7 AED. The solar and battery that would replace it cost 24,000 AED. A farm with a cable should use the cable, and keep the panels for the day and for the failure.

That is why the industrial unit carries a battery, but a smaller one than the load: 14.4 kWh of pack against 17.6 kWh of night load. The pack buys six hours of independence, not a whole night.

### 7.4 Safety, because this is 230 V near water

- 30 mA RCD at the shore post, and a second one on the raft.
- Isolator and lock-off on the shore post, so a person can work on the raft safely.
- IP68 connectors only, and a drip loop before every gland.
- The cable is carried on floats, never dragged on the bed.
- A current imbalance of 30 mA trips the supply before anything in the water becomes live.

---

## 8. The optional aerator package

The aspirated jets add about 0.2 kg of oxygen a night. A farm that expects real aeration will ask for kilograms. This package gives them, and it needs the cable.

| Item | Value |
| --- | --- |
| Blower | 750 W, 200 L/min, 0.3 bar |
| Diffuser | 20 m of coarse slit hose, weighted |
| Depth | 3 m, 0.5 m off the bed |
| Energy | 4.5 kWh for 6 hours |
| Oxygen transferred | 4 to 7 kg a night |
| Cleaning | Hose lifted and scrubbed monthly, 20 minutes |
| Cost | 3,050 AED |

Coarse slit hose is chosen over fine diffusers on purpose. Fine pores give better transfer and clog in weeks. Coarse slits lose about 30% of the transfer and keep working for a season.

The blower runs alone, or with the pumps. Alone, it bubbles up one column. With the pumps, the jet spreads that oxygenated water sideways, which is why the two are sold together and not separately.

With the package, the industrial unit makes 4 to 7 kg of oxygen a night, against 0.2 kg from the jets. That is the difference between a mixing machine and an aerator, and this document states which is which.

---

## 9. The mixing numbers

A free jet entrains 6 to 8 times its own flow. Near a net wall it loses some, so the honest range is 3 to 6. Entrained water is not mixed water: the plume carries water along, but the effect stays local and re-stratifies.

| Item | Farm | Industrial | Reserve |
| --- | --- | --- | --- |
| Pumps | 2 x 300 W | 2 x 800 W, 2 x 300 W | 1 x 800 W |
| Pumped flow | 26 m3/h | 94 m3/h | 34 m3/h |
| Pumped per night | 208 m3 | 752 m3 | 274 m3 |
| Carried in the plume, 3 to 6:1 | 620 to 1,250 m3 | 2,250 to 4,500 m3 | 820 to 1,650 m3 |
| Volume actually mixed | 15 to 30% | 40 to 60% | 15 to 30% |
| Fast core | 6 m3 | 18 m3 | 12 m3 |

A dye test in week 6 measures the mixed volume. If it lands above the stated range, the document says so afterwards.

---

## 10. Movement, farm unit

**Towed, 24,500 AED.** A tow line and a ring on the bow. Towing a 4.6 m raft with 10 m2 of panel standing 1.3 m up is a two person job in a breeze. Plan 25 minutes and a second hand on the boat, and tow only under 15 knots.

**Driven, 25,950 AED.** Two ducted thrusters, 50 W each, and a sonar fence. Maximum 0.2 m/s, set in firmware.

Safety rules in the firmware, driven model:

1. **No command, no thrust.** Five seconds without a command and thrust stops.
2. **Cage fence.** Any command within 1.5 m of the net is refused.
3. **Low battery, no move.** Below 30% charge.
4. **Lost position, no move.** Without a GPS fix.
5. **Manual only.** The raft never drives itself.

The industrial unit does not move. It is placed at one site and held by four ground screws, because a shore cable and a moving raft do not mix.

---

## 11. Fish and wildlife

A stressed fish uses more oxygen. Stress is a performance issue here, not a comfort issue.

### 11.1 In a cage

- **The jet goes where the fish are not.** The fast core is 6 m3 on the farm unit and 18 m3 on the industrial unit, aimed above or beside the shoal.
- **Constant slow motion.** Fish startle at changes, not at steady motion.
- **Noise stopped at the source.** Brushless pumps on rubber mounts.
- **Habituation.** The raft visits the target cage at the same time for two days first.
- **Paired with feeding.** Food beats fear.
- **No strobe and no underwater light.** One shielded marker light on top, for boats.

### 11.2 In the reserve

Placed by the ranger, once. No thruster, no wash. Two ground screws, never an anchor in seagrass. No exposed propeller. Sound under 55 dB(A) at 1 m. 0.5 m clear of the bed, mid-depth jet. No unit near a nesting beach from March to July.

### 11.3 The camera, in any cage

Daylight only, or infrared with no visible glow. Down the outside face of the net, never inside the shoal. Same time, same place, each week.

---

## 12. Dissolved oxygen, honestly

In warm, salty water, 8 to 15% of the oxygen in the injected air dissolves.

| Item | Farm | Industrial, jets only | Industrial, with blower |
| --- | --- | --- | --- |
| Air injected a night | 5.8 m3 | 17.3 m3 | 72 m3 and 4.5 kWh of blower |
| Oxygen in that air | 1.6 kg | 4.8 kg | 15 kg |
| Dissolved | 0.13 to 0.24 kg | 0.4 to 0.7 kg | 4 to 7 kg |
| Expected lift at dawn in the plume | 0.3 to 0.6 mg/L | 0.4 to 0.8 mg/L | 0.8 to 1.5 mg/L |

Any document that claims 2 or 3 kg from a solar raft is wrong, because the air is not there to take it from. The blower is where the kilograms come from, and the blower needs a cable.

**Control targets:** pump on below 4.0 mg/L, off above 4.8, dawn minimum 4.0, alarm below 3.5.

---

## 13. Where a paddlewheel wins

| Setting | Primary machine |
| --- | --- |
| Land pond or raceway | Solar paddlewheel |
| Well-flushed open-sea cage | ShaBot Scout |
| Low-flush sea cage | Pump and jet, ShaBot Farm |
| Sea cage with a shore cable | Industrial unit, pumps and blower |
| Mangrove channel | Pump and jet, ShaBot Reserve |

---

## 14. The reserve unit, in full

Fixed at a channel mouth. It is a large solar unit because there is no cable there, and it runs every night of the season.

| Load | Power | Hours | Energy |
| --- | --- | --- | --- |
| Pump | 800 W | 8.0 | 6.40 kWh |
| Radio and controller | 5 W | 24.0 | 0.12 kWh |
| **Total** | | | **6.52 kWh** |

Supply: 5 x 660 W bifacial = 3,300 Wp at 20 degrees, 13.4 kWh clean, 12.7 after charge loss, 95% clean margin, 63% dusty. Battery 48 V 200 Ah, 9.60 kWh. Hull 4.8 x 3.0 m. Two ground screws.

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

Cost per night: 29.1 capital + 9.2 battery + 3.4 running = 42 AED. A partnership unit, shared with the reserve authority.

---

## 15. The scout unit

A 6 kg solar float clamped to the walkway: optical oxygen probe, temperature at three depths, a camera on a hand reel, 4G, and the same dashboard. It reports all night, warns under 3.5 mg/L, shows the top-to-bottom gap, photographs the net weekly, and builds the record a farm needs for a buyer or an inspector.

It cannot fix anything. That is why it is sold as a watch and a record.

**False alarms are the whole risk.** Hysteresis 0.3 mg/L, 10 minute confirm, one alert a day at most.

| Item | Value |
| --- | --- |
| Solar | 20 W panel |
| Battery | 12 V 6 Ah, 72 Wh |
| Solar yield, dirty panel | 57 Wh a day |
| Load | 24 Wh a day |
| Build | 3,670 AED |
| Price | 4,500 AED |
| Cost per night | about 5 AED |

---

## 16. Control schedule

| Time | Action | Why |
| --- | --- | --- |
| 00:00 to 08:00 | Farm unit, both pumps, 600 W | Oxygen reaches its low point before dawn |
| 22:00 to 06:00 | Reserve unit, 800 W | Same fall, holding the channel mouth |
| 22:00 to 02:00 | Industrial unit, pumps, 2,200 W | Move the water first |
| 02:00 to 06:00 | Industrial unit, pumps and blower | The low point, with oxygen going in |
| All night | Scout, sensing only | Reports every 10 minutes |
| 13:00 to 16:00 | Pump off | Algae make oxygen in the afternoon |
| Any time | Pump on if the sensor reads under 4.0 mg/L | Covers a calm, cloudy day |
| Monthly, 20 minutes | Clean the panels, one person | The biggest single loss on the raft |

**Three software overrides.**

1. **Sensor beats clock.** Above 4.8 mg/L at 1 am, one pump stops, the rest run at half power.
2. **Feed shift.** The start moves two hours after a logged feed.
3. **Battery floor.** At 15% charge, the pumps stop and, on the industrial unit, the cable carries the load alone.

Five alarms: pump current low, battery low, link lost, shore power lost, dawn oxygen under 3.5 mg/L.

---

## 17. Link, dashboard and warnings

4G module and SIM, 300 AED plus 50 AED a month. Controller 400. GPS and compass 200. Dashboard on a phone, free tier to start.

Data moves over MQTT, 300 to 600 ms, which is why the raft never drives itself. Every unit keeps running and logging when the link drops.

**The dashboard:** live map, drive pad, battery, solar input per panel, shore power in, pump state, blower state, oxygen, temperature at three depths, signal, alarms, net photos, CSV log, morning report, two roles.

**Cage size:** typed in, free and exact. Driven raft only: optional sonar sweep, 700 AED.

**Two warnings.** Night forecast at 16:00, 70% of bad nights called, one false alarm a week. Fouling from pump current: a 10% fall names the nozzle to clean.

**Probe rules.** Clean monthly, check against a hand meter monthly, fall back to the clock if it fails.

---

## 18. Where the efficiency is lost

| Loss | Typical size | Fix |
| --- | --- | --- |
| Cheapest pump at 15% efficiency | Half the electrical power | Buy a 35% pump |
| Flat panels on a raft | 8 to 10% in winter | 15 degree tilt |
| One dirty panel dragging a string | Up to 30% of a string | One MPPT per panel |
| Dust and salt on panels | 10 to 25% of yield | Monthly clean, 20 minutes |
| Panel heat derate at 55 C | 8 to 12% | Air gap under the panels |
| Charge and discharge loss | 5 to 8% | MPPT, charge to 90% |
| AC to DC conversion | 6 to 10% | Hybrid charger on the raft, one conversion |
| Cable voltage drop | 2 to 5% | 6 mm2 at the pumps, 10 mm2 at the panels |
| Pressure spent on a Venturi | Up to 60% of flow | Flow pump plus a light aspirator ring |
| Nozzle fouling | 10 to 30% of flow | Wide throat, current watch, fortnightly clean |
| Jet aimed at the net | Up to 30% of flow reflected | Aim along the cage |
| Drawing warm surface water | Cancels the benefit | Draw deep, discharge high |
| Clogged slit hose | 30% of air, then the blower | Coarse slits, monthly scrub |

---

## 19. Cost, farm unit

### 19.1 Farm, solar only

| Item | AED |
| --- | --- |
| 2 x 300 W DC submersible pump, 13 m3/h at 3 m each | 3,000 |
| 2 x HDPE nozzles with aspirator rings, 80 mm | 700 |
| 4 x 600 W bifacial panels, N-type | 3,800 |
| 4 x MPPT controller, 30 A | 1,400 |
| Tilt frame with diagonal bracing | 450 |
| LiFePO4 48 V 160 Ah, 7.68 kWh | 9,200 |
| HDPE float, 4.6 x 2.8 m, two 0.40 m pontoons | 1,800 |
| Cables, glands, fuses | 850 |
| Controller, GPS, compass, leak sensor | 700 |
| 4G module and antenna | 400 |
| Optical DO probe | 1,400 |
| Assembly labour | 900 |
| **Total, towed** | **24,500** |
| 2 ducted thrusters and sonar fence | 1,450 |
| **Total, driven** | **25,950** |

**Budget build:** 14,700, with cheap pumps, two panels and an 80 Ah battery. Water 67 m3 a night.

Cost per night: 24.5 + 7.4 + 3.3 = 35 AED. Running cost about 820 AED a season.

### 19.2 Industrial, solar and grid

| Item | AED |
| --- | --- |
| 2 x 800 W and 2 x 300 W DC pumps, 94 m3/h | 6,400 |
| 6 x HDPE nozzles, three directions, 75 and 80 mm | 1,600 |
| 6 x 600 W bifacial panels, 3,600 Wp | 5,700 |
| 6 x MPPT controller, 30 A | 2,100 |
| Hybrid inverter and charger, 5 kW, 230 V in, 48 V bus | 4,500 |
| Shore cable, 3 kW, floats, RCD, isolator, IP68 plugs | 1,500 |
| LiFePO4 48 V 300 Ah, 14.4 kWh | 17,000 |
| HDPE float, 5.6 x 3.2 m, two 0.50 m pontoons | 3,200 |
| Four ground screws and mooring kit | 1,400 |
| Cables, glands, fuses, DC breakers | 1,400 |
| Controller, GPS, leak sensor | 900 |
| 4G module, antenna and mast | 500 |
| Optical DO probe | 1,400 |
| Assembly and placement labour | 1,600 |
| **Total, without the blower** | **47,800** |
| Aerator package, 750 W blower and 20 m slit hose | 3,050 |
| **Total, with the blower** | **50,850** |

Cost per night, without the blower: 47.8 capital + 13.6 battery + 3.0 grid + 4.0 running = **68 AED**. With the blower, 71 AED.

For a farm with a cable, the 24,000 AED of solar and battery in the farm unit is the expensive way to make 5 kWh. The cable makes the same energy for about 2 AED a night. That is the argument for the industrial unit, and it only works where there is a post to plug into.

---

## 20. Permits and wildlife

- Apply to the Abu Dhabi Environment Agency before deployment in the reserve.
- Mooring approval: site, mooring type, panel footprint, cable route.
- No anchoring in seagrass. Ground screws on a site the ranger picks.
- Mark the unit for boats, with a reflective band and a shielded light.
- Shroud the intake, approach speed under 0.15 m/s, duct every propeller.
- A shore cable is a marked hazard. It sits on floats, is marked at both ends, and comes out at the end of the trial.
- Removal plan: unit, mooring, cable and battery leave the water at the end.
- Share data with the reserve rangers.

---

## 21. Build and pilot

### 21.1 Build, weeks 0 to 4

Buy the parts for one scout, one farm unit, one reserve unit and one industrial unit with the blower. Bench test flow at the duty head, jet speed, air draw, blower output, current, cable drop, sound, camera exposure. Assemble, then insulation test before anything enters the water.

Pass mark: farm 26 m3/h, industrial 94 m3/h, reserve 34 m3/h at 3 m head, jet 0.9 to 1.1 m/s, blower 200 L/min at 0.3 bar, cable drop under 3%, sound under 55 dB(A) at 1 m, RCD trip at 30 mA.

### 21.2 Pilot, weeks 5 to 16

| Step | Time | What is done | What proves it works |
| --- | --- | --- | --- |
| Scout trial | Weeks 5 to 9 | Four scouts on four cages. | Every dawn on record, alarm before 3.5 mg/L, at most one false alarm a week |
| Cage trial | Weeks 5 to 9 | Farm unit in one cage against a control cage. | Dawn oxygen 0.4 mg/L higher, gap 35% smaller |
| Industrial trial | Weeks 5 to 9 | Industrial unit in one cage, cable connected, blower on from 02:00. | Dawn oxygen 1.0 mg/L higher, mixed volume 40 to 60% |
| Power trial | Weeks 5 to 9 | Battery, solar, shore power and energy use logged nightly. | No dawn below 15%, shore power picked up in under 2 seconds after a trip |
| Tow test | Weeks 6 to 9 | Moved between two cages weekly, two people and a boat. | A move under 25 minutes, no net contact, no line snatch |
| Fish test | Weeks 6 to 9 | Feed intake and shoal behaviour after each move and camera drop. | No fall in feed intake, shoal re-forms within 60 seconds |
| Dye test | Week 6 | Dye at the nozzle, filmed from above, with a depth profile before and after. | Mixed volume inside the stated range |
| Blower test | Week 7 | Slit hose lifted and checked after 3 weeks. | Under 20% of the slits blocked, transfer still above 1 kg per kWh |
| Net photo test | Weeks 6 to 9 | Weekly photos against a diver's fouling score. | Within one grade on 8 of 10 panels |
| Forecast test | Weeks 7 to 11 | Each 16:00 warning against the night. | 70% of bad nights, one false alarm a week |
| Reserve trial | Weeks 10 to 13 | Ranger fixes the unit at a channel mouth. | No wildlife incident, dawn oxygen 0.4 mg/L higher |
| Cost check | Week 14 | Real spending against sections 14, 15 and 19. | Within 15% of estimate |

---

## 22. Risks

| Risk | Effect | Response |
| --- | --- | --- |
| User expects an oxygen generator | Disappointment | Section 12 first, and the blower package |
| Selling mixing to a well-flushed site | Money wasted | Scout first, flow check before any quote |
| Pump fails at 3 am | Half the flow | Two pumps minimum, one still runs |
| Dust and salt cut solar yield | Battery dies before dawn | Four panels, 56% dusty margin, monthly clean |
| Raft flips in a shamal | Total loss, battery in the sea | Low deck, panels stowed, mooring for 40 knots |
| Tow line snatches in wind | Injury, damage to the net | Two people, 25 minutes, tow under 15 knots only |
| Shore cable in the water | Shock risk to people and fish | 30 mA RCD at both ends, isolator, IP68, floats, marked |
| Cable cut or lost | Unit runs on battery only | Automatic fallback, alarm to the phone |
| Slit hose clogs | Transfer falls, blower strains | Coarse slits, monthly scrub, current watch |
| Panels never cleaned | 25% of yield lost, silent | Cleaning is in the schedule and the running cost |
| Fish near the fast jet | Stress | Fast core 6 to 18 m3, aimed away |
| Warm surface water drawn in | Benefit cancelled | Draw at 3 m, discharge high |
| Mooring failure | Unit lost | Ground screws, monthly check |
| Camera frightens fish | Lower feed intake | Daylight only, outside the shoal |
| False alarm at 2 am | Farm switches it off | Hysteresis, confirm delay, one a day |
| Probe drift | Wrong decisions | Monthly clean and check |
| No permit | Deployment stopped | Apply early |

---

## 23. Scope: what is built, and what is refused

| Not built | Why not |
| --- | --- |
| A raft for every cage | One unit in rotation covers four |
| Fine-pore diffusers, even on the industrial unit | They clog in weeks; coarse slit hose is the compromise |
| Pure oxygen injection | A cylinder is cheaper if a farm wants guaranteed kilograms |
| Wind turbine on the raft | Gulf wind is 3 to 4 m/s, and a mast is windage |
| 6 to 9 W trickle generators | 3 minutes of pumping |
| Wave or thermoelectric harvesters | Unproven or milliwatts |
| Underwater camera with lights | Startles fish |
| Autonomous patrol | The link is slow and the farm is not ready |
| Machine learning that sets the schedule | The sensor and the clock are enough |
| Waterborne cleaning robots | A 20 minute wash does the job |
| App store apps | One web page covers every phone |
| Thrusters on the scout, the reserve or the industrial unit | They are placed once and stay |

---

## 24. Schematics

### 24.1 Farm unit, side view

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

### 24.2 Industrial unit

```
   6 x 600 W bifacial (3,600 Wp)     230 V cable from the walkway
   ____________________________________     ==================
  /                                   /|          |
 /___________________________________/ |    [RCD, isolator]
 ~~~~~~~ surface ~~~~~~~~~~~~~~~~~~~~~~~~~~~
  |  hull 5.6 x 3.2 m   [hybrid 5 kW]  |
  | [pump 800] [pump 800] [battery 300 Ah] |
  |   [pump 300] [pump 300] [blower 750 W] |
  v        v        v           v
 3 m ---- intakes ---- slit hose, 20 m, on the bed ----

  six nozzles in three directions, slow rotation of the cage
```

### 24.3 Power and control, industrial

```
 shore 230 V --[RCD][isolator]--+-- hybrid inverter and charger 5 kW --+
                                |                                     |
 panels 3,600 Wp -- MPPT x6 ----+----------------------- 48 V DC bus --+
                                                                      |
                          +---------------+---------------+-----------+
                          |               |               |           |
                     48 V 300 Ah      pumps x4         blower      controller
                     14.4 kWh        2,200 W          750 W       + 4G + probe
```

### 24.4 Scout unit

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

### 24.5 Reserve unit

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

---

## 25. Why this works

A cage in Al Dhafra stops mixing at night, and the tools that fix ponds do not fit a net in the sea. ShaBot fits the sea at four sizes, and each one states what it can and cannot do.

With sun only, the raft mixes 15 to 30% of a cage a night for 35 AED. With a cable, the industrial unit runs four times the pump power, six nozzles in three directions, and an optional blower that puts 4 to 7 kg of oxygen into the water. That is real aeration, and it costs 68 AED a night because the cable makes the last kilowatt for 0.40 AED instead of 2.50.

Where the sea already mixes the water, the platform sells the cheap thing: eyes on the cage for about 5 AED a night, with a net photo once a week.

No unit claims to make oxygen it cannot. Every claim here is small enough to prove in sixteen weeks.
