import { interactionSteps } from "../../data/landing";
import Eyebrow from "./shared/Eyebrow";

export default function InteractionSection() {
  return (
    <section id="interaction" className="py-16 sm:py-20 md:py-24 lg:py-[25vh]">
      <div className="grid gap-6 md:grid-cols-[0.38fr_1fr] sm:gap-8 md:gap-10">
        <Eyebrow>06 / Explore the interaction</Eyebrow>

        <div>
          <h2 className="max-w-[12em] text-[clamp(2rem,8vw,4rem)] font-light leading-[1.06] tracking-tight sm:text-[clamp(34px,4.4vw,64px)] sm:leading-[1.08]">
            Five gestures. One living surface.
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 opacity-65 sm:mt-9 sm:text-[15px] sm:leading-8">
            There is no complicated interface to understand.
            Everything begins with the movement of your pointer.
            Approach, retreat, press, and release. Each gesture
            creates a different response from the other side.
          </p>

          <div className="mt-10 sm:mt-12 md:mt-16">
            {interactionSteps.map((item) => (
              <article
                key={item.number}
                className="grid grid-cols-[28px_minmax(0,1fr)] gap-4 border-t border-current/20 py-5 sm:grid-cols-[55px_1fr] sm:gap-7 sm:py-7"
              >
                <span className="pt-1 text-xs opacity-50">
                  {item.number}
                </span>

                <div>
                  <h3 className="text-lg font-light tracking-tight sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 max-w-xl text-sm leading-7 opacity-60 sm:mt-3 sm:text-[15px] sm:leading-8">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
