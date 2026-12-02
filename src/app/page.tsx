import { LandingPageShell } from "@/components/LandingPageShell";
import { getAvailableImages } from "@/lib/imageSlots";

export default function HomePage() {
  const availableImages = getAvailableImages();
  return <LandingPageShell availableImages={availableImages} />;
}
