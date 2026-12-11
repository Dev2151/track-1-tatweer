/**
 * Scale references: a 1.75 m person and a 0.2 m banana on a small float.
 *
 * They are drawn at real size in metres, like the units, so the viewer's own
 * scale factor keeps them right beside any raft.
 */

import * as THREE from '../vendor/build/three.module.js';

const skin = new THREE.MeshStandardMaterial({ color: 0xe0b48a, roughness: 0.7 });
const shirt = new THREE.MeshStandardMaterial({ color: 0x2b6ea8, roughness: 0.6 });
const pants = new THREE.MeshStandardMaterial({ color: 0x33383d, roughness: 0.7 });
const hair = new THREE.MeshStandardMaterial({ color: 0x2a2220, roughness: 0.8 });
const bananaMat = new THREE.MeshStandardMaterial({ color: 0xf2cf3c, roughness: 0.45, metalness: 0.05 });
const dockMat = new THREE.MeshStandardMaterial({ color: 0xe9e5db, roughness: 0.6, metalness: 0.1 });
const yellow = new THREE.MeshStandardMaterial({ color: 0xf2b544, roughness: 0.5 });

function box(w, h, d, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x || 0, y || 0, z || 0);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/** A simple person, 1.75 m tall, feet at y = 0. */
function person() {
  const g = new THREE.Group();
  g.add(box(0.17, 0.78, 0.2, pants, -0.11, 0.39, 0));
  g.add(box(0.17, 0.78, 0.2, pants, 0.11, 0.39, 0));
  g.add(box(0.5, 0.62, 0.28, shirt, 0, 1.09, 0));
  g.add(box(0.13, 0.6, 0.16, shirt, -0.31, 1.1, 0));
  g.add(box(0.13, 0.6, 0.16, shirt, 0.31, 1.1, 0));
  g.add(box(0.13, 0.16, 0.16, skin, -0.31, 0.72, 0));
  g.add(box(0.13, 0.16, 0.16, skin, 0.31, 0.72, 0));
  g.add(box(0.12, 0.1, 0.12, skin, 0, 1.45, 0));
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), skin);
  head.position.set(0, 1.62, 0);
  head.castShadow = true;
  g.add(head);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hair);
  cap.position.set(0, 1.64, 0);
  g.add(cap);
  return g;
}

/** A banana: a curved tube 0.2 m long, with a short stem. */
function banana() {
  const g = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.02, 0),
    new THREE.Vector3(0.07, 0.075, 0),
    new THREE.Vector3(0.14, 0.075, 0),
    new THREE.Vector3(0.2, 0.02, 0),
  ]);
  const body = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.033, 10, false), bananaMat);
  body.castShadow = true;
  g.add(body);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.05, 8), yellow);
  stem.position.set(-0.01, 0.05, 0);
  stem.rotation.z = 0.7;
  g.add(stem);
  return g;
}

export function buildScaleRefs() {
  const g = new THREE.Group();
  // A small float, so the person and the banana have somewhere to stand.
  g.add(box(1.9, 0.14, 1.5, dockMat, 0, -0.07, 0));
  g.add(box(1.94, 0.03, 1.54, yellow, 0, -0.145, 0));

  const p = person();
  p.position.set(-0.36, 0, 0.12);
  g.add(p);

  const b = banana();
  b.position.set(0.5, 0.02, 0.45);
  b.rotation.y = -0.5;
  g.add(b);

  g.name = 'scaleRefs';
  return g;
}
