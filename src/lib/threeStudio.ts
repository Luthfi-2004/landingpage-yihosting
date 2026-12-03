import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export interface StudioSceneBundle {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  disposeStudio: () => void;
}

export function createMicroParticleTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.35, "rgba(186, 230, 253, 0.8)");
  grad.addColorStop(1, "rgba(37, 99, 235, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function setupObsidianStudioScene(
  renderer: THREE.WebGLRenderer,
  aspect: number,
  fov: number,
  cameraPosition: [number, number, number],
  fogDensity = 0.042
): StudioSceneBundle {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x09090b);
  scene.fog = new THREE.FogExp2(0x09090b, fogDensity);

  const camera = new THREE.PerspectiveCamera(fov, Math.max(aspect, 0.2), 0.1, 60);
  camera.position.set(...cameraPosition);

  // Studio environment reflections using PMREMGenerator + RoomEnvironment
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();
  const roomEnvironment = new RoomEnvironment();
  const envTarget = pmremGenerator.fromScene(roomEnvironment, 0.04);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.72;

  const ambientLight = new THREE.AmbientLight(0x1e293b, 0.48);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.35);
  keyLight.position.set(4.5, 7.5, 5.2);
  scene.add(keyLight);

  const rearBlueRimLight = new THREE.PointLight(0x2563eb, 26, 20, 1.5);
  rearBlueRimLight.position.set(-4.2, 2.2, -4.8);
  scene.add(rearBlueRimLight);

  const frontCyanFillLight = new THREE.PointLight(0x38bdf8, 10, 16, 1.6);
  frontCyanFillLight.position.set(4.4, -1.2, 4.0);
  scene.add(frontCyanFillLight);

  const underGlowLight = new THREE.PointLight(0x1d4ed8, 8, 12, 1.8);
  underGlowLight.position.set(0, -2.6, 0.5);
  scene.add(underGlowLight);

  const disposeStudio = () => {
    envTarget.dispose();
    roomEnvironment.dispose();
    pmremGenerator.dispose();
  };

  return { scene, camera, disposeStudio };
}

export function disposeSceneResources(
  scene: THREE.Scene,
  particleTex: THREE.CanvasTexture | null,
  disposeStudio: () => void
): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();

  scene.traverse((obj) => {
    if (
      obj instanceof THREE.Mesh ||
      obj instanceof THREE.LineSegments ||
      obj instanceof THREE.Points
    ) {
      if (obj.geometry) geometries.add(obj.geometry);
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => materials.add(m));
      } else if (obj.material) {
        materials.add(obj.material);
      }
    }
  });

  geometries.forEach((geo) => geo.dispose());
  materials.forEach((mat) => mat.dispose());
  particleTex?.dispose();
  disposeStudio();
}
