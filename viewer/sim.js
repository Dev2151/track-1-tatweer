/**
 * The night run, for one unit at a time.
 *
 * Self-contained: it makes its own overlay, its own cage, its own water and its
 * own particles. The viewer only has to call ShaSim.init() once, ShaSim.show(kind)
 * when a unit is picked, ShaSim.tick(dt) on every frame, and ShaSim.hide().
 *
 * Numbers are from ShaBot.md. Nothing here is measured: it is a design model
 * with the assumptions written on the panel.
 */

import * as THREE from './vendor/build/three.module.js';

const CAGE = { w: 20, d: 20, h: 5 }; // one farm cage, m
const NIGHT_HOURS = 8; // 22:00 to 06:00

export const NUMBERS = {
  scout: {
    name: 'Scout',
    pumps: 'none',
    flowM3h: 0,
    m3Night: 0,
    nightKWh: 0.05,
    packKWh: 0.6,
    usableKWh: 0.5,
    dawnPct: 90,
    mixed: [0, 0],
    costNight: 6,
    yieldKWh: 0.9,
    wp: 60,
    note: 'Senses only. It has no jets, so the cage fills with one flat line and one probe trace.',
  },
  farm: {
    name: 'Farm, towed',
    pumps: '2 x 300 W',
    flowM3h: 26,
    m3Night: 208,
    nightKWh: 4.95,
    packKWh: 7.68,
    usableKWh: 6.14,
    dawnPct: 15,
    mixed: [15, 30],
    costNight: 37,
    yieldKWh: 9.24,
    wp: 2400,
    note: 'Solar only. 4.95 kWh of a 6.14 kWh usable pack, so it reaches dawn at 15%.',
  },
  industrial: {
    name: 'Industrial, pumps only',
    pumps: '2 x 800 W, 2 x 300 W',
    flowM3h: 94,
    m3Night: 752,
    nightKWh: 17.6,
    packKWh: 14.4,
    usableKWh: 11.5,
    dawnPct: 0,
    mixed: [25, 40],
    costNight: 71,
    yieldKWh: 13.9,
    wp: 3600,
    note: 'Panels plus a 5 kW cable. The cable carries the last hours, so the pack empties and the grid pays 1.5 to 5 AED.',
  },
  reserve: {
    name: 'Reserve',
    pumps: '1 x 800 W',
    flowM3h: 34,
    m3Night: 274,
    nightKWh: 6.52,
    packKWh: 9.6,
    usableKWh: 7.68,
    dawnPct: 15,
    mixed: [15, 30],
    costNight: 44,
    yieldKWh: 13.2,
    wp: 2640,
    note: 'Fixed at a channel mouth. One pump, four nozzles, mid depth, never at the bed.',
    foot: 'four panels fit the 4.8 m hull; five do not',
  },
  plant: {
    name: 'PSA plant, walkway',
    pumps: 'none',
    flowM3h: 0,
    m3Night: 0,
    nightKWh: 9.0,
    packKWh: 0,
    usableKWh: 0,
    dawnPct: 0,
    mixed: [0, 0],
    costNight: 103,
    yieldKWh: 0,
    wp: 0,
    oxygen: { made: 7.7, water: [4.6, 6.2], kw: 1.5 },
    note: 'On the walkway, never on the raft. 1 Nm3/h at about 90%, 7.7 kg in six hours.',
  },
  max: {
    name: 'Max, oxygen plant',
    pumps: 'none',
    flowM3h: 0,
    m3Night: 0,
    nightKWh: 53,
    packKWh: 72,
    usableKWh: 65,
    dawnPct: 15,
    mixed: [0, 0],
    costNight: 124,
    yieldKWh: 71,
    wp: 13000,
    oxygen: { made: 69, water: [41, 55], kw: 6.6 },
    note: 'One plant, four cages. 6 Nm3/h at 90% for eight hours, 41 to 55 kg into the water, 3 kWh from the cable and the rest from the array.',
  },
};

let state = null;

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
}

export function init(opts) {
  const scene = opts.scene;
  const invalidate = opts.invalidate || function () {};

  const root = new THREE.Group();
  root.visible = false;
  scene.add(root);

  // the cage: a wireframe box the size of a real farm cage, waterline at y = 0
  const cage = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(CAGE.w, CAGE.h, CAGE.d)),
    new THREE.LineBasicMaterial({ color: 0x2a2f33, transparent: true, opacity: 0.55 })
  );
  cage.position.y = -CAGE.h / 2;
  root.add(cage);

  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(CAGE.w, CAGE.d),
    new THREE.MeshStandardMaterial({ color: 0x1d3a42, transparent: true, opacity: 0.30, roughness: 0.2, metalness: 0.4, side: THREE.DoubleSide })
  );
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0.01;
  root.add(water);

  // the mixed volume: a translucent block that fills across the night
  const mixedGeo = new THREE.BoxGeometry(CAGE.w * 0.94, CAGE.h * 0.9, CAGE.d * 0.94);
  const mixed = new THREE.Mesh(
    mixedGeo,
    new THREE.MeshStandardMaterial({ color: 0x2ee6ff, transparent: true, opacity: 0.0, depthWrite: false, side: THREE.DoubleSide })
  );
  mixed.position.y = -CAGE.h / 2;
  // A drawn edge, so the dyed volume reads as a block and not as a tint.
  mixed.add(new THREE.LineSegments(
    new THREE.EdgesGeometry(mixedGeo),
    new THREE.LineBasicMaterial({ color: 0x0b6c7a, transparent: true, opacity: 0.7 })
  ));
  root.add(mixed);

  // jet particles
  const MAX = 900;
  const pos = new Float32Array(MAX * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(
    geo,
    new THREE.PointsMaterial({ color: 0xe9e5db, size: 0.16, sizeAttenuation: true, transparent: true, opacity: 0.85, depthWrite: false })
  );
  root.add(pts);

  // the overlay
  const panel = el('div', 'sim-panel');
  panel.innerHTML =
    '<div class="sim-head"><span class="label">Night run</span><b class="sim-title"></b>' +
    '<button class="sim-wide" type="button" aria-pressed="false" title="Switch between the raft and the whole cage">Wide</button>' +
    '<button class="sim-x" type="button" aria-label="Close the run">x</button></div>' +
    '<div class="sim-clock"><b class="sim-time">22:00</b><span class="sim-sub">ideal conditions: clean panels, no cloud, no current</span></div>' +
    '<div class="sim-zoom"><button class="sim-zout" type="button" aria-label="Zoom out">\u2212</button>' +
    '<button class="sim-zin" type="button" aria-label="Zoom in">+</button>' +
    '<button class="sim-fit" type="button">Fit</button></div>' +
    '<div class="sim-meter"><div class="sim-bar"><span class="sim-bar-fill"></span></div><b class="sim-share">0% mixed</b></div>' +
    '<dl class="sim-facts"></dl>' +
    '<p class="sim-note"></p>' +
    '<p class="sim-foot" hidden></p>';
  document.body.appendChild(panel);
  panel.querySelector('.sim-x').addEventListener('click', () => hide());

  state = {
    root, cage, water, mixed, pts, pos, MAX, panel,
    limit: MAX,
    kind: 'farm', jets: [], parts: [], t: 0, speed: 1, scene, invalidate,
  };
  return state;
}

export function show(kind, jets) {
  if (!state) return;
  const n = NUMBERS[kind];
  if (!n) return;
  state.kind = kind;
  state.jets = jets || [];
  state.t = 0;
  state.root.visible = true;
  state.panel.hidden = false;
  const gas = isGas(n);
  state.gas = gas;
  if (gas) {
    state.mixed.material.color.set(0x8fd05e);
    state.mixed.children[0].material.color.set(0x3f7a26);
    if (!state.jets.length) {
      // Two diffusers on the oxygen line, on the cage floor.
      state.jets = [
        { pos: [-5, -4.7, -3], dir: [0.06, 1, 0.02], speed: 0.5, bore: 0.06 },
        { pos: [4, -4.7, 2], dir: [0, 1, 0], speed: 0.55, bore: 0.06 },
      ];
    }
  }
  state.panel.querySelector('.sim-title').textContent = n.name;
  state.panel.querySelector('.sim-share').textContent = gas
    ? '0 of ' + n.oxygen.made + ' kg made'
    : '0% mixed';
  state.panel.querySelector('.sim-note').textContent = n.note + (n.assumed ? ' ' + n.assumed : '');
  const foot = state.panel.querySelector('.sim-foot');
  foot.hidden = !n.foot;
  foot.textContent = n.foot || '';
  paintFacts(n);
  seedParticles();
  if (state.invalidate) state.invalidate();
}

export function hide() {
  if (!state) return;
  state.root.visible = false;
  state.panel.hidden = true;
  if (state.invalidate) state.invalidate();
}

export function isShown() {
  return !!(state && state.root.visible);
}

function seedParticles() {
  state.parts = [];
  const per = state.jets.length ? Math.floor((state.limit || state.MAX) / state.jets.length) : 0;
  for (let j = 0; j < state.jets.length; j += 1) {
    const jet = state.jets[j];
    for (let i = 0; i < per; i += 1) {
      state.parts.push({
        jet,
        life: Math.random(),
        spread: [Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5],
      });
    }
  }
}

function isGas(n) {
  return !n.mixed[1] && !!n.oxygen;
}

function paintFacts(n) {
  const gas = isGas(n);
  const rows = [
    gas ? ['Plant', '6 m3/h at 90%, eight hours'] : ['Pumps', n.pumps],
    gas
      ? ['Cages', 'four, 41 to 55 kg into the water']
      : ['Flow', n.flowM3h ? n.flowM3h + ' m3/h, ' + n.m3Night + ' m3 a night' : 'none'],
    gas
      ? ['Mixed', 'not mixed, oxygen added']
      : ['Mixed', n.mixed[1] ? n.mixed[0] + ' to ' + n.mixed[1] + '% of the cage' : 'nothing is mixed'],
    ['Energy', n.nightKWh + ' kWh a night'],
    ['Battery', n.packKWh ? n.packKWh + ' kWh pack, ' + n.dawnPct + '% at dawn' : 'no pack, cable fed'],
    ['Solar', n.wp ? n.wp + ' Wp, ' + n.yieldKWh + ' kWh clean' : 'none'],
    ['Cost', n.costNight + ' AED a night'],
  ];
  if (n.oxygen && !gas) rows.push(['Oxygen', n.oxygen.made + ' kg made, ' + n.oxygen.water[0] + ' to ' + n.oxygen.water[1] + ' kg in the water']);
  const dl = state.panel.querySelector('.sim-facts');
  dl.innerHTML = '';
  rows.forEach(function (r) {
    dl.appendChild(el('dt', '', r[0]));
    dl.appendChild(el('dd', '', r[1]));
  });
}

export function tick(dt) {
  if (!state || !state.root.visible) return false;
  const n = NUMBERS[state.kind];
  state.t = (state.t + dt * state.speed) % (NIGHT_HOURS * 60);
  const frac = state.t / (NIGHT_HOURS * 60);

  // clock
  const minutes = 22 * 60 + state.t;
  const hh = String(Math.floor(minutes / 60) % 24).padStart(2, '0');
  const mm = String(Math.floor(minutes % 60)).padStart(2, '0');
  state.panel.querySelector('.sim-time').textContent = hh + ':' + mm;
  state.panel.querySelector('.sim-bar-fill').style.width = (frac * 100).toFixed(1) + '%';

  // the mixed volume grows with the water pumped, and stops at the design share.
  // An oxygen plant mixes nothing: its gas fills the cage from the floor up.
  const gas = !!state.gas;
  const share = gas ? frac : n.mixed[1] ? (n.mixed[0] + (n.mixed[1] - n.mixed[0]) * frac) / 100 : 0;
  const mg = state.mixed.material;
  mg.opacity = share ? Math.min(0.55, 0.16 + share * 1.1) : 0;
  state.mixed.visible = share > 0;
  if (gas) {
    const sy = 0.12 + share * 0.88;
    state.mixed.scale.set(0.94, sy, 0.94);
    state.mixed.position.y = -CAGE.h + (CAGE.h * 0.9 * sy) / 2;
  } else {
    state.mixed.scale.set(0.35 + share * 0.65, 0.4 + share * 0.6, 0.35 + share * 0.65);
  }
  state.panel.querySelector('.sim-share').textContent = gas
    ? Math.round(n.oxygen.made * frac) + ' of ' + n.oxygen.made + ' kg made'
    : share
      ? Math.round(share * 100) + '% mixed'
      : 'nothing mixed';

  // particles travel the jet
  const p = state.pos;
  for (let i = 0; i < state.parts.length; i += 1) {
    const part = state.parts[i];
    part.life += dt * (0.7 + part.jet.speed * 0.5);
    if (part.life > 1) part.life -= 1;
    const d = part.jet.dir;
    const len = Math.hypot(d[0], d[1], d[2]) || 1;
    const travel = part.life * 3.4;
    p[i * 3] = part.jet.pos[0] + (d[0] / len) * travel + part.spread[0] * part.life * 0.8;
    p[i * 3 + 1] = part.jet.pos[1] + (d[1] / len) * travel + part.spread[1] * part.life * 0.8 + part.life * 0.35;
    p[i * 3 + 2] = part.jet.pos[2] + (d[2] / len) * travel + part.spread[2] * part.life * 0.8;
  }
  for (let i = state.parts.length; i < state.MAX; i += 1) {
    p[i * 3] = 0;
    p[i * 3 + 1] = -50;
    p[i * 3 + 2] = 0;
  }
  state.pts.geometry.attributes.position.needsUpdate = true;
  return true;
}

export function setSpeed(multiplier) {
  if (state) state.speed = multiplier;
}

/** Fewer jet particles for the wide view: the raft is small there, so detail is wasted. */
export function setDensity(fraction) {
  if (!state) return;
  state.limit = Math.max(60, Math.floor(state.MAX * fraction));
  seedParticles();
  if (state.invalidate) state.invalidate();
}
