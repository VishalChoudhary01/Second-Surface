import BrandLockup from "../brand/BrandLockup";

const footerLinks = [
  { label: "Method", href: "#method" },
  { label: "Interaction", href: "#interaction" },
  { label: "Details", href: "#details" },
  { label: "Visit", href: "#visit" },
];

function FooterLink({ href, children }) {
  return (
    <a
      href={href}
      className="group relative inline-flex w-fit items-center py-1 text-sm text-current/60 transition-colors duration-200 hover:text-current focus-visible:text-current focus-visible:outline-none motion-reduce:transition-none"
    >
      {children}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
      />
    </a>
  );
}

export default function Footer() {
  return (
    <footer aria-label="Site footer" className="w-full text-current">
      <div className="mx-auto max-w-7xl px-page-x">
        <div className="border-t border-border-subtle py-footer-y">
          <div className="flex flex-col justify-between gap-footer-stack md:flex-row md:items-start md:gap-12">
            <div className="max-w-md">
              <BrandLockup />
              <p className="mt-3 max-w-sm text-sm leading-7 text-current/60 sm:mt-5">
                An interactive encounter with presence, distance, and the space
                just beyond the surface.
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 sm:gap-x-9 sm:gap-y-3"
            >
              {footerLinks.map((link) => (
                <FooterLink key={link.href} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </nav>
          </div>

          <div className="mt-footer-meta-top flex flex-col gap-2 border-t border-border-subtle pt-footer-meta-y text-xs text-current/50 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-5">
            <p>© {new Date().getFullYear()} Second Surface.</p>
            <a
              href="#top"
              className="group relative inline-flex w-fit items-center py-1 text-current/60 transition-colors duration-200 hover:text-current focus-visible:text-current focus-visible:outline-none motion-reduce:transition-none"
            >
              Back to top
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
