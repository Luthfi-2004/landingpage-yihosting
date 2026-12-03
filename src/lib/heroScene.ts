import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  createMicroParticleTexture,
  disposeSceneResources,
  setupObsidianStudioScene,
} from "./threeStudio";

export interface BladeHandle {
  group: THREE.Group;
  baseY: number;
  explodedY: number;
  ledBlueMat: THREE.MeshStandardMaterial;
  ledCyanMat: THREE.MeshStandardMaterial;
  ledGreenMat: THREE.MeshStandardMaterial;
}

export interface GlassPanelHandle {
  group: THREE.Group;
  basePos: THREE.Vector3;
  radialOffset: THREE.Vector3;
  baseRot: THREE.Euler;
}

export interface HeroServerRig {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  rigGroup: THREE.Group;
  coreGroup: THREE.Group;
  blades: BladeHandle[];
  glassPanels: GlassPanelHandle[];
  ringOne: THREE.Mesh;
  ringTwo: THREE.Mesh;
  particles: THREE.Points;
  dispose: () => void;
}

interface GlassPanelSpec {
  width: number;
  height: number;
  position: [number, number, number];
  radialPush: [number, number, number];
  rotation: [number, number, number];
  accentHex: number;
  layout: "panel" | "shield" | "metrics";
}

function buildGlassPanel(
  spec: GlassPanelSpec,
  glassMat: THREE.MeshPhysicalMaterial,
  blueAccentMat: THREE.MeshStandardMaterial,
  cyanAccentMat: THREE.MeshStandardMaterial,
  greenAccentMat: THREE.MeshStandardMaterial
): GlassPanelHandle {
  const panelGroup = new THREE.Group();
  panelGroup.position.set(...spec.position);
  panelGroup.rotation.set(...spec.rotation);

  const slabGeo = new RoundedBoxGeometry(spec.width, spec.height, 0.048, 4, 0.022);
  const slabMesh = new THREE.Mesh(slabGeo, glassMat);
  panelGroup.add(slabMesh);

  // Subtle luminous hairline border frame around frosted glass slab
  const edgeGeo = new THREE.EdgesGeometry(slabGeo);
  const edgeMat = new THREE.LineBasicMaterial({
    color: spec.accentHex,
    transparent: true,
    opacity: 0.42,
  });
  const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
  panelGroup.add(edgeLines);

  // Procedural UI bars & telemetry geometry seated on the front face of the glass slab
  const zFront = 0.03;
  if (spec.layout === "panel") {
    const headerGeo = new RoundedBoxGeometry(spec.width * 0.78, 0.09, 0.015, 2, 0.006);
    const headerMesh = new THREE.Mesh(headerGeo, blueAccentMat);
    headerMesh.position.set(0, spec.height * 0.28, zFront);
    panelGroup.add(headerMesh);

    const barWidths = [0.68, 0.52, 0.6];
    barWidths.forEach((ratio, idx) => {
      const barGeo = new RoundedBoxGeometry(spec.width * ratio, 0.065, 0.014, 2, 0.005);
      const mat = idx === 2 ? greenAccentMat : cyanAccentMat;
      const barMesh = new THREE.Mesh(barGeo, mat);
      barMesh.position.set(
        -(spec.width * (0.78 - ratio)) * 0.5,
        spec.height * 0.06 - idx * 0.16,
        zFront
      );
      panelGroup.add(barMesh);
    });
  } else if (spec.layout === "shield") {
    const outerRingGeo = new THREE.RingGeometry(0.24, 0.31, 48);
    const outerRing = new THREE.Mesh(outerRingGeo, cyanAccentMat);
    outerRing.position.set(0, 0.08, zFront);
    panelGroup.add(outerRing);

    const innerRingGeo = new THREE.RingGeometry(0.12, 0.17, 48);
    const innerRing = new THREE.Mesh(innerRingGeo, greenAccentMat);
    innerRing.position.set(0, 0.08, zFront + 0.004);
    panelGroup.add(innerRing);

    const statusBarGeo = new RoundedBoxGeometry(spec.width * 0.58, 0.055, 0.012, 2, 0.004);
    const statusBar = new THREE.Mesh(statusBarGeo, blueAccentMat);
    statusBar.position.set(0, -spec.height * 0.28, zFront);
    panelGroup.add(statusBar);
  } else {
    const colOffsets = [-0.48, -0.16, 0.16, 0.48];
    const colHeights = [0.34, 0.56, 0.42, 0.66];
    colOffsets.forEach((xOffset, idx) => {
      const h = colHeights[idx];
      const barGeo = new RoundedBoxGeometry(0.14, h, 0.014, 2, 0.005);
      const mat = idx === 3 ? greenAccentMat : idx % 2 === 0 ? blueAccentMat : cyanAccentMat;
      const barMesh = new THREE.Mesh(barGeo, mat);
      barMesh.position.set(xOffset, -0.18 + h / 2, zFront);
      panelGroup.add(barMesh);
    });
  }

  return {
    group: panelGroup,
    basePos: new THREE.Vector3(...spec.position),
    radialOffset: new THREE.Vector3(...spec.radialPush),
    baseRot: new THREE.Euler(...spec.rotation),
  };
}

export function createHeroServerRig(
  renderer: THREE.WebGLRenderer,
  aspect: number
): HeroServerRig {
  const { scene, camera, disposeStudio } = setupObsidianStudioScene(
    renderer,
    aspect,
    38,
    [-2.4, 1.25, 5.4],
    0.042
  );

  const rigGroup = new THREE.Group();
  scene.add(rigGroup);

  // Shared luxury hardware materials
  const obsidianMetalMat = new THREE.MeshStandardMaterial({
    color: 0x0b0d13,
    metalness: 0.86,
    roughness: 0.22,
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.9,
    roughness: 0.24,
  });

  const pcbDeckMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.55,
    roughness: 0.4,
  });

  const glassHudMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    transmission: 0.9,
    opacity: 1,
    transparent: true,
    roughness: 0.15,
    metalness: 0.02,
    ior: 1.45,
    thickness: 0.5,
    reflectivity: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    side: THREE.DoubleSide,
  });

  const blueGlowMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    emissive: 0x2563eb,
    emissiveIntensity: 2.2,
    roughness: 0.2,
    metalness: 0.1,
  });

  const cyanGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 2.3,
    roughness: 0.2,
    metalness: 0.1,
  });

  const greenGlowMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 2.2,
    roughness: 0.2,
    metalness: 0.1,
  });

  // Inner NVMe & optical backplane core revealed during Exploded View (30% - 70%)
  const coreGroup = new THREE.Group();
  rigGroup.add(coreGroup);

  const spineGeo = new RoundedBoxGeometry(0.62, 2.28, 0.72, 4, 0.06);
  const spineMesh = new THREE.Mesh(spineGeo, darkTrimMat);
  coreGroup.add(spineMesh);

  const coreBeamGeo = new RoundedBoxGeometry(0.1, 2.15, 0.76, 2, 0.02);
  const coreBeamMesh = new THREE.Mesh(coreBeamGeo, cyanGlowMat);
  coreGroup.add(coreBeamMesh);

  for (const side of [-1, 1]) {
    const nvmeBoardGeo = new RoundedBoxGeometry(0.06, 1.85, 0.44, 2, 0.015);
    const nvmeBoard = new THREE.Mesh(nvmeBoardGeo, blueGlowMat);
    nvmeBoard.position.set(side * 0.35, 0, 0);
    coreGroup.add(nvmeBoard);
  }

  // Stack of 5 horizontal beveled server blades
  const blades: BladeHandle[] = [];
  const baseYPositions = [-0.88, -0.44, 0, 0.44, 0.88];
  const explodedYPositions = [-1.68, -0.84, 0, 0.84, 1.68];

  const bladeBodyGeo = new RoundedBoxGeometry(2.85, 0.36, 2.05, 5, 0.06);
  const frontBezelGeo = new RoundedBoxGeometry(2.74, 0.24, 0.06, 3, 0.02);
  const ledStripGeo = new RoundedBoxGeometry(1.75, 0.024, 0.04, 2, 0.008);
  const ledCyanGeo = new RoundedBoxGeometry(0.32, 0.024, 0.04, 2, 0.008);
  const ledGreenGeo = new RoundedBoxGeometry(0.08, 0.024, 0.04, 2, 0.008);
  const driveSlotGeo = new RoundedBoxGeometry(0.46, 0.14, 0.05, 2, 0.012);
  const internalNvmeGeo = new RoundedBoxGeometry(1.9, 0.04, 1.15, 2, 0.01);
  const internalTraceGeo = new RoundedBoxGeometry(1.5, 0.046, 0.05, 2, 0.01);

  baseYPositions.forEach((baseY, idx) => {
    const bladeGroup = new THREE.Group();
    bladeGroup.position.set(0, baseY, 0);

    const body = new THREE.Mesh(bladeBodyGeo, obsidianMetalMat);
    bladeGroup.add(body);

    const bezel = new THREE.Mesh(frontBezelGeo, darkTrimMat);
    bezel.position.set(0, 0.01, 1.015);
    bladeGroup.add(bezel);

    // Subtle recessed drive bay slots on left side of front panel
    for (let slot = 0; slot < 3; slot++) {
      const slotMesh = new THREE.Mesh(driveSlotGeo, obsidianMetalMat);
      slotMesh.position.set(-0.92 + slot * 0.52, 0.02, 1.03);
      bladeGroup.add(slotMesh);
    }

    // Internal NVMe PCB deck revealed atop each blade when exploded
    const nvmeDeck = new THREE.Mesh(internalNvmeGeo, pcbDeckMat);
    nvmeDeck.position.set(0, 0.19, 0);
    bladeGroup.add(nvmeDeck);

    const nvmeGlowTrace = new THREE.Mesh(internalTraceGeo, cyanGlowMat);
    nvmeGlowTrace.position.set(0, 0.195, 0.25);
    bladeGroup.add(nvmeGlowTrace);

    // Cloned emissive materials per blade for staggered subtle pulse
    const ledBlueMat = blueGlowMat.clone();
    const ledCyanMat = cyanGlowMat.clone();
    const ledGreenMat = greenGlowMat.clone();

    const stripBlue = new THREE.Mesh(ledStripGeo, ledBlueMat);
    stripBlue.position.set(-0.42, -0.1, 1.035);
    bladeGroup.add(stripBlue);

    const stripCyan = new THREE.Mesh(ledCyanGeo, ledCyanMat);
    stripCyan.position.set(0.76, -0.1, 1.035);
    bladeGroup.add(stripCyan);

    const statusGreen = new THREE.Mesh(ledGreenGeo, ledGreenMat);
    statusGreen.position.set(1.14, 0.04, 1.035);
    bladeGroup.add(statusGreen);

    rigGroup.add(bladeGroup);
    blades.push({
      group: bladeGroup,
      baseY,
      explodedY: explodedYPositions[idx],
      ledBlueMat,
      ledCyanMat,
      ledGreenMat,
    });
  });

  // 3 Floating Frosted Glass Shield & Cloud Telemetry HUD planes
  const glassSpecs: GlassPanelSpec[] = [
    {
      width: 1.9,
      height: 1.22,
      position: [-2.12, 0.22, 1.02],
      radialPush: [-0.72, 0.24, 0.42],
      rotation: [0.06, 0.52, -0.04],
      accentHex: 0x38bdf8,
      layout: "panel",
    },
    {
      width: 1.72,
      height: 1.18,
      position: [2.08, -0.12, 0.96],
      radialPush: [0.74, -0.18, 0.44],
      rotation: [-0.04, -0.54, 0.05],
      accentHex: 0x2563eb,
      layout: "shield",
    },
    {
      width: 1.96,
      height: 1.12,
      position: [0.28, 1.24, -1.68],
      radialPush: [0.16, 0.58, -0.68],
      rotation: [-0.14, 2.86, 0.04],
      accentHex: 0x10b981,
      layout: "metrics",
    },
  ];

  const glassPanels = glassSpecs.map((spec) => {
    const panel = buildGlassPanel(
      spec,
      glassHudMat,
      blueGlowMat,
      cyanGlowMat,
      greenGlowMat
    );
    rigGroup.add(panel.group);
    return panel;
  });

  // 2 Tilted Orbital Data Rings
  const ringOneGeo = new THREE.TorusGeometry(3.2, 0.011, 14, 180);
  const ringOneMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.36,
  });
  const ringOne = new THREE.Mesh(ringOneGeo, ringOneMat);
  ringOne.rotation.set(0.46, 0.22, 0.28);
  rigGroup.add(ringOne);

  const ringTwoGeo = new THREE.TorusGeometry(3.85, 0.008, 12, 200);
  const ringTwoMat = new THREE.MeshBasicMaterial({
    color: 0x2563eb,
    transparent: true,
    opacity: 0.3,
  });
  const ringTwo = new THREE.Mesh(ringTwoGeo, ringTwoMat);
  ringTwo.rotation.set(-0.56, 0.38, -0.24);
  rigGroup.add(ringTwo);

  // Subtle Micro Data Particles in wide space around the rig
  const PARTICLE_COUNT = 120;
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const colors = new Float32Array(PARTICLE_COUNT * 3);
  const palette = [
    new THREE.Color(0x38bdf8),
    new THREE.Color(0x2563eb),
    new THREE.Color(0x10b981),
  ];

  // Deterministic pseudo-random distribution to avoid Math.random flicker
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const t = i / PARTICLE_COUNT;
    const angle = i * 2.3999632; // Golden angle
    const radius = 2.65 + ((i * 37) % 100) / 36;
    const y = (Math.sin(i * 1.7) * 2.4 + (t - 0.5) * 1.4);

    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(angle) * radius;

    const c = palette[i % palette.length];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const particleTex = createMicroParticleTexture();
  const particleMat = new THREE.PointsMaterial({
    size: 0.085,
    map: particleTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  rigGroup.add(particles);

  const dispose = () => {
    disposeSceneResources(scene, particleTex, disposeStudio);
  };

  return {
    scene,
    camera,
    rigGroup,
    coreGroup,
    blades,
    glassPanels,
    ringOne,
    ringTwo,
    particles,
    dispose,
  };
}
