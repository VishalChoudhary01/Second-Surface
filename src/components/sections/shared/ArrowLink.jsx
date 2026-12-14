export default function ArrowLink({ children, href }) {
  return (
    <a
      href={href}
      className="group mt-9 inline-flex min-h-12 items-center gap-8 border border-border-subtle px-button-x py-button-y text-sm transition-opacity duration-300 hover:opacity-55"
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-1"
      >
        ↗
      </span>
    </a>
  );
}
