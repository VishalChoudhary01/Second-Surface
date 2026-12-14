import BrandMark from "./BrandMark";

export default function BrandLockup({ className = "" }) {
  return (
    <a
      href="#top"
      aria-label="Second Surface — back to top"
      className={`group inline-flex shrink-0 items-center gap-2.5 text-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current/50 focus-visible:ring-offset-4 ${className}`}
    >
      <BrandMark className="size-[30px] shrink-0 sm:size-[36px]" />
      <span className="whitespace-nowrap text-[15px] font-medium tracking-[-0.045em] sm:text-[17px]">
        Second Surface
      </span>
    </a>
  );
}
