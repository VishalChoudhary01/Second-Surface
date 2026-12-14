import { methodCards } from "../../data/landing";

export default function MethodSection() {
  return (
    <section
      id="method"
      className="mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8 md:pb-28"
    >
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {methodCards.map(([title, text]) => (
          <article
            key={title}
            data-palm="solid"
            className="
              group flex h-full flex-col
              rounded-xl border border-neutral-900/15
              bg-neutral-800 p-6
              text-white
              transition-colors duration-300 ease-out

              sm:p-7 md:p-8
            "
          >
            <h2 className="text-2xl font-light leading-tight sm:text-3xl">
              {title}
            </h2>

            <p className="mt-3 flex-1 text-sm leading-7 opacity-70 sm:text-[15px]">
              {text}
            </p>

            <a
              href="#visit"
              className="mt-6 inline-flex w-fit text-sm underline underline-offset-4 transition-opacity duration-300 hover:opacity-60"
            >
              Learn more
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
