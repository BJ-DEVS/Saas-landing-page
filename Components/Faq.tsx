import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

/* ---------- Yahan apne sawal jawab badlo ---------- */

const FAQS = [
  {
    q: "What services do you offer?",
    a: "We help businesses turn their goals into measurable results using AI, data and strategy.",
  },
  {
    q: "Is the first consultation really free?",
    a: "Yes. It is a 30-minute call with no commitment.",
  },
  {
    q: "How long does it take to see results?",
    a: "It depends on the project. We agree on a timeline and success measures before we start.",
  },
  {
    q: "Can I change my plan later?",
    a: "Yes, you can upgrade or downgrade your plan as your needs change.",
  },
  {
    q: "Is my data safe?",
    a: "Your data is used only for your project. Ask us for details on how it is stored and protected.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 bg-white py-16 text-ink lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-10 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:px-6 xl:px-10">
        {/* Left side */}
        <div className="text-center lg:sticky lg:top-28 lg:self-start lg:text-left">
          <p className="flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted lg:justify-start">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
            Questions? <span className="text-primary">We have answers.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Can&apos;t find what you are looking for? Talk to our team.
          </p>
          <Link
            href="#contact"
            className="group mt-6 inline-flex h-11 items-center gap-3 rounded-full bg-[#c5eb53] px-6 text-sm font-semibold text-ink shadow-sm transition-all hover:brightness-105"
          >
            Ask a question
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Accordion: details/summary, is liye "use client" ki zaroorat nahi */}
        <div className="space-y-3">
          {FAQS.map((item) => (
            <details
              key={item.q}
              name="faq"
              className="group rounded-2xl bg-white ring-1 ring-black/10 transition-colors open:bg-[#edf4ff] open:ring-primary/20"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-semibold sm:p-6 sm:text-base [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-transform group-open:rotate-45 group-open:bg-[#c5eb53]">
                  <Plus size={16} aria-hidden="true" />
                </span>
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}