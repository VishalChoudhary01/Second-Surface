import { solidButtonClass } from "../../data/landing";

export default function ClosingSection() {
  return (
    <section id="closing" className="relative py-section-large">
      <span id="visit" aria-hidden="true" className="absolute left-0 top-0" />

      <div className="w-full">
        <h2 className="max-w-[19ch] text-closing-title font-light leading-[1.02] tracking-tight ">
          Come closer.
          <span className="block font-medium italic">
            There is more than meets the eye.
          </span>
        </h2>

        <div className="mt-6 flex flex-col gap-5 sm:mt-10 sm:flex-row sm:items-end sm:justify-between sm:gap-12">
          <p className="max-w-2xl text-body leading-7 opacity-65 sm:text-base sm:leading-8">
            The canvas is waiting. Move closer, press back, and discover
            what reaches through the surface.
          </p>

          <a
            href="#top"
            data-palm="solid"
            className={solidButtonClass + " w-fit shrink-0"}
          >
            Experience it again
          </a>
        </div>
      </div>
    </section>
  );
}
