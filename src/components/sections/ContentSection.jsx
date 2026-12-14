import Eyebrow from "./shared/Eyebrow";

export default function ContentSection({
  id,
  eyebrow,
  heading,
  description,
  secondary,
}) {
  return (
    <section id={id} className="py-16 sm:py-20 md:py-24 lg:py-[25vh]">
      <div className="grid gap-6 md:grid-cols-[0.38fr_1fr] sm:gap-8 md:gap-10">
        <Eyebrow>{eyebrow}</Eyebrow>

        <div>
          <h2 className="max-w-[13em] text-[clamp(2rem,8vw,4rem)] font-light leading-[1.06] tracking-tight sm:text-[clamp(34px,4.4vw,64px)] sm:leading-[1.08]">
            {heading}
          </h2>

          <div className="mt-6 grid gap-5 sm:mt-9 sm:grid-cols-2 sm:gap-7">
            <p className="max-w-lg text-sm leading-7 opacity-70 sm:text-[15px] sm:leading-8">
              {description}
            </p>

            <p className="max-w-lg text-sm leading-7 opacity-55 sm:text-[15px] sm:leading-8">
              {secondary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
