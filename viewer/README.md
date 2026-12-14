<a id="top"></a>

<div align="center">

# SHABOT &nbsp;`3D VIEWER`

**A browser 3D model viewer for the ShaBot family.**

![Demo](https://img.shields.io/badge/LIVE-DEMO-000000?style=for-the-badge&labelColor=000000&color=000000)
![Track](https://img.shields.io/badge/TRACK-1_ENVIRONMENT?style=for-the-badge&labelColor=000000&color=f1eee6)
![License](https://img.shields.io/badge/LICENSE-APACHE_2.0?style=for-the-badge&labelColor=000000&color=f1eee6)

**[▶ Live demo](https://dev2151.github.io/track-1-tatweer/)** &nbsp;·&nbsp; **[3D viewer](https://dev2151.github.io/track-1-tatweer/viewer/)** &nbsp;·&nbsp; **[README](../README.md)** &nbsp;·&nbsp; **[Run it](../RUN.md)** &nbsp;·&nbsp; **[Repo](https://github.com/Dev2151/track-1-tatweer)**

</div>

A browser 3D model viewer for the ShaBot family. It opens on a unit built in
code at real size, floats it on the water, and runs
one night of work in a 20 x 20 x 5 m cage. It uses three.js with WebGL2 and
needs no build step and no network at runtime: three is copied into `vendor/`.

The look is the same as the proposal site: bone paper, 3 px black rules, hard
offset shadows, Archivo Black headings and Space Grotesk text.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## Run

```sh
cd viewer
python3 -m http.server 3002
# open http://localhost:3002/
```

From the repository root the same server works for the viewer:

```sh
python3 -m http.server 3002
# http://localhost:3002/viewer/
```

The main page is made from `parts/`, so it needs the build step in the root
README before a plain file server will show it.

A link can pick a unit: `viewer/?unit=max`. Add `&embed=1` to hide the side
panels, for a page that frames the viewer in an iframe.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## What the viewer does

- **Normalise and frame.** The model is scaled to 2 units on its longest side
  and centred on the origin. y = 0 is the waterline, so every hull sits in the
  water. The camera eases to fit.
- **Lighting.** ACES Filmic tone mapping, soft PCF shadows, a ground shadow, a
  contact shadow, a grid and a water surface.
- **Environments.** Studio (RoomEnvironment), Outdoor (sky, sun, ground) and
  Night (neon panels). Each one is built in the page, so there is no HDR file to
  download. The same scene becomes the background when the mode is *Scene*.
- **Animation.** A clip selector, play and pause, a timeline, and a time readout.
- **Viewport panel.** Camera presets, environment, background, wireframe, clay
  override, grid, shadows, auto rotate, exposure and environment light strength.
- **Area chart.** The **Area** button shows how much open water each unit can
  reach in a night.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## Performance

- **It draws only when something changes.** A camera move, an animation, a
  control or a run asks for a frame. A still model draws nothing, and the FPS
  readout says `idle`.
- **The shadow map is not redrawn every frame.** It updates when the model or
  the light moves. An animated model updates it every other frame.
- **The render scale adapts.** It drops in 0.25 steps to 0.75 when frames take longer than 26 ms, and rises again when they take less than 13 ms. The value is in the stats box as *Render scale*. It only changes while the camera is still, and only after a run of slow or fast frames, so turning the model never flickers.
- **Antialiasing is off on a high density screen** (device pixel ratio above
  1.5), where the extra pixels already smooth the edge.
- **Geometry is counted once at load**, not on every stats tick.

Measured on this machine, which has no graphics card, with a 55,000 triangle
animated FBX at 1280 x 800:

| | Before | After |
| --- | --- | --- |
| Frames a second, animating | 3.9 | 5.6 |
| Frames a second, still | 4 | 0 |

A machine with a graphics card will keep the render scale at 1 and run far
faster. These numbers only show the direction.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## The PSA plant, built in code

`models/psa.js` builds the oxygen plant from Appendix B of `ShaBot.md` as
geometry in JavaScript. There is no model file to download:

- 1 Nm3/h at about 90% oxygen, 7 bar, 1.5 kW with the oil-free compressor.
- Two adsorber columns, A and B, with a valve manifold and two gauges.
- Air receiver, oxygen buffer with a green band, control cabinet with louvres.
- Venturi injector and hose, and the oxygen sign: no smoking, no grease.
- The compressor fan turns, so the playback bar has one clip.

The parts are merged by material after they are built: 91 small meshes become
15, and the scene draws in 19 calls instead of 95.

The **PSA** button loads this plant. From the console:
`Viewer.loadBuiltin('psa')`.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## The unit dropdown and the night run

The **Unit** dropdown loads any of the six family units, built in code at real
size in metres: Scout, Farm towed, Industrial pumps only, Reserve, the PSA plant
on its own raft, and Max, the cost-optimised oxygen package with a 6 Nm3/h
plant and a 13 kWp array. All six float: the four small rafts sit at 0.11 to
0.22 m of draft, the PSA plant and Max on bigger rafts at 0.22 and 0.28 m. Each
raft has a mooring line to a small buoy, with an anchor line below it.

Every unit carries its underwater parts: a nozzle from each pump, a hose down
to a diffuser head, the Scout probe at 3 m, and the oxygen line from each plant.
The depth and the heads are drawn, so the reach is in view and not only in the
numbers.

The **Human + banana** toggle in the viewport panel puts a 1.75 m person and a
0.2 m banana on a small float at the left side of the unit, so the eye can read
the real size. It is on by default and it hides during the night run.

Press **Run the night** to drop that unit into a 20 x 20 x 5 m cage and run one
night from 22:00 to 06:00. A panel at the bottom left shows the clock, the mixed
share of the cage, the jet particles and the numbers for that unit. The run
opens on the whole cage, so the nozzle depth and the spread show. Bubbles leave
the diffuser head under the water and widen to the reach of the unit, and a ring
on the water draws that reach. An oxygen plant mixes nothing: its green layer
fills the cage from the floor up while the kilogram count rises.

On the Max model the canopy has two rows of six panels. The back row is 0.62 m
higher and 2.6 m behind the front row, so no row shades the one in front of it.

Every number comes from `ShaBot.md`; they are a design model, not measurements.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## The area chart

The **Area** button opens a bar chart of the open water each unit can reach in a
night, in square metres. A cage is 20 x 20 m, so 400 m2. Scout 13 m2, Farm 120,
Industrial 160, Reserve 130, PSA plant 380, Max 1,500 (four cages). The reach in
metres is in the night run panel. These are design numbers, from the spread of
the jets, not measurements.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## Checks

Open the browser console:

```js
Viewer.loadUnit('max')           // load a unit
Viewer.state.modelSize           // size in world units after normalising
Viewer.runNight()                // start the night run
Viewer.stopNight()               // stop it
```

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## Layout

| File | What it holds |
| --- | --- |
| `index.html` | Markup and all styles. |
| `app.js` | Renderer, normalisation, animations, panel wiring. |
| `sim.js` | The night run: cage, water, particles, reach ring, panel. |
| `models/units.js` | The six family units, built as geometry in code. |
| `models/scale.js` | The person and the banana, built as geometry in code. |
| `models/psa.js` | The PSA oxygen plant, built as geometry in code. |
| `vendor/` | three.js r169 and the loaders it needs, plus Draco. |

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

## Still frames

Six still frames of the units, taken from this viewer, sit in `../assets/viewer/`:
farm, scout, industrial, plant, reserve and max. The site and `ShaBot.md` use them
in place of diagrams. Every one of the six units floats; the PSA plant floats on
its own raft beside the industrial unit.

<div align="right"><sub><a href="#top">↑ back to top</a></sub></div>

---

<div align="center">

<sub>**ShaBot** · Track 1 · December 2026 · Apache 2.0<br>Dev2151 &amp; ehenyi-cpu</sub>

</div>
