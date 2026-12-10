# ShaBot (Shawarma Bot)

**A solar-powered family of tools for sea cages and mangrove channels, through the night.**

Design proposal and pilot plan. Al Dhafra, UAE. December 2026.

---

## 0. One page, for a judge

**The problem.** A Gulf sea cage stops mixing at night. The surface cools, the water at 3 m goes still, and the fish use up the oxygen in it. The dangerous window is 2 to 6 am.

**The machine.** A floating solar platform that draws water from 3 m depth and pushes it back out near the surface through two jets. It runs at night on stored sunlight. Where there is a shore cable, it uses both, and the cable carries the heavy work.

**Four units, one platform:**

| Unit | What it does | Build | Price |
| --- | --- | --- | --- |
| Scout | Watches one cage: oxygen, temperature, net photos | 3,970 | 4,800 |
| Farm | Mixes four cages in rotation | 26,300 | 32,000 |
| Industrial | Mixes hard, adds oxygen, runs on solar and cable | 52,200 | 64,000 |
| Reserve | Holds one mangrove channel mouth | 31,550 | Partnership |

**The three claims, and how each is tested:**

| Claim | Test | Pass mark |
| --- | --- | --- |
| It mixes a cage at night | Dye release, filmed and profiled by depth | 15 to 30% of a cage on the raft, 25 to 40% on the industrial unit |
| It holds a cage through a still night | Oxygen logged at three depths against a control cage | 0.4 mg/L lift at dawn, 1.0 with oxygen |
| It survives the site | 16 weeks in the water through a shamal | Still pumping, still reporting, no wildlife incident |

**The costs, honestly.** 37 AED a night for the raft, 6 for the scout, 75 to 103 for the industrial unit. No subscription, no licence, about 820 AED a season of upkeep.

**What it is not.** It is not an oxygen generator on sun alone. The jets add 0.2 kg a night. Kilograms come from a blower or an oxygen plant, and those need a cable.

**Where it does not fit.** A well-flushed site does not need mixing. Sell that farm a scout, not a raft.

---

## 1. What this is, and what it is not

ShaBot moves water. It pulls it from depth and puts it back near the surface, where it can take oxygen from the air and from the algae. It runs at night, on sunlight stored in a battery, or on sunlight and shore power together.

**What it is not:** a machine that makes all the oxygen a cage needs, by itself, on sun alone. The aspirated jets add about 0.2 kg a night. That is a mixing system. Kilograms come from the oxygen options in section 8, and those need a cable.

---

## 2. Models and prices

All prices in AED, VAT excluded. Build includes parts, assembly, transport to site and installation. Price is what a farm pays.

### 2.1 The four units

| Model | Job | Controller | Build | Price |
| --- | --- | --- | --- | --- |
| **ShaBot Scout** | Watch one cage | ESP32 | 3,970 | 4,800 |
| **ShaBot Farm, budget** | Mix four cages, small budget | ESP32 | 16,500 | 20,000 |
| **ShaBot Farm, towed** | Mix four cages | ESP32 | 26,300 | 32,000 |
| **ShaBot Farm, driven** | Mix four cages, moved from the office | ESP32 | 27,750 | 34,000 |
| **ShaBot Reserve** | Mix one channel mouth | ESP32 | 31,550 | Partnership |

### 2.2 The industrial unit and its oxygen options

| Build | What it adds | Oxygen a night | Build | Price |
| --- | --- | --- | --- | --- |
| Industrial, pumps only | 94 m3/h, four nozzles, 5 kW cable | 0.4 to 0.7 kg | 52,200 | 64,000 |
| Industrial and standard blower | 750 W blower, 3 m hose | 2 to 3 kg | 55,250 | 67,500 |
| Industrial and blower into the jets | 1,100 W, no porous part | 3 to 4 kg | 56,300 | 69,000 |
| Industrial and deep blower | 1,500 W, 5 m hose | 4 to 6 kg | 56,800 | 69,500 |
| **Industrial and PSA, shared** | **90% oxygen plant on the walkway** | **4 to 6 kg per cage** | **78,200** | **96,000** |

### 2.3 What a site actually buys

| Package | Contents | Build | Price |
| --- | --- | --- | --- |
| Watch only | 4 scouts, one per cage | 15,880 | 19,200 |
| Mix on four cages | 1 raft towed, 2 scouts | 34,240 | 41,500 |
| Full site | 1 raft towed, 2 scouts, 1 industrial with standard blower | 89,490 | 108,000 |
| Full site with oxygen plant | the above, plus one PSA shared over the whole farm | 115,490 | 139,000 |

A one-cage farm starts at 19,200 for eyes on every cage. A four-cage farm with oxygen cover is 139,000. The oxygen plant is the single biggest line, and section 8.3 says who should and should not buy it.

### 2.4 Running cost

| Unit | Upkeep per season, 4 months | Cost per night |
| --- | --- | --- |
| Scout | 300 | 6 AED |
| Farm, towed | 820 | 37 AED |
| Reserve | 900 | 44 AED |
| Industrial, pumps only | 1,100 | 71 AED |
| Industrial, with standard blower | 1,300 | 75 AED |
| Industrial, with PSA | 1,600 | 103 AED |

No software fee, no licence, no subscription, on any unit.

### 2.5 Who this is for, and the first three calls

Before any of it is built, three farms within 60 km of Al Dhafra are visited, in this order:

1. A farm that has lost fish at dawn. That is the customer for the industrial unit and the oxygen plant.
2. A farm with a walkway and a cable. That is the customer for the raft, because it can also take power from the walkway when the sun is poor.
3. A farm that has never lost a fish. That is the customer for the scout only, and it is the farm that will tell us whether the camera is worth 4,800 AED.

No unit is quoted before one of those visits. The document has no letter of intent yet, and it should have one by week 16.

### 2.6 What else exists

AKVA group and ScaleAQ both sell cage monitoring, feed systems and aeration. Innovasea sells environmental monitoring for aquaculture. Aquabyte sells camera-based biomass and lice detection. None of them sells a small solar mixing raft at this price, and all of them are better at the software.

That is the honest position: the software is a copy, the hardware niche is empty, and the price is the reason to buy this one.

---

## 3. Why not a paddlewheel, or a fine diffuser

A paddlewheel is the best aerator for a shallow pond. It is wrong here:

- A surface paddlewheel throws water out through the mesh in the top 30 cm. The fish sit 2 to 4 m down.
- Above-water motors and shafts in 45 PSU salt air and desert dust seize without constant greasing.
- Exposed blades harm turtles, dugongs and birds.

A fine porous diffuser gives the best oxygen per kWh on paper. It is not used here:

- Fine pores clog in 2 to 3 weeks in this water, raise back pressure, and burn out the blower.
- A porous plate in a jet throat is worse: it clogs and it steals the flow.

Fine bubbles are still wanted, so they are made the other way: a blower into the aspirator rings, or an oxygen plant. Neither has a porous part in the water.

---

## 4. Comparison

| Method | Oxygen per kWh | Water moved per kW | Clog risk | Net cage | Reserve channel |
| --- | --- | --- | --- | --- | --- |
| Paddlewheel | 1.5 to 2.5 kg | High, surface only | High | No | No |
| Fine porous diffuser | 1.5 to 3.0 kg | Very low | Very high | Partly | Partly |
| Coarse slit hose and blower | 0.4 to 0.7 kg | Low | Medium | Yes, with a jet | Yes |
| Blower into the jets | 0.6 to 0.9 kg | High | Low | Yes | Yes |
| PSA oxygen, 90%, into the jets | 0.5 to 0.7 kg | High | Low | Yes | Yes |
| Pump and aspirated jet, no blower | 0.3 to 0.8 kg | High, at depth | Low | Yes | Yes |

---

## 5. Core design and controllers

### 5.1 Pumps and nozzles, matched

Every pump has one nozzle. That sounds obvious and it was wrong in an earlier draft.

| Unit | Pumps | Flow each | Nozzle | Exit speed |
| --- | --- | --- | --- | --- |
| Farm | 2 x 300 W | 13 m3/h | 2 x 80 mm | 0.72 m/s |
| Industrial | 2 x 800 W | 34 m3/h | 2 x 110 mm | 1.00 m/s |
| Industrial | 2 x 300 W | 13 m3/h | 2 x 70 mm | 0.94 m/s |
| Reserve | 1 x 800 W | 34 m3/h | 4 x 75 mm | 0.52 m/s |

A good DC pump turns 35% of its electricity into water. A cheap one turns 15%.

Two pumps minimum everywhere, because a night machine that stops at 3 am is worthless.

### 5.2 Run window

Farm 00:00 to 08:00. Reserve 22:00 to 06:00. Industrial 22:00 to 06:00 in two stages: pumps from 22:00, pumps and oxygen from 02:00.

### 5.3 Air injection

Each nozzle carries an aspirator ring, 6 L/min, drawn in by the jet. On the industrial unit a blower feeds those rings under pressure, which is what makes fine bubbles without a porous part.

### 5.4 Nozzle aim

- Farm: two opposed, across the cage at 1.5 to 2.5 m depth, above or beside the shoal.
- Industrial: two opposed for rotation, two cross for the corners.
- Reserve: four along the channel, mid-depth, never at the bed.
- Fixed angle. No swivel: an underwater joint is a seal and the first thing to foul.
- Never at the net. Above 1.2 m/s the jet scours mesh and stresses fish, so speed is a design limit, not a result.

### 5.5 Intake

Screen the intake so approach speed stays under 0.15 m/s. Farm and industrial: 0.5 m off the bed, drawing at 3 m. Reserve: 2.5 m. Draw deep, discharge high.

### 5.6 Biofouling

Wide-throat HDPE nozzles that hand-unscrew. Weekly check in month 1, then fortnightly. Zinc anode every 6 months. Pump current is logged, so a blocked nozzle shows before the jet dies.

### 5.7 Electrical rules in salt water

One isolated ground point per unit, not two. Insulation test before anything enters the water. Fuses sized to the cable. 6 mm2 at the pumps, 10 mm2 from the panels, drop under 3%.

For a shore connection: 5 kW cable, 30 mA RCD at both ends, an isolator on the post, IP68 connectors, cable on floats.

### 5.8 Two controllers, on purpose

| Unit | Controller | Why |
| --- | --- | --- |
| Scout, Farm, Reserve | ESP32, 400 AED | Low power, 1 W asleep, runs the clock, the sensors and the link |
| Industrial | PLC, 1,200 AED | Real terminals, a lamp per circuit, a switch per pump |

The industrial unit gets the PLC because at 2 am a farm electrician must see wires and lamps, not a phone app. Both speak the same MQTT topic.

### 5.9 Two probes on the industrial unit

A probe that drifts is worse than no probe. The industrial unit carries two oxygen probes, and the controller compares them.

- Difference above 0.3 mg/L: the reading is marked unfit, the alarm says "sensor fault", and the pump falls back to the clock.
- No probe reading at all: clock schedule, and an alarm until a hand meter check is logged.
- Monthly hand meter check on every unit, logged in the dashboard with the time and the value.

---

## 6. The power system

### 6.1 Panels

| Item | Farm | Industrial |
| --- | --- | --- |
| Panels | 4 x 600 W bifacial = 2,400 Wp | 6 x 600 W bifacial = 3,600 Wp |
| Tilt | 15 degrees, two rows | 15 degrees, two rows |
| Controllers | One MPPT per panel | One MPPT per panel |
| Daily yield, clean | 9.24 kWh | 13.9 kWh |
| Daily use | 4.95 kWh | 17.6 to 26.6 kWh |
| Margin | 87% clean, 56% dusty | cable fills the gap |

One panel per controller removes the biggest solar loss on a raft: one fouled panel dragging the others.

### 6.2 The hulls

| Item | Farm | Industrial |
| --- | --- | --- |
| Deck | 4.6 x 2.8 m, 12.9 m2 | 5.6 x 3.2 m, 17.9 m2 |
| Pontoons | 2 x 0.40 m x 4.6 m | 2 x 0.50 m x 5.6 m |
| Lift | 1,160 kg | 2,200 kg |
| Load | about 400 kg | about 650 kg |
| Draft | 0.14 m | 0.17 m |

### 6.3 Wind and storm

The frame is designed for 40 knots as built, not with the panels stowed. Panel deck area is 10.3 m2 on the raft and 15.5 m2 on the industrial unit, and the load sits 1.3 m up. Wind load at 40 knots is about 300 kg on the raft and 450 kg on the industrial unit.

Stowing is an extra, not the plan. If a red wind warning is issued, the raft is towed to the lee of the walkway or the shore. Stowing 10 m2 of panels at sea in rising wind needs two people and an hour, and that is written here so nobody plans it at 3 am.

### 6.4 Mooring, with a number

A 100 mm ground screw in sand holds 6 kN, about 600 kg, on a straight pull. The reserve and the industrial unit use four screws, so 2,400 kg against a 450 kg wind load. The raft is moored to the walkway with two lines and two anchors, each rated 600 kg.

### 6.5 What is not worth fitting

| Extra source | Real gain here | Verdict |
| --- | --- | --- |
| 9 W trickle panel | 0.1 kWh a day | No |
| Small wind turbine, 300 W | 30 to 80 Wh a day; Gulf wind is 3 to 4 m/s | No on a raft |
| Wave or motion generator | Unproven at this size | No |
| Thermoelectric from pump heat | Milliwatts | No |
| Clean panels, monthly | 10 to 25% of yield | Yes, and it is free |

Above about 50 W, a shore cable beats every generator: 1 kWh from the grid costs about 0.40 AED, and 1 kWh of new solar on a raft costs about 2.50 AED of hardware.

### 6.6 Battery

| Unit | Pack | Usable | Night load | At dawn |
| --- | --- | --- | --- | --- |
| Farm | 48 V 160 Ah, 7.68 kWh | 6.14 kWh | 4.95 kWh | 15% |
| Industrial | 48 V 300 Ah, 14.4 kWh | 11.5 kWh | up to 26.6 kWh | cable fills the gap |
| Reserve | 48 V 200 Ah, 9.60 kWh | 7.68 kWh | 6.52 kWh | 15% |

The pack sits underwater in a sealed box, because air at 48 to 50 C shortens LiFePO4 life and the sea does not. It charges to 90%, not 100%.

---

## 7. Grid-assisted mode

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

## 8. Three ways to add oxygen

### 8.1 Coarse slit hose and blower

| Item | Standard | Deep |
| --- | --- | --- |
| Blower | 750 W, 200 L/min, 0.3 bar | 1,500 W, 400 L/min, 0.5 bar |
| Diffuser | 20 m coarse slit hose | 25 m coarse slit hose |
| Depth | 3 m | 5 m |
| Energy, 6 h | 4.5 kWh | 9.0 kWh |
| Oxygen | 2 to 3 kg | 4 to 6 kg |
| Cost | 3,050 AED | 4,600 AED |

Coarse slits, not fine pores, because fine pores are dead in weeks. The hose is lifted and scrubbed monthly, 20 minutes.

### 8.2 Blower into the jets

The same blower, but its air goes into the aspirator rings. No porous part touches the water. The jet breaks the air into 0.5 to 1 mm bubbles and throws them across the cage.

| Item | Value |
| --- | --- |
| Blower | 1,100 W, 300 L/min, 0.5 bar |
| Injection | 4 aspirator rings, one per nozzle |
| Energy, 6 h | 6.6 kWh |
| Oxygen | 3 to 4 kg |
| Cost | 4,100 AED |

A porous plate in the jet clogs and steals flow. A blower into the ring gives fine bubbles with no porous part, and it is 20 to 40% better than the same blower on a hose. Bubble size still matters less than depth.

### 8.3 PSA oxygen plant, and who should buy it

A pressure swing adsorption unit splits oxygen from compressed air. It is the only option that can cover half a night's demand on its own.

| Item | Value |
| --- | --- |
| Output | 1 Nm3/h, about 90% oxygen |
| Oxygen made, 6 h | 7.7 kg |
| Reaching the water | 4.6 to 6.2 kg, at 60 to 80% absorption |
| Power | 1.5 kW total, oil-free compressor included |
| Energy, 6 h | 9.0 kWh |
| Where it sits | On the walkway, not on the raft |
| Cost | 18,000 plant, 5,000 compressor, 1,500 line and venturis, 1,500 install |
| Total | 26,000 AED |

**Why it is on the walkway.** A PSA needs 7 bar, dry air and a clean intake. Salt spray kills compressors, and 90% oxygen beside electrics on a moving raft is a fire with no owner. The plant goes on the walkway; an oxygen line runs to the cage.

**Buy it if all three are true:**

1. The site has already lost fish at dawn.
2. Stocking is above 15 kg per cubic metre.
3. A cage of fish is worth more than 200,000 AED.

**Do not buy it if any is false.** For a farm with no history, the standard blower does the ordinary bad night for 3,050 AED, twenty times cheaper, and it needs no oxygen safety rules.

**Shared, it is cheap insurance.** One plant over four cages is 6,500 AED a cage, against a cage worth 125,000. One plant per raft is 26,000 AED a cage, which only makes sense on a site that has already lost a crop.

**Rules that come with it:** oil-free compressor only, no grease on any fitting, a vented box with a sign, a smoking ban, and injection cut at 95% saturation so the fish do not get gas bubble disease.

---

## 9. The mixing numbers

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

## 10. Movement, farm unit

**Towed, 26,300 AED.** Towing a 4.6 m raft with 10 m2 of panel standing 1.3 m up is a two person job in a breeze. Plan 25 minutes and a second hand on the boat, and tow only under 15 knots.

**Driven, 27,750 AED.** Two ducted thrusters and a sonar fence. Maximum 0.2 m/s, set in firmware.

1. **No command, no thrust.** Five seconds without a command and thrust stops.
2. **Cage fence.** Any command within 1.5 m of the net is refused.
3. **Low battery, no move.** Below 30% charge.
4. **Lost position, no move.** Without a GPS fix.
5. **Manual only.** The raft never drives itself.

The industrial unit does not move. It is held by four ground screws, because a shore cable and a moving raft do not mix.

---

## 11. Fish and wildlife

### 11.1 In a cage

- **The jet goes where the fish are not.** The fast core is 6 m3 on the raft and 18 m3 on the industrial unit.
- **Speed is capped at 1.2 m/s.** Above that the jet scours mesh and fish avoid it.
- **Constant slow motion.** Fish startle at changes, not at steady motion.
- **Noise stopped at the source.** Brushless pumps on rubber mounts.
- **Habituation.** Two days of visiting the target cage first.
- **Paired with feeding.** Food beats fear.
- **Oxygen never above saturation.** Injection cuts at 95% saturation.

### 11.2 In the reserve

Placed once by the ranger. No thruster, no wash. Four ground screws, never an anchor in seagrass. No exposed propeller. Sound under 55 dB(A) at 1 m. 0.5 m clear of the bed, mid-depth jet. No unit near a nesting beach from March to July.

### 11.3 The camera, in any cage

Daylight only, or infrared with no visible glow. Down the outside face of the net, never inside the shoal. Same time, same place, each week.

---

## 12. Dissolved oxygen, honestly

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

## 13. Where a paddlewheel wins

| Setting | Primary machine |
| --- | --- |
| Land pond or raceway | Solar paddlewheel |
| Well-flushed open-sea cage | ShaBot Scout |
| Low-flush sea cage | Pump and jet, ShaBot Farm |
| Sea cage with a cable and a bad-night history | Industrial unit, blower or plant |
| Mangrove channel | Pump and jet, ShaBot Reserve |

---

## 14. The reserve unit, in full

| Load | Power | Hours | Energy |
| --- | --- | --- | --- |
| Pump | 800 W | 8.0 | 6.40 kWh |
| Radio and controller | 5 W | 24.0 | 0.12 kWh |
| **Total** | | | **6.52 kWh** |

Supply: 5 x 660 W bifacial = 3,300 Wp at 20 degrees, 13.4 kWh clean, 12.7 after charge loss, 95% clean margin, 63% dusty. Battery 48 V 200 Ah. Hull 4.8 x 3.0 m, four ground screws.

| Item | AED |
| --- | --- |
| Pump, 800 W, 34 m3/h at 3 m | 3,200 |
| 4 x HDPE nozzles with aspirator rings, 75 mm | 1,100 |
| 5 x 660 W bifacial panels | 4,250 |
| 5 x MPPT controller, 30 A | 1,750 |
| LiFePO4 48 V 200 Ah, 9.60 kWh | 11,500 |
| HDPE float, 4.8 x 3.0 m | 2,000 |
| Four ground screws and mooring kit | 1,400 |
| Cables, glands, fuses | 800 |
| ESP32, GPS, leak sensor | 750 |
| 4G module, antenna and mast | 500 |
| Optical DO probe | 1,400 |
| Assembly | 1,000 |
| Transport and placement | 2,500 |
| **Total** | **31,550** |

Cost per night: 31.6 + 9.2 + 3.4 = 44 AED.

---

## 15. The scout unit

A 6 kg solar float clamped to the walkway: optical oxygen probe, temperature at three depths, a camera on a hand reel, 4G, and the same dashboard. It reports all night, warns under 3.5 mg/L, shows the top-to-bottom gap, photographs the net weekly, and builds the record a farm needs for a buyer or an inspector.

**Why 4,800 and not 1,500.** A handheld oxygen meter costs 1,500 AED and tells you one number, when you happen to be standing there. The scout tells you the number at 4 am, keeps the year of it, and shows a buyer or an insurer that a bad night was handled. That record is the product; the probe is the sensor.

**False alarms are the whole risk.** Hysteresis 0.3 mg/L, 10 minute confirm, one alert a day at most.

| Item | Value |
| --- | --- |
| Solar | 20 W panel |
| Battery | 12 V 6 Ah, 72 Wh |
| Build | 3,970 AED |
| Price | 4,800 AED |
| Cost per night | 6 AED |

---

## 16. Control schedule

| Time | Action | Why |
| --- | --- | --- |
| 00:00 to 08:00 | Farm unit, both pumps, 600 W | Oxygen reaches its low point before dawn |
| 22:00 to 06:00 | Reserve unit, 800 W | Same fall, holding the channel mouth |
| 22:00 to 02:00 | Industrial unit, pumps | Move the water first |
| 02:00 to 06:00 | Industrial unit, pumps and oxygen | The low point, with oxygen going in |
| All night | Scout, sensing only | Reports every 10 minutes |
| 13:00 to 16:00 | Pump off | Algae make oxygen in the afternoon |
| Monthly, 20 minutes | Clean the panels | The biggest single loss on the raft |
| Monthly | Hand meter check on every probe | A drifting probe is worse than none |
| Weekly, with the plant | Oxygen box check: pressure, alarm, ventilation | It is 90% oxygen beside electrics |

**Three software overrides.**

1. **Sensor beats clock.** Above 4.8 mg/L at 1 am, one pump stops, the rest at half power.
2. **Feed shift.** The start moves two hours after a logged feed.
3. **Battery floor.** At 15% charge the pumps stop; on the industrial unit the cable carries the load alone.

Six alarms: pump current low, battery low, link lost, shore power lost, sensor fault, dawn oxygen under 3.5 mg/L.

---

## 17. Link, dashboard and warnings

4G module and SIM, 300 AED plus 50 AED a month. Dashboard on a phone, free tier to start. MQTT, 300 to 600 ms, which is why the raft never drives itself.

**The dashboard:** live map, drive pad, battery, solar input per panel, shore power in, pump state, oxygen source state, dissolved oxygen from both probes, temperature at three depths, signal, alarms, net photos, CSV log, morning report, two roles.

**Cage size:** typed in, free and exact. Driven raft only: optional sonar sweep, 700 AED.

**Two warnings.** Night forecast at 16:00, 70% of bad nights called, one false alarm a week. Fouling from pump current: a 10% fall names the nozzle to clean.

---

## 18. Where the efficiency is lost

| Loss | Typical size | Fix |
| --- | --- | --- |
| Cheapest pump at 15% efficiency | Half the electrical power | Buy a 35% pump |
| Flat panels on a raft | 8 to 10% in winter | 15 degree tilt |
| One dirty panel dragging a string | Up to 30% of a string | One MPPT per panel |
| Dust and salt on panels | 10 to 25% of yield | Monthly clean |
| Charge and discharge loss | 5 to 8% | MPPT, charge to 90% |
| AC to DC conversion | 6 to 10% | One hybrid charger on the raft |
| Cable voltage drop | 2 to 5% | 6 mm2 at the pumps, 10 mm2 at the panels |
| Air is 79% nitrogen | Most of a blower's energy is wasted | Use a plant if the kilograms matter |
| Coarse bubbles in 3 m | 70 to 80% of the oxygen escapes | Deeper hose, or fine bubbles |
| PSA compressor heat | 5 to 8% | Ventilated box, cool air intake |
| Nozzle fouling | 10 to 30% of flow | Wide throat, current watch |

---

## 19. Cost breakdown

### 19.1 Farm, solar only

| Item | AED |
| --- | --- |
| 2 x 300 W DC pumps | 3,000 |
| 2 x HDPE nozzles with aspirator rings, 80 mm | 700 |
| 4 x 600 W bifacial panels | 3,800 |
| 4 x MPPT controller, 30 A | 1,400 |
| Tilt frame, rated 40 knots | 450 |
| LiFePO4 48 V 160 Ah, 7.68 kWh | 9,200 |
| HDPE float, 4.6 x 2.8 m | 1,800 |
| Cables, glands, fuses | 850 |
| ESP32, GPS, compass, leak sensor | 700 |
| 4G module and antenna | 400 |
| Optical DO probe | 1,400 |
| Assembly labour | 900 |
| Transport, boat and mooring | 1,800 |
| **Total, towed** | **26,300** |
| Thrusters and sonar fence | 1,450 |
| **Total, driven** | **27,750** |

Budget build: 16,500 with cheap pumps, two panels, an 80 Ah battery and the same hull.

### 19.2 Industrial

| Item | AED |
| --- | --- |
| 2 x 800 W and 2 x 300 W DC pumps, 94 m3/h | 6,400 |
| 2 x 110 mm and 2 x 70 mm nozzles, aspirator rings | 1,600 |
| 6 x 600 W bifacial panels, 3,600 Wp | 5,700 |
| 6 x MPPT controller, 30 A | 2,100 |
| Hybrid inverter and charger, 5 kW | 4,500 |
| Shore cable, 5 kW, floats, RCD, isolator, IP68 | 2,300 |
| LiFePO4 48 V 300 Ah, 14.4 kWh | 17,000 |
| HDPE float, 5.6 x 3.2 m | 3,200 |
| Four ground screws and mooring | 1,400 |
| Cables, glands, fuses, DC breakers | 1,400 |
| PLC, 24 V, enclosure, terminals | 1,200 |
| 4G module, antenna and mast | 500 |
| Two optical DO probes | 2,300 |
| Assembly | 1,600 |
| Transport and placement | 2,500 |
| **Total, pumps only** | **52,200** |

### 19.3 Oxygen plant, on the walkway

| Item | AED |
| --- | --- |
| PSA generator, 1 Nm3/h, 90% | 18,000 |
| Oil-free compressor, 7 bar, 0.75 kW | 5,000 |
| Venturi injectors, oxygen-rated hose, fittings | 1,500 |
| Installation on the walkway | 1,500 |
| **Total** | **26,000** |

Industrial with plant, all in: **78,200 build, 96,000 to a farm.** Shared over four cages: 6,500 a cage.

---

## 20. Permits and wildlife

- Apply to the Abu Dhabi Environment Agency before deployment in the reserve.
- Mooring approval: site, mooring type, panel footprint, cable route.
- No anchoring in seagrass. Ground screws on a site the ranger picks.
- Mark the unit for boats, with a reflective band and a shielded light.
- Shroud the intake, approach speed under 0.15 m/s, duct every propeller.
- Shore cable is a marked hazard: on floats, marked at both ends, removed at the end of the trial.
- Oxygen plant: oil-free compressor, ventilated box, no grease, no smoking, a sign, weekly check by a named person.
- Electrical safety: a 230 V floating unit needs an IEC 60529 IP rating on every enclosure and a documented earth test. This is not yet certified and the pilot is the first step.
- Removal plan: unit, mooring, cable, plant and battery leave the water at the end.

---

## 21. Build and pilot

### 21.1 Build, weeks 0 to 4

Bench test flow at the duty head, jet speed, air draw, blower output, plant purity and flow, current, cable drop, sound, camera exposure. Assemble, then insulation test before anything enters the water.

Pass mark: farm 26 m3/h, industrial 94 m3/h, reserve 34 m3/h at 3 m head, jet speed 0.7 to 1.0 m/s at every nozzle, blower 200 L/min at 0.3 bar, plant 90% at 1 Nm3/h, peak current under 3.7 kW, cable drop under 3%, RCD trip at 30 mA.

### 21.2 Pilot, weeks 5 to 16

| Step | Time | What is done | What proves it works |
| --- | --- | --- | --- |
| Scout trial | Weeks 5 to 9 | Four scouts on four cages. | Every dawn on record, one false alarm a week at most |
| Cage trial | Weeks 5 to 9 | Farm unit against a control cage. | Dawn oxygen 0.4 mg/L higher |
| Industrial trial | Weeks 5 to 9 | Cable connected, oxygen from 02:00. | Mixed volume 25 to 40% |
| Oxygen trial | Weeks 6 to 10 | Blower, then plant, same cage, same hours. | Plant gives 2 to 3 times the kilograms |
| Power trial | Weeks 5 to 9 | Battery, solar, shore power logged nightly. | Peak load under 3.7 kW, shore power back in 2 seconds |
| Tow test | Weeks 6 to 9 | Two people and a boat. | A move under 25 minutes, no net contact |
| Fish test | Weeks 6 to 9 | Feed intake and shoal behaviour. | No fall in feed intake |
| Dye test | Week 6 | Dye at the nozzle, depth profile before and after. | Mixed volume inside the stated range |
| Safety test | Week 7 | RCD trip, insulation, oxygen box ventilation, earth test. | 30 mA trip, no oxygen build-up, documented earth test |
| Sensor test | Week 8 | One probe drifted on purpose. | The unit reports sensor fault and falls back to the clock |
| Net photo test | Weeks 6 to 9 | Weekly photos against a diver. | Within one grade on 8 of 10 panels |
| Reserve trial | Weeks 10 to 13 | Ranger fixes the unit at a channel mouth. | No wildlife incident, dawn oxygen 0.4 mg/L higher |
| Cost check | Week 14 | Real spending against section 19. | Within 15% of estimate |
| Farm visits | Weeks 1 to 16 | Three farms visited, one letter of intent | One farm says yes to a paid unit |

---

## 22. Risks

| Risk | Effect | Response |
| --- | --- | --- |
| User expects an oxygen generator from the solar raft | Disappointment | Section 0 first |
| Selling mixing to a well-flushed site | Money wasted | Scout first, flow check before any quote |
| Pump fails at 3 am | Half the flow | Two pumps minimum |
| Dust and salt cut solar yield | Battery dies before dawn | Four panels, 56% dusty margin |
| Raft flips in a shamal | Total loss | Frame rated 40 knots, towed to lee on a red warning |
| Tow line snatches in wind | Injury, net damage | Two people, under 15 knots |
| Shore cable in the water | Shock risk | 30 mA RCD both ends, isolator, IP68, floats |
| Cable too small for the load | Trips every night at 2 am | 5 kW cable for a 3.7 kW peak |
| Oxygen-rich air near grease or spark | Fire | Oil-free compressor, no grease, vented box, weekly named check |
| Dissolved oxygen above saturation | Gas bubble disease | Injection cut at 95% |
| Plant compressor fails in salt air | No oxygen | Plant on the walkway, not the raft, with a cover |
| Probe drift | Wrong decisions | Two probes, cross-check, monthly hand meter |
| Slit hose clogs | Transfer falls | Coarse slits, monthly scrub |
| Panels never cleaned | 25% of yield lost | In the schedule and the running cost |
| No customer at the end | A document, not a product | Three farm visits and one letter of intent by week 16 |

---

## 23. Scope: what is built, and what is refused

| Not built | Why not |
| --- | --- |
| A raft for every cage | One unit in rotation covers four |
| Fine porous diffusers in the water | They clog in weeks |
| A porous plate inside a jet throat | It clogs and steals flow |
| A PSA on the raft | 7 bar, dry air, and 90% oxygen do not belong on a moving platform |
| Wind turbine on the raft | Gulf wind is 3 to 4 m/s |
| 6 to 9 W trickle generators | 3 minutes of pumping |
| Underwater camera with lights | Startles fish |
| Autonomous patrol | The link is slow and the farm is not ready |
| App store apps | One web page covers every phone |

---

## 24. Schematic, industrial unit with a plant on the walkway

```
  walkway:  [PSA 1 Nm3/h][compressor][vented box] --- oxygen line on floats ---+
                                                                            |
   6 x 600 W bifacial (3,600 Wp)      230 V cable, 5 kW                    |
   ____________________________________       ================            |
  /                                   /|            |                     |
 /___________________________________/ |     [RCD, isolator]              |
 ~~~~~~~ surface ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~                          |
  |  hull 5.6 x 3.2 m   [hybrid 5 kW]   | <-------- oxygen in ------------+
  | [pump 800] [pump 800] [battery 300 Ah] |
  | [pump 300] [pump 300] [PLC]            |
  v      v        v            v
 3 m ---- intakes ---- oxygen to the aspirator rings ----

  two 110 mm nozzles opposed, two 70 mm nozzles cross

 shore 230 V --[RCD][isolator]--+-- hybrid charger 5 kW ----+
                                |                          |
 panels 3,600 Wp -- MPPT x6 ----+-------- 48 V DC bus ------+
                                                           |
                    +--------------+--------------+---------+
                    |              |              |
               48 V 300 Ah      pumps x4       oxygen line
                14.4 kWh        2,200 W        from the walkway
```

---

## 25. Why this works

A cage in Al Dhafra stops mixing at night. ShaBot fits the sea at four sizes, and each one states what it can and cannot do.

With sun only, the raft mixes 15 to 30% of a cage a night for 37 AED, at 32,000 AED. With a cable, the industrial unit pumps 752 m3, mixes 25 to 40%, and adds oxygen: 2 to 3 kg from a blower, or 4.6 to 6.2 kg from a plant on the walkway.

The plant is the only part that can hold a cage through a bad night on its own, and it is also the most expensive line in the budget. It is sold to a site that has already lost fish, shared over four cages at 6,500 AED a cage. Everywhere else, the blower does the job for a twentieth of the price.

Where the sea already mixes the water, the platform sells the cheap thing: eyes on the cage for 6 AED a night.

No unit claims to make oxygen it cannot. Every claim here is small enough to prove in sixteen weeks.
