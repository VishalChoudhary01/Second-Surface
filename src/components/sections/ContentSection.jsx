import Eyebrow from "./shared/Eyebrow";

export default function ContentSection({
  id,
  eyebrow,
  heading,
  description,
  secondary,
}) {
  return (
    <section id={id} className="py-[25vh]">
      <div className="grid gap-8 md:grid-cols-[0.38fr_1fr] md:gap-10">
        <Eyebrow>{eyebrow}</Eyebrow>

        <div>
          <h2 className="max-w-[13em] text-[clamp(34px,4.4vw,64px)] font-light leading-[1.08] tracking-tight">
            {heading}
          </h2>

          <div className="mt-9 grid gap-7 sm:grid-cols-2">
            <p className="max-w-lg text-[15px] leading-8 opacity-70">
              {description}
            </p>

            <p className="max-w-lg text-[15px] leading-8 opacity-55">
              {secondary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
