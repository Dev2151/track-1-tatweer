/**
 * PSA oxygen plant, built in code.
 *
 * From Appendix B of ShaBot.md: 1 Nm3/h at about 90% oxygen, 1.5 kW with the
 * oil-free compressor, 7 bar, on the walkway, in a vented box with a sign.
 *
 * Units are metres. The skid is 1.6 x 0.9 m and about 1.4 m tall. The viewer
 * normalises the whole group to 2 units when it loads it.
 *
 * createPSAPlant() returns { object, animations }, the same shape a loader
 * gives, so the viewer can adopt it without a special path.
 */

import * as THREE from '../vendor/build/three.module.js';
import { mergeGeometries } from '../vendor/utils/BufferGeometryUtils.js';

const MAT = {
  paint: new THREE.MeshStandardMaterial({ color: 0xe9e5db, metalness: 0.12, roughness: 0.52 }),
  paintDark: new THREE.MeshStandardMaterial({ color: 0x3c4046, metalness: 0.25, roughness: 0.55 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc7cbd1, metalness: 0.92, roughness: 0.26 }),
  steelDull: new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 0.75, roughness: 0.45 }),
  yellow: new THREE.MeshStandardMaterial({ color: 0xf2b544, metalness: 0.2, roughness: 0.45 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x1a1c1f, metalness: 0.05, roughness: 0.9 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xb08d57, metalness: 1, roughness: 0.32 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x0e1a1d, metalness: 0.4, roughness: 0.12, emissive: 0x0a2a2a, emissiveIntensity: 0.6 }),
  white: new THREE.MeshStandardMaterial({ color: 0xf7f5ef, metalness: 0.05, roughness: 0.6 }),
  green: new THREE.MeshStandardMaterial({ color: 0x2f7d5b, metalness: 0.2, roughness: 0.5 }),
};

function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
}

function cyl(rTop, rBottom, h, mat, x = 0, y = 0, z = 0, seg = 28) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, h, seg), mat);
  m.position.set(x, y, z);
  return m;
}

function sphere(r, mat, x = 0, y = 0, z = 0, seg = 20) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, seg / 2), mat);
  m.position.set(x, y, z);
  return m;
}

function pipe(points, radius, mat = MAT.steel) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const geo = new THREE.TubeGeometry(curve, Math.max(8, points.length * 8), radius, 10, false);
  return new THREE.Mesh(geo, mat);
}

/** Name a part for the hover label. */
function tag(obj, name, text) {
  obj.userData.info = { name, text };
  return obj;
}

const PIPE_TIP = ['Gas piping', 'Pipe that carries the air and the oxygen.'];
const GAUGE_TIP = ['Gauge', 'Dial that shows the pressure in the manifold.'];

function signTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#111111';
  g.fillRect(0, 0, 512, 256);
  g.fillStyle = '#f2b544';
  g.fillRect(0, 0, 512, 18);
  g.fillRect(0, 238, 512, 18);
  g.fillStyle = '#ffffff';
  g.font = 'bold 74px Helvetica, Arial, sans-serif';
  g.textAlign = 'center';
  g.fillText('OXYGEN', 256, 108);
  g.fillStyle = '#f2b544';
  g.font = 'bold 34px Helvetica, Arial, sans-serif';
  g.fillText('NO SMOKING · NO GREASE', 256, 168);
  g.fillStyle = '#b9b3a6';
  g.font = 'bold 22px Helvetica, Arial, sans-serif';
  g.fillText('PSA 1 Nm3/h · 90% · 7 bar', 256, 212);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function labelTexture(text, bg = '#111111', fg = '#ffffff') {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = bg;
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = fg;
  g.font = 'bold 84px Helvetica, Arial, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 64, 70);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function gauge(x, y, z, faceZ = 1) {
  const g = new THREE.Group();
  const body = cyl(0.032, 0.032, 0.022, MAT.steel, 0, 0, 0, 20);
  body.rotation.x = Math.PI / 2;
  g.add(body);
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.027, 20), MAT.white);
  face.position.z = 0.012 * faceZ;
  g.add(face);
  const needle = box(0.002, 0.02, 0.001, MAT.paintDark, 0, 0.006, 0.013 * faceZ);
  needle.rotation.z = 0.6;
  g.add(needle);
  g.position.set(x, y, z);
  return g;
}

function adsorber(x, z, label) {
  const g = new THREE.Group();
  const r = 0.105;
  const h = 0.86;

  g.add(cyl(r, r, h, MAT.paint, 0, h / 2, 0));
  g.add(sphere(r, MAT.paint, 0, h, 0));
  g.add(sphere(r, MAT.paint, 0, 0, 0));
  // stainless bands
  for (const y of [0.18, h - 0.18]) {
    const band = cyl(r + 0.006, r + 0.006, 0.035, MAT.steel, 0, y, 0);
    g.add(band);
  }
  // top valve block
  g.add(box(0.1, 0.07, 0.1, MAT.steelDull, 0, h + r + 0.02, 0));
  g.add(cyl(0.022, 0.022, 0.09, MAT.steel, 0, h + r + 0.1, 0, 16));
  // label plate
  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.075, 0.075),
    new THREE.MeshStandardMaterial({ map: labelTexture(label), metalness: 0.1, roughness: 0.6 })
  );
  plate.position.set(0, 0.55, r + 0.002);
  g.add(plate);

  g.position.set(x, 0, z);
  return g;
}

function compressor() {
  const g = new THREE.Group();

  // body
  g.add(box(0.46, 0.34, 0.4, MAT.paintDark, 0, 0.17, 0));
  g.add(box(0.48, 0.03, 0.42, MAT.steelDull, 0, 0.35, 0));
  // cooling fins
  for (let i = 0; i < 6; i += 1) {
    g.add(box(0.44, 0.012, 0.012, MAT.steelDull, 0, 0.06 + i * 0.045, 0.205));
  }
  // motor on top
  const motor = cyl(0.09, 0.09, 0.26, MAT.steelDull, 0, 0.47, -0.06, 20);
  motor.rotation.z = Math.PI / 2;
  g.add(motor);
  g.add(cyl(0.095, 0.095, 0.03, MAT.paintDark, 0.15, 0.47, -0.06, 20).rotateZ(Math.PI / 2));

  // fan on the front face, this is the animated part
  const fan = tag(new THREE.Group(), 'Compressor fan', 'Fan that cools the compressor.');
  fan.name = 'Fan';
  const hub = cyl(0.028, 0.028, 0.03, MAT.steel, 0, 0, 0, 16);
  hub.rotation.x = Math.PI / 2;
  fan.add(hub);
  for (let i = 0; i < 5; i += 1) {
    const blade = box(0.075, 0.012, 0.055, MAT.steelDull, 0.055, 0, 0);
    blade.rotation.z = (i / 5) * Math.PI * 2;
    blade.position.set(Math.cos((i / 5) * Math.PI * 2) * 0.055, Math.sin((i / 5) * Math.PI * 2) * 0.055, 0);
    blade.rotation.y = 0.5;
    fan.add(blade);
  }
  fan.position.set(0, 0.17, 0.215);
  g.add(fan);

  // fan guard
  const guard = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.006, 8, 28), MAT.steelDull);
  guard.position.set(0, 0.17, 0.225);
  g.add(guard);

  // feet
  for (const [x, z] of [
    [-0.18, -0.16],
    [0.18, -0.16],
    [-0.18, 0.16],
    [0.18, 0.16],
  ]) {
    g.add(box(0.05, 0.05, 0.05, MAT.rubber, x, 0.025, z));
  }

  return g;
}

function receiverTank() {
  const g = new THREE.Group();
  const r = 0.13;
  const len = 0.42;
  const body = cyl(r, r, len, MAT.paint, 0, 0, 0, 24);
  body.rotation.z = Math.PI / 2;
  g.add(body);
  for (const s of [-1, 1]) {
    const cap = sphere(r, MAT.paint, (s * len) / 2, 0, 0, 20);
    cap.scale.x = 0.55;
    g.add(cap);
  }
  // saddle feet
  g.add(box(0.05, 0.12, 0.22, MAT.steelDull, -0.12, -0.16, 0));
  g.add(box(0.05, 0.12, 0.22, MAT.steelDull, 0.12, -0.16, 0));
  // drain valve
  g.add(cyl(0.018, 0.018, 0.06, MAT.brass, 0, -r - 0.02, 0, 12));
  return g;
}

function bufferTank() {
  const g = new THREE.Group();
  const r = 0.115;
  const h = 0.62;
  g.add(cyl(r, r, h, MAT.white, 0, h / 2, 0, 24));
  g.add(sphere(r, MAT.white, 0, h, 0, 20));
  g.add(sphere(r, MAT.white, 0, 0, 0, 20));
  // green oxygen band
  const band = cyl(r + 0.004, r + 0.004, 0.1, MAT.green, 0, h * 0.62, 0, 24);
  g.add(band);
  // outlet regulator
  g.add(cyl(0.02, 0.02, 0.08, MAT.brass, 0, h + r + 0.03, 0, 12));
  g.add(gauge(0, h + r + 0.12, 0.02));
  return g;
}

function cabinet() {
  const g = new THREE.Group();
  const w = 0.42;
  const h = 0.52;
  const d = 0.3;

  g.add(box(w, h, d, MAT.paint, 0, h / 2, 0));
  // door
  g.add(box(w - 0.04, h - 0.06, 0.012, MAT.white, 0, h / 2, d / 2 + 0.006));
  // screen
  g.add(box(0.13, 0.08, 0.01, MAT.glass, -0.06, h - 0.13, d / 2 + 0.014));
  // buttons
  g.add(cyl(0.014, 0.014, 0.012, MAT.green, 0.1, h - 0.1, d / 2 + 0.012, 14).rotateX(Math.PI / 2));
  g.add(cyl(0.014, 0.014, 0.012, MAT.yellow, 0.1, h - 0.15, d / 2 + 0.012, 14).rotateX(Math.PI / 2));
  // handle
  g.add(box(0.012, 0.09, 0.02, MAT.steelDull, w / 2 - 0.05, h / 2, d / 2 + 0.02));
  // louvres on the side, the vented box
  for (let i = 0; i < 7; i += 1) {
    const l = box(0.012, 0.012, d - 0.08, MAT.steelDull, w / 2 + 0.008, 0.1 + i * 0.045, 0);
    l.rotation.x = 0.5;
    g.add(l);
  }
  return g;
}

/** The oxygen sign, on two posts at the front left, where it can be read. */
function signPost() {
  const g = new THREE.Group();
  for (const x of [-0.17, 0.17]) {
    g.add(cyl(0.012, 0.012, 0.62, MAT.steelDull, x, 0.31, 0, 10));
  }
  g.add(box(0.44, 0.23, 0.014, MAT.paintDark, 0, 0.66, 0));
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.21),
    new THREE.MeshStandardMaterial({ map: signTexture(), metalness: 0.05, roughness: 0.7 })
  );
  face.position.set(0, 0.66, 0.008);
  g.add(face);
  return g;
}

function venturi() {
  const g = new THREE.Group();
  // body
  const body = cyl(0.045, 0.045, 0.16, MAT.steel, 0, 0, 0, 18);
  body.rotation.z = Math.PI / 2;
  g.add(body);
  // throat
  const throat = cyl(0.022, 0.022, 0.06, MAT.steel, 0.1, 0, 0, 14);
  throat.rotation.z = Math.PI / 2;
  g.add(throat);
  // suction port
  g.add(cyl(0.016, 0.016, 0.07, MAT.brass, 0, 0.05, 0, 12));
  // hose out
  const hose = new THREE.Mesh(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.13, 0, 0),
        new THREE.Vector3(0.24, -0.08, 0.02),
        new THREE.Vector3(0.3, -0.24, 0.05),
        new THREE.Vector3(0.27, -0.36, 0.01),
      ]),
      24,
      0.022,
      10,
      false
    ),
    MAT.rubber
  );
  g.add(hose);
  return g;
}

/**
 * Merge the static meshes by material. 91 small meshes become about a dozen
 * draw calls. The fan stays separate because it turns.
 */
function bake(root) {
  const fan = root.getObjectByName('Fan');
  root.updateMatrixWorld(true);

  // One bucket for each material and each name, so a merged mesh still answers
  // the hover label with the name of the part it came from.
  const buckets = new Map();
  const drop = [];

  function infoOf(o) {
    let node = o;
    while (node && node !== root) {
      if (node.userData && node.userData.info) return node.userData.info;
      node = node.parent;
    }
    return null;
  }

  root.traverse((o) => {
    if (!o.isMesh) return;
    let p = o.parent;
    while (p && p !== root) {
      if (p === fan) return; // animated, keep it
      p = p.parent;
    }
    const info = infoOf(o);
    const key = info ? info.name : 'untagged';
    if (!buckets.has(o.material)) buckets.set(o.material, new Map());
    const byName = buckets.get(o.material);
    if (!byName.has(key)) byName.set(key, { info, geos: [] });
    const geo = o.geometry.clone();
    geo.applyMatrix4(o.matrixWorld);
    byName.get(key).geos.push(geo);
    drop.push(o);
  });

  for (const node of drop) {
    node.parent.remove(node);
    node.geometry.dispose();
  }

  for (const [mat, byName] of buckets) {
    for (const bucket of byName.values()) {
      const merged = mergeGeometries(bucket.geos, false);
      if (merged) {
        const mesh = new THREE.Mesh(merged, mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (bucket.info) mesh.userData.info = bucket.info;
        root.add(mesh);
      }
      bucket.geos.forEach((g) => g.dispose());
    }
  }

  // The fan turns as one piece.
  if (fan) {
    const fanBuckets = new Map();
    const fanDrop = [];
    fan.traverse((o) => {
      if (!o.isMesh) return;
      const geo = o.geometry.clone();
      geo.applyMatrix4(o.matrix);
      if (!fanBuckets.has(o.material)) fanBuckets.set(o.material, []);
      fanBuckets.get(o.material).push(geo);
      fanDrop.push(o);
    });
    for (const node of fanDrop) {
      node.parent.remove(node);
      node.geometry.dispose();
    }
    for (const [mat, geos] of fanBuckets) {
      const merged = mergeGeometries(geos, false);
      if (merged) {
        const mesh = new THREE.Mesh(merged, mat);
        mesh.castShadow = true;
        fan.add(mesh);
      }
      geos.forEach((g) => g.dispose());
    }
  }
}

/**
 * Build the plant.
 * @param {boolean|{bake?:boolean}} [options=true] Bake the static meshes into
 * merged draw calls. Pass false to keep the original part groups, which the
 * scroll exploder needs so parts move as whole units.
 * @returns {{ object: THREE.Group, animations: THREE.AnimationClip[] }}
 */
export function createPSAPlant(options = true) {
  const bakeFlag = (typeof options === 'boolean') ? options : (options.bake !== false);
  const root = new THREE.Group();
  root.name = 'PSA oxygen plant';

  // skid
  root.add(tag(box(1.6, 0.1, 0.9, MAT.paintDark, 0, 0.05, 0), 'Skid', 'Steel frame and rubber feet that carry the plant.'));
  root.add(tag(box(1.54, 0.02, 0.84, MAT.steelDull, 0, 0.11, 0), 'Skid deck', 'Steel plate on the skid that the parts stand on.'));
  for (const [x, z] of [
    [-0.72, -0.38],
    [0.72, -0.38],
    [-0.72, 0.38],
    [0.72, 0.38],
  ]) {
    root.add(tag(box(0.08, 0.05, 0.08, MAT.rubber, x, 0.025, z), 'Skid foot', 'Rubber foot that keeps the skid off the deck.'));
  }
  // lifting eyes
  for (const x of [-0.7, 0.7]) {
    const eye = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.008, 8, 18), MAT.yellow);
    eye.position.set(x, 0.13, -0.42);
    eye.rotation.x = Math.PI / 2;
    root.add(tag(eye, 'Lifting eye', 'Eye for a crane sling.'));
  }

  const deck = 0.12;

  // compressor, left
  const comp = tag(compressor(), 'Compressor', 'Oil-free compressor. It feeds air to the beds.');
  comp.position.set(-0.52, deck, 0.02);
  root.add(comp);

  // air receiver behind the compressor
  const rec = tag(receiverTank(), 'Air receiver', 'Tank that holds the air at pressure for the beds.');
  rec.position.set(-0.52, deck + 0.22, -0.3);
  root.add(rec);

  // two adsorbers, centre
  const bedText = 'Sealed bed of zeolite. It takes the nitrogen out of the air.';
  const colA = tag(adsorber(-0.08, 0.06, 'A'), 'Adsorber A', bedText);
  const colB = tag(adsorber(0.16, 0.06, 'B'), 'Adsorber B', bedText);
  colA.position.y = deck;
  colB.position.y = deck;
  root.add(colA);
  root.add(colB);

  // oxygen buffer, right
  const buf = tag(bufferTank(), 'Oxygen buffer', 'White tank that holds the oxygen at a steady pressure.');
  buf.position.set(0.52, deck, 0.06);
  root.add(buf);

  // control cabinet, back right
  const cab = tag(cabinet(), 'Controls box', 'Controller, screen and breakers for the plant.');
  cab.position.set(0.28, deck, -0.3);
  root.add(cab);

  // venturi injector and hose, front right
  const ven = tag(venturi(), 'Venturi injector', 'Mixes the oxygen into the water line.');
  ven.position.set(0.68, deck + 0.3, 0.34);
  root.add(ven);

  // oxygen sign on two posts, front left
  const sign = tag(signPost(), 'Oxygen sign', 'Warning sign. No smoking and no grease near the oxygen.');
  sign.position.set(-0.52, deck, 0.36);
  root.add(sign);

  // ---- piping -------------------------------------------------------
  const y = deck;
  // compressor out -> receiver
  root.add(tag(pipe([[ -0.52, y + 0.36, 0.02], [-0.52, y + 0.42, -0.12], [-0.52, y + 0.36, -0.3]], 0.016), ...PIPE_TIP));
  // receiver -> valve manifold
  root.add(tag(pipe([[-0.34, y + 0.3, -0.3], [-0.2, y + 0.42, -0.2], [-0.08, y + 1.02, -0.02]], 0.014), ...PIPE_TIP));
  root.add(tag(pipe([[-0.2, y + 0.42, -0.2], [0.16, y + 1.02, -0.02]], 0.014), ...PIPE_TIP));
  // manifold bar across the two columns
  const bar = cyl(0.016, 0.016, 0.34, MAT.steel, 0.04, y + 1.06, -0.02, 14);
  bar.rotation.z = Math.PI / 2;
  root.add(tag(bar, 'Gas manifold', 'Bar that links the two beds to the buffer.'));
  // columns -> buffer
  root.add(tag(pipe([[0.16, y + 1.06, 0.02], [0.34, y + 0.9, 0.06], [0.52, y + 0.74, 0.06]], 0.013), ...PIPE_TIP));
  // buffer -> venturi
  root.add(tag(pipe([[0.52, y + 0.78, 0.06], [0.6, y + 0.62, 0.16], [0.62, y + 0.3, 0.28]], 0.013), ...PIPE_TIP));
  // gauges on the manifold
  root.add(tag(gauge(-0.08, y + 1.16, 0.02), ...GAUGE_TIP));
  root.add(tag(gauge(0.16, y + 1.16, 0.02), ...GAUGE_TIP));

  // cable from the cabinet to the compressor
  root.add(
    tag(
      pipe(
        [
          [0.12, y + 0.2, -0.24],
          [-0.1, y + 0.16, -0.34],
          [-0.3, y + 0.14, -0.24],
          [-0.42, y + 0.16, -0.12],
        ],
        0.012,
        MAT.rubber
      ),
      'Cable',
      'Cable from the controls box to the compressor.'
    )
  );

  // Each plant gets its own materials, so disposing one model cannot break the next.
  // One clone per source material, so the bake below can still merge by material.
  const clones = new Map();
  const swap = (m) => {
    if (!clones.has(m)) clones.set(m, m.clone());
    return clones.get(m);
  };
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.material = Array.isArray(o.material) ? o.material.map(swap) : swap(o.material);
  });

  if (bakeFlag) bake(root);

  // ---- animation: the compressor fan --------------------------------
  const fan = root.getObjectByName('Fan');
  const animations = [];
  if (fan) {
    const axis = new THREE.Vector3(0, 0, 1);
    const times = [0, 0.4, 0.8, 1.2];
    const values = [];
    for (const t of times) {
      const q = new THREE.Quaternion().setFromAxisAngle(axis, (t / 1.2) * Math.PI * 2);
      values.push(q.x, q.y, q.z, q.w);
    }
    const track = new THREE.QuaternionKeyframeTrack('Fan.quaternion', times, values);
    animations.push(new THREE.AnimationClip('Compressor fan', 1.2, [track]));
  }

  return { object: root, animations };
}
