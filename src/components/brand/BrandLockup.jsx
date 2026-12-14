import BrandMark from "./BrandMark";

export default function BrandLockup({ className = "" }) {
  return (
    <a
      href="#top"
      aria-label="Second Surface — back to top"
      className={`group inline-flex shrink-0 items-center gap-brand-gap text-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current/50 focus-visible:ring-offset-4 ${className}`}
    >
      <BrandMark className="size-brand-mark shrink-0 sm:size-9" />
      <span className="whitespace-nowrap text-brand font-medium tracking-[-0.045em] ">
        Second Surface
      </span>
    </a>
  );
}
