import Image from "next/image";
import { SITE } from "@/lib/site";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 overflow-x-clip bg-brand-menu-page px-4 py-16 sm:py-24"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center md:gap-16">
        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <div className="relative aspect-[3/4] max-h-[min(32rem,70vh)] overflow-hidden rounded-sm shadow-[0_24px_60px_-12px_rgb(90_10_20_/_0.12)] ring-1 ring-brand-maroon/15">
            <Image
              src="/photos/hero-chef-table.svg"
              alt="Placeholder dining room illustration for the restaurant template"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>
          <figure className="absolute -bottom-4 right-2 z-10 max-w-[14rem] bg-brand-maroon p-4 text-white shadow-lg sm:-right-2 sm:max-w-[16rem] sm:p-5">
            <blockquote className="font-[family-name:var(--font-serif)] text-sm font-medium leading-snug sm:text-base">
              &ldquo;{SITE.about.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-white/80">
              {SITE.about.quoteSource}
            </figcaption>
          </figure>
        </div>

        <div>
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-brand-maroon/80">
            {SITE.about.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-3 font-[family-name:var(--font-serif)] text-3xl font-semibold leading-tight text-brand-maroon sm:text-4xl"
          >
            {SITE.about.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-stone-700 sm:text-lg">
            {SITE.about.body}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-stone-600">
            {SITE.about.supporting}
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-brand-maroon/15 pt-8">
            {SITE.about.stats.map((stat) => (
              <div key={stat.title}>
                <dt className="font-[family-name:var(--font-serif)] text-lg font-semibold text-brand-maroon">
                  {stat.title}
                </dt>
                <dd className="mt-1 text-sm text-stone-600">{stat.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
