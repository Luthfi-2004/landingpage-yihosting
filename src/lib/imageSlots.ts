import fs from "fs";
import path from "path";

export const ASSET_SLOTS = [
  "hero-3d-server.png",
  "feature-panel.png",
  "feature-ssl.png",
  "feature-db.png",
  "feature-deploy.png",
  "security-3d.png",
  "cta-rocket-3d.png",
] as const;

export type AssetSlotFilename = (typeof ASSET_SLOTS)[number];
export type AvailableImagesMap = Record<AssetSlotFilename, boolean>;

export function getAvailableImages(): AvailableImagesMap {
  const imagesDir = path.join(process.cwd(), "public", "images");
  const result = {} as AvailableImagesMap;

  for (const filename of ASSET_SLOTS) {
    result[filename] = fs.existsSync(path.join(imagesDir, filename));
  }

  return result;
}
