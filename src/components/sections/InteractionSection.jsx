import { interactionSteps } from "../../data/landing";
import Eyebrow from "./shared/Eyebrow";

export default function InteractionSection() {
  return (
    <section id="interaction" className="py-[25vh]">
      <div className="grid gap-8 md:grid-cols-[0.38fr_1fr] md:gap-10">
        <Eyebrow>06 / Explore the interaction</Eyebrow>

        <div>
          <h2 className="max-w-[12em] text-[clamp(34px,4.4vw,64px)] font-light leading-[1.08] tracking-tight">
            Five gestures. One living surface.
          </h2>

          <p className="mt-9 max-w-xl text-[15px] leading-8 opacity-65">
            There is no complicated interface to understand.
            Everything begins with the movement of your pointer.
            Approach, retreat, press, and release. Each gesture
            creates a different response from the other side.
          </p>

          <div className="mt-16">
            {interactionSteps.map((item) => (
              <article
                key={item.number}
                className="grid grid-cols-[34px_1fr] gap-5 border-t border-current/20 py-7 sm:grid-cols-[55px_1fr] sm:gap-7"
              >
                <span className="pt-1 text-xs opacity-50">
                  {item.number}
                </span>

                <div>
                  <h3 className="text-xl font-light tracking-tight sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-[15px] leading-8 opacity-60">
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
