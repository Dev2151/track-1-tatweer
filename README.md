# ShaBot (Shawarma Bot)

**A solar-powered family of tools for sea cages and mangrove channels, through the night.**

Design proposal and pilot plan. Al Dhafra, UAE. December 2026.

---

## Contents

1. What this is, and what it is not
2. Models and prices
3. Why not a paddlewheel, or a fine diffuser
4. Comparison
5. Core design and controllers
6. The power system
7. Grid-assisted mode
8. Three ways to add oxygen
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
19. Cost breakdown, by unit
20. Permits and wildlife
21. Build and pilot
22. Risks
23. Scope: what is built, and what is refused
24. Schematic, industrial unit
25. Why this works

---

## 1. What this is, and what it is not

A sea cage in the Gulf stratifies at night. The surface cools, the deeper water stops moving, and the water at 3 m sits still while the fish use up the oxygen in it. A mangrove channel does the same, with less help from the tide.

ShaBot moves that water. It pulls it from depth and puts it back near the surface, where it can take oxygen from the air and from the algae. It runs at night, on sunlight stored in a battery, or on sunlight and shore power together.

**What it is not:** a machine that makes all the oxygen a cage needs, by itself, on sun alone. The aspirated jets add about 0.2 kg a night. That is a mixing system. Kilograms come from the oxygen options in section 8, and those need a cable.

---

## 2. Models and prices

All prices in AED, VAT excluded. Build is the parts and labour. Price is what a farm pays.

### 2.1 The four units

| Model | Job | Controller | Build | Price |
| --- | --- | --- | --- | --- |
| **ShaBot Scout** | Watch one cage | ESP32 | 3,670 | 4,500 |
| **ShaBot Farm, budget** | Mix four cages, small budget | ESP32 | 14,700 | 18,000 |
| **ShaBot Farm, towed** | Mix four cages | ESP32 | 24,500 | 30,000 |
| **ShaBot Farm, driven** | Mix four cages, moved from the office | ESP32 | 25,950 | 32,000 |
| **ShaBot Reserve** | Mix one channel mouth | ESP32 | 29,050 | Partnership |

### 2.2 The industrial unit and its oxygen options

| Build | What it does | Oxygen a night | Build | Price |
| --- | --- | --- | --- | --- |
| Industrial, pumps only | 94 m3/h, six nozzles, cable | 0.4 to 0.7 kg | 48,900 | 60,000 |
| Industrial and standard blower | plus 750 W blower, 3 m hose | 2 to 3 kg | 51,950 | 63,500 |
| Industrial and blower into the jets | plus 1,100 W, no porous part | 3 to 4 kg | 53,000 | 65,000 |
| Industrial and deep blower | plus 1,500 W, 5 m hose | 4 to 6 kg | 53,500 | 65,500 |
| **Industrial and PSA** | **plus 90% oxygen plant** | **6 to 9 kg** | **73,400** | **89,000** |

### 2.3 What a site actually buys

| Package | Contents | Build | Price |
| --- | --- | --- | --- |
| Watch only | 4 scouts, one per cage | 14,680 | 18,000 |
| Mix on four cages | 1 raft towed, 2 scouts | 31,870 | 39,000 |
| Full site, no oxygen plant | 1 raft towed, 4 scouts, 1 industrial with blower | 68,750 | 87,500 |
| **Full site, with PSA** | **1 raft towed, 4 scouts, 1 industrial with PSA** | **88,750** | **111,500** |

One farm with four cages: 111,500 AED, and that is the top of the range. A farm with one cage and a small budget starts at 18,000 AED.

### 2.4 Running cost, per unit, per season of four months

| Unit | Upkeep | Cost per night |
| --- | --- | --- |
| Scout | 300 | about 5 AED |
| Farm, towed | 820 | 35 AED |
| Reserve | 900 | 42 AED |
| Industrial, with PSA | 1,600 | 92 AED |

No software fee, no licence, no subscription, on any unit.

---

## 3. Why not a paddlewheel, or a fine diffuser

A paddlewheel is the best aerator for a shallow pond. It is wrong here:

- A surface paddlewheel throws water out through the mesh in the top 30 cm. The fish sit 2 to 4 m down.
- Above-water motors and shafts in 45 PSU salt air and desert dust seize without constant greasing.
- Exposed blades harm turtles, dugongs and birds.

A fine porous diffuser gives the best oxygen per kWh on paper. It is not used here:

- Fine pores clog in 2 to 3 weeks in this water, raise back pressure, and burn out the blower.
- A porous plate in a jet throat is worse: it clogs and it steals the flow.

Fine bubbles are still wanted, so they are made the other way: a blower into the aspirator rings, or a PSA oxygen plant. Both are in section 8. Neither has a porous part in the water.

---

## 4. Comparison

| Method | Oxygen per kWh | Water moved per kW | Clog risk | Net cage | Reserve channel |
| --- | --- | --- | --- | --- | --- |
| Paddlewheel | 1.5 to 2.5 kg | High, surface only | High | No | No |
| Fine porous diffuser | 1.5 to 3.0 kg | Very low | Very high | Partly | Partly |
| Coarse slit hose and blower | 0.4 to 0.7 kg | Low | Medium | Yes, with a jet | Yes |
| Blower into the jets | 0.6 to 0.9 kg | High | Low | Yes | Yes |
| **PSA oxygen, 90%, into the jets** | **0.7 to 1.0 kg** | **High** | **Low** | **Yes** | **Yes** |
| Pump and aspirated jet, no blower | 0.3 to 0.8 kg | High, at depth | Low | Yes | Yes |

---

## 5. Core design and controllers

### 5.1 Pumps

A cheap 500 AED pump turns 15% of its electricity into water. A good DC pump turns 35%.

| Unit | Pumps | Flow | Electrical |
| --- | --- | --- | --- |
| Farm | 2 x 300 W | 26 m3/h | 600 W |
| Industrial | 2 x 800 W and 2 x 300 W | 94 m3/h | 2,200 W |
| Reserve | 1 x 800 W | 34 m3/h | 800 W |

Two pumps minimum everywhere, because a night machine that stops at 3 am is worthless.

### 5.2 Run window

Farm 00:00 to 08:00. Reserve 22:00 to 06:00. Industrial 22:00 to 06:00 in two stages: pumps from 22:00, pumps and oxygen from 02:00.

### 5.3 Air injection

Each nozzle carries an aspirator ring, 6 L/min, drawn in by the jet. On the industrial unit a blower or a PSA feeds that ring under pressure, which is what makes fine bubbles without a porous part.

### 5.4 Nozzle aim

- Farm: two 80 mm nozzles, across the cage at 1.5 to 2.5 m depth, above or beside the shoal.
- Industrial: six nozzles in three directions, 90 degrees apart, so the cage turns slowly instead of getting one straight current.
- Reserve: four 75 mm nozzles along the channel, mid-depth, never at the bed.
- Fixed angle. No swivel: an underwater joint is a seal and the first thing to foul.
- Never at the net.

### 5.5 Intake

Screen the intake so approach speed stays under 0.15 m/s. Farm and industrial: 0.5 m off the bed, drawing at 3 m. Reserve: 2.5 m. Draw deep, discharge high.

### 5.6 Biofouling

Wide-throat HDPE nozzles that hand-unscrew. Weekly check in month 1, then fortnightly. Zinc anode every 6 months. Pump current is logged, so a blocked nozzle shows before the jet dies.

### 5.7 Electrical rules in salt water

One isolated ground point per unit, not two. Insulation test before anything enters the water. Fuses sized to the cable. 6 mm2 at the pumps, 10 mm2 from the panels, drop under 3%.

For any shore connection: 30 mA RCD at both ends, an isolator on the post, IP68 connectors, cable on floats.

### 5.8 Two controllers, on purpose

| Unit | Controller | Why |
| --- | --- | --- |
| Scout, Farm, Reserve | ESP32, 400 AED | Low power, 1 W asleep, runs the clock, the sensors and the link |
| Industrial | PLC, 1,200 AED | Real terminals, a lamp per circuit, a switch per pump |

The industrial unit gets the PLC for one reason: when a farm electrician opens the box at 2 am, he must see wires and lamps, not a phone app. The PLC runs with no network at all. Both boards speak the same MQTT topic, so the dashboard does not care which it is talking to.

---

## 6. The power system

### 6.1 Panels

| Item | Farm | Industrial |
| --- | --- | --- |
| Panels | 4 x 600 W bifacial = 2,400 Wp | 6 x 600 W bifacial = 3,600 Wp |
| Tilt | 15 degrees, two rows | 15 degrees, two rows |
| Controllers | One MPPT per panel | One MPPT per panel |
| Daily yield, clean | 9.24 kWh | 13.9 kWh |
| Daily use | 4.95 kWh | 17.6 to 35.6 kWh |
| Margin | 87% clean, 56% dusty | cable fills the gap |

One panel per controller removes the biggest solar loss on a raft: one fouled panel dragging the others.

### 6.2 The hulls

| Item | Farm | Industrial |
| --- | --- | --- |
| Deck | 4.6 x 2.8 m, 12.9 m2 | 5.6 x 3.2 m, 17.9 m2 |
| Pontoons | 2 x 0.40 m x 4.6 m | 2 x 0.50 m x 5.6 m |
| Lift | 1,160 kg | 2,200 kg |
| Load | about 400 kg | about 700 kg with a PSA |
| Draft | 0.14 m | 0.17 m |

### 6.3 What is not worth fitting

| Extra source | Real gain here | Verdict |
| --- | --- | --- |
| 9 W trickle panel | 0.1 kWh a day | No |
| Small wind turbine, 300 W | 30 to 80 Wh a day; Gulf wind is 3 to 4 m/s | No on a raft |
| Wave or motion generator | Unproven at this size | No |
| Thermoelectric from pump heat | Milliwatts | No |
| Clean panels, monthly | 10 to 25% of yield | Yes, and it is free |

Above about 50 W, a shore cable beats every generator: 1 kWh from the grid costs about 0.40 AED, and 1 kWh of new solar on a raft costs about 2.50 AED of hardware.

### 6.4 Battery

| Unit | Pack | Usable | Night load | At dawn |
| --- | --- | --- | --- | --- |
| Farm | 48 V 160 Ah, 7.68 kWh | 6.14 kWh | 4.95 kWh | 15% |
| Industrial | 48 V 300 Ah, 14.4 kWh | 11.5 kWh | up to 35.6 kWh | cable fills the gap |
| Reserve | 48 V 200 Ah, 9.60 kWh | 7.68 kWh | 6.52 kWh | 15% |

The pack sits underwater in a sealed box, because air at 48 to 50 C shortens LiFePO4 life and the sea does not. It charges to 90%, not 100%.

---

## 7. Grid-assisted mode

- A 5 kW hybrid inverter and charger takes 230 V from the shore cable and 48 V from the panels, and feeds one 48 V bus.
- Panels charge the battery first. The cable takes the rest of the load in real time.
- Cable fails: the unit falls back to sun and battery, and the dashboard says so.
- Sun fails: the cable carries everything.

| Item | Farm, solar only | Industrial, solar and cable |
| --- | --- | --- |
| Pump power | 600 W | 2,200 W |
| Water pumped a night | 208 m3 | 752 m3 |
| Energy a night, pumps only | 4.95 kWh | 17.6 kWh |
| Grid cost a night | 0 | about 1.5 AED |
| Mixed volume of a cage | 15 to 30% | 40 to 60% |

At 0.40 AED per kWh the cable is the cheapest energy on the site.

---

## 8. Three ways to add oxygen

The aspirated jets alone add 0.2 kg a night. These are the three ways to get kilograms.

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

The same idea, but the air goes into the aspirator rings instead of a hose. No porous part touches the water. The jet breaks the air into 0.5 to 1 mm bubbles and throws them across the cage.

| Item | Value |
| --- | --- |
| Blower | 1,100 W, 300 L/min, 0.5 bar |
| Injection | 6 aspirator rings, one per nozzle |
| Energy, 6 h | 6.6 kWh |
| Oxygen | 3 to 4 kg |
| Cost | 4,100 AED |

This answers "why not fine bubbles through the jets". A porous plate in the jet clogs and steals flow. A blower into the ring gives fine bubbles with no porous part, and it is 20 to 40% better than the same blower on a hose, because the bubbles travel with the water.

Bubble size still matters less than depth. Three metres is about 20 seconds of contact.

### 8.3 PSA oxygen generator, 90%

A pressure swing adsorption unit splits oxygen from compressed air. This is the only option that can hold a cage through a bad night on its own.

| Item | Value |
| --- | --- |
| Output | 1 Nm3/h, about 90% oxygen |
| Feed | Oil-free compressor, 7 bar, 0.75 kW |
| Total power | 1.5 kW |
| Energy, 6 h | 9.0 kWh |
| Oxygen made | 8 to 12 kg a night |
| Reaching the water | 6 to 9 kg, at 60 to 80% absorption |
| Cost | 18,000 PSA, 5,000 oil-free compressor, 1,500 hose and venturi |
| Total | 24,500 AED |

**Why it beats a blower per kilogram.** A blower pushes 21% oxygen and most of it escapes. A PSA pushes 90%, and pure oxygen dissolves far faster. Per kWh: 0.7 to 1.0 kg, against 0.4 to 0.7 kg.

**Why it is not standard.** It costs 24,500 AED, it needs a compressor, and it puts 90% oxygen beside grease, electrics and people. Rules: oil-free compressor only, no grease on any fitting, the plant in a vented box with a sign, and injection cut at 95% saturation so the fish do not get gas bubble disease.

**Where it wins.** One PSA on the walkway can feed four cages through four hoses. Then it is not a per-cage cost, and the oxygen is cheaper than a delivered cylinder.

---

## 9. The mixing numbers

A free jet entrains 6 to 8 times its own flow. Near a net wall it loses some, so the honest range is 3 to 6. Entrained water is not mixed water: the effect stays local and re-stratifies.

| Item | Farm | Industrial | Reserve |
| --- | --- | --- | --- |
| Pumps | 2 x 300 W | 2 x 800 W, 2 x 300 W | 1 x 800 W |
| Pumped flow | 26 m3/h | 94 m3/h | 34 m3/h |
| Pumped per night | 208 m3 | 752 m3 | 274 m3 |
| Carried in the plume, 3 to 6:1 | 620 to 1,250 m3 | 2,250 to 4,500 m3 | 820 to 1,650 m3 |
| Volume actually mixed | 15 to 30% | 40 to 60% | 15 to 30% |
| Fast core | 6 m3 | 18 m3 | 12 m3 |

A dye test in week 6 measures the mixed volume. If it lands outside the stated range, the document says so afterwards.

---

## 10. Movement, farm unit

**Towed, 24,500 AED.** Towing a 4.6 m raft with 10 m2 of panel standing 1.3 m up is a two person job in a breeze. Plan 25 minutes and a second hand on the boat, and tow only under 15 knots.

**Driven, 25,950 AED.** Two ducted thrusters and a sonar fence. Maximum 0.2 m/s, set in firmware.

1. **No command, no thrust.** Five seconds without a command and thrust stops.
2. **Cage fence.** Any command within 1.5 m of the net is refused.
3. **Low battery, no move.** Below 30% charge.
4. **Lost position, no move.** Without a GPS fix.
5. **Manual only.** The raft never drives itself.

The industrial unit does not move. It is held by four ground screws, because a shore cable and a moving raft do not mix.

---

## 11. Fish and wildlife

### 11.1 In a cage

- **The jet goes where the fish are not.** The fast core is 6 m3 on the farm unit and 18 m3 on the industrial unit.
- **Constant slow motion.** Fish startle at changes, not at steady motion.
- **Noise stopped at the source.** Brushless pumps on rubber mounts.
- **Habituation.** Two days of visiting the target cage first.
- **Paired with feeding.** Food beats fear.
- **No strobe and no underwater light.** One shielded marker light on top.
- **Oxygen never above saturation.** The controller cuts injection at 95% saturation, because supersaturated water gives fish gas bubble disease.

### 11.2 In the reserve

Placed once by the ranger. No thruster, no wash. Two ground screws, never an anchor in seagrass. No exposed propeller. Sound under 55 dB(A) at 1 m. 0.5 m clear of the bed, mid-depth jet. No unit near a nesting beach from March to July.

### 11.3 The camera, in any cage

Daylight only, or infrared with no visible glow. Down the outside face of the net, never inside the shoal. Same time, same place, each week.

---

## 12. Dissolved oxygen, honestly

In warm, salty water, 8 to 15% of the oxygen in injected air dissolves. Pure oxygen dissolves much faster, and a jet fed with it absorbs 60 to 80%.

| Item | Farm | Industrial, jets only | Industrial, blower | Industrial, PSA |
| --- | --- | --- | --- | --- |
| Oxygen source | air, 21% | air, 21% | air, 21% | PSA, 90% |
| Delivered a night | 1.6 kg | 4.8 kg | 20 kg | 8 to 12 kg |
| Absorption | 8 to 15% | 8 to 15% | 8 to 15% | 60 to 80% |
| Dissolved | 0.13 to 0.24 kg | 0.4 to 0.7 kg | 2 to 3 kg | 6 to 9 kg |
| Extra energy | included | included | 4.5 kWh | 9 kWh |
| Cost per kg | n/a | n/a | 20 to 30 AED | 6 to 9 AED |

**How much is enough?** A 5 tonne cage at 30 C uses about 1.2 kg of oxygen an hour, so about 12 kg a night. The tide, the surface and the algae meet most of that. Aeration is the backup for a still, cloudy night. The blower covers a fifth. The PSA covers half to three quarters.

**Control targets:** pump on below 4.0 mg/L, off above 4.8, dawn minimum 4.0, alarm below 3.5, oxygen injection cut at 95% saturation.

---

## 13. Where a paddlewheel wins

| Setting | Primary machine |
| --- | --- |
| Land pond or raceway | Solar paddlewheel |
| Well-flushed open-sea cage | ShaBot Scout |
| Low-flush sea cage | Pump and jet, ShaBot Farm |
| Sea cage with a cable and a bad-night risk | Industrial unit with the PSA |
| Mangrove channel | Pump and jet, ShaBot Reserve |

---

## 14. The reserve unit, in full

| Load | Power | Hours | Energy |
| --- | --- | --- | --- |
| Pump | 800 W | 8.0 | 6.40 kWh |
| Radio and controller | 5 W | 24.0 | 0.12 kWh |
| **Total** | | | **6.52 kWh** |

Supply: 5 x 660 W bifacial = 3,300 Wp at 20 degrees, 13.4 kWh clean, 12.7 after charge loss, 95% clean margin, 63% dusty. Battery 48 V 200 Ah. Hull 4.8 x 3.0 m, two ground screws.

| Item | AED |
| --- | --- |
| Brushless propeller pump, 800 W, 34 m3/h at 3 m | 3,200 |
| 4 x HDPE nozzles with aspirator rings, 75 mm | 1,100 |
| 5 x 660 W bifacial panels | 4,250 |
| 5 x MPPT controller, 30 A | 1,750 |
| LiFePO4 48 V 200 Ah, 9.60 kWh | 11,500 |
| HDPE float, 4.8 x 3.0 m | 2,000 |
| Mooring kit | 800 |
| Cables, glands, fuses | 800 |
| ESP32, GPS, leak sensor | 750 |
| 4G module, antenna and mast | 500 |
| Optical DO probe | 1,400 |
| Assembly and placement | 1,000 |
| **Total** | **29,050** |

Cost per night: 29.1 + 9.2 + 3.4 = 42 AED.

---

## 15. The scout unit

A 6 kg solar float clamped to the walkway: optical oxygen probe, temperature at three depths, a camera on a hand reel, 4G, and the same dashboard. It reports all night, warns under 3.5 mg/L, shows the top-to-bottom gap, photographs the net weekly, and builds the record a farm needs for a buyer or an inspector.

It cannot fix anything. That is why it is sold as a watch and a record.

**False alarms are the whole risk.** Hysteresis 0.3 mg/L, 10 minute confirm, one alert a day at most.

| Item | Value |
| --- | --- |
| Solar | 20 W panel |
| Battery | 12 V 6 Ah, 72 Wh |
| Build | 3,670 AED |
| Price | 4,500 AED |
| Cost per night | about 5 AED |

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
| Any time | Pump on if the sensor reads under 4.0 mg/L | Covers a calm, cloudy day |
| Monthly, 20 minutes | Clean the panels | The biggest single loss on the raft |

**Three software overrides.**

1. **Sensor beats clock.** Above 4.8 mg/L at 1 am, one pump stops, the rest at half power.
2. **Feed shift.** The start moves two hours after a logged feed.
3. **Battery floor.** At 15% charge the pumps stop; on the industrial unit the cable carries the load alone.

Six alarms: pump current low, battery low, link lost, shore power lost, oxygen above 95% saturation, dawn oxygen under 3.5 mg/L.

---

## 17. Link, dashboard and warnings

4G module and SIM, 300 AED plus 50 AED a month. Dashboard on a phone, free tier to start. MQTT, 300 to 600 ms, which is why the raft never drives itself.

**The dashboard:** live map, drive pad, battery, solar input per panel, shore power in, pump state, oxygen source state, dissolved oxygen, temperature at three depths, signal, alarms, net photos, CSV log, morning report, two roles.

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
| Dust and salt on panels | 10 to 25% of yield | Monthly clean |
| Charge and discharge loss | 5 to 8% | MPPT, charge to 90% |
| AC to DC conversion | 6 to 10% | One hybrid charger on the raft |
| Cable voltage drop | 2 to 5% | 6 mm2 at the pumps, 10 mm2 at the panels |
| Air is 79% nitrogen | Most of a blower's energy is wasted | Use a PSA if the kilograms matter |
| Coarse bubbles in 3 m | 70 to 80% of the oxygen escapes | Deeper hose, or fine bubbles |
| PSA compressor heat | 5 to 8% | Ventilated box, cool air intake |
| Nozzle fouling | 10 to 30% of flow | Wide throat, current watch |

---

## 19. Cost breakdown, by unit

### 19.1 Farm, solar only

| Item | AED |
| --- | --- |
| 2 x 300 W DC pumps | 3,000 |
| 2 x HDPE nozzles with aspirator rings, 80 mm | 700 |
| 4 x 600 W bifacial panels | 3,800 |
| 4 x MPPT controller, 30 A | 1,400 |
| Tilt frame | 450 |
| LiFePO4 48 V 160 Ah, 7.68 kWh | 9,200 |
| HDPE float, 4.6 x 2.8 m | 1,800 |
| Cables, glands, fuses | 850 |
| ESP32, GPS, compass, leak sensor | 700 |
| 4G module and antenna | 400 |
| Optical DO probe | 1,400 |
| Assembly labour | 900 |
| **Total, towed** | **24,500** |
| Thrusters and sonar fence | 1,450 |
| **Total, driven** | **25,950** |

Budget build: 14,700.

### 19.2 Industrial

| Item | AED |
| --- | --- |
| 2 x 800 W and 2 x 300 W DC pumps, 94 m3/h | 6,400 |
| 6 x HDPE nozzles, three directions | 1,600 |
| 6 x 600 W bifacial panels, 3,600 Wp | 5,700 |
| 6 x MPPT controller, 30 A | 2,100 |
| Hybrid inverter and charger, 5 kW | 4,500 |
| Shore cable, floats, RCD, isolator, IP68 | 1,500 |
| LiFePO4 48 V 300 Ah, 14.4 kWh | 17,000 |
| HDPE float, 5.6 x 3.2 m | 3,200 |
| Ground screws and mooring kit | 1,400 |
| Cables, glands, fuses, DC breakers | 1,400 |
| PLC, 24 V, enclosure, terminals | 1,200 |
| 4G module, antenna and mast | 500 |
| Optical DO probe | 1,400 |
| Assembly and placement | 1,600 |
| **Total, pumps only** | **48,900** |

### 19.3 PSA oxygen plant

| Item | AED |
| --- | --- |
| PSA oxygen generator, 1 Nm3/h, 90% | 18,000 |
| Oil-free compressor, 7 bar, 0.75 kW | 5,000 |
| Venturi injectors, hose, fittings, oxygen-rated | 1,500 |
| **Total** | **24,500** |

Industrial with PSA, all in: **73,400 AED build, 89,000 AED to a farm.**

---

## 20. Permits and wildlife

- Apply to the Abu Dhabi Environment Agency before deployment in the reserve.
- Mooring approval: site, mooring type, panel footprint, cable route.
- No anchoring in seagrass. Ground screws on a site the ranger picks.
- Mark the unit for boats, with a reflective band and a shielded light.
- Shroud the intake, approach speed under 0.15 m/s, duct every propeller.
- Shore cable is a marked hazard: on floats, marked at both ends, removed at the end of the trial.
- Oxygen plant: oil-free compressor, ventilated box, no grease, no smoking, a sign on the box.
- Removal plan: unit, mooring, cable, oxygen plant and battery leave the water at the end.

---

## 21. Build and pilot

### 21.1 Build, weeks 0 to 4

Bench test flow at the duty head, jet speed, air draw, blower output, PSA purity and flow, current, cable drop, sound, camera exposure. Assemble, then insulation test before anything enters the water.

Pass mark: farm 26 m3/h, industrial 94 m3/h, reserve 34 m3/h at 3 m head, jet 0.9 to 1.1 m/s, blower 200 L/min at 0.3 bar, PSA 90% at 1 Nm3/h, cable drop under 3%, RCD trip at 30 mA.

### 21.2 Pilot, weeks 5 to 16

| Step | Time | What is done | What proves it works |
| --- | --- | --- | --- |
| Scout trial | Weeks 5 to 9 | Four scouts on four cages. | Every dawn on record, one false alarm a week at most |
| Cage trial | Weeks 5 to 9 | Farm unit against a control cage. | Dawn oxygen 0.4 mg/L higher |
| Industrial trial | Weeks 5 to 9 | Cable connected, oxygen from 02:00. | Mixed volume 40 to 60% |
| Oxygen trial | Weeks 6 to 10 | Blower, then PSA, same cage, same hours. | PSA gives 2 to 3 times the kilograms |
| Power trial | Weeks 5 to 9 | Battery, solar, shore power logged nightly. | Shore power back in under 2 seconds after a trip |
| Tow test | Weeks 6 to 9 | Two people and a boat. | A move under 25 minutes, no net contact |
| Fish test | Weeks 6 to 9 | Feed intake and shoal behaviour. | No fall in feed intake |
| Dye test | Week 6 | Dye at the nozzle, depth profile before and after. | Mixed volume inside the stated range |
| Safety test | Week 7 | RCD trip, insulation, oxygen box ventilation. | 30 mA trip, no oxygen build-up |
| Net photo test | Weeks 6 to 9 | Weekly photos against a diver. | Within one grade on 8 of 10 panels |
| Reserve trial | Weeks 10 to 13 | Ranger fixes the unit at a channel mouth. | No wildlife incident, dawn oxygen 0.4 mg/L higher |
| Cost check | Week 14 | Real spending against section 19. | Within 15% of estimate |

---

## 22. Risks

| Risk | Effect | Response |
| --- | --- | --- |
| User expects an oxygen generator from the solar raft | Disappointment | Section 12 first |
| Selling mixing to a well-flushed site | Money wasted | Scout first, flow check before any quote |
| Pump fails at 3 am | Half the flow | Two pumps minimum |
| Dust and salt cut solar yield | Battery dies before dawn | Four panels, 56% dusty margin |
| Raft flips in a shamal | Total loss | Low deck, panels stowed, mooring for 40 knots |
| Tow line snatches in wind | Injury, net damage | Two people, under 15 knots |
| Shore cable in the water | Shock risk | 30 mA RCD both ends, isolator, IP68, floats |
| Oxygen-rich air near grease or spark | Fire | Oil-free compressor, no grease, vented box, sign |
| Dissolved oxygen above saturation | Gas bubble disease | Injection cut at 95% saturation |
| PSA compressor fails | No oxygen | Alarm, fallback to the blower |
| Slit hose clogs | Transfer falls | Coarse slits, monthly scrub |
| Panels never cleaned | 25% of yield lost | In the schedule and the running cost |
| False alarm at 2 am | Farm switches it off | Hysteresis, confirm delay, one a day |
| Probe drift | Wrong decisions | Monthly clean and check |

---

## 23. Scope: what is built, and what is refused

| Not built | Why not |
| --- | --- |
| A raft for every cage | One unit in rotation covers four |
| Fine porous diffusers in the water | They clog in weeks |
| A porous plate inside a jet throat | It clogs and steals flow |
| Blower into the jets | Built, section 8.2 |
| PSA oxygen generator | Built as an option, section 8.3 |
| Wind turbine on the raft | Gulf wind is 3 to 4 m/s |
| 6 to 9 W trickle generators | 3 minutes of pumping |
| Underwater camera with lights | Startles fish |
| Autonomous patrol | The link is slow and the farm is not ready |
| App store apps | One web page covers every phone |

---

## 24. Schematic, industrial unit with PSA

```
   6 x 600 W bifacial (3,600 Wp)      230 V cable from the walkway
   ____________________________________       ================
  /                                   /|            |
 /___________________________________/ |     [RCD, isolator]
 ~~~~~~~ surface ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
  |  hull 5.6 x 3.2 m   [hybrid 5 kW]   |
  | [pump 800] [pump 800] [battery 300 Ah] |
  | [pump 300] [pump 300] [PLC]            |
  |        [PSA 1 Nm3/h + oil-free compressor] |
  v      v        v            v
 3 m ---- intakes ---- oxygen to the aspirator rings ----

  six nozzles in three directions, slow rotation of the cage

 shore 230 V --[RCD][isolator]--+-- hybrid charger 5 kW ----+
                                |                          |
 panels 3,600 Wp -- MPPT x6 ----+-------- 48 V DC bus ------+
                                                           |
                    +--------------+--------------+---------+
                    |              |              |
               48 V 300 Ah      pumps x4       PSA 1.5 kW
                14.4 kWh        2,200 W        or blower
```

---

## 25. Why this works

A cage in Al Dhafra stops mixing at night. ShaBot fits the sea at four sizes, and each one states what it can and cannot do.

With sun only, the raft mixes 15 to 30% of a cage a night for 35 AED, at 30,000 AED. With a cable, the industrial unit runs four times the pump power, six nozzles in three directions, and one of three oxygen options. The PSA gives 6 to 9 kg at 6 to 9 AED per kilogram, which is the price of a cylinder without the delivery and without the 3 am problem.

A four cage farm can be fitted from 18,000 AED for eyes on one cage, up to 111,500 AED for the full site with the oxygen plant.

Where the sea already mixes the water, the platform sells the cheap thing: eyes on the cage for about 5 AED a night, with a net photo once a week.

No unit claims to make oxygen it cannot. Every claim here is small enough to prove in sixteen weeks.
