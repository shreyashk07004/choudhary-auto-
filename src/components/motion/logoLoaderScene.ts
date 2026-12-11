import * as THREE from "three";

/**
 * Three.js scene for the site loader: the "CT" monogram is built from small blocks that
 * stream in from the distance and lock into place as the page loads, while a blue
 * "inspection scan" sweeps across. When loading is done, a square frame draws around the
 * letters, the block turns to face the viewer and the scene resolves.
 *
 * Kept in its own module so three.js is code-split and only fetched by the loader.
 */

const BLUE = new THREE.Color("#1c69d4");
const WHITE = new THREE.Color("#ffffff");
const BG = new THREE.Color("#1a2129");

// Blocky letters on a 5x7 grid: square corners to match the 0px-radius design language.
const C = ["#####", "#....", "#....", "#....", "#....", "#....", "#####"];
const T = ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."];

const SUB = 2; // each grid cell is split into SUB x SUB x SUB small cubes
const CELL = 1;
const CUBE = (CELL / SUB) * 0.86;
const ASSEMBLE_S = 1.0; // seconds for one block to fly into place
const FRAME = 15; // outer size of the square tile around the letters
const FRAME_T = 0.22;

type Block = {
  target: THREE.Vector3;
  start: THREE.Vector3;
  startRot: THREE.Euler;
  order: number; // 0..1, when this block launches relative to load progress
  launchedAt: number; // seconds, -1 while waiting
};

export type LogoScene = {
  setProgress(p: number): void;
  /** Plays the closing beat; resolves when the logo has settled. */
  finish(): Promise<void>;
  dispose(): void;
};

const easeOutBack = (t: number) => {
  const c1 = 1.2;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

function buildBlocks(): Block[] {
  const cells: Array<[number, number]> = [];
  const addLetter = (rows: string[], offsetX: number) =>
    rows.forEach((row, y) =>
      [...row].forEach((ch, x) => {
        if (ch === "#") cells.push([offsetX + x, 6 - y]);
      }),
    );
  addLetter(C, 0);
  addLetter(T, 6);

  // Seeded random so the flight paths are the same on every visit.
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  const blocks: Block[] = [];
  const width = 11;
  const height = 7;
  for (const [cx, cy] of cells) {
    for (let sx = 0; sx < SUB; sx++)
      for (let sy = 0; sy < SUB; sy++)
        for (let sz = 0; sz < SUB; sz++) {
          const x = (cx + (sx + 0.5) / SUB - width / 2) * CELL;
          const y = (cy + (sy + 0.5) / SUB - height / 2) * CELL;
          const z = ((sz + 0.5) / SUB - 0.5) * CELL;
          // Blocks come in from far down the "road" behind the logo, spread in a wide cone.
          const angle = rand() * Math.PI * 2;
          const radius = 14 + rand() * 18;
          blocks.push({
            target: new THREE.Vector3(x, y, z),
            start: new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.6, -60 - rand() * 50),
            startRot: new THREE.Euler(rand() * 6, rand() * 6, rand() * 6),
            // Builds left to right, like a car rolling off the line, with a little jitter.
            order: clamp01((x + width / 2) / width * 0.85 + rand() * 0.15),
            launchedAt: -1,
          });
        }
  }
  return blocks;
}

export function createLogoScene(canvas: HTMLCanvasElement): LogoScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(BG, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(BG, 45, 120); // far blocks emerge out of the background

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 200);
  camera.position.set(0, 0, 30);

  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(8, 12, 20);
  scene.add(key);
  const rim = new THREE.DirectionalLight(BLUE, 1.4);
  rim.position.set(-14, -6, -10);
  scene.add(rim);
  const scanLight = new THREE.PointLight(BLUE, 60, 14, 1.6);
  scanLight.position.set(0, 0, 4);
  scene.add(scanLight);

  const logo = new THREE.Group();
  scene.add(logo);

  // Letters: one InstancedMesh, one draw call.
  const blocks = buildBlocks();
  const cubeGeo = new THREE.BoxGeometry(CUBE, CUBE, CUBE);
  const cubeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.15 });
  const cubes = new THREE.InstancedMesh(cubeGeo, cubeMat, blocks.length);
  cubes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  logo.add(cubes);

  // Square tile frame (the monogram's box), drawn bar by bar at the end.
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, metalness: 0.1 });
  const half = FRAME / 2;
  const bars = [
    { pos: [0, half, 0], size: [FRAME + FRAME_T, FRAME_T, FRAME_T], axis: "x" as const }, // top
    { pos: [half, 0, 0], size: [FRAME_T, FRAME + FRAME_T, FRAME_T], axis: "y" as const }, // right
    { pos: [0, -half, 0], size: [FRAME + FRAME_T, FRAME_T, FRAME_T], axis: "x" as const }, // bottom
    { pos: [-half, 0, 0], size: [FRAME_T, FRAME + FRAME_T, FRAME_T], axis: "y" as const }, // left
  ].map(({ pos, size, axis }) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(size[0], size[1], size[2]), frameMat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.scale[axis] = 0.0001;
    logo.add(mesh);
    return { mesh, axis };
  });

  // Inspection scan: a thin blue plane sweeping left to right across the letters.
  const scanMat = new THREE.MeshBasicMaterial({
    color: BLUE,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const scan = new THREE.Mesh(new THREE.PlaneGeometry(0.12, FRAME + 2), scanMat);
  scan.position.z = 1.2;
  logo.add(scan);

  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const clock = new THREE.Clock();

  let progress = 0;
  let finishing = -1; // seconds when finish() was called
  let finishResolve: (() => void) | null = null;
  let raf = 0;
  let disposed = false;

  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  const frame = () => {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    const t = clock.getElapsedTime();

    // Scan loops every 1.6s while loading; one last slow pass while finishing.
    let scanX: number;
    if (finishing < 0) {
      const phase = (t % 1.6) / 1.6;
      scanX = -half - 1 + phase * (FRAME + 2);
      scanMat.opacity = 0.85 * Math.sin(phase * Math.PI);
    } else {
      const phase = clamp01((t - finishing) / 1.1);
      scanX = -half - 1 + easeOutCubic(phase) * (FRAME + 2);
      scanMat.opacity = 0.9 * (1 - phase);
    }
    scan.position.x = scanX;
    scanLight.position.x = scanX;

    // Launch blocks as progress passes their slot, then fly them in.
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      if (b.launchedAt < 0 && progress >= b.order) b.launchedAt = t;
      const k = b.launchedAt < 0 ? 0 : clamp01((t - b.launchedAt) / ASSEMBLE_S);
      const e = easeOutBack(k);
      dummy.position.lerpVectors(b.start, b.target, e);
      const r = 1 - easeOutCubic(k);
      dummy.rotation.set(b.startRot.x * r, b.startRot.y * r, b.startRot.z * r);
      dummy.scale.setScalar(k === 0 ? 0.0001 : 0.4 + 0.6 * clamp01(k * 1.5));
      dummy.updateMatrix();
      cubes.setMatrixAt(i, dummy.matrix);

      // Blocks glow blue as the scan passes over them.
      const glow = Math.max(0, 1 - Math.abs(dummy.position.x - scanX) / 1.4) * scanMat.opacity;
      cubes.setColorAt(i, color.copy(WHITE).lerp(BLUE, glow * 0.9));
    }
    cubes.instanceMatrix.needsUpdate = true;
    if (cubes.instanceColor) cubes.instanceColor.needsUpdate = true;

    // Frame draws in over the last stretch of progress (and completes on finish).
    const frameP = finishing >= 0 ? clamp01((t - finishing) / 0.8) : clamp01((progress - 0.8) / 0.2) * 0.6;
    bars.forEach(({ mesh, axis }, i) => {
      const local = easeOutCubic(clamp01(frameP * 4 - i));
      mesh.scale[axis] = Math.max(0.0001, local);
    });

    // Gentle idle sway while loading; squares up to face the viewer when finishing.
    const sway = finishing < 0 ? 1 : 1 - easeOutCubic(clamp01((t - finishing) / 0.9));
    logo.rotation.y = Math.sin(t * 0.7) * 0.32 * sway;
    logo.rotation.x = Math.sin(t * 0.5) * 0.1 * sway;

    renderer.render(scene, camera);

    if (finishing >= 0 && finishResolve && t - finishing > 1.15) {
      finishResolve();
      finishResolve = null;
    }
  };
  raf = requestAnimationFrame(frame);

  return {
    setProgress(p) {
      progress = clamp01(p);
    },
    finish() {
      progress = 1;
      // Launch any stragglers now: a flight (ASSEMBLE_S) ends before the settle time below.
      const t = clock.getElapsedTime();
      for (const b of blocks) if (b.launchedAt < 0) b.launchedAt = t;
      finishing = t;
      return new Promise((resolve) => {
        finishResolve = resolve;
      });
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      cubeGeo.dispose();
      cubeMat.dispose();
      frameMat.dispose();
      bars.forEach(({ mesh }) => mesh.geometry.dispose());
      scan.geometry.dispose();
      scanMat.dispose();
      cubes.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
