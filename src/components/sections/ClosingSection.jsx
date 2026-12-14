
import { solidButtonClass } from "../../data/landing";

export default function ClosingSection() {
  return (
    <section id="closing" className="py-24 sm:py-32 lg:py-[18vh]">
      <div className="w-full">
        <h2 className="max-w-[19ch] text-[clamp(42px,6.3vw,96px)] font-light leading-[1.02] tracking-tight">
          Come closer.
          <span className="block font-medium italic">
            There is more than meets the eye.
          </span>
        </h2>

        <div className="mt-8 flex flex-col gap-8 sm:mt-10 sm:flex-row sm:items-end sm:justify-between sm:gap-12">
          <p className="max-w-2xl text-[15px] leading-8 opacity-65 sm:text-base">
            The canvas is waiting. Move closer, press back, and discover
            what reaches through the surface.
          </p>

          <a
            href="#top"
            data-palm="solid"
            className={`${solidButtonClass} w-fit shrink-0`}
          >
            Experience it again
          </a>
        </div>
      </div>
    </section>
  );
}
