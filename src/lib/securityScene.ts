import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  createMicroParticleTexture,
  disposeSceneResources,
  setupObsidianStudioScene,
} from "./threeStudio";

export interface SecurityVaultRig {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  rigGroup: THREE.Group;
  shieldOrbitGroup: THREE.Group;
  ringGroup: THREE.Group;
  segmentedRingGroup: THREE.Group;
  particles: THREE.Points;
  ledBlueMat: THREE.MeshStandardMaterial;
  ledCyanMat: THREE.MeshStandardMaterial;
  ledGreenMat: THREE.MeshStandardMaterial;
  dispose: () => void;
}

interface CurvedShieldOptions {
  innerRadius: number;
  outerRadius: number;
  startAngle: number;
  endAngle: number;
  height: number;
  accentHex: number;
}

function createCurvedGlassShield(
  options: CurvedShieldOptions,
  glassMat: THREE.MeshPhysicalMaterial
): THREE.Group {
  const { innerRadius, outerRadius, startAngle, endAngle, height, accentHex } = options;

  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerRadius, startAngle, endAngle, false);
  shape.absarc(0, 0, innerRadius, endAngle, startAngle, true);
  shape.closePath();

  const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.016,
    bevelSegments: 3,
    curveSegments: 44,
  });

  // Align extrusion vertically along Y axis centered at 0
  extrudeGeo.rotateX(-Math.PI / 2);
  extrudeGeo.translate(0, -height / 2, 0);

  const shieldGroup = new THREE.Group();
  const glassMesh = new THREE.Mesh(extrudeGeo, glassMat);
  shieldGroup.add(glassMesh);

  const edgeGeo = new THREE.EdgesGeometry(extrudeGeo, 24);
  const edgeMat = new THREE.LineBasicMaterial({
    color: accentHex,
    transparent: true,
    opacity: 0.45,
  });
  shieldGroup.add(new THREE.LineSegments(edgeGeo, edgeMat));

  return shieldGroup;
}

export function createSecurityVaultRig(
  renderer: THREE.WebGLRenderer,
  aspect: number
): SecurityVaultRig {
  const { scene, camera, disposeStudio } = setupObsidianStudioScene(
    renderer,
    aspect,
    36,
    [3.85, 3.05, 4.15],
    0.036
  );
  camera.lookAt(0, 0.02, 0);

  const rigGroup = new THREE.Group();
  rigGroup.scale.setScalar(1.22);
  scene.add(rigGroup);

  const obsidianMat = new THREE.MeshStandardMaterial({
    color: 0x0b0d13,
    metalness: 0.86,
    roughness: 0.22,
  });

  const brushedTitaniumMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.92,
    roughness: 0.18,
  });

  const trimDarkMat = new THREE.MeshStandardMaterial({
    color: 0x161d2b,
    metalness: 0.88,
    roughness: 0.26,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    transmission: 0.9,
    opacity: 1,
    transparent: true,
    roughness: 0.14,
    metalness: 0.02,
    ior: 1.45,
    thickness: 0.5,
    reflectivity: 0.92,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    side: THREE.DoubleSide,
  });

  const ledBlueMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    emissive: 0x2563eb,
    emissiveIntensity: 2.3,
    roughness: 0.2,
    metalness: 0.1,
  });

  const ledCyanMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 2.4,
    roughness: 0.2,
    metalness: 0.1,
  });

  const ledGreenMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 2.2,
    roughness: 0.2,
    metalness: 0.1,
  });

  // Central Obsidian & Titanium Hardware Security Node
  const vaultGroup = new THREE.Group();
  vaultGroup.position.set(0, -0.05, 0);
  rigGroup.add(vaultGroup);

  const lowerDeck = new THREE.Mesh(
    new RoundedBoxGeometry(1.88, 0.28, 1.88, 5, 0.14),
    obsidianMat
  );
  lowerDeck.position.y = -0.3;
  vaultGroup.add(lowerDeck);

  const midCollar = new THREE.Mesh(
    new RoundedBoxGeometry(1.94, 0.22, 1.94, 5, 0.14),
    brushedTitaniumMat
  );
  midCollar.position.y = -0.02;
  vaultGroup.add(midCollar);

  const topLid = new THREE.Mesh(
    new RoundedBoxGeometry(1.96, 0.28, 1.96, 5, 0.16),
    obsidianMat
  );
  topLid.position.y = 0.24;
  vaultGroup.add(topLid);

  const crownAccent = new THREE.Mesh(
    new RoundedBoxGeometry(1.42, 0.04, 1.42, 4, 0.1),
    trimDarkMat
  );
  crownAccent.position.y = 0.39;
  vaultGroup.add(crownAccent);

  // Glowing perimeter status strip & corner telemetry dots on vault faces
  const statusBarGeo = new RoundedBoxGeometry(0.92, 0.025, 0.04, 2, 0.008);
  const dotGeo = new THREE.SphereGeometry(0.028, 12, 12);

  for (const angle of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {
    const faceGroup = new THREE.Group();
    faceGroup.rotation.y = angle;

    const statusBar = new THREE.Mesh(statusBarGeo, ledBlueMat);
    statusBar.position.set(-0.22, 0.24, 0.985);
    faceGroup.add(statusBar);

    const dotCyan = new THREE.Mesh(dotGeo, ledCyanMat);
    dotCyan.position.set(0.42, 0.24, 0.99);
    faceGroup.add(dotCyan);

    const dotGreen = new THREE.Mesh(dotGeo, ledGreenMat);
    dotGreen.position.set(0.56, 0.24, 0.99);
    faceGroup.add(dotGreen);

    const ventPlate = new THREE.Mesh(
      new RoundedBoxGeometry(0.86, 0.09, 0.03, 2, 0.008),
      trimDarkMat
    );
    ventPlate.position.set(0, -0.3, 0.945);
    faceGroup.add(ventPlate);

    vaultGroup.add(faceGroup);
  }

  // Curved Frosted Glass Shield Walls + Upper Glass Deflector Wing
  const shieldOrbitGroup = new THREE.Group();
  rigGroup.add(shieldOrbitGroup);

  const frontLeftShield = createCurvedGlassShield(
    {
      innerRadius: 1.62,
      outerRadius: 1.71,
      startAngle: -0.18,
      endAngle: 1.68,
      height: 1.32,
      accentHex: 0x38bdf8,
    },
    glassMat
  );
  frontLeftShield.position.y = 0.12;
  shieldOrbitGroup.add(frontLeftShield);

  const rearRightShield = createCurvedGlassShield(
    {
      innerRadius: 1.72,
      outerRadius: 1.8,
      startAngle: 2.15,
      endAngle: 4.02,
      height: 1.2,
      accentHex: 0x2563eb,
    },
    glassMat
  );
  rearRightShield.position.y = 0.04;
  shieldOrbitGroup.add(rearRightShield);

  const guardWingArc = createCurvedGlassShield(
    {
      innerRadius: 1.84,
      outerRadius: 1.92,
      startAngle: 4.46,
      endAngle: 5.76,
      height: 0.98,
      accentHex: 0x38bdf8,
    },
    glassMat
  );
  guardWingArc.position.y = -0.04;
  shieldOrbitGroup.add(guardWingArc);

  const topDeflectorGeo = new RoundedBoxGeometry(1.92, 0.052, 1.18, 4, 0.022);
  const topDeflector = new THREE.Mesh(topDeflectorGeo, glassMat);
  topDeflector.position.set(-0.28, 0.86, 0.18);
  topDeflector.rotation.set(0.24, 0.42, -0.22);
  shieldOrbitGroup.add(topDeflector);

  const deflectorEdge = new THREE.LineSegments(
    new THREE.EdgesGeometry(topDeflectorGeo),
    new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.48,
    })
  );
  deflectorEdge.position.copy(topDeflector.position);
  deflectorEdge.rotation.copy(topDeflector.rotation);
  shieldOrbitGroup.add(deflectorEdge);

  // Concentric Glowing Defense Rings at the Base
  const ringGroup = new THREE.Group();
  ringGroup.position.y = -0.58;
  rigGroup.add(ringGroup);

  const addFlatRing = (
    radius: number,
    tube: number,
    colorHex: number,
    opacity: number
  ) => {
    const geo = new THREE.TorusGeometry(radius, tube, 12, 160);
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = Math.PI / 2;
    ringGroup.add(mesh);
  };

  addFlatRing(1.96, 0.017, 0x38bdf8, 0.82);
  addFlatRing(2.42, 0.014, 0x2563eb, 0.76);
  addFlatRing(2.74, 0.009, 0x38bdf8, 0.44);

  const segmentedRingGroup = new THREE.Group();
  ringGroup.add(segmentedRingGroup);
  const segGeo = new THREE.TorusGeometry(2.19, 0.013, 10, 48, Math.PI * 0.34);
  const segMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.65,
  });

  for (let i = 0; i < 4; i++) {
    const seg = new THREE.Mesh(segGeo, segMat);
    seg.rotation.x = Math.PI / 2;
    seg.rotation.z = (i * Math.PI) / 2;
    segmentedRingGroup.add(seg);
  }

  // Orbiting Defense Telemetry Micro Particles
  const PARTICLE_COUNT = 64;
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const colors = new Float32Array(PARTICLE_COUNT * 3);
  const palette = [
    new THREE.Color(0x38bdf8),
    new THREE.Color(0x2563eb),
    new THREE.Color(0x10b981),
  ];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const angle = i * 2.3999632;
    const radius = 2.08 + ((i * 29) % 100) / 78;
    const y = -0.45 + ((i * 19) % 100) / 75;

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
    size: 0.08,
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
    shieldOrbitGroup,
    ringGroup,
    segmentedRingGroup,
    particles,
    ledBlueMat,
    ledCyanMat,
    ledGreenMat,
    dispose,
  };
}
