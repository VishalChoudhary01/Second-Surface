import Eyebrow from "./shared/Eyebrow";

export default function DetailSection() {
  return (
    <section id="details" className="py-16 sm:py-20 md:py-24 lg:py-[25vh]">
      <div className="grid gap-6 md:grid-cols-[0.38fr_1fr] sm:gap-8 md:gap-10">
        <Eyebrow>07 / Behind the movement</Eyebrow>

        <div>
          <h2 className="max-w-[12em] text-[clamp(2rem,8vw,4rem)] font-light leading-[1.06] tracking-tight sm:text-[clamp(34px,4.4vw,64px)] sm:leading-[1.08]">
            A little movement can change everything.
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-7 opacity-65 sm:mt-9 sm:text-[15px] sm:leading-8">
            The illusion is built through the relationship between
            position, distance, and time. The hand does not need to
            move dramatically to feel alive. Its gradual approach,
            subtle retreat, and response to your gestures create
            the sense that someone is actually there.
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-7 opacity-65 sm:mt-6 sm:text-[15px] sm:leading-8">
            The expanding ripple adds another dimension. It begins
            at the point where you press, travels across the
            imaginary surface, and slowly dissolves into stillness.
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-7 opacity-65 sm:mt-6 sm:text-[15px] sm:leading-8">
            Together, these small responses turn a simple pointer
            interaction into an experience of distance, contact,
            and connection.
          </p>
        </div>
      </div>
    </section>
  );
}
