# ShaBot (Shawarma Bot)

A solar-powered floating pump and Venturi aerator for sea cages and mangrove channels in Al Dhafra, UAE.

**Version 4.0.** Rebuilt with corrected energy numbers, realistic oxygen targets, a fixed jet head and a costed parts list.

---

## 1. What it is, in one page

ShaBot is a small floating raft. A DC pump pulls water from mid-depth and pushes it through two Venturi injectors. Each injector pulls air down a snorkel and shoots a horizontal jet of water and bubbles across the cage. The raft runs at night on a battery that the sun charges by day.

It does one job. It keeps a cage or a channel from going still and stale in the hours before dawn, when oxygen is lowest.

**What it is not:**

- It is not a replacement for tidal exchange. The sea still does most of the work.
- It is not cheaper than a shore connection. If a farm has power on the walkway, use it.
- It is not the most efficient aerator per kWh. Paddlewheels and fine diffusers beat it. They also fail in this setting (section 3).
- It does not make "millions of fine bubbles". Venturi bubbles are 0.5 to 3 mm. That is coarse. It is still enough to move gas and water.

---

## 2. The honest engineering position

Air stones and fine-pore diffusers are the best oxygen transfer per kWh, and they are wrong here:

- They clog in 2 to 3 weeks in warm, salty, biofouling water. Clogged pores raise back pressure and burn out the blower.
- They need a blower that loses efficiency as the diffuser fouls.
- They make no horizontal current. In a cage, water 2 m away stays still.

Paddlewheels are the best aerator for a shallow pond, and they are wrong here:

- In a net cage, a surface paddlewheel throws water out through the mesh. The fish sit 2 to 4 m down, where nothing changed.
- Above-water motors, gearboxes, bearings and shafts in 45 PSU salt air and desert dust seize without constant greasing.
- Exposed blades at the surface are a hazard for turtles, dugongs and birds. They are also loud.

So ShaBot uses the pump and Venturi for cages and channels. It keeps a paddlewheel as the first choice for land ponds (section 7). This is a choice about the setting, not a claim that Venturi is the best aerator.

---

## 3. Comparison

| Method | Oxygen per kWh | Clog or wear risk | Works in a net cage | Works in a mangrove channel |
| --- | --- | --- | --- | --- |
| Paddlewheel | High | High: shafts, bearings, salt, sand | No: water escapes through the mesh | No: blades and noise harm wildlife |
| Fine diffuser and blower | High | Very high: pores clog in weeks, blower burns out | Partly: vertical bubbles only | Partly: no horizontal flow |
| Coarse rubber slit hose | Medium | Low to medium | Partly: vertical only | Partly |
| Pump and Venturi jet (ShaBot) | Low to medium | Low: one impeller, wide nozzles | Yes | Yes |

Source of the ranking: standard aquaculture aeration figures. Transfer efficiency depends on depth, temperature, salinity and nozzle design. Measure it in the pilot. Do not quote a number before you measure.

---

## 4. Design corrections

### 4.1 No rotating head

Drop the rotating manifold. An underwater swivel is a seal, a moving part and the first thing to foul. Use 2 or 4 fixed nozzles set at 15 to 30 degrees off horizontal, aimed across the cage. Fix the aim at installation. This does the same mixing with no joint.

### 4.2 Size the pump by pressure, not by watts

A Venturi injector needs about 1 bar (10 m of head) at its inlet to pull air well. Most cheap submersible sump pumps give flow, not head. They will not drive four injectors.

- Choose a pressure-rated DC pump.
- Read its curve at the duty point, not its headline flow.
- Use 2 injectors on one 300 W pump, not 4. Two working injectors beat four starved ones.

### 4.3 Battery box

Keep the battery underwater, because 48 to 50 °C air kills LiFePO4 life. But build the box properly:

- IP68 pressure-rated enclosure, potted cable glands, no service opening below the waterline.
- A leak sensor inside the box.
- A lifting tether so one person can haul it up for service.
- A fuse and a DC breaker on every circuit. An RCD on any AC charger.
- A written plan to remove the pack before a storm.

### 4.4 Intake

- Screen the intake so the approach velocity stays below 0.15 m/s. That protects fish and turtles.
- Raise the intake 0.5 m off the seabed. Do not lift mud.
- Aim jets so they do not scour the cage floor or the seagrass.

### 4.5 Biofouling

Barnacles and tube worms arrive in weeks in the Gulf. Design for it:

- Wide-throat HDPE nozzles, no porous parts.
- Nozzles that unscrew by hand.
- A weekly check in month 1, then every two weeks.
- A sacrificial zinc anode, replaced every 6 months.

---

## 5. Energy: the sums that decide the design

This is where the old version failed. A 750 W pump run for 10 hours needs 7.5 kWh a day. Two 550 W panels make about 4 kWh a day in Gulf heat. The unit would die in the first night.

### 5.1 Farm unit

| Item | Value |
| --- | --- |
| Pump | 300 W DC, pressure rated |
| Duty | 4 to 5 m3/h at 10 m head |
| Run window | 22:00 to 06:00, 8 hours |
| Night energy | 2.4 kWh |
| Solar | 2 x 550 W = 1,100 Wp |
| Daily yield | 1.1 kW x 5.2 sun hours x 0.75 derate = 4.3 kWh |
| Battery | 48 V LiFePO4, 3.5 kWh (usable 2.45 kWh at 70% depth of discharge) |
| Margin | About 30% on a clear day. Watch it on a dusty day. |

5.2 sun hours is a fair yearly average for Abu Dhabi. The 0.75 factor covers heat, dust, salt haze and cable loss. If the farm needs a full 8 hours after three dusty days, add a third panel.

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

## 6. Oxygen: what the unit can and cannot do

Water at 36 °C and 44 PSU holds about 5.3 mg/L of oxygen at full saturation. Air cannot push it above that. Any target of 6.5 mg/L in summer is impossible.

So the control targets must change:

| Setting | Old (wrong) | New |
| --- | --- | --- |
| Pump on | below 5.0 mg/L | below 4.0 mg/L |
| Pump off | above 6.5 mg/L | above 4.8 mg/L |
| Dawn minimum target | 5.0 mg/L | 4.0 mg/L, with a 3.5 mg/L alarm |

### Mass balance for a 5 tonne cage

- Fish use about 0.2 g of oxygen per kg per hour at 36 °C. A 5,000 kg cage uses about 1 kg per hour. Over 8 night hours that is 8 kg.
- ShaBot makes 2.4 kWh at night. At 1.2 to 1.8 kg of oxygen per kWh, that is 3 to 4 kg gross. Some bubbles leave the cage. Expect 1.5 to 2.5 kg to stay useful.
- So the unit covers roughly 20 to 30% of night demand.

That is the honest claim. ShaBot buys time and breaks the hot still layer. It does not supply all the oxygen. A cage still needs tidal flow, and stocking density still matters.

State the cage size and the stocking density in the pilot, so the number can be checked.

---

## 7. Where a paddlewheel wins

For land ponds, raceways and lined tanks, use a solar paddlewheel. Nothing beats it there: it moves the whole pond in a circle and it adds the most oxygen per kWh.

The rule for the buyer:

| Setting | Primary machine |
| --- | --- |
| Land pond or raceway | Solar paddlewheel |
| Floating sea cage | Pump and Venturi jet (ShaBot Farm) |
| Mangrove channel | Pump and Venturi jet (ShaBot Reserve) |

A hybrid is fine on a cage, but only as an add-on: a small splash impeller to break the surface film. Keep it small. It is not the main machine.

---

## 8. Control schedule

Run at night. The dangerous window is 2 to 6 am, not the afternoon.

| Time | Action | Why |
| --- | --- | --- |
| 22:00 to 06:00 | Pump on, fixed schedule | Oxygen falls all night and reaches its low point before dawn |
| 13:00 to 16:00 | Pump off by default | Algae make oxygen in the afternoon. Oxygen is usually at its highest |
| Any time | Pump on if the sensor reads under 4.0 mg/L | Covers a calm, cloudy day or a heavy feed |

Add a DO sensor only when the farm will act on it. A sensor with no alarm and no owner is wasted money.

Alarms: pump current low (blocked intake), battery low, dawn DO under 3.5 mg/L.

---

## 9. Cost, with the mistake corrected

The old figure of 3,500 to 4,800 AED cannot be right. A battery that runs a pump for 8 hours costs about that much on its own.

Indicative parts cost, farm unit, VAT left out. Confirm every line with a local supplier before you quote it.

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

If the farm has walkway power, drop the panels and battery: about 7,000 AED per farm unit, and no night-fuel risk.

---

## 10. Permits and wildlife

Marawah is a UNESCO biosphere reserve. Do not deploy there until you have written approval.

- Apply to the Abu Dhabi Environment Agency for the deployment.
- Get mooring approval from the coastal authority. No anchoring in seagrass.
- Mark the unit for boats. Add a reflective band and a light.
- Shroud the intake. Keep the approach velocity under 0.15 m/s.
- No surface blades on the reserve unit.
- Write a removal plan: the unit and its battery leave the water at the end of the trial.
- Report the data you collect to the reserve rangers. That is part of the value to them.

---

## 11. Pilot

Three months, one farm, one reserve channel.

| Step | Time | What you do | What proves it worked |
| --- | --- | --- |
| 1. Bench test | Week 1 | Build one unit. Measure flow, air draw and current at the duty point. | Pump meets 4 m3/h at 10 m head. Air draw is steady. |
| 2. Cage trial | Weeks 2 to 6 | Run in one cage. Log DO at 1 m and 3 m depth against a control cage. | Dawn DO at least 0.8 mg/L higher than the control on calm nights. |
| 3. Energy check | Weeks 2 to 6 | Log battery state each dawn. | Battery stays above 20% every dawn. |
| 4. Reserve trial | Weeks 7 to 10 | Quiet unit in one mangrove channel, with rangers. | No wildlife incident. Rangers report flow at the channel mouth. |
| 5. Report | Week 12 | Cost per kg of oxygen, uptime, fouling rate, maintenance minutes per month. | Numbers a farm can price. |

Metrics to report: pump uptime as a share of scheduled hours, DO gain at dawn, battery state at dawn, oxygen per kWh measured, maintenance minutes per month, fouling rate, and any wildlife incident.

---

## 12. Risks

| Risk | Effect | Response |
| --- | --- | --- |
| Pump gives flow but no head | Injectors pull no air | Choose a pressure-rated pump and test the curve first |
| Dust and heat cut solar yield | Battery dies before dawn | Add a panel, or clean the panels on a schedule |
| Biofouling of nozzles | Weak jet | Wide-throat nozzles, weekly check in month 1 |
| Battery leak or loss in a storm | Cost, pollution | Sealed box, leak sensor, tether, removal plan |
| Electrical fault in salt water | Injury | Fuses, breaker, RCD on AC, IP68 glands, one qualified installer |
| No permit | Deployment stopped | Apply early. Never deploy first and ask later |
| Farm expects full oxygen supply | Disappointment | State the mass balance in the first meeting |

---

## 13. Open questions to settle before a build

1. What pump model gives 4 m3/h at 10 m head on 48 V, and what is its cost in the UAE?
2. What is the measured oxygen transfer of the chosen injector at 1 bar?
3. What does one cage in Al Dhafra actually weigh in fish, and what is its stocking density?
4. Which agency approval is needed for each site, and how long does it take?
5. Who services the unit, and how often, at what cost?

Until these are answered, the numbers in this document are estimates, not results.
