import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

/* ---------- Yahan apne plans aur prices badlo ---------- */

const PLANS = [
  {
    name: "Starter",
    desc: "For small teams getting started with AI and data.",
    price: "$49",
    period: "/month",
    cta: "Get started",
    features: ["1 AI workflow", "Basic analytics dashboard", "Monthly report", "Email support"],
  },
  {
    name: "Growth",
    desc: "For growing businesses that want measurable results.",
    price: "$149",
    period: "/month",
    cta: "Start growing",
    featured: true,
    features: [
      "5 AI workflows",
      "Advanced analytics dashboard",
      "Weekly reports",
      "Strategy call every month",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    desc: "For organisations with custom needs.",
    price: "Custom",
    period: "",
    cta: "Contact sales",
    features: [
      "Unlimited workflows",
      "Custom integrations",
      "Dedicated strategist",
      "Team training",
      "SLA-based support",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 bg-white py-16 text-ink lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-6 xl:px-10">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Pricing
          </p>
          <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
            Simple plans for a <span className="text-primary">stronger tomorrow</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Pick the plan that fits your goals. Upgrade whenever you are ready.
          </p>
        </div>

        {/* Cards: mobile 1 column, laptop 3 columns */}
        <div className="mx-auto mt-10 grid max-w-md gap-6 lg:mt-14 lg:max-w-none lg:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-[2rem] p-6 sm:p-8 ${
                plan.featured
                  ? "bg-linear-to-br from-[#eaf8c2] via-[#edf4ff] to-[#e2e4ff] shadow-xl ring-2 ring-primary/30"
                  : "bg-white shadow-sm ring-1 ring-black/10"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                {plan.featured && (
                  <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-white">
                    Most popular
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{plan.desc}</p>

              <p className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-medium tracking-tight">{plan.price}</span>
                <span className="text-sm text-muted">{plan.period}</span>
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#c5eb53]">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="#contact"
                className={`group mt-8 inline-flex h-11 items-center justify-center gap-3 rounded-full px-6 text-sm font-semibold transition-all ${
                  plan.featured
                    ? "bg-[#c5eb53] text-ink shadow-sm hover:brightness-105"
                    : "ring-1 ring-black/10 hover:bg-[#edf4ff]"
                }`}
              >
                {plan.cta}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}