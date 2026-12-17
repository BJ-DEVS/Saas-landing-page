import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartPulse, Landmark, ShoppingBag, type LucideIcon } from "lucide-react";

/* ---------- Yahan apna data badlo ---------- */

// Team/meeting ki photo public/ mein rakho (jaise public/case-study.jpg) aur yahan "/case-study.jpg" likho.
// null rahega to neeche wali SVG illustration dikhegi.
const PHOTO = "/hee.png"

// Sample numbers hain. Launch se pehle asli case studies ke numbers daalo.
const CASES: {
  title: string;
  result: string;
  Icon: LucideIcon;
  tone: string;
  href: string;
}[] = [
  { title: "Retail", result: "+42% revenue growth", Icon: ShoppingBag, tone: "bg-[#e6f7a0] text-ink", href: "#case-studies" },
  { title: "Healthcare", result: "-30% operational costs", Icon: HeartPulse, tone: "bg-[#d8ebff] text-[#2f7fd8]", href: "#case-studies" },
  { title: "Finance", result: "+56% efficiency increase", Icon: Landmark, tone: "bg-[#e3e1ff] text-primary", href: "#case-studies" },
];
// href: jab har case study ka apna page bana lo to yahan uska link likho.

/* ---------- Photo na ho to ye team-meeting illustration ---------- */

function MeetingArt() {
  return (
    <svg
      viewBox="0 0 400 200"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cs-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9f0f9" />
          <stop offset="1" stopColor="#cddbee" />
        </linearGradient>
      </defs>
      <rect width="400" height="200" fill="url(#cs-wall)" />

      {/* window */}
      <rect x="236" y="14" width="124" height="104" rx="6" fill="#f6f9fd" />
      <rect x="242" y="20" width="54" height="92" fill="#d9e8f7" />
      <rect x="300" y="20" width="54" height="92" fill="#d9e8f7" />

      {/* plant */}
      <rect x="22" y="104" width="30" height="40" rx="5" fill="#e8e2d8" />
      <ellipse cx="36" cy="86" rx="12" ry="26" fill="#6fa862" transform="rotate(-18 36 86)" />
      <ellipse cx="50" cy="88" rx="11" ry="24" fill="#85bb74" transform="rotate(16 50 88)" />
      <ellipse cx="38" cy="78" rx="9" ry="22" fill="#5a9a52" />

      {/* standing presenter */}
      <rect x="148" y="112" width="30" height="48" rx="6" fill="#26384f" />
      <path d="M140 118V82q0-18 23-18t23 18v36Z" fill="#b9cbe6" />
      <path d="M152 68q11 12 22 0l-4 20h-14Z" fill="#fff" />
      <path d="M182 84l30-10" stroke="#c9936d" strokeWidth="7" strokeLinecap="round" />
      <rect x="152" y="46" width="22" height="22" rx="10" fill="#c9936d" />
      <path d="M148 56q-2-20 16-20t17 20q-8-12-17-12t-16 12Z" fill="#2b1d16" />

      {/* seated left */}
      <circle cx="60" cy="112" r="14" fill="#8a5a3c" />
      <path d="M46 108q2-18 17-16t11 16q-10-8-28 0Z" fill="#21160f" />
      <path d="M34 168q2-38 28-40t30 40Z" fill="#2d4a6e" />

      {/* seated middle */}
      <circle cx="104" cy="122" r="13" fill="#d7a47e" />
      <path d="M91 118q3-16 16-14t10 14q-9-6-26 0Z" fill="#3b2a20" />
      <path d="M80 172q2-34 25-36t27 36Z" fill="#6aa7e4" />

      {/* seated right, back to us */}
      <circle cx="318" cy="128" r="15" fill="#3a2a22" />
      <path d="M290 178q2-40 28-42t32 42Z" fill="#9aa7b8" />

      {/* table */}
      <rect x="0" y="152" width="400" height="48" fill="#ece4d7" />
      <rect x="0" y="152" width="400" height="4" fill="#f7f2ea" />
      {/* laptop + papers */}
      <rect x="196" y="140" width="46" height="12" rx="2" fill="#aeb9c8" />
      <rect x="204" y="124" width="30" height="18" rx="2" fill="#dfe6ef" />
      <rect x="262" y="146" width="30" height="6" rx="1" fill="#fff" />
    </svg>
  );
}

/* ---------- Photo ke upar glass card ---------- */

function SuccessCard() {
  return (
    <div className="absolute bottom-3 right-3 w-[46%] min-w-36 rounded-2xl bg-white/80 p-3 shadow-lg shadow-black/10 ring-1 ring-white/70 backdrop-blur-md sm:bottom-4 sm:right-4 sm:p-4 lg:bottom-3 lg:right-3 lg:w-[38%] lg:min-w-0 lg:p-2.5 xl:p-3">
      <p className="text-[10px] font-medium text-muted sm:text-xs lg:text-[10px]">Project success rate</p>
      <p className="mt-0.5 text-2xl font-medium tracking-tight sm:text-3xl lg:text-2xl">92%</p>
      <p className="text-[10px] text-muted sm:text-xs lg:text-[10px]">
        <span className="font-semibold text-emerald-600">+12%</span> vs last quarter
      </p>

      <svg viewBox="0 0 120 40" className="mt-2 h-8 w-full sm:h-10 lg:mt-1.5 lg:h-6" aria-hidden="true" preserveAspectRatio="none">
        <defs>
          <linearGradient id="cs-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d9f55a" stopOpacity=".85" />
            <stop offset="1" stopColor="#d9f55a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 32L20 26L38 30L58 18L78 22L100 8L120 2V40H0Z" fill="url(#cs-area)" />
        <path
          d="M0 32L20 26L38 30L58 18L78 22L100 8L120 2"
          fill="none"
          stroke="#4d52d4"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

/* ---------- Section ---------- */

export default function CaseStudies() {
  return (
    <section id="case-studies" className="scroll-mt-24 bg-white pb-16 text-ink lg:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-6 xl:px-10">
        <div className="grid gap-6 rounded-[2rem] bg-linear-to-br from-[#e8efff] via-[#eef4ff] to-[#f6f9ff] p-4 ring-1 ring-primary/5 sm:p-6 md:grid-cols-2 md:items-center lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-8 xl:gap-12 xl:p-8">
          {/* 1. Photo + glass card */}
          <div className="relative aspect-[16/11] overflow-hidden rounded-2xl sm:aspect-video md:aspect-[4/3] lg:aspect-[2.05/1]">
            {PHOTO ? (
              <Image
                src={PHOTO}
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            ) : (
              <MeetingArt />
            )}
            <SuccessCard />
          </div>

          {/* 2. Text */}
          <div>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted lg:text-[10px]">
              <span className="size-1.5 rounded-full bg-primary lg:size-1" aria-hidden="true" />
              Case studies
            </p>

            <h2 className="mt-4 text-3xl font-medium leading-tight tracking-tight sm:text-4xl md:text-3xl lg:text-2xl xl:text-[1.9rem]">
              <span className="block">Real solutions.</span>
              <span className="block">
                Measurable <span className="text-primary">impact.</span>
              </span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-muted lg:text-[13px]">
              See how teams like yours turned challenges into opportunities with
              clear data, smart insights and the right plan.
            </p>

            <Link
              href="#case-studies"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold lg:text-xs"
            >
              View case studies
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* 3. Industries list */}
          <ul className="flex flex-col gap-3 rounded-3xl bg-white/50 p-3 shadow-sm shadow-primary/5 ring-1 ring-white backdrop-blur-sm md:col-span-2 lg:col-span-1">
            {CASES.map(({ title, result, Icon, tone, href }) => (
              <li key={title}>
                <Link
                  href={href}
                  className="group flex items-center gap-3 rounded-2xl bg-white/80 p-3 shadow-sm shadow-primary/5 ring-1 ring-white transition hover:bg-white sm:p-4"
                >
                  <span className={`grid size-10 shrink-0 place-items-center rounded-full ${tone}`}>
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{title}</span>
                    <span className="block text-xs text-muted">{result}</span>
                  </span>
                  <ArrowRight
                    size={16}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}