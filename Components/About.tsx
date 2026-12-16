import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-linear-to-b from-mist via-white to-white text-ink"
    >
      {/* lg+ (laptop/desktop): narrow centered container. Mobile/tablet: full width. */}
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-10 lg:max-w-[42rem] lg:px-0 lg:py-20">
        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted lg:text-[10px]">
          <span className="size-1.5 rounded-full bg-primary lg:size-1" aria-hidden="true" />
          About us
        </p>

        <div className="mt-4 grid gap-6 md:grid-cols-[1.4fr_1fr] md:gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
          <h2 className="text-balance text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-[2.125rem] lg:leading-[1.2]">
            A team focused on helping businesses grow{" "}
            <span className="text-primary">smarter</span> and move{" "}
            <span className="text-primary">faster</span>.
          </h2>

          {/* paragraph heading ke top se, link heading ke bottom se align */}
          <div className="flex flex-col gap-6 md:max-w-sm md:justify-between md:gap-0 lg:max-w-none">
            <p className="text-sm leading-relaxed text-muted lg:text-[13px]">
              We turn scattered numbers into clear dashboards, plain-language
              insights and reports that write themselves, so your team spends
              less time guessing and more time growing with confidence.
            </p>

            <Link
              href="#features"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink lg:text-xs"
            >
              Learn more about us
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}