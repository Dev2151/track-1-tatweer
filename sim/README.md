<a id="top"></a>

<div align="center">

# SHABOT &nbsp;`NIGHT OXYGEN SIMULATION`

**Model, not a measurement.**

![Demo](https://img.shields.io/badge/LIVE-DEMO-000000?style=for-the-badge&labelColor=000000&color=000000)
![Track](https://img.shields.io/badge/TRACK-1_ENVIRONMENT?style=for-the-badge&labelColor=000000&color=f1eee6)
![License](https://img.shields.io/badge/LICENSE-APACHE_2.0?style=for-the-badge&labelColor=000000&color=f1eee6)

**[▶ Live demo](https://dev2151.github.io/track-1-tatweer/)** &nbsp;·&nbsp; **[README](../README.md)** &nbsp;·&nbsp; **[Run it](../RUN.md)** &nbsp;·&nbsp; **[Repo](https://github.com/Dev2151/track-1-tatweer)**

</div>

Run everything:
```
python run_sim.py
```
Outputs go to `results/`: `dawn_oxygen.csv` (the profile at dawn), `dawn_summary.csv` (one row a case), `dawn_profile.png`, and `map_<case>_<hour>h.png`.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## What it models
- Cage 20 x 20 x 5 m, grid 20 x 20 x 10 (1 m x 1 m x 0.5 m cells).
- 8 hours, 22:00 to 06:00, time step 0.5 s.
- Oxygen starts at 6.5 mg/L.
- Fish consume 0.3 mg/L/h.
- Surface exchange at the top layer, saturation 8 mg/L.
- Eddy diffusivity: none 0.001, farm 0.05, reserve 0.10 m2/s.
- The unit's jets are represented by the raised eddy diffusivity. Jet velocity from nozzle flow is 3.7 m/s (farm) and 4.9 m/s (reserve), 4 nozzles of 25 mm.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## Cases
- none: no unit.
- farm: farm raft at 26 m3/h.
- reserve: reserve unit at 34 m3/h.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## Results (dawn, mean over the cage)
- none: 7.20 mg/L at 1 m, 6.70 at 3 m, 6.56 at 4.5 m.
- farm: 7.38 at 1 m, 7.37 at 3 m, 7.37 at 4.5 m.
- reserve: 7.38 at 1 m, 7.38 at 3 m, 7.38 at 4.5 m.
- All cases stay above 4 mg/L through the night in this model.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## Limits
- This is our model, not a measurement. Real cages vary.
- The jet is represented by a raised diffusivity, not a full CFD solve.
- Consumption and surface exchange are uniform and simplified.
- No oxygen input is added in these three cases.
- The papers show what real cages do; this run shows what our design does in the model.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

---

<div align="center">

<sub>**ShaBot** · Track 1 · December 2026 · Apache 2.0<br>Dev2151 &amp; ehenyi-cpu</sub>

</div>
