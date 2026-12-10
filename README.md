# ShaBot (Shawarma Bot)

A solar-powered floating pump and Venturi aerator for sea cages and mangrove channels in Al Dhafra, UAE.

**From still water to steady oxygen.** A strategic project proposal. Concept document | December 2026.

---

## 1. Summary

ShaBot is a small floating raft. A DC pump pulls water from mid-depth and pushes it through two Venturi injectors. Each injector pulls air down a snorkel and shoots a horizontal jet of water and bubbles across the cage. The raft runs at night on a battery that the sun charges by day.

It does one job. It keeps a cage or a channel from going still and stale in the hours before dawn, when oxygen is lowest.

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

So ShaBot uses a pump and Venturi jets for cages and channels, and a paddlewheel for land ponds (section 7). This is a choice of tool for a setting. It is not a claim that Venturi is the best aerator.

---

## 3. Comparison

| Method | Oxygen per kWh | Clog or wear risk | Works in a net cage | Works in a mangrove channel |
| --- | --- | --- | --- | --- |
| Paddlewheel | High | High: shafts, bearings, salt, sand | No: water escapes through the mesh | No: blades and noise harm wildlife |
| Fine diffuser and blower | High | Very high: pores clog in weeks, blower burns out | Partly: vertical bubbles only | Partly: no horizontal flow |
| Coarse rubber slit hose | Medium | Low to medium | Partly: vertical only | Partly |
| Pump and Venturi jet (ShaBot) | Low to medium | Low: one impeller, wide nozzles | Yes | Yes |

Transfer depends on depth, water temperature, salinity and nozzle design. The pilot measures it on site.

---

## 4. Design

### 4.1 Fixed jet head, no swivel

The nozzle head does not rotate. An underwater swivel adds a seal, a moving part and the first point that fouls. ShaBot uses 2 or 4 fixed nozzles set at 15 to 30 degrees off horizontal, aimed across the cage. The aim is set at installation. This gives the same mixing with no joint.

### 4.2 Pump sized by pressure, not by watts

A Venturi injector needs about 1 bar (10 m of head) at its inlet to pull air well. A cheap submersible sump pump gives flow, not head. It will not drive four injectors.

- Choose a pressure-rated DC pump.
- Read its curve at the duty point, not its headline flow.
- Use 2 injectors on one 300 W pump, not 4. Two working injectors beat four starved ones.

### 4.3 Battery in a sealed underwater box

Keep the battery underwater, because 48 to 50 °C air shortens LiFePO4 life. The sea keeps it cool. Build the box for the job:

- IP68 pressure-rated enclosure and potted cable glands. No service opening below the waterline.
- A leak sensor inside the box.
- A lifting tether, so one person can haul it up for service.
- A fuse and a DC breaker on every circuit, and an RCD on any AC charger.
- A written plan to lift the pack out before a storm.

### 4.4 Intake

- Screen the intake so the approach speed stays under 0.15 m/s. That protects fish and turtles.
- Raise the intake 0.5 m off the seabed. It must not lift mud.
- Aim the jets so they do not scour the cage floor or the seagrass.

### 4.5 Biofouling

Barnacles and tube worms arrive in weeks in the Gulf. The design works with that:

- Wide-throat HDPE nozzles, with no porous parts.
- Nozzles that unscrew by hand.
- A weekly check in month 1, then every two weeks.
- A sacrificial zinc anode, replaced every 6 months.

---

## 5. Energy budget

The energy budget sets the size of every other part.

### 5.1 Farm unit

| Item | Value |
| --- | --- |
| Pump | 300 W DC, pressure rated |
| Duty | 4 to 5 m3/h at 10 m head |
| Run window | 22:00 to 06:00, 8 hours |
| Night energy | 2.4 kWh |
| Solar | 2 x 550 W = 1,100 Wp |
| Daily yield | 1.1 kW x 5.2 sun hours x 0.75 derate = 4.3 kWh |
| Battery | 48 V LiFePO4, 3.5 kWh, usable 2.45 kWh at 70% depth of discharge |
| Margin | About 30% on a clear day, and less on a dusty day |

5.2 sun hours is a fair yearly average for Abu Dhabi. The 0.75 factor covers heat, dust, salt haze and cable loss. If a farm needs a full 8 hours after three dusty days, add a third panel.

### 5.2 Reserve unit

| Item | Value |
| --- | --- |
| Pump | 180 W DC, low noise |
| Run window | 00:00 to 06:00, 6 hours |
| Night energy | 1.1 kWh |
| Solar | 1 x 600 Wp |
| Daily yield | 0.6 x 5.2 x 0.75 = 2.3 kWh |
| Battery | 48 V LiFePO4, 1.6 kWh |

---

## 6. Oxygen targets and limits

Water at 36 °C and 44 PSU holds about 5.3 mg/L of oxygen at full saturation. Air cannot push it above that. The control targets follow from this.

| Setting | Value |
| --- | --- |
| Pump on | below 4.0 mg/L |
| Pump off | above 4.8 mg/L |
| Dawn minimum target | 4.0 mg/L |
| Alarm | below 3.5 mg/L |

### Mass balance for a 5 tonne cage

- Fish use about 0.2 g of oxygen per kg per hour at 36 °C. A 5,000 kg cage uses about 1 kg per hour. Over 8 night hours that is 8 kg.
- ShaBot makes 2.4 kWh at night. At 1.2 to 1.8 kg of oxygen per kWh, that is 3 to 4 kg gross. Some bubbles leave the cage. Expect 1.5 to 2.5 kg to stay useful.
- So the unit covers roughly 20 to 30% of night demand.

This is the claim ShaBot makes. It buys time and breaks the hot still layer. It does not supply all the oxygen. A cage still needs tidal flow, and stocking density still matters.

---

## 7. Where a paddlewheel wins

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
| 22:00 to 06:00 | Pump on, fixed schedule | Oxygen falls all night and reaches its low point before dawn |
| 13:00 to 16:00 | Pump off by default | Algae make oxygen in the afternoon, so oxygen is usually at its highest |
| Any time | Pump on if the sensor reads under 4.0 mg/L | Covers a calm, cloudy day or a heavy feed |

A DO sensor earns its place only when the farm acts on it. The unit carries three alarms: pump current low (blocked intake), battery low, and dawn oxygen under 3.5 mg/L.

---

## 9. Cost

Indicative parts cost for a farm unit, VAT left out. Each line is confirmed with a supplier quote before the build.

| Item | AED |
| --- | --- |
| 48 V DC pressure pump, 300 W | 1,500 |
| 2 x HDPE Venturi injectors, 1.5 inch | 900 |
| 2 x 550 W panels | 1,700 |
| MPPT charge controller | 850 |
| LiFePO4 48 V, 3.5 kWh | 4,200 |
| HDPE float and frame | 1,200 |
| Cables, glands, fuses, breakers | 700 |
| Mooring and anchor | 600 |
| Assembly labour | 800 |
| **Total with battery** | **12,450** |

Reserve unit: about 6,000 to 7,500 AED.

If the farm has walkway power, drop the panels and battery. The unit then costs about 7,000 AED and carries no night-fuel risk.

---

## 10. Permits and wildlife

Marawah is a UNESCO biosphere reserve. The project deploys there only with written approval.

- Apply to the Abu Dhabi Environment Agency before deployment.
- Get mooring approval from the coastal authority. No anchoring in seagrass.
- Mark the unit for boats, with a reflective band and a light.
- Shroud the intake and keep the approach speed under 0.15 m/s.
- No surface blades on the reserve unit.
- Write a removal plan: the unit and its battery leave the water at the end of the trial.
- Share the data with the reserve rangers. That is part of the value to them.

---

## 11. Pilot

Three months, one farm, one reserve channel.

| Step | Time | What we do | What proves it worked |
| --- | --- | --- | --- |
| 1. Bench test | Week 1 | Build one unit. Measure flow, air draw and current at the duty point. | Pump meets 4 m3/h at 10 m head. Air draw is steady. |
| 2. Cage trial | Weeks 2 to 6 | Run in one cage. Log oxygen at 1 m and 3 m depth against a control cage. | Dawn oxygen at least 0.8 mg/L higher than the control on calm nights. |
| 3. Energy check | Weeks 2 to 6 | Log battery state each dawn. | Battery stays above 20% every dawn. |
| 4. Reserve trial | Weeks 7 to 10 | Quiet unit in one mangrove channel, with rangers. | No wildlife incident, and the rangers report flow at the channel mouth. |
| 5. Report | Week 12 | Cost per kg of oxygen, uptime, fouling rate, maintenance minutes per month. | Numbers a farm can price. |

Reported measures: pump uptime as a share of scheduled hours, oxygen gain at dawn, battery state at dawn, oxygen per kWh, maintenance minutes per month, fouling rate and any wildlife incident.

---

## 12. Risks

| Risk | Effect | Response |
| --- | --- | --- |
| Pump gives flow but no head | Injectors pull no air | Choose a pressure-rated pump and test the curve first |
| Dust and heat cut solar yield | Battery dies before dawn | Add a panel, or clean the panels on a schedule |
| Biofouling of nozzles | Weak jet | Wide-throat nozzles, weekly check in month 1 |
| Battery leak or loss in a storm | Cost and pollution | Sealed box, leak sensor, tether, removal plan |
| Electrical fault in salt water | Injury | Fuses, breaker, RCD on AC, IP68 glands, one qualified installer |
| No permit | Deployment stopped | Apply early, and never deploy before approval |
| Farm expects a full oxygen supply | Disappointment | State the mass balance in the first meeting |

---

## 13. Next steps

1. Confirm the pump model and its price with a supplier in the UAE.
2. Measure the oxygen transfer of the chosen injector at 1 bar.
3. Confirm the fish weight and stocking density of one cage in Al Dhafra.
4. Confirm which agency approval each site needs, and how long it takes.
5. Agree who services the unit, how often, and at what cost.
