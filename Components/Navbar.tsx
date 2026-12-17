"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { House, Info, Lightbulb, Briefcase, Tag, MessageCircleQuestion, ArrowRight } from "lucide-react";

import Logo from "@/Components/Logo"
const BRAND = "NOVACORE"; // apne brand ka naam

// id = page ke section ki id (e.g. <section id="features">)
  const LINKS = [
  { id: "home", label: "Home", Icon: House },
  { id: "about", label: "About", Icon: Info },
  { id: "solutions", label: "Solutions", Icon: Lightbulb },
  { id: "case-studies", label: "Cases", Icon: Briefcase },
  { id: "pricing", label: "Pricing", Icon: Tag, badge: true },
  { id: "faq", label: "FAQ", Icon: MessageCircleQuestion },
];

// SVG mein har item 100 units chaura hai. Ye path pehle item ke upar "ubhaar" banata hai.
const CURVE =
  "M -1000 68 H -14 C 16 68 4 5 34 5 H 66 C 96 5 84 68 114 68 H 1000";

// Teeno hisson ka same dark style
const PILL =
  "pointer-events-auto h-[55px]";

export default function Navbar() {
  const [active, setActive] = useState(0);

  // Scroll karne par active item khud badle
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(LINKS.findIndex((link) => link.id === entry.target.id));
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" } // screen ke beech wala section
    );

    LINKS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      style={{ "--accent": "#BBDC12" } as CSSProperties} // brand color
      className="pointer-events-none fixed inset-x-0 top-5 z-50 flex items-center justify-between px-4 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-8"
    >
      {/* LEFT: brand logo */}
    <a
  href="#home"
  onClick={() => setActive(0)}
  className="pointer-events-auto flex h-[55px] items-center gap-2 justify-self-start"
>
    <Logo  name={BRAND}/>

</a>

      {/* CENTER: mobile par screen ke neeche, desktop par beech mein */}
      <nav
        aria-label="Main"
        className={`${PILL} fixed bottom-4 left-1/2 flex -translate-x-1/2 overflow-hidden rounded-full bg-white/80 px-2 shadow-lg shadow-black/10 ring-1 ring-black/5 backdrop-blur-md sm:px-4 md:static md:translate-x-0 md:rounded-none md:bg-transparent md:shadow-none md:ring-0 md:backdrop-blur-none`}
      >
        <div className="relative">
          {/* Sliding curve */}
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${LINKS.length * 100} 72`}
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id="nav-glow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" style={{ stopColor: "var(--accent)", stopOpacity: 0.22 }} />
                <stop offset="100%" style={{ stopColor: "var(--accent)", stopOpacity: 0 }} />
              </linearGradient>
            </defs>
            <g
              style={{ transform: `translateX(${active * 100}px)` }}
              className="transition-transform duration-500 ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none"
            >
              <path d={`${CURVE} V 80 H -1000 Z`} fill="url(#nav-glow)" />
              <path
                d={CURVE}
                fill="none"
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
                className="stroke-[var(--accent)]"
              />
            </g>
          </svg>

          <ul className="relative flex h-full">
            {LINKS.map(({ id, label, Icon, badge }, index) => {
              const isActive = active === index;
              return (
                // icons ke darmiyan gap yahan se kam/zyada hota hai
              <li key={id} className="w-[52px] sm:w-[68px] md:w-[56px] lg:w-[68px]">
                 <a
                    href={`#${id}`}
                    onClick={() => setActive(index)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex h-full flex-col items-center justify-center rounded-2xl outline-offset-[-6px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-900 ${
                      isActive ? "text-neutral-900" : "text-neutral-600 hover:text-neutral-900"
                    }`}
                     >
                    <span className="relative">
                      <Icon
                        className={`h-5 w-5 transition-transform duration-300 ${
                          isActive ? "scale-110 text-[var(--accent)]" : ""
                        }`}
                      />
                      {badge && !isActive && (
                        <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full bg-[var(--accent)]" />
                      )}
                    </span>
                    <span
                      className={`my-1 h-1.5 w-1.5 rounded-full bg-[var(--accent)] transition-opacity ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span className="text-[10px] font-medium leading-none sm:text-[11px]">{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* RIGHT: login */}
        <div className="justify-self-end">
      <Link
        href="/contact"
        className="group inline-flex h-10 items-center gap-2 rounded-full bg-[#b9ea24] px-4 text-xs font-semibold text-neutral-900 shadow-sm transition-all hover:brightness-105 sm:h-12 sm:gap-3 sm:px-6 sm:text-sm"
      >
        <span>Get in touch</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    </div>
    </header>
  );
}