// Flat geometric aperture frame mark — zero gradients, zero glow
export default function PixVerseLogo({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0 }}
    >
      <rect
        x="2.5"
        y="2.5"
        width="27"
        height="27"
        rx="7"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="16"
        cy="16"
        r="6.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="23.5" cy="8.5" r="2" fill="var(--pv-accent, #b43b0e)" />
    </svg>
  );
}
