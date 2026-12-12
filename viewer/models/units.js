/**
 * The ShaBot family, built in code.
 *
 * Every unit is drawn at real size in metres, so the viewer's normalise step is
 * the only scaling. Parts meet: a deck sits on the pontoon top face, a panel
 * sits on its rails, a pump hangs on the deck underside, a nozzle pipe starts
 * at the pump outlet and ends in the water with a diffuser head.
 *
 * Numbers are from ShaBot.md, sections 3, 6, 7, 10 and Appendix A. Where a
 * dimension is a design assumption and not a quoted figure, `assumed` says so.
 *
 * buildUnit(kind) returns { object, label, scale, facts, assumed, jets,
 * floats, draft }. `floats` puts the hull in the water; `draft` is the depth
 * of the waterline, in metres, below the hull bottom.
 */

import * as THREE from '../vendor/build/three.module.js';

const MAT = {
  paint: new THREE.MeshStandardMaterial({ color: 0xe9e5db, metalness: 0.12, roughness: 0.52 }),
  paintDark: new THREE.MeshStandardMaterial({ color: 0x3c4046, metalness: 0.25, roughness: 0.55 }),
  hdpe: new THREE.MeshStandardMaterial({ color: 0x22282c, metalness: 0.05, roughness: 0.78 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc7cbd1, metalness: 0.92, roughness: 0.26 }),
  steelDull: new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 0.75, roughness: 0.45 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x14202b, metalness: 0.62, roughness: 0.14, emissive: 0x081018, emissiveIntensity: 0.5 }),
  panelBack: new THREE.MeshStandardMaterial({ color: 0xd8d4c9, metalness: 0.1, roughness: 0.6 }),
  yellow: new THREE.MeshStandardMaterial({ color: 0xf2b544, metalness: 0.2, roughness: 0.45 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x1a1c1f, metalness: 0.05, roughness: 0.9 }),
};

const PANEL_W = 1.134;
const PANEL_L = 2.278;
const TILT = THREE.MathUtils.degToRad(15);

function box(w, h, d, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x || 0, y || 0, z || 0);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function cyl(rTop, rBottom, h, mat, x, y, z, segments) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, h, segments || 20), mat);
  m.position.set(x || 0, y || 0, z || 0);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function pipe(points, radius, mat) {
  const curve = new THREE.CatmullRomCurve3(points.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); }));
  const geo = new THREE.TubeGeometry(curve, Math.max(12, points.length * 8), radius, 12, false);
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function torus(r, tube, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 10, 24), mat);
  m.position.set(x, y, z);
  return m;
}

function panelRow(count, x0, z, y, tilt, rot) {
  const g = new THREE.Group();
  const width = count * PANEL_W + (count - 1) * 0.02;
  const railFront = -(PANEL_L / 2) * Math.cos(tilt);
  const railBack = (PANEL_L / 2) * Math.cos(tilt);
  // The rails sit under the low and high edges of the panels, not above them.
  const lift = (PANEL_L / 2) * Math.sin(tilt);
  g.add(box(width + 0.1, 0.06, 0.08, MAT.steelDull, 0, 0.08 - lift - 0.045, railFront));
  g.add(box(width + 0.1, 0.06, 0.08, MAT.steelDull, 0, 0.08 + lift - 0.045, railBack));
  for (let i = 0; i < count; i += 1) {
    const px = -width / 2 + PANEL_W / 2 + i * (PANEL_W + 0.02);
    const panel = new THREE.Group();
    panel.add(box(PANEL_W, 0.035, PANEL_L, MAT.panelBack, 0, 0, 0));
    panel.add(box(PANEL_W - 0.03, 0.012, PANEL_L - 0.03, MAT.glass, 0, 0.024, 0));
    panel.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(PANEL_W, 0.036, PANEL_L)),
      new THREE.LineBasicMaterial({ color: 0x9aa0a6 })
    ));
    panel.position.set(px, 0.08, 0);
    panel.rotation.x = -tilt;
    panel.userData.panel = true;
    g.add(panel);
  }
  g.position.set(x0, y, z);
  if (rot) g.rotation.y = Math.PI / 2;
  g.userData.array = true;
  return g;
}

function pontoon(length, width, height, x, z) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(width / 2, Math.max(0.1, length - width), 6, 16), MAT.hdpe);
  body.rotation.z = Math.PI / 2;
  body.scale.y = height / width;
  body.position.set(0, height / 2, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);
  g.position.set(x, 0, z);
  return g;
}

function deckPlates(length, width, y, thick) {
  const t = thick || 0.06;
  const g = new THREE.Group();
  g.add(box(length, t, width, MAT.paint, 0, y - t / 2, 0));
  g.add(box(length + 0.04, 0.04, width + 0.04, MAT.steelDull, 0, y - t - 0.02, 0));
  return g;
}

/**
 * A nozzle line that goes from a pump on the deck, under the waterline and down
 * to a diffuser head. The head has a ring of holes, so the bubbles start there
 * and not at the deck.
 */
function nozzle(from, to, bore, mat) {
  const g = new THREE.Group();
  const drop = [
    from[0] + (to[0] - from[0]) * 0.25,
    Math.min(from[1] - 0.35, to[1] + 0.5),
    from[2] + (to[2] - from[2]) * 0.25,
  ];
  g.add(pipe([from, [from[0], from[1] - 0.22, from[2]], drop, to], Math.max(0.04, bore / 2 + 0.015), mat || MAT.paintDark));

  const head = new THREE.Group();
  head.add(cyl(bore / 2 + 0.02, bore / 2 + 0.05, 0.18, MAT.steelDull, 0, 0, 0, 18));
  const holes = new THREE.Group();
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    holes.add(cyl(0.014, 0.014, 0.06, MAT.yellow, Math.cos(a) * (bore / 2 - 0.005), 0.1, Math.sin(a) * (bore / 2 - 0.005), 8));
  }
  head.add(holes);
  head.position.set(to[0], to[1], to[2]);
  g.add(head);
  return g;
}

/** A suction strainer: a short barrel with three guard rings, so it reads as an intake. */
function intakeHead(x, y, z, r) {
  const R = r || 0.16;
  const g = new THREE.Group();
  g.add(cyl(R, R, 0.36, MAT.steelDull, 0, 0, 0, 16));
  for (let i = 0; i < 3; i += 1) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R + 0.012, 0.012, 6, 18), MAT.yellow);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.1 + i * 0.1;
    g.add(ring);
  }
  g.add(cyl(R * 0.5, R * 0.5, 0.08, MAT.steel, 0, 0.17, 0, 12));
  g.position.set(x, y, z);
  return g;
}

/** The suction line from a pump down to its strainer. Bubbles go in here. */
function intakeLine(from, to, bore) {
  const g = new THREE.Group();
  const r = Math.max(0.05, bore / 2 + 0.012);
  g.add(pipe([from, [from[0], from[1] - 0.2, from[2]], [to[0], to[1] + 0.4, to[2]], to], r, MAT.rubber));
  g.add(intakeHead(to[0], to[1], to[2], r * 2.3));
  return g;
}

function groundScrew(x, z, topY) {
  const g = new THREE.Group();
  g.add(cyl(0.03, 0.03, 0.9, MAT.steelDull, 0, -0.45, 0, 10));
  g.add(cyl(0.09, 0.09, 0.05, MAT.yellow, 0, topY || 0.05, 0, 14));
  g.position.set(x, 0, z);
  return g;
}

/**
 * A sealed cabinet for one group of parts.
 *
 * Salt air, spray and sun stop at the skin. The body is painted steel, the lid
 * overhangs the door, two hinges and a latch hold it shut, a louvre lets heat
 * out and keeps water out, and a gland takes the cable. Only the solar panels
 * are left open, because they need the sun.
 */
function cabinet(w, h, d, x, z, deckY) {
  const g = new THREE.Group();
  const base = deckY;
  const y = base + h / 2;
  g.add(box(w, h, d, MAT.paint, 0, y, 0));
  g.add(box(w + 0.06, 0.04, d + 0.06, MAT.paintDark, 0, base + h + 0.02, 0));
  // Door seam, hinges and latch on the front face.
  g.add(box(w - 0.08, 0.012, 0.008, MAT.paintDark, 0, y, d / 2 + 0.004));
  g.add(cyl(0.012, 0.012, 0.09, MAT.steelDull, -w / 2 + 0.05, base + h - 0.12, d / 2 + 0.014, 8));
  g.add(cyl(0.012, 0.012, 0.09, MAT.steelDull, -w / 2 + 0.05, base + 0.14, d / 2 + 0.014, 8));
  g.add(box(0.05, 0.03, 0.02, MAT.steel, w / 2 - 0.09, y, d / 2 + 0.014));
  // Louvred vent, low on the door, over the battery or the pump.
  for (let i = 0; i < 4; i += 1) {
    g.add(box(w * 0.34, 0.014, 0.012, MAT.paintDark, 0, base + 0.15 + i * 0.035, d / 2 + 0.006));
  }
  // Cable gland underneath.
  g.add(cyl(0.028, 0.028, 0.06, MAT.rubber, w / 2 - 0.12, base + 0.02, -d / 2 + 0.07, 10));
  g.position.set(x, 0, z);
  g.userData.enclosure = { w: w, h: h, d: d, deckY: deckY };
  return g;
}

/**
 * Posts under a raised panel row: the array is a roof over the boxes.
 *
 * The row is tilted, so a post on the high side is longer than one on the low
 * side. Each post then meets the rail above it, with no gap and no overlap.
 */
function addLegs(parent, spots, deckY, h, opts) {
  const o = opts || {};
  const name = o.name || 'Array post';
  const text = o.text || 'Steel post that holds the panels above the deck and the boxes.';
  for (let i = 0; i < spots.length; i += 1) {
    const across = o.axis === 'x' ? spots[i][0] : spots[i][1];
    const dz = o.tilt === undefined ? 0 : across - (o.z0 || 0);
    const top = Math.max(0.02, h + 0.005 + dz * Math.sin(o.tilt || 0));
    const leg = cyl(0.045, 0.05, top, MAT.steelDull, spots[i][0], deckY + top / 2, spots[i][1], 8);
    leg.userData.leg = true;
    tag(leg, name, text);
    parent.add(leg);
  }
}

/**
 * Name a part for the hover label.
 *
 * The name and the summary sit on the group, so every mesh inside it answers
 * with the same words. The viewer walks up the parents from the hit, so the
 * nearest tag wins: a pump inside a box reads as the box.
 */
function tag(obj, name, text) {
  obj.userData.info = { name: name, text: text };
  return obj;
}

/** A mooring line from the hull to a small buoy, with an anchor line below. */
function mooring(x, z, reach) {
  const g = new THREE.Group();
  const r = reach || 1.9;
  g.add(pipe([[x, 0.5, z], [x + r * 0.55, 0.24, z + 0.3], [x + r, 0.09, z + 0.5]], 0.016, MAT.rubber));
  g.add(cyl(0.15, 0.2, 0.22, MAT.yellow, x + r, 0.06, z + 0.5, 14));
  g.add(cyl(0.012, 0.012, 1.1, MAT.rubber, x + r, -0.6, z + 0.5, 6));
  return g;
}

function buildFarm() {
  const L = 5.2;
  const W = 2.6;
  const g = new THREE.Group();
  const deckY = 0.4;
  const pontoonText = 'Sealed plastic float. Two floats hold the raft up.';
  g.add(tag(pontoon(L, 0.55, 0.4, 0, -(W / 2 - 0.275)), 'Pontoon', pontoonText));
  g.add(tag(pontoon(L, 0.55, 0.4, 0, W / 2 - 0.275), 'Pontoon', pontoonText));
  g.add(tag(deckPlates(L, W, deckY), 'Deck', 'Aluminium plate that carries the array and the boxes.'));
  // The array is the roof. Every other part sits in a sealed box under it.
  g.add(tag(panelRow(4, 0, 0, deckY + 1.0, TILT), 'Solar array', 'The panels. They charge the battery in daylight.'));
  addLegs(g, [[-2.2, 1.1], [2.2, 1.1], [-2.2, -1.1], [2.2, -1.1]], deckY, 1.0, {
    tilt: TILT,
    z0: 0,
    name: 'Array post',
    text: 'Steel post that holds the panel roof above the boxes.',
  });
  g.add(tag(cabinet(1.15, 0.66, 0.7, -1.85, 0.7, deckY), 'Battery box', 'Sealed box with the battery and its fuses.'));
  // The 4G mast stands beside the roof, so it clears the panels and still sees the sky.
  g.add(tag(cyl(0.018, 0.018, 1.9, MAT.steel, -1.85, deckY + 0.95, 1.18, 8), '4G mast', 'Antenna that sends the readings to the dashboard.'));
  const jets = [];
  const intakes = [];
  const spec = [[-2.3, 1], [2.3, -1]];
  for (let i = 0; i < spec.length; i += 1) {
    const sx = spec[i][0];
    const sign = spec[i][1];
    g.add(tag(cabinet(0.62, 0.55, 0.55, sx, 0, deckY), 'Pump box', 'Sealed box with one pump and the valve for one jet.'));
    const start = [sx, deckY - 0.5, 0];
    // The jet exits 2.2 m under the waterline, in the cage, past the hull.
    const end = [sx + sign * 1.9, -2.2, 0];
    g.add(tag(nozzle(start, end, 0.08, MAT.yellow), 'Jet nozzle', 'Pipe and diffuser head. They push water out deep under the raft.'));
    jets.push({ pos: end, dir: [sign * 0.75, 0.2, 0], speed: 0.72, bore: 0.08 });
    // The intake pulls water back: a strainer under the hull, at 1.2 m.
    const suck = [sx, -1.2, 1.0];
    g.add(tag(intakeLine(start, suck, 0.09), 'Intake', 'Strainer under the raft. The pump pulls water back through it.'));
    intakes.push({ pos: suck, dir: [0, -0.4, 1] });
  }
  g.add(tag(mooring(L / 2, -0.7, 2.0), 'Mooring', 'Line, buoy and anchor that hold the raft on station.'));
  return {
    object: g,
    label: 'ShaBot Farm, towed',
    scale: L + ' x ' + W + ' m deck',
    floats: true,
    draft: 0.18,
    facts: [
      ['Pumps', '2 x 300 W'],
      ['Flow', '26 m3/h, 208 m3 a night'],
      ['Jets', '2 x 80 mm at 0.72 m/s, 2.2 m deep'],
      ['Panels', '4 x 600 W at 15 deg, 2,400 Wp'],
      ['Battery', '48 V 160 Ah, 4.95 kWh a night'],
      ['Mixed', '15 to 30% of a cage'],
      ['Cost', '37 AED a night, 820 a season'],
      ['Price', '32,000 AED, build 26,300'],
    ],
    assumed: ['The 2.2 m nozzle depth and the 1.2 m intake depth are a design layout. ShaBot.md gives no depth for the farm jets.'],
    intakes: intakes,
    jets: jets,
  };
}

function buildIndustrial() {
  const L = 5.6;
  const W = 3.6;
  const g = new THREE.Group();
  const deckY = 0.5;
  g.add(tag(pontoon(L, 0.7, 0.5, 0, -(W / 2 - 0.35)), 'Pontoon', 'Sealed plastic float. Two floats hold the raft up.'));
  g.add(tag(pontoon(L, 0.7, 0.5, 0, W / 2 - 0.35), 'Pontoon', 'Sealed plastic float. Two floats hold the raft up.'));
  g.add(tag(deckPlates(L, W, deckY), 'Deck', 'Aluminium plate that carries the array and the boxes.'));
  // Two rows as a roof, raised so the boxes stand under them.
  g.add(tag(panelRow(3, -1.54, 0, deckY + 1.0, TILT, true), 'Solar array', 'The panels. Two rows, tilted to catch the sun.'));
  g.add(tag(panelRow(3, 1.54, 0, deckY + 1.0, TILT, true), 'Solar array', 'The panels. Two rows, tilted to catch the sun.'));
  addLegs(g, [[-2.64, 1.5], [-2.64, -1.5], [-0.44, 1.5], [-0.44, -1.5]], deckY, 1.0, { tilt: TILT, z0: -1.54, axis: 'x' });
  addLegs(g, [[0.44, 1.5], [0.44, -1.5], [2.64, 1.5], [2.64, -1.5]], deckY, 1.0, { tilt: TILT, z0: 1.54, axis: 'x' });
  g.add(tag(cabinet(1.25, 0.62, 0.8, -1.4, 0, deckY), 'Battery and inverter box', 'Sealed box with the battery and the inverter.'));
  g.add(tag(cabinet(0.9, 0.62, 0.7, 1.4, 0, deckY), 'Controls box', 'Sealed box with the PLC, the breakers and the 4G link.'));
  // The 4G mast stands in the gap between the two rows and rises well above
  // them, so the panels never hide it.
  g.add(tag(cyl(0.03, 0.03, 2.4, MAT.steel, 0, deckY + 1.2, 0, 8), '4G mast', 'Antenna that sends the readings to the dashboard.'));
  g.add(tag(pipe([[-2.8, deckY + 0.1, 1.6], [-3.6, 0.55, 1.85]], 0.035, MAT.rubber), 'Shore cable', 'Cable to the shore. It tops the battery up when the array cannot.'));
  const jets = [];
  const intakes = [];
  const spec = [
    { x: -2.5, z: -1.1, w: 800, sign: 1, bore: 0.11, speed: 1.0, cross: false, depth: -2.8 },
    { x: 2.5, z: -1.1, w: 800, sign: -1, bore: 0.11, speed: 1.0, cross: false, depth: -2.8 },
    { x: -2.5, z: 1.1, w: 300, sign: 1, bore: 0.07, speed: 0.94, cross: true, depth: -1.7 },
    { x: 2.5, z: 1.1, w: 300, sign: -1, bore: 0.07, speed: 0.94, cross: true, depth: -1.7 }
  ];
  for (let i = 0; i < spec.length; i += 1) {
    const p = spec[i];
    g.add(tag(cabinet(0.66, 0.6, 0.6, p.x, p.z, deckY), 'Pump box', 'Sealed box with one pump and its valve.'));
    const start = [p.x, deckY - 0.5, p.z];
    const end = p.cross
      ? [p.x + p.sign * 1.6, p.depth, p.z - p.sign * 1.0]
      : [p.x + p.sign * 2.2, p.depth, p.z];
    g.add(tag(nozzle(start, end, p.bore, MAT.yellow), 'Jet nozzle', 'Pipe and diffuser head that push water out under the raft.'));
    jets.push({ pos: end, dir: [p.sign * 0.8, 0.2, p.cross ? -p.sign * 0.4 : 0], speed: p.speed, bore: p.bore });
    // One intake per pump, under the deck.
    const suck = [p.x, -1.5, p.z];
    g.add(tag(intakeLine(start, suck, 0.09), 'Intake', 'Strainer under the deck. The pump pulls water back through it.'));
    intakes.push({ pos: suck, dir: [0, -0.5, 0] });
  }
  const screws = [-(L / 2) - 0.3, L / 2 + 0.3];
  const screwZ = [-(W / 2) + 0.2, W / 2 - 0.2];
  for (let i = 0; i < screws.length; i += 1) {
    for (let j = 0; j < screwZ.length; j += 1) g.add(tag(groundScrew(screws[i], screwZ[j]), 'Ground screw', 'Screw that holds the raft on station in the channel.'));
  }
  g.add(tag(mooring(L / 2, -0.6, 2.2), 'Mooring', 'Line, buoy and anchor that hold the raft on station.'));
  return {
    object: g,
    label: 'ShaBot Industrial, pumps only',
    scale: L + ' x ' + W + ' m deck',
    floats: true,
    draft: 0.22,
    facts: [
      ['Pumps', '2 x 800 W and 2 x 300 W'],
      ['Flow', '94 m3/h, 752 m3 a night'],
      ['Jets', '2 x 110 mm at 1.00 m/s, 2 x 70 mm at 0.94'],
      ['Panels', '6 x 600 W, two rows, 3,600 Wp'],
      ['Battery', '48 V 300 Ah, 17.6 to 26.6 kWh'],
      ['Cable', '5 kW shore, 1.5 to 5 AED a night'],
      ['Mixed', '25 to 40% of a cage'],
      ['Cost', '71 AED a night, 64,000 to buy'],
    ],
    assumed: ['Jet depths of 2.8 m and 1.7 m, and the 1.5 m intakes, are a design layout, not a quoted figure.'],
    intakes: intakes,
    jets: jets,
  };
}

function buildReserve() {
  const L = 4.8;
  const W = 3.0;
  const g = new THREE.Group();
  const deckY = 0.44;
  g.add(tag(pontoon(L, 0.65, 0.44, 0, -(W / 2 - 0.325)), 'Pontoon', 'Sealed plastic float. Two floats hold the raft up.'));
  g.add(tag(pontoon(L, 0.65, 0.44, 0, W / 2 - 0.325), 'Pontoon', 'Sealed plastic float. Two floats hold the raft up.'));
  g.add(tag(deckPlates(L, W, deckY), 'Deck', 'Aluminium plate that carries the array and the boxes.'));
  const T20 = THREE.MathUtils.degToRad(20);
  g.add(tag(panelRow(4, 0, 0, deckY + 1.0, T20), 'Solar array', 'The panels, tilted to catch the sun.'));
  addLegs(g, [[-2.1, 1.07], [2.1, 1.07], [-2.1, -1.07], [2.1, -1.07]], deckY, 1.0, { tilt: T20, z0: 0 });
  g.add(tag(cabinet(1.2, 0.54, 0.6, -1.5, 0, deckY), 'Battery box', 'Sealed box with the battery.'));
  g.add(tag(cyl(0.018, 0.018, 1.9, MAT.steel, -1.5, deckY + 0.95, 1.2, 8), '4G mast', 'Antenna that sends the readings to the dashboard.'));
  g.add(tag(cabinet(0.7, 0.54, 0.55, 0, 0, deckY), 'Pump box', 'Sealed box with the pump and its valves.'));
  const intakes = [];
  // One intake, under the hull: four nozzles push, one strainer pulls.
  const suck = [0, -1.4, 0.4];
  g.add(tag(intakeLine([0, deckY - 0.5, 0], suck, 0.1), 'Intake', 'Strainer under the hull. The pump pulls water back through it.'));
  intakes.push({ pos: suck, dir: [0, -0.5, 0.5] });
  const jets = [];
  const spots = [[-0.85, -1.35], [0.85, -1.35], [-0.85, 1.35], [0.85, 1.35]];
  for (let i = 0; i < spots.length; i += 1) {
    const start = [0, deckY - 0.5, 0];
    const end = [spots[i][0] * 2.2, -2.4, spots[i][1] * 1.25];
    g.add(tag(nozzle(start, end, 0.075, MAT.yellow), 'Jet nozzle', 'Pipe and diffuser head, under the hull.'));
    jets.push({ pos: end, dir: [Math.sign(spots[i][0]) * 0.8, 0.2, Math.sign(spots[i][1]) * 0.35], speed: 0.52, bore: 0.075 });
  }
  const screws = [-(L / 2) - 0.25, L / 2 + 0.25];
  const screwZ = [-(W / 2) + 0.15, W / 2 - 0.15];
  for (let i = 0; i < screws.length; i += 1) {
    for (let j = 0; j < screwZ.length; j += 1) g.add(tag(groundScrew(screws[i], screwZ[j]), 'Ground screw', 'Screw that holds the raft on station in the channel.'));
  }
  g.add(tag(mooring(L / 2, -0.5, 1.8), 'Mooring', 'Line, buoy and anchor that hold the raft on station.'));
  return {
    object: g,
    label: 'ShaBot Reserve, channel mouth',
    scale: L + ' x ' + W + ' m hull',
    floats: true,
    draft: 0.2,
    facts: [
      ['Pump', '1 x 800 W'],
      ['Flow', '34 m3/h, 274 m3 a night'],
      ['Jets', '4 x 75 mm at 0.52 m/s, 2.4 m deep'],
      ['Panels', '4 of the 5 drawn, 660 W at 20 deg'],
      ['Battery', '48 V 200 Ah, 6.52 kWh a night'],
      ['Holding', '4 ground screws, 2,400 kg'],
      ['Cost', '44 AED a night, 900 a season'],
      ['Build', '31,550 AED, partnership'],
    ],
    assumed: [
      'Hull and panel positions are a design layout, not a drawing.',
      'The 2.4 m jet depth and the 1.4 m intake are a design layout.',
      'ShaBot.md asks for five 660 W panels on this hull. Only four fit. Either the hull grows about 0.9 m in width, or the panels get smaller.',
    ],
    intakes: intakes,
    jets: jets,
  };
}

function buildScout() {
  const L = 1.5;
  const W = 1.0;
  const g = new THREE.Group();
  const deckY = 0.24;
  g.add(tag(pontoon(L, 0.34, 0.24, 0, -(W / 2 - 0.17)), 'Pontoon', 'Sealed plastic float. Two floats hold the unit up.'));
  g.add(tag(pontoon(L, 0.34, 0.24, 0, W / 2 - 0.17), 'Pontoon', 'Sealed plastic float. Two floats hold the unit up.'));
  g.add(tag(deckPlates(L, W, deckY, 0.04), 'Deck', 'Small plate that carries the panel and the box.'));
  const p = panelRow(1, 0, 0, deckY + 0.13, TILT);
  p.scale.setScalar(0.42);
  g.add(tag(p, 'Solar panel', 'Small panel that charges the battery.'));
  // Short posts, so the tilted panel clears the deck and still reads as a roof.
  const postTip = { name: 'Panel post', text: 'Short post that holds the panel off the deck.' };
  addLegs(g, [[-0.2, -0.46], [0.2, -0.46]], deckY, 0.045, postTip);
  addLegs(g, [[-0.2, 0.46], [0.2, 0.46]], deckY, 0.285, postTip);
  // Controller, battery and link in one small sealed box, with the mast on it.
  g.add(tag(cabinet(0.34, 0.36, 0.3, -0.5, 0.3, deckY), 'Controller box', 'Sealed box with the controller, the battery and the 4G link.'));
  g.add(tag(cyl(0.012, 0.012, 0.5, MAT.steel, -0.5, deckY + 0.61, 0.3, 8), '4G antenna', 'Antenna that sends each reading to the dashboard.'));
  // The oxygen probe works at 3 m, drawn to that depth.
  const probeText = 'Reads the oxygen in the water and sends the value over 4G.';
  g.add(tag(pipe([[0.5, deckY, -0.15], [0.55, 0.5, -0.2], [0.55, -3.0, -0.2]], 0.012, MAT.rubber), 'Oxygen probe', probeText));
  g.add(tag(cyl(0.035, 0.03, 0.16, MAT.steel, 0.55, -3.05, -0.2, 12), 'Oxygen probe', probeText));
  g.add(tag(cyl(0.09, 0.09, 0.1, MAT.paintDark, -0.55, deckY + 0.05, -0.3, 14), 'Drop camera reel', 'Hand reel for the drop camera.'));
  g.add(tag(pipe([[-0.55, deckY + 0.1, -0.3], [-0.62, 0.5, -0.4], [-0.62, -1.4, -0.4]], 0.008, MAT.rubber), 'Drop camera', 'Camera on a line, for a look at the fish.'));
  g.add(tag(box(0.07, 0.07, 0.11, MAT.paintDark, -0.62, -1.45, -0.4), 'Drop camera', 'Camera on a line, for a look at the fish.'));
  g.add(tag(mooring(L / 2, 0.2, 1.6), 'Mooring', 'Line and buoy that hold the float in place.'));
  return {
    object: g,
    label: 'ShaBot Scout, watch one cage',
    scale: L + ' x ' + W + ' m float',
    floats: true,
    draft: 0.11,
    facts: [
      ['Job', 'Oxygen, temperature, net photos'],
      ['Controller', 'ESP32, 400 AED'],
      ['Sensors', 'Optical DO probe at 3 m, 1,400 AED'],
      ['Camera', 'Drop camera on a hand reel'],
      ['Cost', '6 AED a night, 300 a season'],
      ['Price', '4,800 AED, build 3,970'],
      ['No pumps', 'It watches. It does not mix.'],
    ],
    assumed: [
      'Scout size and layout are a design assumption. ShaBot.md gives no drawing.',
    ],
    intakes: [],
    jets: [],
  };
}

function buildPlant() {
  const L = 6;
  const W = 2.4;
  const deckY = 0.5;
  const g = new THREE.Group();
  // Its own raft: two pontoons and a deck, instead of a walkway.
  g.add(tag(pontoon(L, 0.55, 0.5, 0, -(W / 2 - 0.275)), 'Pontoon', 'Sealed plastic float. Two floats hold the raft up.'));
  g.add(tag(pontoon(L, 0.55, 0.5, 0, W / 2 - 0.275), 'Pontoon', 'Sealed plastic float. Two floats hold the raft up.'));
  g.add(tag(deckPlates(L, W, deckY), 'Deck', 'Aluminium plate that carries the plant and the rail.'));

  // The whole skid is one sealed cabinet: plant, compressor and controls.
  g.add(tag(cabinet(1.75, 1.7, 1.0, -0.5, 0, deckY), 'PSA plant box', 'One sealed skid: the PSA generator, its compressor and the controls.'));

  // A rail on the working side and a small console.
  const rails = [-2.6, -0.2, 2.2];
  const railText = 'Rail on the working side of the deck.';
  for (let i = 0; i < rails.length; i += 1) {
    g.add(tag(cyl(0.03, 0.03, 0.9, MAT.steelDull, rails[i], deckY + 0.45, 1.05, 8), 'Handrail', railText));
  }
  g.add(tag(box(5.2, 0.05, 0.05, MAT.steelDull, -0.2, deckY + 0.9, 1.05), 'Handrail', railText));
  g.add(tag(cabinet(0.5, 0.45, 0.45, 1.6, 0.35, deckY), 'Console box', 'Sealed box with the oxygen sensor and the valve controls.'));

  // Air intake: its own box with a louvre, on the deck beside the skid.
  g.add(tag(cabinet(0.6, 0.7, 0.6, 1.3, -0.55, deckY), 'Air intake box', 'Filter and louvre. They keep salt and dust out of the beds.'));
  g.add(tag(pipe([[1.3, deckY + 0.6, -0.25], [1.0, deckY + 0.9, -0.1], [0.3, deckY + 1.2, -0.1]], 0.04, MAT.paintDark), 'Intake duct', 'Duct that carries air from the intake box to the plant.'));

  // Oxygen line: down the post, over the side, to the diffuser at 1.8 m.
  const head = [2.1, -1.8, 0.8];
  g.add(tag(pipe([[0.12, deckY + 1.7, 0], [1.2, deckY + 0.3, 0.4], [2.1, 0.3, 0.8]], 0.03, MAT.yellow), 'Oxygen line', 'Takes the oxygen from the plant down to the diffuser.'));
  g.add(tag(nozzle([2.1, 0.3, 0.8], head, 0.1, MAT.yellow), 'Oxygen diffuser', 'Head that mixes the oxygen into the water below the raft.'));
  g.add(tag(mooring(L / 2, -0.7, 2.0), 'Mooring', 'Line, buoy and anchor that hold the raft on station.'));

  return {
    object: g,
    label: 'PSA oxygen plant, on its raft',
    scale: L + ' x ' + W + ' m raft',
    floats: true,
    draft: 0.22,
    facts: [
      ['Output', '1 Nm3/h, about 90% oxygen'],
      ['Made in 6 h', '7.7 kg'],
      ['Into the water', '4.6 to 6.2 kg'],
      ['Power', '1.5 kW, 9.0 kWh a night'],
      ['Where', 'On its own raft, moored by the cages'],
      ['Cost', '26,000 AED, 1,600 a season'],
      ['Shared', '6,500 AED a cage over four cages'],
      ['Buy it if', 'Dawn losses, over 15 kg/m3, cage over 200,000 AED'],
    ],
    assumed: ['The 1.8 m diffuser depth is a design layout. Air comes in above the deck, so there is no water intake.', 'ShaBot.md 18.3 puts this plant on the walkway at 217 kg. This model puts it on its own raft, 428 kg with the float and the mooring.'],
    intakes: [],
    jets: [{ pos: head, dir: [0.15, 0.4, 0.1], speed: 0.45, bore: 0.1 }],
  };
}

/**
 * The cost-optimised oxygen package: one bigger plant, one bigger array.
 * Built to make the most oxygen per AED, not the smallest box.
 */
function buildMax() {
  const L = 8;
  const W = 3.4;
  const deckY = 0.6;
  const g = new THREE.Group();
  // Its own raft: two wide pontoons and a deck.
  g.add(tag(pontoon(L, 0.7, 0.6, 0, -(W / 2 - 0.35)), 'Pontoon', 'Sealed plastic float. Two floats hold the raft up.'));
  g.add(tag(pontoon(L, 0.7, 0.6, 0, W / 2 - 0.35), 'Pontoon', 'Sealed plastic float. Two floats hold the raft up.'));
  g.add(tag(deckPlates(L, W, deckY), 'Deck', 'Aluminium plate that carries the plant and the canopy.'));

  // Four adsorber beds, in one sealed cabinet so salt air cannot reach them.
  g.add(tag(cabinet(3.7, 1.7, 1.15, -1.3, -0.55, deckY), 'Adsorber box', 'Sealed beds of zeolite. They take the nitrogen out of the air.'));
  // Gas manifold on the front deck edge, on two clamps. It runs out in the open
  // in front of the canopy, so the roof does not hide it.
  const manText = 'Collects the oxygen from the four beds.';
  g.add(tag(pipe([[-3.2, deckY + 0.2, 2.65], [0.6, deckY + 0.2, 2.65]], 0.05, MAT.steelDull), 'Gas manifold', manText));
  [-2.6, 0.1].forEach(function (mx) {
    g.add(tag(cyl(0.03, 0.03, 0.16, MAT.steelDull, mx, deckY + 0.08, 2.65, 8), 'Gas manifold', manText));
  });

  // Compressor and its fan, in their own cabinet.
  g.add(tag(cabinet(1.4, 1.0, 0.9, 1.5, 0.55, deckY), 'Compressor box', 'Sealed box with the oil-free compressor and its cooling fan.'));

  // Oxygen buffer, boxed as well.
  g.add(tag(cabinet(1.8, 0.95, 0.85, -1.4, 1.0, deckY), 'Oxygen buffer box', 'Holds the oxygen at a steady pressure before the line.'));

  // Controls and the link.
  g.add(tag(cabinet(0.7, 1.0, 0.55, 3.0, 0.9, deckY), 'Controls box', 'Controller, breakers and the link to the shore cable.'));

  // A canopy over the deck. Two rows of six, 0.4 m apart in depth, and the
  // back row is 0.62 m higher, so no row shades the one in front of it.
  const canopyY = deckY + 1.9;
  const canopyText = 'The panels over the deck. Two rows, tilted so no row shades the one in front.';
  g.add(tag(panelRow(6, 0, 1.3, canopyY, TILT), 'Solar canopy', canopyText));
  g.add(tag(panelRow(6, 0, -1.3, canopyY + 0.62, TILT), 'Solar canopy', canopyText));
  // The frame stands outside the panels, along the outer edge of each row, so
  // the posts and the beams are in plain sight and not under the glass.
  const lift = (PANEL_L / 2) * Math.sin(TILT);
  const edgeZ = 1.3 + (PANEL_L / 2) * Math.cos(TILT);
  const legs = [-3.4, 0, 3.4];
  const postText = 'Steel post that holds the canopy above the deck.';
  const beamText = 'Steel beam that ties the canopy posts together.';
  const beamSpan = 6 * PANEL_W + 5 * 0.02 + 0.1;
  const bands = [
    [edgeZ, canopyY + 0.08 + lift - 0.045],
    [-edgeZ, canopyY + 0.62 + 0.08 - lift - 0.045],
  ];
  for (let i = 0; i < bands.length; i += 1) {
    const beamZ = bands[i][0];
    const beamY = bands[i][1] - 0.06 - 0.045;
    g.add(tag(box(beamSpan, 0.09, 0.09, MAT.steelDull, 0, beamY, beamZ), 'Canopy beam', beamText));
    for (let j = 0; j < legs.length; j += 1) {
      const top = beamY - 0.045 - deckY;
      g.add(tag(cyl(0.05, 0.05, top, MAT.steelDull, legs[j], deckY + top / 2, beamZ, 8), 'Canopy post', postText));
    }
  }

  // Oxygen line to four diffuser heads, one per cage side. It runs on the deck
  // along the back edge, in front of the canopy line, so it stays in sight.
  const oxText = 'Yellow line that feeds the four diffuser heads.';
  g.add(tag(pipe([[-5.0, deckY + 0.08, -2.75], [5.0, deckY + 0.08, -2.75]], 0.05, MAT.yellow), 'Oxygen line', oxText));
  const heads = [[4.7, 2.4], [4.7, -2.4], [-4.7, 2.4], [-4.7, -2.4]];
  const jets = [];
  for (let i = 0; i < heads.length; i += 1) {
    const hx = heads[i][0];
    const hz = heads[i][1];
    const start = [hx, deckY + 0.06, hz * 0.45];
    g.add(tag(pipe([[hx, deckY + 0.08, -2.7], [hx, deckY + 0.08, hz * 0.45]], 0.04, MAT.yellow), 'Oxygen line', oxText));
    const end = [hx * 1.25, -2.6, hz * 1.4];
    g.add(tag(nozzle(start, end, 0.12, MAT.yellow), 'Oxygen diffuser', 'Head that puts the oxygen into the water at one cage side.'));
    jets.push({ pos: end, dir: [Math.sign(hx) * 0.35, 0.35, Math.sign(hz) * 0.3], speed: 0.5, bore: 0.12 });
  }
  // Air intake: its own box with a louvre, and a duct to the compressor box.
  g.add(tag(cabinet(0.6, 0.9, 0.6, 2.4, -0.4, deckY), 'Intake box', 'Air intake with a louvre. It keeps spray out of the compressor.'));
  // The duct runs over the two boxes, not through them, so it stays in sight.
  g.add(tag(pipe([[2.4, deckY + 0.98, -0.4], [2.4, deckY + 1.18, -0.4], [2.0, deckY + 1.26, 0], [1.7, deckY + 1.2, 0.35], [1.5, deckY + 1.05, 0.55]], 0.05, MAT.paintDark), 'Intake duct', 'Duct that carries air from the intake box to the compressor box.'));
  g.add(tag(mooring(L / 2, -1.0, 2.4), 'Mooring', 'Line, buoy and anchor that hold the raft on station.'));

  return {
    object: g,
    label: 'ShaBot Max, oxygen plant',
    scale: L + ' x ' + W + ' m raft',
    floats: true,
    draft: 0.28,
    facts: [
      ['Output', '6 Nm3/h at 90%'],
      ['Made a night', '69 kg in 8 h'],
      ['Into the water', '41 to 55 kg'],
      ['Covers', '4 cages, 10 to 14 kg each'],
      ['Power', '5.0 kW compressor, 40 kWh a night'],
      ['Array', '13 kWp, 72 kWh pack'],
      ['Cable', '3 kWh top-up only'],
      ['Cost', '141,300 AED, 2.6 AED a kg'],
    ],
    assumed: ['The compressor is the 4 kW oil-free unit from ShaBot.md section 18.4. The 5.0 kW figure is the compressor plus controls and cooling fan. It is not the full farm load. The 72 kWh pack is the battery pack, not the plant power draw.'],
    intakes: [],
    jets: jets,
  };
}

const BUILDERS = {
  scout: buildScout,
  farm: buildFarm,
  industrial: buildIndustrial,
  reserve: buildReserve,
  plant: buildPlant,
  max: buildMax,
};

/**
 * The weight of every part, dry, in kilograms.
 *
 * ShaBot.md section 18 and Appendix A list the same parts with the same
 * numbers, so the panel in the viewer and the document never disagree.
 * The float row is the two pontoons and the deck together. Labour rows have
 * no weight, so they are not here.
 */
const PARTS = {
  scout: [
    ['Pontoons and deck', 20],
    ['Panel, 200 W', 9],
    ['Controller and battery, 60 Ah', 19],
    ['DO probe', 2],
    ['Camera and reel', 3],
    ['Cables and fittings', 3],
    ['Mooring', 6],
  ],
  farm: [
    ['Pontoons and deck, 5.2 x 2.6 m', 150],
    ['Panels, 4 x 600 W', 108],
    ['Tilt frame and rails', 30],
    ['MPPT controllers, 4', 6],
    ['Battery, 48 V 160 Ah, 7.68 kWh', 55],
    ['Pumps, 2 x 300 W', 12],
    ['Nozzles, 2 x 80 mm', 6],
    ['Cables, glands, fuses', 7],
    ['Controller, GPS, leak sensor', 2],
    ['4G module and antenna', 1],
    ['Optical DO probe', 2],
    ['Mooring and snubbers', 25],
  ],
  industrial: [
    ['Pontoons and deck, 5.6 x 3.6 m', 220],
    ['Panels, 6 x 600 W', 144],
    ['MPPT controllers, 6', 9],
    ['Hybrid inverter, 5 kW', 18],
    ['Shore cable, 5 kW, 60 m', 35],
    ['Battery, 48 V 300 Ah, 14.4 kWh', 100],
    ['Pumps, 2 x 800 W and 2 x 300 W', 40],
    ['Nozzles, 2 x 110 mm and 2 x 70 mm', 12],
    ['Ground screws and mooring', 30],
    ['Cables, glands, fuses, breakers', 16],
    ['PLC and enclosure', 14],
    ['4G module and mast', 6],
    ['Optical DO probes, 2', 4],
  ],
  reserve: [
    ['Pontoons and deck, 4.8 x 3.0 m', 155],
    ['Panels, 5 x 660 W', 130],
    ['MPPT controllers, 5', 8],
    ['Battery, 48 V 200 Ah, 9.60 kWh', 72],
    ['Pump, 800 W', 14],
    ['Nozzles, 4 x 75 mm', 10],
    ['Ground screws and mooring', 40],
    ['Cables, glands, fuses', 16],
    ['Controller, GPS, leak sensor', 2],
    ['4G module and mast', 8],
    ['Optical DO probe', 2],
  ],
  plant: [
    ['Pontoons and deck, 6 x 2.4 m', 175],
    ['PSA generator, 1 Nm3/h', 165],
    ['Oil-free compressor, 0.75 kW', 40],
    ['Oxygen line and injectors', 12],
    ['Controller and cabinet', 8],
    ['Cables and fittings', 10],
    ['Mooring', 18],
  ],
  max: [
    ['PSA generator, 6 Nm3/h, four beds', 1150],
    ['Oil-free compressor, 4 kW, 10 bar', 180],
    ['Panels, 22 x 600 W', 550],
    ['MPPT controllers, 22', 33],
    ['Hybrid inverter, 6 kW', 28],
    ['Battery, 72 kWh, 1,500 Ah', 600],
    ['Battery frame, mounts, hull brace', 140],
    ['Walkway and frame', 420],
    ['Oxygen line and injectors', 70],
    ['Shore umbilical, plug, strain relief', 55],
    ['Installation and oxygen safety kit', 45],
  ],
};

/** Add the part weights and the total to a built unit. */
function withWeight(kind, built) {
  const parts = PARTS[kind] || [];
  built.parts = parts;
  built.weight = parts.reduce(function (sum, p) { return sum + p[1]; }, 0);
  return built;
}

export const UNIT_ORDER = ['scout', 'farm', 'industrial', 'reserve', 'plant', 'max'];

export const UNIT_NAMES = {
  scout: 'Scout',
  farm: 'Farm, towed',
  industrial: 'Industrial, pumps only',
  reserve: 'Reserve',
  plant: 'PSA plant, raft',
  max: 'Max, oxygen plant',
};

export function buildUnit(kind) {
  const make = BUILDERS[kind];
  if (!make) throw new Error('No unit called ' + kind);
  return withWeight(kind, make());
}
