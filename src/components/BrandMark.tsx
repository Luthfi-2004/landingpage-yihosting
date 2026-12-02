export function BrandMark() {
  return (
    <span className="w-8 h-8 rounded-sm bg-[#2563EB] flex items-center justify-center shrink-0">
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
