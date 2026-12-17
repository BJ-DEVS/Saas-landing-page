import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

/* ---------- Yahan apne links badlo ---------- */

// "Get in touch" button aur consultation yahan jayenge. Apna contact form / Calendly / mailto link likho.
const CONTACT_HREF = "#contact";
const BOOKING_HREF = "#contact";

/* ---------- Right side ka 3D-jaisa knot (do interlocked rings) ---------- */

function Knot() {
  return (
    <svg viewBox="0 0 220 170" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="knot-b" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a9bcff" />
          <stop offset=".5" stopColor="#6577f2" />
          <stop offset="1" stopColor="#3f45c9" />
        </linearGradient>
        <linearGradient id="knot-l" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6ff93" />
          <stop offset=".5" stopColor="#d4f33c" />
          <stop offset="1" stopColor="#9fcb08" />
        </linearGradient>
        {/* neeche wale crossing par blue ring lime ke upar aata hai */}
        <clipPath id="knot-over">
          <rect x="86" y="108" width="52" height="70" />
        </clipPath>
      </defs>

      {/* blue ring */}
      <g transform="rotate(-24 82 85)">
        <ellipse cx="82" cy="85" rx="40" ry="54" fill="none" stroke="url(#knot-b)" strokeWidth="24" />
        <ellipse cx="82" cy="85" rx="35" ry="49" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="4" />
      </g>

      {/* lime ring */}
      <g transform="rotate(24 138 85)">
        <ellipse cx="138" cy="85" rx="40" ry="54" fill="none" stroke="url(#knot-l)" strokeWidth="24" />
        <ellipse cx="138" cy="85" rx="35" ry="49" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="4" />
      </g>

      {/* blue ring ka wo hissa jo lime ke upar se guzarta hai */}
      <g clipPath="url(#knot-over)">
        <g transform="rotate(-24 82 85)">
          <ellipse cx="82" cy="85" rx="40" ry="54" fill="none" stroke="url(#knot-b)" strokeWidth="24" />
          <ellipse cx="82" cy="85" rx="35" ry="49" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="4" />
        </g>
      </g>
    </svg>
  );
}

/* ---------- Section ---------- */

export default function Cta() {
  return (
    // pb-28: mobile ke bottom navbar ke liye jagah. Footer bana lo to ise pb-16 kar dena.
    <section id="contact" className="scroll-mt-24 bg-white pb-28 text-ink md:pb-16 lg:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-6 xl:px-10">
        <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-r from-[#eaf8c2] via-[#edf4ff] to-[#e2e4ff] p-6 ring-1 ring-primary/5 sm:p-8 md:pr-56 lg:py-6 lg:pl-8 lg:pr-52 xl:pl-12 xl:pr-60">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8 xl:gap-12">
            {/* Text */}
            <div className="lg:w-76 lg:shrink-0 xl:w-88">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted lg:text-[10px]">
                <span className="size-1.5 rounded-full bg-primary lg:size-1" aria-hidden="true" />
                Get started
              </p>

              <h2 className="mt-3 text-2xl font-medium leading-tight tracking-tight sm:text-3xl lg:mt-2 lg:text-[1.3rem] xl:text-[1.6rem]">
                Ready to build a smarter,{" "}
                <span className="text-primary">stronger tomorrow?</span>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-muted lg:mt-2 lg:text-xs xl:text-[13px]">
                Let&apos;s turn your goals into measurable results with AI, data
                and strategy.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
              <Link
                href={CONTACT_HREF}
                className="group inline-flex h-11 items-center gap-3 rounded-full bg-[#c5eb53] px-6 text-sm font-semibold text-ink shadow-sm transition-all hover:brightness-105"
              >
                Get in touch
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link href={BOOKING_HREF} className="group flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-transform group-hover:scale-105">
                  <Play size={14} className="fill-ink" />
                </span>
                <span>
                  <span className="block whitespace-nowrap text-sm font-semibold">
                    Book a free consultation
                  </span>
                  <span className="block whitespace-nowrap text-xs text-muted">
                    30-min call. No commitment.
                  </span>
                </span>
              </Link>
            </div>
          </div>

          {/* Illustration: mobile par neeche, tablet par right side beech mein, laptop par right edge par (thora crop) */}
          <div className="pointer-events-none relative mx-auto mt-6 h-32 w-44 sm:h-36 sm:w-48 md:absolute md:right-4 md:top-1/2 md:mx-0 md:mt-0 md:h-40 md:w-48 md:-translate-y-1/2 lg:-right-6 lg:-bottom-4 lg:-top-4 lg:h-auto lg:w-56 lg:translate-y-0 xl:-right-4 xl:w-64">
            <Knot />
          </div>
        </div>
      </div>
    </section>
  );
}