import Eyebrow from "./shared/Eyebrow";

export default function ContentSection({
  id,
  eyebrow,
  heading,
  description,
  secondary,
}) {
  return (
    <section id={id} className="py-section-y">
      <div className="grid gap-content-grid md:grid-cols-[0.38fr_1fr] sm:gap-content-grid md:gap-content-grid-wide">
        <Eyebrow>{eyebrow}</Eyebrow>

        <div>
          <h2 className="max-w-[13em] text-section-title font-light leading-[1.06] tracking-tight  sm:leading-[1.08]">
            {heading}
          </h2>

          <div className="mt-content-intro grid gap-5 sm:grid-cols-2 sm:gap-7">
            <p className="max-w-lg text-body leading-7 opacity-70 sm:text-body sm:leading-8">
              {description}
            </p>

            <p className="max-w-lg text-body leading-7 opacity-55 sm:text-body sm:leading-8">
              {secondary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
