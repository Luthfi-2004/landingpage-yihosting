export function BrandMark({ withGlow = false }: { withGlow?: boolean }) {
  return (
    <span
      className={`w-8 h-8 rounded-sm bg-primary flex items-center justify-center shrink-0 ${
        withGlow ? "shadow-[0_0_16px_rgba(37,99,235,0.6)]" : ""
      }`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 5L12 13L20 5"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M12 13V20" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="12" cy="5" r="2" fill="#38BDF8" />
      </svg>
    </span>
  );
}
