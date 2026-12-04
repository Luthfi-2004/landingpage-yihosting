import { useId } from "react";

export function BrandMark() {
  const uid = useId().replace(/:/g, "");
  const frameGradId = `yi-chrome-frame-${uid}`;
  const glyphGradId = `yi-chrome-glyph-${uid}`;
  const glassFillId = `yi-chrome-fill-${uid}`;

  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0 drop-shadow-[0_0_10px_rgba(255,255,255,0.16)]"
    >
      <defs>
        <linearGradient id={frameGradId} x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="42%" stopColor="#A1A1AA" />
          <stop offset="72%" stopColor="#F4F4F5" />
          <stop offset="100%" stopColor="#71717A" />
        </linearGradient>
        <linearGradient id={glyphGradId} x1="8" y1="8" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#E4E4E7" />
          <stop offset="100%" stopColor="#A1A1AA" />
        </linearGradient>
        <linearGradient id={glassFillId} x1="14" y1="1" x2="14" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.03" />
          <stop offset="100%" stopColor="#050505" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="6"
        fill={`url(#${glassFillId})`}
        stroke={`url(#${frameGradId})`}
        strokeWidth="1.5"
      />
      <path
        d="M8 9L14 15L20 9M14 15V20"
        stroke={`url(#${glyphGradId})`}
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
