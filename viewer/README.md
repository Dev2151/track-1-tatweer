# ShaBot 3D Viewer

A browser 3D model inspector. Drop a file, look at it, turn it over, play its
animation. It uses three.js with WebGL2 and needs no build step and no network
at runtime: three and its loaders are copied into `vendor/`.

The look is the same as the proposal site: bone paper, 3 px black rules, hard
offset shadows, Archivo Black headings and Space Grotesk text.

## Run

```sh
cd viewer
python3 -m http.server 3002
# open http://localhost:3002/viewer/
```

From the repository root the same server works for the site and the viewer:

```sh
python3 -m http.server 3002
# http://localhost:3002/viewer/
```

## Files it reads

| Format | Notes |
| --- | --- |
| `.glb` | PBR, Draco, skeletal and keyframe animation |
| `.gltf` | Drop the `.gltf`, its `.bin` and its textures together |
| `.obj` | Geometry, plus `.mtl` if you drop it beside the `.obj` |
| `.fbx` | Geometry, materials and animation clips |
| `.stl` | Geometry only, shaded with a clay material |

Draco meshes work: the decoder is in `vendor/libs/draco/`.

## What the viewer does

- **Normalise and frame.** The model is scaled to 2 units on its longest side,
  centred on the origin, and set on the ground. The camera eases to fit it.
- **Lighting.** ACES Filmic tone mapping, soft PCF shadows, a ground shadow, a
  contact shadow and a grid.
- **Environments.** Studio (RoomEnvironment), Outdoor (sky, sun, ground) and
  Night (neon panels). Each one is built in the page, so there is no HDR file to
  download. The same scene becomes the background when the mode is *Scene*.
- **Animation.** A clip selector, play and pause, a timeline, and a time readout.
- **Viewport panel.** Camera presets, environment, background, wireframe, clay
  override, grid, shadows, auto rotate, exposure and environment light strength.
- **Progress and errors.** Real byte progress while reading local files or
  downloading, loader progress for textures, and a clear message for a missing
  texture, a damaged file or an unsupported format.

## Performance

- **It draws only when something changes.** A camera move, an animation, a
  control or a load asks for a frame. A still model draws nothing, and the FPS
  readout says `idle`.
- **The shadow map is not redrawn every frame.** It updates when the model or
  the light moves. An animated model updates it every other frame.
- **The render scale adapts.** It drops in 0.25 steps to 0.75 when frames take
  longer than 26 ms, and rises again when they take less than 13 ms. The value
  is in the stats box as *Render scale*.
- **Antialiasing is off on a high density screen** (device pixel ratio above
  1.5), where the extra pixels already smooth the edge.
- **Geometry is counted once at load**, not on every stats tick.
- **Draco uses the wasm decoder**, which is much faster than the JavaScript one.

Measured on this machine, which has no graphics card, with a 55,000 triangle
animated FBX at 1280 × 800:

| | Before | After |
| --- | --- | --- |
| Frames a second, animating | 3.9 | 5.6 |
| Frames a second, still | 4 | 0 |

A machine with a graphics card will keep the render scale at 1 and run far
faster. These numbers only show the direction.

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

The page opens on this plant. Press **Open model**, drop a file, or use the
**PSA** button to come back to it. From the console: `Viewer.loadBuiltin('psa')`.

## The unit dropdown and the night run

The **Unit** dropdown near the Open button loads any of the six family units,
built in code at real size in metres: Scout, Farm towed, Industrial pumps only,
Reserve, the PSA plant on its walkway, and Max, the cost-optimised oxygen
package with a 6 Nm3/h plant and a 13 kWp array. Press **Run the night** to drop that
unit into a 20 x 20 x 5 m cage and run one night from 22:00 to 06:00. A panel at
the bottom left shows the clock, the mixed share of the cage, the jet particles
and the numbers for that unit. The Max plant mixes nothing, so its run opens on
the whole cage and the green oxygen layer fills it from the floor up while the
kilogram count rises. Every number comes from `ShaBot.md`; they are a
design model, not measurements.

## Checks

Open the browser console:

```js
Viewer.loadBuiltin('psa')        // reload the built-in plant
Viewer.state.clips.length        // number of animation clips
Viewer.state.modelSize           // size in world units after normalising
```

## Layout

| File | What it holds |
| --- | --- |
| `index.html` | Markup and all styles. |
| `app.js` | Renderer, loaders, normalisation, animations, panel wiring. |
| `models/psa.js` | The PSA oxygen plant, built as geometry in code. |
| `vendor/` | three.js r169 and the loaders it needs, plus Draco. |
