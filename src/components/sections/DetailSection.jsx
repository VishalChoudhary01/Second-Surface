import Eyebrow from "./shared/Eyebrow";

export default function DetailSection() {
  return (
    <section id="details" className="py-[25vh]">
      <div className="grid gap-8 md:grid-cols-[0.38fr_1fr] md:gap-10">
        <Eyebrow>07 / Behind the movement</Eyebrow>

        <div>
          <h2 className="max-w-[12em] text-[clamp(34px,4.4vw,64px)] font-light leading-[1.08] tracking-tight">
            A little movement can change everything.
          </h2>

          <p className="mt-9 max-w-2xl text-[15px] leading-8 opacity-65">
            The illusion is built through the relationship between
            position, distance, and time. The hand does not need to
            move dramatically to feel alive. Its gradual approach,
            subtle retreat, and response to your gestures create
            the sense that someone is actually there.
          </p>

          <p className="mt-6 max-w-2xl text-[15px] leading-8 opacity-65">
            The expanding ripple adds another dimension. It begins
            at the point where you press, travels across the
            imaginary surface, and slowly dissolves into stillness.
          </p>

          <p className="mt-6 max-w-2xl text-[15px] leading-8 opacity-65">
            Together, these small responses turn a simple pointer
            interaction into an experience of distance, contact,
            and connection.
          </p>
        </div>
      </div>
    </section>
  );
}
