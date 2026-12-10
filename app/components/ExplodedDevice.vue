<script setup lang="ts">
import {
  BoxGeometry,
  Color,
  CylinderGeometry,
  EdgesGeometry,
  GridHelper,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
  type BufferGeometry,
} from "three";

type PartKey = "lid" | "screen" | "base" | "pcb" | "mod" | "parts";
type StepKey = "parts" | "case" | "mod" | "pcb";

const props = defineProps<{
  progress: number;
  active: StepKey | null;
  labels: Record<PartKey, string>;
  label: string;
  fallback: string;
}>();

const host = ref<HTMLElement | null>(null);
const canvas = ref<HTMLCanvasElement | null>(null);
const labelEls = ref<Record<string, HTMLElement>>({});
const failed = ref(false);

/** Welche Bauteilgruppen in welchem Schritt leuchten. */
const highlight: Record<StepKey, PartKey[]> = {
  parts: ["parts"],
  case: ["lid", "screen", "base"],
  mod: ["mod"],
  pcb: ["pcb"],
};

const labelKeys: PartKey[] = ["lid", "screen", "mod", "pcb", "parts", "base"];
const labelOffset: Record<PartKey, Vector3> = {
  lid: new Vector3(-2.2, 0.5, 2.2),
  screen: new Vector3(3.4, 0.3, -0.6),
  mod: new Vector3(-3.6, 0, 0.4),
  pcb: new Vector3(-2.6, 0, 1.6),
  parts: new Vector3(2.4, 1.3, 1.1),
  base: new Vector3(0, -0.7, 2.2),
};

let renderer: WebGLRenderer | null = null;
let frameId = 0;
let observer: ResizeObserver | null = null;
let onPointer: ((event: PointerEvent) => void) | null = null;
let visibility: IntersectionObserver | null = null;

onMounted(() => {
  if (!host.value || !canvas.value) return;
  try {
    renderer = new WebGLRenderer({ canvas: canvas.value, antialias: true, alpha: true });
  } catch {
    failed.value = true;
    return;
  }

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ACC = new Color("#4ADE80");
  const DIM = new Color("#2F5A42");
  const FACE = new Color("#0E141B");

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, 0.1, 100);
  const grid = new GridHelper(24, 24, 0x1b2a22, 0x141d18);
  grid.position.y = -2.6;
  scene.add(grid);

  /** parent: Teil, auf dem dieses Teil aufliegt und mitfährt, bevor es sich selbst abhebt. */
  type Part = { group: Group; key: PartKey; y0: number; y1: number; delay: number; material: LineBasicMaterial; parent?: Part; spin?: number };
  const parts: Part[] = [];
  const first: Partial<Record<PartKey, Part>> = {};

  /** Ein Teil aus einer oder mehreren Formen, die sich gemeinsam bewegen. */
  type Shape = [BufferGeometry, number, number, number];
  const make = (geo: BufferGeometry | Shape[], key: PartKey, x: number, y0: number, y1: number, z: number, delay: number, face = FACE) => {
    const group = new Group();
    const material = new LineBasicMaterial({ color: DIM.clone() });
    const faceMaterial = new MeshBasicMaterial({ color: face, transparent: true, opacity: 0.92 });
    const shapes: Shape[] = Array.isArray(geo) ? geo : [[geo, 0, 0, 0]];
    for (const [shape, dx, dy, dz] of shapes) {
      const mesh = new Mesh(shape, faceMaterial);
      const edges = new LineSegments(new EdgesGeometry(shape, 20), material);
      mesh.position.set(dx, dy, dz);
      edges.position.set(dx, dy, dz);
      group.add(mesh, edges);
    }
    group.position.set(x, y0, z);
    scene.add(group);
    const part: Part = { group, key, y0, y1, delay, material };
    parts.push(part);
    first[key] ??= part;
    return part;
  };
  const box = (w: number, h: number, d: number) => new BoxGeometry(w, h, d);
  const cyl = (r: number, h: number) => new CylinderGeometry(r, r, h, 16);

  // Gehäuse
  const corners = [[-2.9, -1.9], [2.9, -1.9], [-2.9, 1.9], [2.9, 1.9]] as const;

  // Gehäuseboden als offene Wanne: Boden plus vier Wände
  const wall = 0.15;
  make(
    [
      [box(6.4, 0.12, 4.4), 0, -0.39, 0],
      [box(6.4, 0.9, wall), 0, 0, -2.2 + wall / 2],
      [box(6.4, 0.9, wall), 0, 0, 2.2 - wall / 2],
      [box(wall, 0.9, 4.4 - 2 * wall), -3.2 + wall / 2, 0, 0],
      [box(wall, 0.9, 4.4 - 2 * wall), 3.2 - wall / 2, 0, 0],
      // Schraubdome in den Ecken
      ...corners.map(([cx, cz]): Shape => [cyl(0.2, 0.78), cx, 0.06, cz]),
    ],
    "base", 0, 0, -1.7, 0, 0.05,
  );
  make(box(6.4, 0.28, 4.4), "lid", 0, 0.62, 4.3, 0, 0);
  // Schrauben: Kreuzschlitzkopf, Schaft mit angedeutetem Gewinde; drehen sich beim Herausfahren
  const screw = (): Shape[] => [
    [cyl(0.18, 0.1), 0, 0.05, 0],
    [box(0.26, 0.03, 0.05), 0, 0.11, 0],
    [box(0.05, 0.03, 0.26), 0, 0.11, 0],
    [cyl(0.07, 0.72), 0, -0.36, 0],
    ...[0.2, 0.32, 0.44, 0.56].map((d): Shape => [cyl(0.085, 0.02), 0, -d, 0]),
  ];
  for (const [x, z] of corners) {
    const part = make(screw(), "lid", x, 0.76, 5.3, z, 0);
    part.spin = Math.PI * 6;
  }
  // Display im Deckel: Rahmen, Glasfläche und angedeutete Anzeigezeilen
  make(
    [
      [box(3.1, 0.04, 2.0), 0, 0.16, 0],
      [box(2.8, 0.03, 1.7), 0, 0.19, 0],
    ],
    "screen", 0.9, 0.62, 4.3, -0.2, 0, new Color("#0C2A1C"),
  );
  make(
    [
      [box(1.6, 0.01, 0.16), -0.45, 0.21, -0.5],
      [box(2.2, 0.01, 0.16), -0.15, 0.21, -0.1],
      [box(1.1, 0.01, 0.16), -0.7, 0.21, 0.3],
    ],
    "screen", 0.9, 0.62, 4.3, -0.2, 0, new Color("#14482F"),
  );
  // Platine
  const pcb = make(box(5.3, 0.1, 3.3), "pcb", 0, -0.15, 0.9, 0, 0.25, new Color("#0F2A1C"));
  // CPU
  make(box(1.7, 0.22, 1.2), "mod", -1.2, 0.01, 2.6, -0.4, 0.35, new Color("#121A24"));
  make(box(0.7, 0.1, 0.7), "mod", -1.2, 0.17, 2.9, -0.4, 0.35);
  // Bauteile
  const components: [BufferGeometry, number, number][] = [
    [box(0.9, 0.5, 0.7), 1.4, 1.2],
    [box(0.5, 0.25, 0.5), 0.6, 0.9],
    [box(0.5, 0.25, 0.5), 2.2, -0.8],
    [cyl(0.22, 0.5), 2.2, 0.7],
    [cyl(0.22, 0.5), 1.6, 0.1],
    [box(1.2, 0.35, 0.5), -1.6, 1.3],
    [box(0.3, 0.2, 0.8), 0.5, -1.2],
    [box(0.25, 0.12, 0.25), -0.2, 0.6],
    [box(0.25, 0.12, 0.25), 0.1, 1.4],
  ];
  components.forEach(([geo, x, z], index) => {
    geo.computeBoundingBox();
    const half = geo.boundingBox!.max.y;
    make(geo, "parts", x, -0.1 + half, 2 + half + (index % 3) * 0.35, z, 0.42 + index * 0.02);
  });

  // CPU und Bauteile liegen auf der Platine
  for (const part of parts) {
    if (part.key === "mod" || part.key === "parts") part.parent = pcb;
  }

  let width = 1;
  let height = 1;
  const resize = () => {
    if (!host.value || !renderer) return;
    width = host.value.clientWidth;
    height = host.value.clientHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  observer = new ResizeObserver(resize);
  observer.observe(host.value);
  resize();

  let pointerX = 0;
  let pointerY = 0;
  onPointer = (event) => {
    pointerX = event.clientX / window.innerWidth - 0.5;
    pointerY = event.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener("pointermove", onPointer);

  const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
  const point = new Vector3();
  let explode = 0;

  const frame = (time: number) => {
    if (!renderer) return;
    const target = Math.min(1, props.progress * 1.25);
    explode += (target - explode) * (still ? 1 : 0.08);
    const lit = props.active ? highlight[props.active] : [];

    for (const part of parts) {
      const k = ease(Math.min(1, Math.max(0, (explode - part.delay * 0.6) / 0.55)));
      if (part.parent) {
        // Fährt auf dem Elternteil mit und hebt sich zusätzlich nur nach oben ab,
        // kann also nie in das Elternteil eintauchen.
        const parent = part.parent;
        const restOffset = part.y0 - parent.y0;
        const extraLift = part.y1 - part.y0 - (parent.y1 - parent.y0);
        part.group.position.y = parent.group.position.y + restOffset + Math.max(0, extraLift) * k;
      } else {
        part.group.position.y = part.y0 + (part.y1 - part.y0) * k;
      }
      if (part.spin) part.group.rotation.y = part.spin * k;
      part.material.color.lerp(lit.includes(part.key) ? ACC : DIM, still ? 1 : 0.12);
    }

    const angle = (still ? 0 : time * 0.00012) + 0.7 + pointerX * 0.6;
    const radius = 15 + (1 - Math.min(width / height, 1)) * 18;
    const elevation = 0.42 + pointerY * 0.15;
    camera.position.set(
      Math.sin(angle) * radius * Math.cos(elevation),
      radius * Math.sin(elevation) + 1.4,
      Math.cos(angle) * radius * Math.cos(elevation),
    );
    camera.lookAt(0, 1.4, 0);
    renderer.render(scene, camera);

    for (const key of labelKeys) {
      const el = labelEls.value[key];
      const part = first[key];
      if (!el || !part) continue;
      point.copy(part.group.position).add(labelOffset[key]).project(camera);
      el.style.left = `${((point.x + 1) / 2) * width}px`;
      el.style.top = `${((1 - point.y) / 2) * height}px`;
      el.style.opacity = explode > 0.12 || key === "lid" || key === "base" ? "1" : "0";
    }
    if (running) frameId = requestAnimationFrame(frame);
  };

  // Nur rendern, solange die 3D-Ansicht im Bild ist (spart Akku und Rechenleistung)
  let running = false;
  visibility = new IntersectionObserver(([entry]) => {
    const visible = entry?.isIntersecting ?? false;
    if (visible && !running) {
      running = true;
      frameId = requestAnimationFrame(frame);
    } else if (!visible && running) {
      running = false;
      cancelAnimationFrame(frameId);
    }
  });
  visibility.observe(host.value);
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frameId);
  observer?.disconnect();
  visibility?.disconnect();
  if (onPointer) window.removeEventListener("pointermove", onPointer);
  renderer?.dispose();
  renderer = null;
});

const isLit = (key: PartKey) => (props.active ? highlight[props.active].includes(key) : false);
</script>

<template>
  <div ref="host" class="absolute inset-0">
    <canvas ref="canvas" class="block h-full w-full" role="img" :aria-label="label" />
    <span
      v-for="key in labelKeys"
      :key="key"
      :ref="(el) => { if (el) labelEls[key] = el as HTMLElement }"
      class="pointer-events-none absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border bg-bg/80 px-2 py-0.5 font-mono text-xs transition-colors"
      :class="isLit(key) ? 'border-acc text-acc' : 'border-line text-dim'"
      aria-hidden="true"
    >
      {{ labels[key] }}
    </span>
    <p v-if="failed" class="absolute inset-0 flex items-center justify-center p-6 text-center font-mono text-sm text-dim">
      {{ fallback }}
    </p>
  </div>
</template>
