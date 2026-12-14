# ShaBot night oxygen simulation (model, not a measurement)

Run everything:
```
python run_sim.py
```
Outputs go to `results/`: `dawn_oxygen.csv` (the profile at dawn), `dawn_summary.csv` (one row a case), `dawn_profile.png`, and `map_<case>_<hour>h.png`.

## What it models
- Cage 20 x 20 x 5 m, grid 20 x 20 x 10 (1 m x 1 m x 0.5 m cells).
- 8 hours, 22:00 to 06:00, time step 0.5 s.
- Oxygen starts at 6.5 mg/L.
- Fish consume 0.3 mg/L/h.
- Surface exchange at the top layer, saturation 8 mg/L.
- Eddy diffusivity: none 0.001, farm 0.05, reserve 0.10 m2/s.
- The unit's jets are represented by the raised eddy diffusivity. Jet velocity from nozzle flow is 3.7 m/s (farm) and 4.9 m/s (reserve), 4 nozzles of 25 mm.

## Cases
- none: no unit.
- farm: farm raft at 26 m3/h.
- reserve: reserve unit at 34 m3/h.

## Results (dawn, mean over the cage)
- none: 7.20 mg/L at 1 m, 6.70 at 3 m, 6.56 at 4.5 m.
- farm: 7.38 at 1 m, 7.37 at 3 m, 7.37 at 4.5 m.
- reserve: 7.38 at 1 m, 7.38 at 3 m, 7.38 at 4.5 m.
- All cases stay above 4 mg/L through the night in this model.

## Limits
- This is our model, not a measurement. Real cages vary.
- The jet is represented by a raised diffusivity, not a full CFD solve.
- Consumption and surface exchange are uniform and simplified.
- No oxygen input is added in these three cases.
- The papers show what real cages do; this run shows what our design does in the model.