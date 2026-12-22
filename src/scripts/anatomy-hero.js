// 3D hero (concept, Dec 22 2026): a porcelain brain and spine with the areas of the Circle of Health travelling
// around it, each joined to the spine by a nerve strand. Loaded only by /concepts/home-3d/, after the text shows.
// Units are centimetres. Models: scripts/3d (original, made for this site).
import {
  ACESFilmicToneMapping, BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, CylinderGeometry, DirectionalLight, DynamicDrawUsage,
  Fog, Group, HemisphereLight, InstancedMesh, MathUtils, Matrix4, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, PCFShadowMap,
  PerspectiveCamera, PMREMGenerator, Quaternion, Scene, SphereGeometry, SRGBColorSpace, TorusGeometry, Vector3, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import data from '../assets/anatomy/anatomy-data.js';

const PORCELAIN = 0xfaf1e4, TEAL = 0x00778c, SIGNAL = 0x12b3c4, DISC = 0x8fbfc4, HAZE = 0xc3d0d2;
const { clamp, lerp, smoothstep } = MathUtils;
const ease = (t) => 1 - (1 - clamp(t, 0, 1)) ** 3;

function geometry(part) {
  const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const { n, lo, step } = part;
  const q = new Uint16Array(bytes(part.p).buffer), o = new Int8Array(bytes(part.o).buffer), ao = bytes(part.a);
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), v = new Vector3();
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < 3; k++) pos[i * 3 + k] = lo[k] + q[k * n + i] * step;
    let x = o[i] / 127, y = o[n + i] / 127; const z = 1 - Math.abs(x) - Math.abs(y);
    if (z < 0) [x, y] = [(1 - Math.abs(y)) * (x >= 0 ? 1 : -1), (1 - Math.abs(x)) * (y >= 0 ? 1 : -1)];
    v.set(x, y, z).normalize().toArray(nor, i * 3);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3));
  g.setAttribute('normal', new BufferAttribute(nor, 3));
  g.setAttribute('ao', new BufferAttribute(ao, 1, true));
  g.setIndex(new BufferAttribute(new Uint16Array(bytes(part.i).buffer), 1));
  return g;
}

/** Porcelain with the baked shading; `glow` lets a signal wash teal through the brain's grooves. */
function porcelain(shared) {
  const m = new MeshPhysicalMaterial({ color: PORCELAIN, roughness: 0.46, clearcoat: 0.4, clearcoatRoughness: 0.28 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, shared);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao; varying float vAo; varying vec3 vP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAo = ao; vP = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vAo; varying vec3 vP; uniform float uWave; uniform float uGlow; uniform vec3 uTeal;')
      .replace('#include <color_fragment>', `
        float shade = pow(vAo, 0.85);
        diffuseColor.rgb *= mix(vec3(0.33, 0.34, 0.36), vec3(1.0), shade);
        float reach = length(vP - vec3(0.0, -4.0, -1.0));
        float band = exp(-pow((reach - uWave) / 3.2, 2.0)) * uGlow;
        float groove = 1.0 - smoothstep(0.26, 0.66, vAo);
        diffuseColor.rgb = mix(diffuseColor.rgb, uTeal, clamp(groove * band, 0.0, 1.0) * 0.9);`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += uTeal * clamp(groove * band, 0.0, 1.0) * 0.35;');
  };
  return m;
}

/** A thin tube along a curve that the shader bends between three moving points, with a bead of signal sliding along it. */
const strandGeometry = (seg, sides) => {
  const p = [], idx = [];
  for (let i = 0; i <= seg; i++) for (let j = 0; j <= sides; j++) p.push(i / seg, (j / sides) * Math.PI * 2, 0);
  for (let i = 0; i < seg; i++) for (let j = 0; j < sides; j++) { const a = i * (sides + 1) + j, b = a + sides + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array(p.length).fill(0.577), 3));
  g.setIndex(idx); return g;
};
function strandMaterial(u) {
  const m = new MeshStandardMaterial({ color: TEAL, roughness: 0.4 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      uniform vec3 uA, uB, uC; uniform float uGrow, uPulse, uR0, uR1; varying float vHot;
      vec3 bz(float t) { float k = 1.0 - t; return k * k * uA + 2.0 * k * t * uB + t * t * uC; }`)
      .replace('#include <beginnormal_vertex>', `
        float t = position.x * uGrow;
        vec3 T = normalize(2.0 * (1.0 - t) * (uB - uA) + 2.0 * t * (uC - uB) + vec3(1e-4));
        vec3 N = normalize(cross(T, vec3(0.13, 0.97, 0.21))); vec3 B = cross(T, N);
        vec3 objectNormal = N * cos(position.y) + B * sin(position.y);`)
      .replace('#include <begin_vertex>', `
        vHot = exp(-pow((t - uPulse) / 0.045, 2.0));
        float r = mix(uR0, uR1, t) * (1.0 + 2.1 * vHot) * smoothstep(0.0, 0.03, 1.0 - position.x + 0.004);
        vec3 transformed = bz(t) + objectNormal * r;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHot; uniform vec3 uSignal;')
      .replace('#include <color_fragment>', 'diffuseColor.rgb = mix(diffuseColor.rgb, uSignal, vHot);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += uSignal * vHot * 0.45;');
  };
  return m;
}

/** `centered`: stand the model in the middle of its box (a card) instead of beside the hero text. `soloBelow`: box width under
 *  which only one label shows at a time. */
export function mount(root, { still = false, centered = false, soloBelow = 760 } = {}) {
  const canvas = root.querySelector('canvas'), chips = [...root.querySelectorAll('[data-area]')];
  const small = matchMedia('(max-width: 760px)').matches;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = !small; renderer.shadowMap.type = PCFShadowMap;
  let dpr = Math.min(devicePixelRatio || 1, 2);

  const scene = new Scene(); scene.fog = new Fog(HAZE, 1, 2);
  const pm = new PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.3; pm.dispose();
  const key = new DirectionalLight(0xfff1de, 4.1); key.position.set(-34, 30, 22); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 5; key.shadow.normalBias = 0.12; key.shadow.bias = -0.0006;
  Object.assign(key.shadow.camera, { left: -20, right: 20, top: 26, bottom: -30, near: 5, far: 110 });
  const rim = new DirectionalLight(0xbfe6ee, 1.5); rim.position.set(30, 8, -26);
  scene.add(key, key.target, rim, new HemisphereLight(0xeef6f8, 0xa3b3b7, 0.75)); key.target.position.set(0, -8, 0);
  const camera = new PerspectiveCamera(24, 1, 1, 600);

  const shared = { uWave: { value: -20 }, uGlow: { value: 0 }, uTeal: { value: new Color(0x0092a6) } };
  const clay = porcelain(shared);
  const body = new Group(); scene.add(body);
  const add = (g, y = 0, z = 0) => { const m = new Mesh(g, clay); m.position.set(0, y, z); m.castShadow = m.receiveShadow = true; body.add(m); return m; };
  const headParts = [add(geometry(data.brain)), add(geometry(data.cerebellum), 0.35, 0.15), add(geometry(data.stem))];

  // Spine: the natural S-curve, 24 vertebrae walked down it
  const curve = new CatmullRomCurve3([[-5.3, -0.35], [-10, 0.55], [-15.4, -0.5], [-22.5, -2.8], [-31.5, -4.2], [-41.5, -2.6], [-49.5, 0.1], [-56.5, 1.7], [-64.5, 0.4], [-72.5, -2.5]].map(([y, z]) => new Vector3(0, y, z)));
  curve.arcLengthDivisions = 600; const len = curve.getLength();
  const list = []; let at = 0.9;
  const put = (kind, scale, step) => { const u = at / len; list.push({ kind, scale, u, p: curve.getPointAt(u), t: curve.getTangentAt(u), step }); at += step; };
  for (let i = 0; i < 7; i++) put('cervical', lerp(0.92, 1.12, i / 6), lerp(1.42, 1.72, i / 6));
  at += 0.25;
  for (let i = 0; i < 12; i++) put('thoracic', lerp(0.86, 1.16, i / 11), lerp(1.96, 2.62, i / 11));
  at += 0.45;
  for (let i = 0; i < 5; i++) put('lumbar', lerp(0.94, 1.08, i / 4), 3.05);
  const bones = {};
  for (const kind of ['cervical', 'thoracic', 'lumbar']) {
    const items = list.filter((b) => b.kind === kind), m = new InstancedMesh(geometry(data[kind]), clay, items.length);
    m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.instanceMatrix.setUsage(DynamicDrawUsage); body.add(m); bones[kind] = { m, items };
  }
  const size = { cervical: [1.05, 0.78], thoracic: [1.42, 1.28], lumbar: [2.25, 1.62] };
  const discs = new InstancedMesh(new CylinderGeometry(1, 1, 1, 40, 1), new MeshPhysicalMaterial({ roughness: 0.25, clearcoat: 0.6 }), list.length - 1);
  discs.castShadow = true; discs.frustumCulled = false; body.add(discs);

  // Short nerve roots leaving the spine on both sides at every level
  const roots = [];
  list.forEach((b, i) => {
    if (i > 20) return;
    for (const side of [-1, 1]) {
      const s = b.scale * (b.kind === 'cervical' ? 0.95 : 1.15), q = b.p.clone().addScaledVector(b.t, b.step / 2);
      const u = {
        uA: { value: q.clone().add(new Vector3(side * 0.6 * s, 0.05, -1.5 * s)) }, uB: { value: q.clone().add(new Vector3(side * (4.6 + (i % 2) * 0.5) * s, 0.5, -2.7 * s)) },
        uC: { value: q.clone().add(new Vector3(side * (5.4 + Math.sin(i * 2.1) * 0.5) * s, -5.2 - (i % 3) * 0.7, 1.6 + Math.sin(i * 1.7) * 0.7)) },
        uGrow: { value: 1 }, uPulse: { value: -1 }, uR0: { value: 0.115 }, uR1: { value: 0.02 }, uSignal: { value: new Color(SIGNAL) },
      };
      const m = new Mesh(strandGeometry(34, 7), strandMaterial(u)); m.frustumCulled = false; body.add(m); roots.push({ u, i, m });
    }
  });

  // The Circle of Health: a tilted ring with a bead for each area, joined to the spine at different levels
  const R = 14.2, centre = new Vector3(0, -15.6, -1.2), tilt = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0.16).normalize(), 0.36);
  const hoop = new TorusGeometry(R, 0.055, 10, 220);
  { const i = hoop.index.array, o = new Uint16Array(i.length); let k = 0; for (let a = 0; a < 220; a++) for (let b = 0; b < 10; b++) for (let c = 0; c < 6; c++) o[k++] = i[(b * 220 + a) * 6 + c]; hoop.setIndex(new BufferAttribute(o, 1)); }   // ordered so it can draw itself around
  const ring = new Mesh(hoop, new MeshStandardMaterial({ color: TEAL, roughness: 0.4 }));
  ring.position.copy(centre); ring.quaternion.copy(tilt).multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), Math.PI / 2)); scene.add(ring);
  const bead = new SphereGeometry(0.78, 40, 28), collar = new TorusGeometry(0.8, 0.075, 12, 48);
  const joins = [3, 5, 7, 9, 8, 4];
  const areas = chips.map((chip, k) => {
    const g = new Group(), ball = new Mesh(bead, new MeshPhysicalMaterial({ color: PORCELAIN, roughness: 0.4, clearcoat: 0.5, clearcoatRoughness: 0.2 })), band = new Mesh(collar, new MeshStandardMaterial({ color: TEAL, roughness: 0.35 }));
    ball.castShadow = true; band.rotation.x = Math.PI / 2; g.add(ball, band); scene.add(g);
    const u = { uA: { value: new Vector3() }, uB: { value: new Vector3() }, uC: { value: new Vector3() }, uGrow: { value: 1 }, uPulse: { value: -1 }, uR0: { value: 0.06 }, uR1: { value: 0.12 }, uSignal: { value: new Color(SIGNAL) } };
    const line = new Mesh(strandGeometry(56, 8), strandMaterial(u)); line.frustumCulled = false; scene.add(line);
    return { chip, g, u, k, line, bone: list[joins[k % joins.length]], join: joins[k % joins.length], p: new Vector3(), sent: -1e3, hot: 0 };
  });

  // Layout: how many pixels a centimetre gets, and where the model stands
  let W = 1, H = 1, visibleHalf = 1;
  const look = new Vector3(0, -10.5, -1);
  function resize() {
    const r = root.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    const phone = centered || W <= 760, wide = Math.min(W, 1440);
    const ppc = phone ? Math.min(W / 36, H / 36.5) : Math.min(H / 34.5, wide / 74);
    const cx = phone ? W * 0.5 : W / 2 + wide * 0.215, cy = phone ? H * 0.485 : H * 0.5;
    look.y = phone ? -9.2 : -10.2;
    const D = H / (2 * ppc * Math.tan(MathUtils.degToRad(camera.fov / 2)));
    camera.aspect = W / H; camera.position.set(0, look.y + D * 0.10, D * 0.995); camera.lookAt(0, look.y, -1);
    camera.setViewOffset(W, H, W / 2 - cx, H / 2 - cy, W, H); camera.near = D - 60; camera.far = D + 90; camera.updateProjectionMatrix();
    scene.fog.near = D - 4; scene.fog.far = D + 46;
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); visibleHalf = W / 2;
  }

  const M = new Matrix4(), Q = new Quaternion(), UP = new Vector3(0, 1, 0), S = new Vector3(), V = new Vector3(), C = new Color(), base = new Color(DISC), hotC = new Color(SIGNAL);
  let clock = 0, orbit = 0, yaw = -1.12, drag = 0, spin = 0, held = null, focus = null, waveAt = -1e3, lastSend = -1e3, turn = 0;
  const INTRO = 2.6;

  function pose(t) {
    // Opening: the vertebrae settle into place, then the nerves and the circle draw in
    const settle = ease(t / 1.7), apart = 1 - settle;
    list.forEach((b) => { b.pos = b.p.clone(); b.pos.y -= apart * (b.u * 26 + 1.2); b.q = Q.clone().setFromUnitVectors(UP, V.copy(b.t).negate()); });
    for (const { m, items } of Object.values(bones)) { items.forEach((b, i) => m.setMatrixAt(i, M.compose(b.pos, b.q, S.setScalar(b.scale)))); m.instanceMatrix.needsUpdate = true; }
    for (let i = 0; i < list.length - 1; i++) {
      const a = list[i], b = list[i + 1], [w, d] = size[a.kind], h = { cervical: 0.42, thoracic: 0.44, lumbar: 0.82 }[a.kind];
      V.copy(a.pos).lerp(b.pos, 0.5); Q.copy(a.q).slerp(b.q, 0.5); discs.setMatrixAt(i, M.compose(V, Q, S.set(w * a.scale * 0.95, h, d * a.scale * 0.95)));
    }
    discs.instanceMatrix.needsUpdate = true;
    const grow = ease((t - 0.9) / 1.3); roots.forEach((r) => { r.u.uGrow.value = clamp(grow * 1.6 - r.i * 0.03, 0.001, 1); r.m.visible = r.u.uGrow.value > 0.01; });
    ring.geometry.setDrawRange(0, Math.floor(ease((t - 0.8) / 1.5) * 220) * 60);
    headParts.forEach((m, i) => { m.position.y = [0, 0.35, 0][i] + apart * 1.6; });
    return settle;
  }

  function frame(dt) {
    clock += dt; if (clock < INTRO + 0.2 || still) pose(still ? 9 : clock);
    const settled = still ? 1 : clamp((clock - 1.0) / 1.4, 0, 1);
    if (!still && !focus) orbit += dt * 0.105;
    if (held === null) { drag += spin * dt; spin *= Math.exp(-dt * 2.6); drag *= Math.exp(-dt * 0.22); }
    body.rotation.y = yaw + drag + (still ? 0 : Math.sin(clock * 0.23) * 0.2); body.updateMatrixWorld();

    // Signals: each area takes its turn, its bead of light runs to the spine, then up to the brain
    if (!still && clock > INTRO + 0.5 && clock - lastSend > 2.7 && !document.hidden) {
      let a = focus; for (let k = 0; !a && k < areas.length; k++) { const n = areas[turn++ % areas.length]; if (n.p.z > centre.z - R * 0.35) a = n; }   // an area in view
      a.sent = clock; lastSend = clock;
    }
    let top = -1e3, from = 0;
    for (const a of areas) {
      const ang = orbit + drag * 0.8 + (a.k / areas.length) * Math.PI * 2 + 0.52;
      a.p.set(Math.sin(ang) * R, 0, Math.cos(ang) * R).applyQuaternion(tilt).add(centre);
      a.g.position.copy(a.p); a.g.quaternion.copy(tilt); a.g.scale.setScalar(ease((settled - 0.35 - a.k * 0.04) / 0.4) * (1 + a.hot * 0.22) + 1e-4);
      V.copy(a.bone.p); V.z -= 0.9; body.localToWorld(V); a.u.uC.value.copy(V); a.u.uA.value.copy(a.p);
      a.u.uB.value.copy(a.p).lerp(V, 0.52); a.u.uB.value.y += 2.6 + Math.sin(clock * 0.6 + a.k) * 0.35;
      a.u.uGrow.value = clamp(ease((settled - 0.45) / 0.55), 0.001, 1); a.line.visible = a.u.uGrow.value > 0.01; a.g.visible = a.g.scale.x > 0.01;
      const run = (clock - a.sent) / 1.15; a.u.uPulse.value = run >= 0 && run < 1.15 ? run * run * (3 - 2 * Math.min(run, 1)) : -1;
      a.hot += ((focus ? (a === focus ? 1 : 0) : run >= -0.1 && run < 0.9 ? 1 : 0) - a.hot) * (1 - Math.exp(-dt * 6));
      if (run > 0.92 && run < 4 && a.sent > top) { top = a.sent; from = a.join; }
    }
    const climb = top > 0 ? clock - top - 1.05 : -1, level = from - climb * 9;
    for (let i = 0; i < list.length - 1; i++) { const h = climb > 0 ? Math.exp(-(((i - level) / 1.15) ** 2)) : 0; discs.setColorAt(i, C.copy(base).lerp(hotC, h)); }
    discs.instanceColor.needsUpdate = true;
    if (climb > 0 && level < 0) { const w = -level / 9; shared.uWave.value = w * 13; shared.uGlow.value = smoothstep(w, 0, 0.15) * (1 - smoothstep(w, 0.75, 1.5)); } else shared.uGlow.value = 0;

    renderer.render(scene, camera);
    // Labels follow their beads and dim when they pass behind. Phones have room for one: the area whose turn it is.
    const one = W <= soloBelow && (focus || areas.reduce((x, y) => (still || x.sent === y.sent ? (y.p.z > x.p.z ? y : x) : y.sent > x.sent ? y : x)));
    for (const a of areas) {
      const depth = clamp((a.p.z - centre.z) / R, -1, 1); V.copy(a.p); V.y -= 1.25; V.project(camera);
      const hw = a.w || (a.w = a.chip.offsetWidth / 2), x = clamp((V.x * 0.5 + 0.5) * W, hw + 8, W - hw - 8), y = Math.min((0.5 - V.y * 0.5) * H, H * (W <= 760 && !centered ? 0.9 : 0.97) - 28);
      a.chip.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, 0) scale(${lerp(0.88, 1, (depth + 1) / 2).toFixed(3)})`;
      a.show = lerp(a.show ?? 0, !one || a === one ? 1 : 0, dt ? 1 - Math.exp(-dt * 7) : 1);
      a.chip.style.opacity = (smoothstep(settled, 0.6, 1) * a.show * (focus && a !== focus ? 0.35 : Math.max(a.hot * 0.95, one ? 1 : lerp(0.3, 1, smoothstep(depth, -0.75, 0.15))))).toFixed(3);
      a.chip.style.zIndex = depth > 0 ? 2 : 1; a.chip.classList.toggle('is-hot', a.hot > 0.5);
    }
  }

  // Run only while the hero is on screen, the tab is open and motion is on
  let raf = 0, last = 0, onScreen = true, playing = !still, slow = 0, count = 0;
  const loop = (now) => {
    raf = 0; const dt = Math.min((now - last) / 1000, 0.05), real = now - last; last = now; frame(dt);
    if (++count > 20 && real < 400) { slow = slow * 0.94 + real * 0.06; if (count % 45 === 0 && slow > 30 && dpr > 1) { dpr = Math.max(1, dpr - 0.35); resize(); } }   // ease off on slower machines
    start();
  };
  const start = () => { if (!raf && playing && onScreen && !document.hidden) raf = requestAnimationFrame(loop); };
  const wake = () => { last = performance.now(); start(); };
  const once = () => { if (!playing || !raf) frame(0); };
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) wake(); }).observe(root);
  document.addEventListener('visibilitychange', wake);
  new ResizeObserver(() => { areas.forEach((a) => { a.w = 0; }); resize(); once(); }).observe(root);

  // Drag to turn the model; hover a label to follow that area
  let px = 0, pt = 0;
  canvas.addEventListener('pointerdown', (e) => { held = e.pointerId; px = e.clientX; pt = performance.now(); spin = 0; canvas.setPointerCapture(held); root.classList.add('is-held'); });
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerId !== held) return; const d = (e.clientX - px) * 0.0062, n = performance.now(); drag += d; spin = lerp(spin, d / Math.max(0.008, (n - pt) / 1000), 0.35); px = e.clientX; pt = n; if (!playing) frame(0);
  });
  const drop = () => { held = null; root.classList.remove('is-held'); if (!playing) spin = 0; };
  canvas.addEventListener('pointerup', drop); canvas.addEventListener('pointercancel', drop);
  areas.forEach((a) => { a.chip.addEventListener('pointerenter', () => { if (playing) { focus = a; a.sent = clock; lastSend = clock; } }); a.chip.addEventListener('pointerleave', () => { focus = null; }); });

  resize(); pose(still ? 9 : 0); frame(0); wake();
  // `at` jumps to a moment; used for still pictures and checks
  return { toggle() { playing = !playing; if (playing) wake(); return playing; }, get playing() { return playing; }, at(t) { playing = false; still = false; clock = 0; for (let k = 0; k < t * 20; k++) { const f = renderer.render; renderer.render = () => {}; frame(0.05); renderer.render = f; } frame(0); } };
}
