import Link from "next/link";
import { ArrowRight, Cloud, Layers, Rocket, Sparkles } from "lucide-react";

/* ---------- Card ke neeche wali illustrations (SVG, koi image file nahi chahiye) ---------- */

const ART = "h-full w-full";

function LimeBlob({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 112" preserveAspectRatio="xMidYMax slice" className={ART} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-g`} cx="35%" cy="20%" r="90%">
          <stop offset="0" stopColor="#f6ffa6" />
          <stop offset=".55" stopColor="#d9f55a" />
          <stop offset="1" stopColor="#a9d313" />
        </radialGradient>
      </defs>
      <path d="M14 112C14 66 62 34 112 44c46 9 78 36 74 68Z" fill={`url(#${id}-g)`} />
      <path d="M50 112c4-24 34-42 70-34 28 6 46 20 50 34Z" fill="#c4e832" opacity=".75" />
      <ellipse cx="84" cy="62" rx="26" ry="8" fill="#fff" opacity=".35" transform="rotate(-18 84 62)" />
    </svg>
  );
}

const BAR_HEIGHTS = [22, 34, 28, 46, 40, 62, 78, 96];

function Bars({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 112" preserveAspectRatio="xMidYMax meet" className={ART} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-l`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dcdfff" />
          <stop offset="1" stopColor="#b8bcf8" />
        </linearGradient>
        <linearGradient id={`${id}-d`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7d82f2" />
          <stop offset="1" stopColor="#4d52d4" />
        </linearGradient>
      </defs>
      {BAR_HEIGHTS.map((h, i) => (
        <rect
          key={i}
          x={14 + i * 23}
          y={112 - h}
          width="13"
          height={h + 8}
          rx="6.5"
          fill={`url(#${id}-${i >= 5 ? "d" : "l"})`}
        />
      ))}
    </svg>
  );
}

function Wave({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 112" preserveAspectRatio="xMidYMax slice" className={ART} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b6df0" />
          <stop offset="1" stopColor="#9fd0ff" />
        </linearGradient>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6aa8ff" />
          <stop offset="1" stopColor="#e1f0ff" />
        </linearGradient>
      </defs>
      <path d="M0 112V70C30 40 70 38 104 58s64 24 96-6v60Z" fill={`url(#${id}-a)`} />
      <path d="M0 112V88c34-26 76-22 110-4s62 18 90-8v36Z" fill={`url(#${id}-b)`} opacity=".9" />
      <path d="M0 112v-12c40-14 74-10 106 2s62 8 94-6v16Z" fill="#fff" opacity=".55" />
    </svg>
  );
}

/* ---------- Yahan apna data badlo ---------- */

const SOLUTIONS = [
  {
    title: "AI & Insights",
    text: "Smart suggestions that spot trends and tell you what to do next.",
    Icon: Sparkles,
    tone: "bg-[#e6f7a0] text-ink",
    art: <LimeBlob id="sol-a" />,
  },
  {
    title: "Live Dashboards",
    text: "Turn your data into clear charts,graphs  and better decisions.",
    Icon: Layers,
    tone: "bg-[#e3e1ff] text-primary",
    art: <Bars id="sol-b" />,
  },
  {
    title: "Secure Cloud",
    text: "Scalable, encrypted storage that grows with your team and companies.",
    Icon: Cloud,
    tone: "bg-[#d8ebff] text-[#2f7fd8]",
    art: <Wave id="sol-c" />,
  },
  {
    title: "Auto Reports",
    text: "Weekly reports that write and analysis to send themselves automatically on time.",
    Icon: Rocket,
    tone: "bg-[#e6f7a0] text-ink",
    art: <LimeBlob id="sol-d" />,
  },
];

/* ---------- Section ---------- */

export default function Solutions() {
  return (
    // id="features": navbar ke "Features" link ka target
    <section id="features" className="scroll-mt-24 bg-white pb-16 text-ink lg:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-6 xl:px-10">
        <div className="rounded-[2rem] bg-linear-to-br from-[#e8efff] via-[#eef4ff] to-[#f4f8ff] p-6 ring-1 ring-primary/5 sm:p-8 lg:p-6 xl:p-10">
          {/* lg (1024px+) se text left aur cards right, saath saath */}
          <div className="grid gap-8 lg:grid-cols-[16rem_1fr] lg:gap-6 xl:grid-cols-[20rem_1fr] xl:gap-10">
            {/* Left: text + button */}
            <div className="max-w-xl lg:max-w-none lg:self-center">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                Our solutions
              </p>

              <h2 className="mt-4 text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-2xl xl:text-[1.7rem]">
                End-to-end solutions for your next <span className="text-primary">chapter.</span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                From first import to final report, we give you the tools and
                guidance to solve complex problems and unlock new opportunities.
              </p>

              <Link
                href="#pricing"
                className="group mt-6 inline-flex items-center gap-3 rounded-full bg-[#c5eb53] py-1.5 pl-5 pr-1.5 text-sm font-semibold text-ink transition-all hover:brightness-105"
              >
                Explore all solutions
                <span className="grid size-9 place-items-center rounded-full bg-ink text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </div>

            {/* Right: 4 cards */}
            <div className="grid gap-4 min-[520px]:grid-cols-2 lg:grid-cols-4 lg:gap-3 xl:gap-4">
              {SOLUTIONS.map(({ title, text, Icon, tone, art }) => (
                <article
                  key={title}
                  className="relative flex flex-col overflow-hidden rounded-3xl bg-white/75 p-4 shadow-sm shadow-primary/5 ring-1 ring-white backdrop-blur-sm sm:p-5 lg:p-4 xl:p-5"
                >
                  <span className={`grid size-10 place-items-center rounded-full ${tone}`}>
                    <Icon size={18} />
                  </span>

                  <h3 className="mt-4 text-sm font-semibold">{title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{text}</p>

                  <Link
                    href="#pricing"
                    className="group mt-4 inline-flex items-center gap-1.5 text-xs font-semibold"
                  >
                    Learn more
                    <ArrowRight
                      size={12}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                  {/* illustration hamesha card ke neeche, edge-to-edge */}
                  <div className="mt-auto pt-6">
                    <div className="-mx-4 -mb-4 h-28 sm:-mx-5 sm:-mb-5 lg:-mx-4 lg:-mb-4 xl:-mx-5 xl:-mb-5">
                      {art}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}