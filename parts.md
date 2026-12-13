# PSA oxygen plant: every part, with prices

This page is for the repo only. It is not on the site, and no page links to it.

The plant is the one model in the viewer, called **PSA oxygen plant** in the unit list. It makes 1 Nm3/h at about 90% oxygen. It sits on the walkway, not on the raft.

The totals here are the same as section 18.3 and Appendix B of `ShaBot.md`:

| Group | AED | kg, dry |
| --- | --- | --- |
| A. Compressor | 5,000 | 40.0 |
| B. Generator | 18,000 | 165.0 |
| C. Oxygen line | 1,500 | 12.0 |
| D. Installation | 1,500 | 0.0 |
| **Total** | **26,000** | **217.0** |

## How to read the prices

- All prices are in AED, VAT excluded.
- These are build prices: parts, assembly, transport and installation.
- The part prices are estimates. They add up to the group prices in `ShaBot.md`. No supplier has quoted them yet. Get three quotes before you buy.
- The dry weight of each part is an estimate from the same model.
- Serial numbers come on the label of each unit. Write them in the last table after you buy.
- Oxygen service needs oxygen-clean parts: no grease, no oil, a cap on every end.

## A. Compressor group, 5,000 AED, 40.0 kg

The compressor makes the 7 bar dry air that the beds need.

| Part | In the model | Qty | AED each | AED | kg | Note |
| --- | --- | --- | --- | --- | --- | --- |
| Oil-free compressor, 0.75 kW, 7 bar, 100 L/min | Compressor | 1 | 4,000 | 4,000 | 30.0 | Oil-free only. A greased compressor is a fire risk near oxygen. |
| Air receiver, 24 L, 11 bar, with drain valve | Air receiver | 1 | 700 | 700 | 8.0 | Meets the pressure vessel rules for a small tank. |
| Cooling fan and finger guard | Compressor fan | 1 | 120 | 120 | 0.6 | The fan turns in the model. |
| Anti-vibration foot, rubber | Skid foot | 4 | 20 | 80 | 0.4 | One under each foot of the compressor. |
| Motor cable, 3 m, 230 V, IP68 gland | Cable | 1 | 100 | 100 | 1.0 | Sized to the motor current. |
| **Group A total** | | | | **5,000** | **40.0** | |

## B. Generator group, 18,000 AED, 165.0 kg

This is the two-bed pressure swing adsorption skid. One bed takes nitrogen out of the air while the other one vents it.

| Part | In the model | Qty | AED each | AED | kg | Note |
| --- | --- | --- | --- | --- | --- | --- |
| Adsorber vessel, 316 stainless, 0.86 m tall, 0.105 m bore, 10 bar | Adsorber A, Adsorber B | 2 | 2,400 | 4,800 | 26.0 | Pressure tested. Oxygen clean inside. |
| Zeolite sieve charge, 13X, 9 kg per bed | Inside each bed | 2 | 500 | 1,000 | 18.0 | Change it every 3 to 5 years. |
| Solenoid valve manifold, 5 valves, 24 V DC | Top of each bed | 1 | 1,400 | 1,400 | 5.0 | Two inlet, two exhaust, one product. |
| Valve cycle timer board, 24 V DC | Controls box | 1 | 600 | 600 | 1.5 | Sets the cycle. Runs on its own if the PLC stops. |
| Oxygen buffer tank, 60 L, 10 bar, white paint, green band | Oxygen buffer | 1 | 1,600 | 1,600 | 20.0 | Holds the oxygen at a steady pressure. |
| Pressure regulator, 0 to 10 bar, oxygen clean, brass | Top of the buffer | 1 | 400 | 400 | 1.2 | Sets the line pressure to the injector. |
| Pressure gauge, 63 mm dial, 0 to 10 bar, glycerine filled | Two gauges on the manifold | 2 | 180 | 360 | 0.5 | One on each bed outlet. |
| Gas manifold bar, 316 stainless, 0.34 m | Gas manifold | 1 | 320 | 320 | 1.6 | Links the two beds to the buffer. |
| Gas piping and fittings, 316 stainless, 1/4 in and 3/8 in, oxygen clean | Gas piping | 1 set | 900 | 900 | 6.7 | Tube, bends, tees, caps. |
| Oxygen purity sensor, 0 to 100%, 0.1% steps | On the buffer outlet | 1 | 900 | 900 | 0.8 | A low reading stops the plant. |
| Skid frame and deck plate, steel, 1.6 x 0.9 m, 1.4 m tall | Skid, Skid deck | 1 | 1,900 | 1,900 | 62.0 | Painted. Rated for a crane lift at the eyes. |
| Skid foot, rubber | Skid foot | 4 | 20 | 80 | 0.6 | Keeps the skid off the walkway. |
| Lifting eye, yellow | Lifting eye | 2 | 75 | 150 | 0.8 | For a two leg sling. |
| Controls box, IP66 steel, louvred vent, 420 x 520 x 300 mm | Controls box | 1 | 800 | 800 | 14.0 | Overhanging lid. Gasketed door. |
| Controller, PLC, 24 V, 8 inputs, 6 outputs | Controls box | 1 | 1,200 | 1,200 | 1.5 | Same PLC family as the industrial unit. |
| Screen, 4.3 in, touch, panel mount | Controls box, screen | 1 | 550 | 550 | 0.6 | Shows purity, pressure and alarms. |
| Start button, alarm lamp, 24 V breakers | Controls box, buttons | 1 set | 260 | 260 | 0.6 | Green start, yellow alarm. |
| Cabinet fan and filter | Controls box, louvres | 1 | 250 | 250 | 0.6 | Moves the heat out of the box. |
| Internal wiring, 24 V, glands, ferrules, labels | Cable | 1 set | 180 | 180 | 1.4 | Every wire has a number. |
| Oxygen sign, 440 x 230 mm, printed face, two posts | Oxygen sign | 1 | 280 | 280 | 1.5 | OXYGEN. NO SMOKING. NO GREASE. |
| Bed label plate, printed A and B | Label plate on each bed | 2 | 35 | 70 | 0.1 | So a hand knows which bed is which. |
| **Group B total** | | | | **18,000** | **165.0** | |

## C. Oxygen line group, 1,500 AED, 12.0 kg

The line takes the oxygen from the plant to the water. The venturi injector is on the skid in the model, and its hose runs down to the water line.

| Part | In the model | Qty | AED each | AED | kg | Note |
| --- | --- | --- | --- | --- | --- | --- |
| Venturi injector, 316 stainless, oxygen rated | Venturi injector | 1 | 620 | 620 | 2.5 | Mixes the oxygen into the water line. |
| Oxygen hose, 25 m, oxygen rated, non-kink | Hose from the injector | 1 | 480 | 480 | 6.0 | Marked oxygen only. Never oil. |
| Fittings, clamps and strain relief | On the hose ends | 1 set | 400 | 400 | 3.5 | IP68 where the line leaves the box. |
| **Group C total** | | | | **1,500** | **12.0** | |

## D. Installation, 1,500 AED

| Work | AED | Note |
| --- | --- | --- |
| Transport to the walkway | 400 | Boat or truck, one trip. |
| Mounting, pipe run, commissioning | 700 | Two people, one day. |
| Oxygen safety kit: sign, grease-free tools, leak test fluid | 250 | Stays on site. |
| Handover check and operator brief | 150 | Signed sheet with the date. |
| **Group D total** | **1,500** | |

## What the price does not include

- The cable power. The plant takes 1.5 kW and 9 kWh a night. The shore cable is in the industrial unit price, section 18.2.
- Permits.
- A concrete pad under the skid. The walkway must carry 217 kg plus the beds full of sieve.
- Spare zeolite, spare valves, spare sensor. Add 10% for a spares kit.
- An accredited electrical safety certificate. Section 19 says the unit has none yet.

## Checks at purchase

| Check | Pass mark |
| --- | --- |
| Compressor air is oil free | A white cloth held at the outlet stays white after 10 minutes. |
| Beds hold pressure | 7 bar held for 30 minutes, no drop on the gauge. |
| Purity at the buffer | 90% or better after 10 minutes of run. |
| Every threaded joint | Leak test fluid, no bubbles. |
| Dew point of the air | Below 5 C, or the sieve takes water and dies. |
| Current draw | Under 1.5 kW at 7 bar. |
| Sign and box | Sign fitted, box louvres open, no grease in the box. |
| Earth test | Documented value, one ground point only. |

## Serial numbers, to fill after purchase

| Part | Make and model | Serial number | Date bought | AED paid |
| --- | --- | --- | --- | --- |
| Oil-free compressor | | | | |
| Air receiver | | | | |
| Adsorber A | | | | |
| Adsorber B | | | | |
| Oxygen buffer | | | | |
| Oxygen purity sensor | | | | |
| PLC | | | | |
| Screen | | | | |
| Venturi injector | | | | |

A serial number is printed on each unit's own label. Nobody can know it before the unit arrives. Fill this table on the day the parts come in, and keep the delivery notes with it.

## Where each part is named in the model

Every part above carries a name in the viewer, so a hover on the model answers with the same words: skid, skid deck, skid foot, lifting eye, compressor, compressor fan, air receiver, adsorber A, adsorber B, oxygen buffer, controls box, venturi injector, oxygen sign, gas manifold, gas piping, gauge and cable. This page uses those names on purpose.
