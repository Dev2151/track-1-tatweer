/**
 * ShaBot-style 3D model viewer.
 *
 * Vanilla three.js, WebGL2, no build step. Modules are vendored in ./vendor.
 *
 * Formats: glb, gltf, obj (+mtl), fbx, stl. Draco supported.
 * Everything the loader meets is normalised to 2 units, centred, and framed.
 */

import * as THREE from './vendor/build/three.module.js';
import { OrbitControls } from './vendor/controls/OrbitControls.js';
import { RoomEnvironment } from './vendor/environments/RoomEnvironment.js';
import { GLTFLoader } from './vendor/loaders/GLTFLoader.js';
import { DRACOLoader } from './vendor/loaders/DRACOLoader.js';
import { OBJLoader } from './vendor/loaders/OBJLoader.js';
import { MTLLoader } from './vendor/loaders/MTLLoader.js';
import { FBXLoader } from './vendor/loaders/FBXLoader.js';
import { STLLoader } from './vendor/loaders/STLLoader.js';
import { createPSAPlant } from './models/psa.js';
import { buildUnit, UNIT_ORDER, UNIT_NAMES } from './models/units.js';
import * as ShaSim from './sim.js';

const UNIT_SIZE = 2;
const ACCEPTED = ['glb', 'gltf', 'obj', 'fbx', 'stl'];
const COMPANION = ['bin', 'mtl', 'png', 'jpg', 'jpeg', 'webp', 'ktx2', 'dds', 'tga', 'bmp'];
const FALLBACK_PIXEL =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

const CAMERA_DIRS = {
  front: new THREE.Vector3(0, 0.18, 1),
  side: new THREE.Vector3(1, 0.16, 0),
  top: new THREE.Vector3(0.0001, 1, 0.0001),
  reset: new THREE.Vector3(0.62, 0.42, 0.78),
};

const el = (id) => document.getElementById(id);
const canvas = el('view');
const stage = el('stage');

/* ------------------------------------------------------------------ */
/* renderer, scene, camera                                             */
/* ------------------------------------------------------------------ */

const baseDpr = Math.min(window.devicePixelRatio || 1, 2);
let renderer;
try {
  // MSAA costs a lot on a high density screen, where the extra pixels already smooth the edges.
  renderer = new THREE.WebGLRenderer({ canvas, antialias: baseDpr <= 1.5, powerPreference: 'high-performance' });
} catch (err) {
  el('dropzone').innerHTML =
    '<div class="dz-card"><span class="tag solid">No WebGL</span><h1>WebGL 2 is off</h1><p>The viewer needs WebGL 2. Turn on hardware acceleration in the browser, then reload.</p></div>';
  throw err;
}

renderer.setPixelRatio(baseDpr);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
// The shadow map is redrawn only when the model or the light moves.
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#f1eee6');

const camera = new THREE.PerspectiveCamera(38, 1, 0.01, 200);
camera.position.set(2.4, 1.8, 3.2);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.enableZoom = true;
controls.zoomSpeed = 1.1;
controls.minDistance = 0.35;
controls.maxDistance = 60;
controls.maxPolarAngle = Math.PI * 0.92;
controls.target.set(0, 1, 0);

/* lights */
const hemi = new THREE.HemisphereLight(0xffffff, 0x8a857a, 0.45);
scene.add(hemi);

const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
keyLight.position.set(3.5, 6.5, 4.5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 0.5;
keyLight.shadow.camera.far = 30;
keyLight.shadow.camera.left = -3.4;
keyLight.shadow.camera.right = 3.4;
keyLight.shadow.camera.top = 3.4;
keyLight.shadow.camera.bottom = -3.4;
keyLight.shadow.bias = -0.0006;
keyLight.shadow.normalBias = 0.022;
keyLight.shadow.radius = 3;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xffffff, 0.5);
fillLight.position.set(-5, 2.5, -4);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xffffff, 0.3);
rimLight.position.set(0, 2, -6);
scene.add(rimLight);

/* ground, contact shadow, grid */
const shadowCatcher = new THREE.Mesh(
  new THREE.PlaneGeometry(80, 80),
  new THREE.ShadowMaterial({ opacity: 0.24, color: 0x000000 })
);
shadowCatcher.rotation.x = -Math.PI / 2;
shadowCatcher.receiveShadow = true;
scene.add(shadowCatcher);

function radialShadowTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(0,0,0,0.55)');
  grad.addColorStop(0.45, 'rgba(0,0,0,0.26)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const contactShadow = new THREE.Mesh(
  new THREE.PlaneGeometry(1, 1),
  new THREE.MeshBasicMaterial({
    map: radialShadowTexture(),
    transparent: true,
    depthWrite: false,
    color: 0x000000,
    opacity: 0.9,
  })
);
contactShadow.rotation.x = -Math.PI / 2;
contactShadow.position.y = 0.002;
contactShadow.renderOrder = 1;
scene.add(contactShadow);

const grid = new THREE.GridHelper(24, 24, 0x000000, 0x8a857a);
grid.position.y = 0.001;
grid.material.transparent = true;
grid.material.opacity = 0.28;
grid.material.depthWrite = false;
scene.add(grid);

/* model root */
const modelRoot = new THREE.Group();
scene.add(modelRoot);

/* ------------------------------------------------------------------ */
/* environments                                                        */
/* ------------------------------------------------------------------ */

const pmrem = new THREE.PMREMGenerator(renderer);
pmrem.compileEquirectangularShader();
const envCache = {};

function gradientSphere(top, bottom, radius = 40) {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, top);
  grad.addColorStop(0.55, bottom);
  grad.addColorStop(1, '#3a352c');
  g.fillStyle = grad;
  g.fillRect(0, 0, 32, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 32, 24),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, toneMapped: false })
  );
  return mesh;
}

function glowPanel(color, w, h, position, lookAt = new THREE.Vector3()) {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ color, toneMapped: false, side: THREE.DoubleSide })
  );
  mesh.position.copy(position);
  mesh.lookAt(lookAt);
  return mesh;
}

function buildEnvScene(kind) {
  if (kind === 'studio') {
    const s = new RoomEnvironment();
    return s;
  }

  const s = new THREE.Scene();
  if (kind === 'outdoor') {
    s.add(gradientSphere('#9fb4c4', '#f4e8cf'));
    const sun = new THREE.Mesh(
      new THREE.SphereGeometry(3.2, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })
    );
    sun.position.set(18, 26, 10);
    s.add(sun);
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(38, 32),
      new THREE.MeshBasicMaterial({ color: 0x6e675a, side: THREE.DoubleSide, toneMapped: false })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -6;
    s.add(ground);
    s.add(glowPanel(0xfff4dc, 14, 14, new THREE.Vector3(-14, 12, -12)));
  } else {
    // night / neon
    s.add(gradientSphere('#0a0a10', '#16141f'));
    s.add(glowPanel(0xff2ea0, 8, 16, new THREE.Vector3(9, 4, 4)));
    s.add(glowPanel(0x2ee6ff, 7, 14, new THREE.Vector3(-8, 3, 6)));
    s.add(glowPanel(0xffffff, 3, 8, new THREE.Vector3(-2, 9, -8)));
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(34, 32),
      new THREE.MeshBasicMaterial({ color: 0x0b0b10, side: THREE.DoubleSide, toneMapped: false })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -6;
    s.add(floor);
  }
  return s;
}

/** A painted equirectangular backdrop, so the background reads as a studio or a sky. */
function backdropTexture(kind) {
  const w = 1024;
  const h = 512;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');

  if (kind === 'studio') {
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.52, '#e7e2d7');
    grad.addColorStop(1, '#8b8577');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);
    const glow = g.createRadialGradient(w * 0.42, h * 0.12, 8, w * 0.42, h * 0.12, w * 0.42);
    glow.addColorStop(0, 'rgba(255,255,255,0.95)');
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, w, h);
  } else if (kind === 'outdoor') {
    const sky = g.createLinearGradient(0, 0, 0, h * 0.52);
    sky.addColorStop(0, '#6d97bb');
    sky.addColorStop(0.65, '#b9d2e2');
    sky.addColorStop(1, '#f2e6cd');
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h * 0.52);
    g.fillStyle = '#6c6558';
    g.fillRect(0, h * 0.52, w, h * 0.48);
    const sun = g.createRadialGradient(w * 0.7, h * 0.16, 2, w * 0.7, h * 0.16, w * 0.16);
    sun.addColorStop(0, 'rgba(255,250,232,1)');
    sun.addColorStop(0.25, 'rgba(255,240,200,0.55)');
    sun.addColorStop(1, 'rgba(255,240,200,0)');
    g.fillStyle = sun;
    g.fillRect(0, 0, w, h);
  } else {
    const dark = g.createLinearGradient(0, 0, 0, h);
    dark.addColorStop(0, '#07070d');
    dark.addColorStop(0.5, '#14121e');
    dark.addColorStop(1, '#08080c');
    g.fillStyle = dark;
    g.fillRect(0, 0, w, h);
    const neon = (x, y, r, colour) => {
      const gl = g.createRadialGradient(x, y, 2, x, y, r);
      gl.addColorStop(0, colour);
      gl.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gl;
      g.fillRect(0, 0, w, h);
    };
    neon(w * 0.2, h * 0.42, w * 0.16, 'rgba(255,46,160,0.55)');
    neon(w * 0.76, h * 0.46, w * 0.15, 'rgba(46,230,255,0.5)');
  }

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function getEnvironment(kind) {
  if (envCache[kind]) return envCache[kind];
  const envScene = buildEnvScene(kind);
  const target = pmrem.fromScene(envScene, kind === 'studio' ? 0.04 : 0.02, 0.1, 120);
  envCache[kind] = { env: target.texture, backdrop: backdropTexture(kind), scene: envScene };
  return envCache[kind];
}

/* ------------------------------------------------------------------ */
/* state                                                               */
/* ------------------------------------------------------------------ */

const state = {
  model: null,
  fileName: 'No model loaded',
  clips: [],
  mixer: null,
  action: null,
  playing: false,
  wireframe: false,
  clay: false,
  showGrid: true,
  shadows: true,
  spin: false,
  bgMode: 'env',
  bgColour: '#f1eee6',
  env: 'studio',
  envIntensity: 1,
  exposure: 1,
  blobUrls: [],
  modelSize: new THREE.Vector3(),
  tween: null,
  dirty: true,
  ratio: baseDpr,
  stats: { meshes: 0, triangles: 0 },
  realSize: null,
};

/** Ask for one more frame. Nothing renders while the scene is still. */
function invalidate() {
  state.dirty = true;
}

let clayMaterial = null;

/* night run: one cage, one unit, one night */
ShaSim.init({ scene, invalidate });
const unitState = { kind: 'plant', jets: [], fitScale: 0, fitPos: null };
const CAGE_BOX = new THREE.Box3(new THREE.Vector3(-11, -5.6, -11), new THREE.Vector3(11, 2.2, 11));

/* ------------------------------------------------------------------ */
/* UI helpers                                                          */
/* ------------------------------------------------------------------ */

function toast(kind, title, detail = '', ttl = 7000) {
  const box = document.createElement('div');
  box.className = `toast ${kind}`;
  box.innerHTML = `<div><b>${title}</b>${detail ? escapeHtml(detail) : ''}</div><button class="x" type="button" aria-label="Close">✕</button>`;
  box.querySelector('.x').addEventListener('click', () => box.remove());
  el('toasts').appendChild(box);
  if (ttl) setTimeout(() => box.remove(), ttl);
  return box;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function showLoading(title) {
  el('loadTitle').textContent = title;
  el('loading').hidden = false;
  setProgress(0, 'Reading file');
}

function hideLoading() {
  el('loading').hidden = true;
}

function setProgress(fraction, phase) {
  const pct = Math.max(0, Math.min(100, Math.round(fraction * 100)));
  el('loadPct').textContent = `${pct}%`;
  el('loadBar').style.width = `${pct}%`;
  if (phase) el('loadPhase').textContent = phase;
}

function setName(name) {
  state.fileName = name;
  el('modelNameText').textContent = name;
}

/* ------------------------------------------------------------------ */
/* loading pipeline                                                    */
/* ------------------------------------------------------------------ */

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('./vendor/libs/draco/');
// The wasm decoder is several times faster than the JavaScript one.
dracoLoader.setDecoderConfig({ type: 'wasm' });

function makeManager(onProgress, resolver) {
  const manager = new THREE.LoadingManager();
  if (resolver) manager.setURLModifier(resolver);
  manager.onProgress = (_url, loaded, total) => onProgress && onProgress(loaded, total);
  return manager;
}

function extOf(name) {
  const m = /\.([a-z0-9]+)$/i.exec(name || '');
  return m ? m[1].toLowerCase() : '';
}

function readFileWithProgress(file, onProgress) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onprogress = (e) => {
      if (e.lengthComputable) onProgress(e.loaded, e.total);
    };
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error(`Could not read ${file.name}`));
    reader.readAsArrayBuffer(file);
  });
}

async function loadFiles(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;

  const mains = files.filter((f) => ACCEPTED.includes(extOf(f.name)));
  if (!mains.length) {
    toast(
      'error',
      'Unsupported file',
      `${files.map((f) => f.name).join(', ')}. Use .glb, .gltf, .obj, .fbx or .stl.`
    );
    return;
  }

  const main = mains[0];
  const mainExt = extOf(main.name);
  const companions = files.filter((f) => f !== main && (COMPANION.includes(extOf(f.name)) || ACCEPTED.includes(extOf(f.name))));

  showLoading(`Loading ${main.name}`);
  state.blobUrls.forEach((u) => URL.revokeObjectURL(u));
  state.blobUrls = [];

  try {
    const buffers = new Map();
    const totalBytes = files.reduce((a, f) => a + (f.size || 1), 0);
    let doneBytes = 0;

    for (const f of files) {
      const before = doneBytes;
      // eslint-disable-next-line no-await-in-loop
      const buf = await readFileWithProgress(f, (loaded) => {
        setProgress(((before + loaded) / totalBytes) * 0.6, 'Reading file');
      });
      buffers.set(f.name, buf);
      doneBytes = before + (f.size || 1);
      setProgress((doneBytes / totalBytes) * 0.6, 'Reading file');
    }

    // blob URLs for every loose file, so a .gltf can find its .bin and textures
    const urlMap = new Map();
    for (const f of files) {
      const url = URL.createObjectURL(new Blob([buffers.get(f.name)]));
      state.blobUrls.push(url);
      urlMap.set(f.name.toLowerCase(), url);
    }

    const missing = new Set();
    const resolver = (url) => {
      if (!url || url.startsWith('blob:') || url.startsWith('data:')) return url;
      const clean = decodeURIComponent(url).split('?')[0].split('#')[0];
      const base = clean.split('/').pop().toLowerCase();
      if (urlMap.has(base)) return urlMap.get(base);
      if (urlMap.has(clean.toLowerCase())) return urlMap.get(clean.toLowerCase());
      missing.add(clean.split('/').pop());
      return FALLBACK_PIXEL;
    };

    const { object, animations } = await parseModel(main, mainExt, buffers, urlMap, resolver, companions);

    if (missing.size) {
      const names = [...missing].slice(0, 5).join(', ');
      toast('error', 'Texture or buffer missing', `${names}${missing.size > 5 ? ` and ${missing.size - 5} more` : ''}. The model loaded with a placeholder. Drop the loose files with the model.`, 12000);
    }

    adopt(object, animations, main.name);
  } catch (err) {
    hideLoading();
    reportLoadError(err, main.name);
    return;
  }

  hideLoading();
}

async function parseModel(main, mainExt, buffers, urlMap, resolver, companions) {
  const buffer = buffers.get(main.name);

  const mapToTextureProgress = (from, to) => (loaded, total) =>
    setProgress(total > 0 ? from + (loaded / total) * (to - from) : Math.min(to, from + 0.05), 'Parsing textures');

  if (mainExt === 'glb' || mainExt === 'gltf') {
    setProgress(0.62, 'Parsing geometry');
    const manager = makeManager(mapToTextureProgress(0.62, 0.95), resolver);
    const loader = new GLTFLoader(manager);
    loader.setDRACOLoader(dracoLoader);

    const payload = mainExt === 'glb' ? buffer : new TextDecoder().decode(buffer);
    const gltf = await new Promise((resolve, reject) => {
      loader.parse(payload, '', resolve, reject);
    });
    if (!gltf || !gltf.scene) throw new Error('The file parsed, but it holds no scene.');

    const animations = (gltf.animations || []).map((clip) => {
      // FBX and some exporters name every clip "mixamo.com"; keep the file name useful.
      if (!clip.name || clip.name === 'mixamo.com') clip.name = `${main.name.replace(/\.[^.]+$/, '')} clip`;
      return clip;
    });
    return { object: gltf.scene, animations };
  }

  if (mainExt === 'fbx') {
    setProgress(0.7, 'Parsing FBX');
    const manager = makeManager(mapToTextureProgress(0.7, 0.95), resolver);
    const loader = new FBXLoader(manager);
    const fbx = loader.parse(buffer, '');
    return { object: fbx, animations: fbx.animations || [] };
  }

  if (mainExt === 'obj') {
    setProgress(0.7, 'Parsing OBJ');
    const manager = makeManager(mapToTextureProgress(0.7, 0.95), resolver);
    const loader = new OBJLoader(manager);
    const mtlFile = companions.find((f) => extOf(f.name) === 'mtl');
    if (mtlFile) {
      const mtlManager = makeManager(null, resolver);
      const mtlLoader = new MTLLoader(mtlManager);
      const text = new TextDecoder().decode(buffers.get(mtlFile.name));
      try {
        const materials = mtlLoader.parse(text, '');
        materials.preload();
        loader.setMaterials(materials);
      } catch (err) {
        toast('warn', 'Material file ignored', `${mtlFile.name} could not be read. The model loads with a plain clay surface.`);
      }
    } else {
      toast('warn', 'OBJ has no material', 'Only geometry is in an .obj. Drop the .mtl beside it, or use a GLB for PBR textures.', 9000);
    }
    const obj = loader.parse(new TextDecoder().decode(buffer));
    return { object: obj, animations: [] };
  }

  if (mainExt === 'stl') {
    setProgress(0.7, 'Parsing STL');
    const loader = new STLLoader();
    const geometry = loader.parse(buffer);
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({ color: 0xcfcabc, metalness: 0.08, roughness: 0.62 })
    );
    const group = new THREE.Group();
    group.add(mesh);
    return { object: group, animations: [] };
  }

  throw new Error(`.${mainExt} is not supported.`);
}

function reportLoadError(err, fileName) {
  const message = (err && (err.message || err.reason)) || String(err);
  let hint = '';

  if (/draco/i.test(message)) {
    hint = 'The mesh is Draco compressed and the decoder did not start. Reload the page, then try again.';
  } else if (/texture|image|404|fetch|Failed to load/i.test(message)) {
    hint = 'A texture or buffer is missing. Drop the .gltf, its .bin and its textures together.';
  } else if (/unexpected|JSON|Unexpected token/i.test(message)) {
    hint = 'The file is damaged or it is not the format its name says.';
  } else if (/out of memory|Array buffer allocation/i.test(message)) {
    hint = 'The model is too large for this device. Try a smaller export.';
  }

  toast('error', `Could not load ${fileName || 'the model'}`, `${message}${hint ? ` — ${hint}` : ''}`, 0);
}

/** Models that are built in code, not loaded from a file. */
const BUILTIN = {
  psa: () => ({ ...createPSAPlant(), label: 'PSA oxygen plant (code)' }),
};

function loadBuiltin(kind) {
  const make = BUILTIN[kind];
  if (!make) {
    toast('error', 'No such built-in model', kind);
    return;
  }
  try {
    const { object, animations, label } = make();
    adopt(object, animations, label);
  } catch (err) {
    reportLoadError(err, kind);
  }
}

/* ------------------------------------------------------------------ */
/* normalise, frame, adopt                                             */
/* ------------------------------------------------------------------ */

function adopt(object, animations, name) {
  // A new model ends the night run: the cage belongs to the unit that was running.
  ShaSim.hide();
  setNightButton(false);
  controls.maxDistance = 60;
  unitState.fitScale = 0;
  unitState.realSize = null;
  state.realSize = null;
  disposeModel();

  const wrap = object;
  wrap.updateMatrixWorld(true);

  let box = new THREE.Box3().setFromObject(wrap);
  if (!isFinite(box.min.x) || box.isEmpty()) {
    toast('error', 'Nothing to show', 'The file has no geometry the renderer can draw.');
    throw new Error('Empty scene');
  }

  const size = box.getSize(new THREE.Vector3());
  const longest = Math.max(size.x, size.y, size.z) || 1;
  const scale = UNIT_SIZE / longest;

  wrap.scale.multiplyScalar(scale);
  wrap.updateMatrixWorld(true);
  box = new THREE.Box3().setFromObject(wrap);

  const center = box.getCenter(new THREE.Vector3());
  wrap.position.x -= center.x;
  wrap.position.z -= center.z;
  wrap.updateMatrixWorld(true);
  box = new THREE.Box3().setFromObject(wrap);
  wrap.position.y -= box.min.y;
  wrap.updateMatrixWorld(true);

  modelRoot.add(wrap);
  state.model = wrap;

  box = new THREE.Box3().setFromObject(modelRoot);
  state.modelSize.copy(box.getSize(new THREE.Vector3()));
  setZoomLimits(box);
  updateContactShadow(box);

  prepareMeshes(wrap);
  state.stats = countGeometry(wrap);
  applyWireframe();
  if (state.clay) applyClay(true);

  setName(`${name} · ${state.modelSize.x.toFixed(2)} × ${state.modelSize.y.toFixed(2)} × ${state.modelSize.z.toFixed(2)}`);
  state.clips = animations || [];
  setupAnimations(wrap, state.clips);
  frameCamera(CAMERA_DIRS.reset, 700);
  updateStatsText();
  el('dropzone').hidden = true;
  renderer.shadowMap.needsUpdate = true;
  samples = 0;
  frameMs = 0;
  invalidate();
  setProgress(1, 'Ready');
}

function updateContactShadow(box) {
  const size = box.getSize(new THREE.Vector3());
  const footprint = Math.max(size.x, size.z, 0.4);
  contactShadow.scale.setScalar(footprint * 2.6);
  contactShadow.position.y = 0.002;
}

function prepareMeshes(root) {
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  root.traverse((child) => {
    if (!child.isMesh) return;
    child.castShadow = true;
    child.receiveShadow = true;
    if (!child.geometry.attributes.normal && child.geometry.attributes.position) {
      child.geometry.computeVertexNormals();
    }
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    for (const m of mats) {
      if (!m) continue;
      m.envMapIntensity = state.envIntensity;
      for (const key of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap']) {
        if (m[key]) m[key].anisotropy = maxAniso;
      }
      if (m.transparent) m.depthWrite = false;
    }
    child.userData.originalMaterial = child.material;
  });
}

function disposeModel() {
  if (!state.model) return;
  modelRoot.remove(state.model);
  state.model.traverse((child) => {
    if (child.geometry) child.geometry.dispose();
    if (child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      for (const m of mats) {
        if (!m || m === clayMaterial) continue;
        for (const key of Object.keys(m)) {
          const v = m[key];
          if (v && v.isTexture) v.dispose();
        }
        m.dispose();
      }
    }
  });
  state.model = null;
  if (state.mixer) {
    state.mixer.stopAllAction();
    state.mixer = null;
  }
  state.action = null;
  state.clips = [];
  state.stats = { meshes: 0, triangles: 0 };
  el('animBar').hidden = true;
}

/* ------------------------------------------------------------------ */
/* camera                                                              */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* zoom                                                                */
/* ------------------------------------------------------------------ */

/** Close enough to read a nozzle, and never inside the model. */
function setZoomLimits(box) {
  const sphere = box.getBoundingSphere(new THREE.Sphere());
  const r = Math.max(0.2, sphere.radius);
  controls.minDistance = Math.max(0.25, r * 0.5);
  controls.maxDistance = Math.max(5, r * 14);
}

function zoomBy(factor) {
  const offset = camera.position.clone().sub(controls.target);
  const len = Math.min(controls.maxDistance, Math.max(controls.minDistance, offset.length() * factor));
  camera.position.copy(controls.target).add(offset.setLength(len));
  controls.update();
  invalidate();
}

function fitView() {
  if (ShaSim.isShown()) applyNightView();
  else frameCamera(CAMERA_DIRS.reset, 650);
}

/* Wheel and trackpad pinch come from OrbitControls. The keys are here. */
window.addEventListener('keydown', (e) => {
  const tag = e.target && e.target.tagName;
  if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
  if (e.key === '+' || e.key === '=') {
    zoomBy(0.82);
    e.preventDefault();
  } else if (e.key === '-' || e.key === '_') {
    zoomBy(1 / 0.82);
    e.preventDefault();
  }
});

function frameCamera(dir, duration = 700, boxOverride = null, widthFraction = 0) {
  const box = boxOverride ? boxOverride.clone() : new THREE.Box3().setFromObject(modelRoot);
  if (box.isEmpty()) {
    box.setFromCenterAndSize(new THREE.Vector3(0, 1, 0), new THREE.Vector3(2, 2, 2));
  }
  const sphere = box.getBoundingSphere(new THREE.Sphere());
  const fov = (camera.fov * Math.PI) / 180;
  // A width share frames the object by its own size, not by the whole scene.
  const hFov = 2 * Math.atan(Math.tan(fov / 2) * Math.max(camera.aspect, 0.4));
  const distance = widthFraction
    ? sphere.radius / Math.tan(hFov / 2) / widthFraction
    : (sphere.radius / Math.sin(fov / 2)) * 1.28;

  const target = sphere.center.clone();
  const position = target.clone().add(dir.clone().normalize().multiplyScalar(distance));

  state.tween = {
    fromPos: camera.position.clone(),
    toPos: position,
    fromTarget: controls.target.clone(),
    toTarget: target,
    start: performance.now(),
    duration: Math.max(1, duration),
  };
}

function stepTween(now) {
  const t = state.tween;
  if (!t) return;
  const k = Math.min(1, (now - t.start) / t.duration);
  const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  camera.position.lerpVectors(t.fromPos, t.toPos, e);
  controls.target.lerpVectors(t.fromTarget, t.toTarget, e);
  if (k >= 1) state.tween = null;
}

/* ------------------------------------------------------------------ */
/* animations                                                          */
/* ------------------------------------------------------------------ */

function setupAnimations(root, clips) {
  const bar = el('animBar');
  const select = el('clipSelect');

  state.mixer = null;
  state.action = null;
  select.innerHTML = '';
  el('scrub').value = 0;
  el('timeOut').textContent = '0.00 / 0.00 s';

  if (!clips.length) {
    bar.hidden = true;
    return;
  }

  state.mixer = new THREE.AnimationMixer(root);
  clips.forEach((clip, i) => {
    if (!clip.name || /^mixamo\.com$/i.test(clip.name) || /^take 001$/i.test(clip.name)) {
      clip.name = `${state.fileName.replace(/\.[^.]+$/, '')} clip ${i + 1}`;
    }
    const opt = document.createElement('option');
    opt.value = String(i);
    opt.textContent = `${clip.name} · ${clip.duration.toFixed(1)}s`;
    select.appendChild(opt);
  });

  bar.hidden = false;
  select.value = '0';
  state.playing = true;
  el('playBtn').textContent = '❚❚';
  el('playBtn').setAttribute('aria-pressed', 'true');
  playClip(0);
}

function playClip(index) {
  if (!state.mixer || !state.clips[index]) return;
  if (state.action) state.action.stop();
  const action = state.mixer.clipAction(state.clips[index]);
  action.reset();
  action.setLoop(THREE.LoopRepeat, Infinity);
  action.play();
  action.paused = !state.playing;
  state.action = action;
  el('scrub').value = 0;
  updateTimeLabel();
  renderer.shadowMap.needsUpdate = true;
  invalidate();
}

function updateTimeLabel() {
  const action = state.action;
  const dur = action ? action.getClip().duration : 0;
  const time = action ? action.time : 0;
  el('timeOut').textContent = `${time.toFixed(2)} / ${dur.toFixed(2)} s`;
}

/* ------------------------------------------------------------------ */
/* shading modes                                                       */
/* ------------------------------------------------------------------ */

function eachMaterial(cb) {
  if (!state.model) return;
  state.model.traverse((child) => {
    if (!child.isMesh) return;
    const mats = Array.isArray(child.material) ? child.material : [child.material];
    mats.forEach((m) => m && cb(m));
  });
}

function applyWireframe() {
  if (!state.model) return;
  if (state.clay) {
    if (clayMaterial) clayMaterial.wireframe = state.wireframe;
    return;
  }
  eachMaterial((m) => {
    m.wireframe = state.wireframe;
  });
  invalidate();
}

function applyClay(on) {
  if (!state.model) return;
  if (!clayMaterial) {
    clayMaterial = new THREE.MeshStandardMaterial({
      color: 0xd8d4c9,
      roughness: 0.62,
      metalness: 0.02,
      envMapIntensity: 0.9,
    });
  }
  clayMaterial.wireframe = state.wireframe;
  state.model.traverse((child) => {
    if (!child.isMesh) return;
    if (on) {
      if (!child.userData.originalMaterial) child.userData.originalMaterial = child.material;
      child.material = clayMaterial;
    } else {
      child.material = child.userData.originalMaterial || child.material;
    }
  });
  invalidate();
}

/* ------------------------------------------------------------------ */
/* viewport tools                                                      */
/* ------------------------------------------------------------------ */

function setPressed(selector, attr, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.setAttribute('aria-pressed', String(node.getAttribute(attr) === value));
  });
}

function applyEnvironment(kind) {
  state.env = kind;
  const env = getEnvironment(kind);
  scene.environment = env.env;
  scene.environmentIntensity = state.envIntensity;
  if (state.bgMode === 'env') scene.background = env.backdrop;
  setPressed('[data-env]', 'data-env', kind);
  if (kind === 'night' && state.bgMode === 'env') {
    hemi.intensity = 0.18;
    keyLight.intensity = 0.9;
  } else {
    hemi.intensity = 0.45;
    keyLight.intensity = 2.1;
  }
  renderer.shadowMap.needsUpdate = true;
  invalidate();
}

function applyBackground(mode) {
  state.bgMode = mode;
  setPressed('[data-bg]', 'data-bg', mode);
  if (mode === 'env') {
    scene.background = getEnvironment(state.env).backdrop;
    document.querySelectorAll('.swatch').forEach((s) => s.setAttribute('aria-pressed', 'false'));
  } else {
    scene.background = new THREE.Color(state.bgColour);
    document.querySelectorAll('.swatch').forEach((s) => {
      s.setAttribute('aria-pressed', String(s.dataset.colour.toLowerCase() === state.bgColour.toLowerCase()));
    });
  }
  invalidate();
}

function setToggle(node, on) {
  node.setAttribute('aria-pressed', String(on));
}

function applyShadows() {
  renderer.shadowMap.enabled = state.shadows;
  keyLight.castShadow = state.shadows;
  shadowCatcher.visible = state.shadows;
  contactShadow.visible = state.shadows;
  scene.traverse((o) => {
    if (o.isMesh && o.material) o.material.needsUpdate = true;
  });
  renderer.shadowMap.needsUpdate = true;
  invalidate();
}

function applyExposure(v) {
  state.exposure = v;
  renderer.toneMappingExposure = v;
  el('exposureOut').textContent = v.toFixed(2);
  invalidate();
}

function applyEnvIntensity(v) {
  state.envIntensity = v;
  scene.environmentIntensity = v;
  el('envOut').textContent = v.toFixed(2);
  eachMaterial((m) => {
    m.envMapIntensity = v;
  });
  invalidate();
}

/* ------------------------------------------------------------------ */
/* stats                                                               */
/* ------------------------------------------------------------------ */

let frames = 0;
let fpsClock = performance.now();
let fps = 0;

/** Count once at load. A traverse on every stats tick is wasted work. */
function countGeometry(root) {
  let meshes = 0;
  let triangles = 0;
  root.traverse((child) => {
    if (!child.isMesh || !child.geometry) return;
    meshes += 1;
    const g = child.geometry;
    const count = g.index ? g.index.count : g.attributes.position ? g.attributes.position.count : 0;
    triangles += count / 3;
  });
  return { meshes, triangles };
}

function updateStatsText() {
  el('sMeshes').textContent = String(state.stats.meshes);
  el('sTris').textContent = Math.round(state.stats.triangles).toLocaleString('en-US');
  el('sScale').textContent = state.ratio.toFixed(2);
  if (state.model) {
    const s = state.realSize || state.modelSize;
    el('sSize').textContent = state.realSize
      ? `${s.x.toFixed(1)}×${s.y.toFixed(1)}×${s.z.toFixed(1)} m`
      : `${s.x.toFixed(2)}×${s.y.toFixed(2)}×${s.z.toFixed(2)}`;
  }
}

/* ------------------------------------------------------------------ */
/* pickers, wiring                                                     */
/* ------------------------------------------------------------------ */

el('openBtn').addEventListener('click', () => el('fileInput').click());
el('browseBtn').addEventListener('click', () => el('fileInput').click());
el('fileInput').addEventListener('change', (e) => {
  loadFiles(e.target.files);
  e.target.value = '';
});

el('psaBtn').addEventListener('click', () => loadBuiltin('psa'));
el('psaBtn2').addEventListener('click', () => loadBuiltin('psa'));

/* ------------------------------------------------------------------ */
/* the ShaBot family and the night run                                 */
/* ------------------------------------------------------------------ */

function loadUnit(kind) {
  let built;
  try {
    built = buildUnit(kind);
  } catch (err) {
    reportLoadError(err, kind);
    return;
  }
  // Real size in metres, read from the geometry before the viewer scales it.
  const real = new THREE.Box3().setFromObject(built.object).getSize(new THREE.Vector3());
  unitState.kind = kind;
  unitState.jets = built.jets || [];
  adopt(built.object, [], built.label);
  // Keep the framed transform, so the night run can put the unit back on its
  // real metre scale: the cage and the jets are in metres, not in viewer units.
  unitState.fitScale = built.object.scale.x;
  unitState.fitPos = built.object.position.clone();
  unitState.realSize = real;
  state.realSize = real;
  setName(`${built.label} · ${real.x.toFixed(1)} × ${real.y.toFixed(1)} × ${real.z.toFixed(1)} m`);
  updateStatsText();
  el('unitSelect').value = kind;
}

function setNightButton(on) {
  const button = el('runBtn');
  if (!button) return;
  button.setAttribute('aria-pressed', String(on));
  button.textContent = on ? 'Stop the night' : 'Run the night';
}

let nightWide = false;

function raftBox() {
  if (!state.model) return CAGE_BOX;
  const box = new THREE.Box3().setFromObject(state.model);
  return box.isEmpty() ? CAGE_BOX : box;
}

/** Raft view by default: the raft takes about a third of the frame width. */
function applyNightView() {
  const wideBtn = document.querySelector('.sim-wide');
  if (wideBtn) wideBtn.setAttribute('aria-pressed', String(nightWide));
  ShaSim.setDensity(nightWide ? 0.2 : 0.8);
  if (nightWide) {
    setZoomLimits(CAGE_BOX);
    frameCamera(CAMERA_DIRS.reset, 900, CAGE_BOX);
  } else {
    const raft = raftBox();
    setZoomLimits(raft);
    frameCamera(CAMERA_DIRS.reset, 900, raft, 0.32);
  }
  invalidate();
}

function runNight() {
  if (!state.model) return;
  if (unitState.fitScale) {
    state.model.scale.setScalar(1);
    state.model.position.set(0, 0, 0);
    state.model.updateMatrixWorld(true);
  }
  // The Max plant mixes nothing: its oxygen fills the cage from the floor up,
  // so open the run on the whole cage and not on the plant alone.
  nightWide = unitState.kind === 'max';
  ShaSim.show(unitState.kind, unitState.jets);
  setNightButton(true);
  applyNightView();
}

function stopNight() {
  ShaSim.hide();
  setNightButton(false);
  controls.maxDistance = 60;
  if (state.model && unitState.fitScale) {
    state.model.scale.setScalar(unitState.fitScale);
    state.model.position.copy(unitState.fitPos);
    state.model.updateMatrixWorld(true);
  }
  if (state.model) frameCamera(CAMERA_DIRS.reset, 700);
  invalidate();
}

el('unitSelect').addEventListener('change', (e) => loadUnit(e.target.value));
el('runBtn').addEventListener('click', () => {
  if (ShaSim.isShown()) stopNight();
  else runNight();
});

document.querySelector('.sim-wide').addEventListener('click', () => {
  nightWide = !nightWide;
  applyNightView();
});
document.querySelector('.sim-zin').addEventListener('click', () => zoomBy(0.8));
document.querySelector('.sim-zout').addEventListener('click', () => zoomBy(1.25));
document.querySelector('.sim-fit').addEventListener('click', fitView);

// A hidden tab draws nothing, so stop the run rather than leave it ticking.
document.addEventListener('visibilitychange', () => {
  if (document.hidden && ShaSim.isShown()) stopNight();
});

const dropzone = el('dropzone');
let dragDepth = 0;

['dragenter', 'dragover'].forEach((type) => {
  window.addEventListener(type, (e) => {
    e.preventDefault();
    if (type === 'dragenter') dragDepth += 1;
    dropzone.hidden = false;
    dropzone.classList.add('over');
  });
});

window.addEventListener('dragleave', (e) => {
  if (e.relatedTarget) return;
  dragDepth = Math.max(0, dragDepth - 1);
  if (!dragDepth) dropzone.classList.remove('over');
});

window.addEventListener('drop', (e) => {
  e.preventDefault();
  dragDepth = 0;
  dropzone.classList.remove('over');
  if (state.model) dropzone.hidden = true;
  if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
    loadFiles(e.dataTransfer.files);
  }
});

document.querySelectorAll('[data-cam]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!state.model) return;
    const dir = CAMERA_DIRS[btn.dataset.cam] || CAMERA_DIRS.reset;
    frameCamera(dir, 650);
  });
});

document.querySelectorAll('[data-env]').forEach((btn) => {
  btn.addEventListener('click', () => applyEnvironment(btn.dataset.env));
});

document.querySelectorAll('[data-bg]').forEach((btn) => {
  btn.addEventListener('click', () => applyBackground(btn.dataset.bg));
});

document.querySelectorAll('.swatch').forEach((sw) => {
  sw.addEventListener('click', () => {
    state.bgColour = sw.dataset.colour;
    applyBackground('solid');
  });
});

el('exposure').addEventListener('input', (e) => applyExposure(Number(e.target.value)));
el('envIntensity').addEventListener('input', (e) => applyEnvIntensity(Number(e.target.value)));

el('tWire').addEventListener('click', () => {
  state.wireframe = !state.wireframe;
  setToggle(el('tWire'), state.wireframe);
  applyWireframe();
});

el('tClay').addEventListener('click', () => {
  state.clay = !state.clay;
  setToggle(el('tClay'), state.clay);
  applyClay(state.clay);
  applyWireframe();
});

el('tGrid').addEventListener('click', () => {
  state.showGrid = !state.showGrid;
  grid.visible = state.showGrid;
  setToggle(el('tGrid'), state.showGrid);
  invalidate();
});

el('tShadow').addEventListener('click', () => {
  state.shadows = !state.shadows;
  setToggle(el('tShadow'), state.shadows);
  applyShadows();
});

el('tSpin').addEventListener('click', () => {
  state.spin = !state.spin;
  controls.autoRotate = state.spin;
  controls.autoRotateSpeed = 1.2;
  setToggle(el('tSpin'), state.spin);
});

el('collapseBtn').addEventListener('click', () => {
  const panel = el('panel');
  const collapsed = panel.classList.toggle('collapsed');
  el('collapseBtn').textContent = collapsed ? '+' : '-';
  el('collapseBtn').setAttribute('aria-expanded', String(!collapsed));
});

el('playBtn').addEventListener('click', () => {
  state.playing = !state.playing;
  el('playBtn').textContent = state.playing ? '❚❚' : '▶';
  el('playBtn').setAttribute('aria-pressed', String(state.playing));
  if (state.action) state.action.paused = !state.playing;
  invalidate();
});

el('clipSelect').addEventListener('change', (e) => {
  state.playing = true;
  el('playBtn').textContent = '❚❚';
  el('playBtn').setAttribute('aria-pressed', 'true');
  playClip(Number(e.target.value));
});

el('scrub').addEventListener('input', (e) => {
  if (!state.action) return;
  const t = Number(e.target.value) * state.action.getClip().duration;
  state.action.paused = true;
  state.action.time = t;
  state.mixer.update(0);
  updateTimeLabel();
  renderer.shadowMap.needsUpdate = true;
  invalidate();
});

/* ------------------------------------------------------------------ */
/* resize and loop                                                     */
/* ------------------------------------------------------------------ */

function resize() {
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  invalidate();
}

new ResizeObserver(resize).observe(stage);

const clock = new THREE.Clock();
let frameMs = 0;
let lastRender = 0;
let lastAdapt = 0;
let shadowTick = 0;
let samples = 0;

/** Drop the render scale when frames are slow, raise it when there is headroom. */
function adaptResolution(now) {
  if (now - lastAdapt < 1500) return;
  if (samples < 10) return; // ignore the first frames after a load
  if (frameMs > 26 && state.ratio > 0.75) {
    state.ratio = Math.max(0.75, state.ratio - 0.25);
    renderer.setPixelRatio(state.ratio);
    resize();
    lastAdapt = now;
    invalidate();
  } else if (frameMs < 13 && state.ratio < baseDpr) {
    state.ratio = Math.min(baseDpr, state.ratio + 0.25);
    renderer.setPixelRatio(state.ratio);
    resize();
    lastAdapt = now;
    invalidate();
  }
}

function tick() {
  requestAnimationFrame(tick);
  const dt = Math.min(clock.getDelta(), 0.1);
  const now = performance.now();
  let work = state.dirty;

  if (state.mixer && state.playing) {
    state.mixer.update(dt);
    if (state.action) {
      const dur = state.action.getClip().duration || 1;
      el('scrub').value = String((state.action.time % dur) / dur);
      updateTimeLabel();
    }
    // Animated shadows every other frame: half the shadow passes, no visible loss.
    shadowTick = (shadowTick + 1) % 2;
    if (shadowTick === 0) renderer.shadowMap.needsUpdate = true;
    work = true;
  }

  if (ShaSim.isShown() && ShaSim.tick(dt)) work = true;

  if (state.tween) {
    stepTween(now);
    work = true;
  }
  if (controls.update()) work = true;

  if (work) {
    state.dirty = false;
    renderer.render(scene, camera);
    frames += 1;
    if (lastRender && now - lastRender < 400) {
      frameMs = frameMs ? frameMs * 0.8 + (now - lastRender) * 0.2 : now - lastRender;
      samples += 1;
    }
    lastRender = now;
    adaptResolution(now);
  }

  if (now - fpsClock > 500) {
    const elapsed = now - fpsClock;
    el('sFps').textContent = frames ? String(Math.round((frames * 1000) / elapsed)) : 'idle';
    el('sCalls').textContent = String(renderer.info.render.calls);
    frames = 0;
    fpsClock = now;
    updateStatsText();
  }
}

/* boot */
if (window.innerWidth < 780) {
  el('panel').classList.add('collapsed');
  el('collapseBtn').textContent = '+';
  el('collapseBtn').setAttribute('aria-expanded', 'false');
}

resize();
applyEnvironment('studio');
applyBackground('env');
applyExposure(1);
applyEnvIntensity(1);
applyShadows();
requestAnimationFrame(tick);

// The page opens on the PSA plant. Drop a file, pick another unit or press Open
// for another model. A link can ask for a unit: viewer/?unit=max.
const viewerParams = new URLSearchParams(location.search);
const wantedUnit = viewerParams.get('unit');
// viewer/?unit=max&embed=1 hides the side panels, for a page that frames it.
if (viewerParams.get('embed') === '1') document.body.classList.add('embed');
loadUnit(UNIT_ORDER.includes(wantedUnit) ? wantedUnit : 'plant');

window.addEventListener('error', (e) => {
  if (e && e.message) toast('error', 'Viewer error', e.message, 9000);
});

// A small API, so the page can be driven from the console or a test.
window.Viewer = {
  state,
  scene,
  camera,
  renderer,
  controls,
  loadBuiltin,
  loadUnit,
  runNight,
  stopNight,
  zoomBy,
  fitView,
  ShaSim,
  UNIT_ORDER,
  UNIT_NAMES,
  loadFiles,
  frameCamera,
  applyEnvironment,
  applyBackground,
};
