import { interactionSteps } from "../../data/landing";
import Eyebrow from "./shared/Eyebrow";

export default function InteractionSection() {
  return (
    <section id="interaction" className="py-section-y">
      <div className="grid gap-content-grid md:grid-cols-[0.38fr_1fr] sm:gap-content-grid md:gap-content-grid-wide">
        <Eyebrow>06 / Explore the interaction</Eyebrow>

        <div>
          <h2 className="max-w-[12em] text-section-title font-light leading-[1.06] tracking-tight  sm:leading-[1.08]">
            Five gestures. One living surface.
          </h2>

          <p className="mt-content-intro max-w-xl text-body leading-7 opacity-65 sm:mt-9 sm:text-body sm:leading-8">
            There is no complicated interface to understand.
            Everything begins with the movement of your pointer.
            Approach, retreat, press, and release. Each gesture
            creates a different response from the other side.
          </p>

          <div className="mt-interaction-list">
            {interactionSteps.map((item) => (
              <article
                key={item.number}
                className="grid grid-cols-[28px_minmax(0,1fr)] gap-4 border-t border-border-subtle py-interaction-row-y sm:grid-cols-[55px_1fr] sm:gap-7"
              >
                <span className="pt-1 text-xs opacity-50">
                  {item.number}
                </span>

                <div>
                  <h3 className="text-lg font-light tracking-tight sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 max-w-xl text-body leading-7 opacity-60 sm:mt-3 sm:text-body sm:leading-8">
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
