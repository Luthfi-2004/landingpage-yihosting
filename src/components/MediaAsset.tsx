/* eslint-disable @next/next/no-img-element */

interface MediaAssetProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  variant: "dark" | "light";
  priority?: boolean;
  className?: string;
}

export function MediaAsset({
  src,
  alt,
  width,
  height,
  variant,
  priority = false,
  className = "",
}: MediaAssetProps) {
  const blendClass =
    variant === "dark"
      ? "brightness-[0.94] contrast-[1.08] mix-blend-lighten [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_100%),linear-gradient(to_bottom,transparent_0%,black_3%,black_88%,transparent_100%),linear-gradient(to_right,transparent_0%,black_4%,black_96%,transparent_100%)] [mask-composite:intersect]"
      : "brightness-[1.06] contrast-[1.04] mix-blend-multiply [mask-image:linear-gradient(to_bottom,transparent_0%,black_6%,black_94%,transparent_100%),linear-gradient(to_right,transparent_0%,black_5%,black_95%,transparent_100%)] [mask-composite:intersect]";

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`block w-full h-auto rounded-2xl object-contain select-none pointer-events-none ${blendClass} ${className}`.trim()}
    />
  );
}
