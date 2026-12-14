/**
 * Second Surface — Offset Divide.
 * One half is solid; the opposite half remains transparent and outlined.
 * A background-colored channel reveals the curved divider over the solid half.
 */
export default function BrandMark({ className = "size-9" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M32 4 C17 14.5 48 24 32 60 A28 28 0 0 1 32 4Z"
        fill="currentColor"
      />

      {/* The canvas-colored stroke cuts a fine, theme-aware channel into the solid side. */}
      <path
        d="M32 4 C17 14.5 48 24 32 60"
        stroke="Canvas"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* The outline edge is visible against the transparent half. */}
      <path
        d="M32 4 C17 14.5 48 24 32 60"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />

      {/* Draw the perimeter last so the circle stays continuous at both joins. */}
      <circle
        cx="32"
        cy="32"
        r="28"
        stroke="currentColor"
        strokeWidth="2.25"
      />
    </svg>
  );
}
