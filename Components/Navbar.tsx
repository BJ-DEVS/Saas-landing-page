"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import {House,Info,Lightbulb,Briefcase,Tag,MessageCircleQuestion,ArrowRight,LayoutGrid,X,
} from "lucide-react";

import Logo from "@/Components/Logo";
const BRAND = "NOVACORE"; // brand ka naam

// id = page ke section ki id (e.g. <section id="pricing">). Section ki id bilkul yahi honi chahiye.
const LINKS = [
  { id: "home", label: "Home", Icon: House },
  { id: "about", label: "About", Icon: Info },
  { id: "solutions", label: "Solutions", Icon: Lightbulb },
  { id: "case-studies", label: "Cases", Icon: Briefcase },
  { id: "pricing", label: "Pricing", Icon: Tag, badge: true },
  { id: "faq", label: "FAQ", Icon: MessageCircleQuestion },
];

// "Get in touch" button kis section par le jaye (Cta section ki id="contact" hai)
const CONTACT_HREF = "#contact";

// SVG mein har item 100 units chaura hai. Ye path pehle item ke upar "ubhaar" banata hai.
const CURVE =
  "M -1000 68 H -14 C 16 68 4 5 34 5 H 66 C 96 5 84 68 114 68 H 1000";

const PILL = "pointer-events-auto h-[55px]";

export default function Navbar() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false); // mobile menu khula hai ya nahi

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

  // Menu khula ho to: Escape se band ho, aur peeche ka page scroll na ho
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  // Screen badi ho jaye (tablet rotate / window resize) to menu khud band ho jaye
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", closeOnDesktop);
    return () => mq.removeEventListener("change", closeOnDesktop);
  }, []);

  // Menu ke kisi item par click: active set karo aur menu band karo (link khud section par le jata hai)
  const go = (index: number) => {
    setActive(index);
    setOpen(false);
  };

  return (
    <>
      <header
        style={{ "--accent": "#BBDC12" } as CSSProperties} // brand color
        className="pointer-events-none fixed inset-x-0 top-5 z-50 flex items-center justify-between px-4 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-8"
      >
        {/* LEFT: brand logo */}
        <a
          href="#home"
          onClick={() => go(0)}
          className="pointer-events-auto flex h-[55px] items-center gap-2 justify-self-start"
        >
          <Logo name={BRAND} />
        </a>

        {/* CENTER: sirf badi screen (md+) par. Mobile par ye nahi dikhta, uski jagah menu button hai */}
        <nav aria-label="Main" className={`${PILL} hidden overflow-hidden md:flex`}>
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
                  <li key={id} className="w-[56px] lg:w-[68px]">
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
                      <span className="text-[11px] font-medium leading-none">{label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* RIGHT: badi screen par "Get in touch", mobile par menu button */}
        <div className="pointer-events-auto justify-self-end">
          <Link
            href={CONTACT_HREF}
            className="group hidden h-12 items-center gap-3 rounded-full bg-[#b9ea24] px-6 text-sm font-semibold text-neutral-900 shadow-sm transition-all hover:brightness-105 md:inline-flex"
          >
            <span>Get in touch</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="grid size-12 place-items-center rounded-full bg-[#b9ea24] text-neutral-900 shadow-lg shadow-black/10 transition-transform active:scale-95 md:hidden"
          >
            {/* dono icons ek jagah par, open hone par ghoom kar badalte hain */}
            <span className="relative block size-5">
              <LayoutGrid
                className={`absolute inset-0 size-5 transition-all duration-300 ${
                  open ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                }`}
              />
              <X
                className={`absolute inset-0 size-5 transition-all duration-300 ${
                  open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* MOBILE MENU: poori screen ka stylish icons wala page. Header (z-50) iske upar rehta hai, isliye logo aur X button nazar aate hain */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`fixed inset-0 z-40 overflow-y-auto bg-linear-to-b from-[#d6e9ff]/95 via-[#eaf3ff]/95 to-white/95 px-5 pb-10 pt-28 backdrop-blur-xl transition-all duration-300 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="mx-auto max-w-md">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
            Menu
          </p>

          <ul className="mt-4 grid grid-cols-2 gap-3">
            {LINKS.map(({ id, label, Icon }, index) => {
              const isActive = active === index;
              return (
                <li
                  key={id}
                  className={`transition-all duration-500 ${
                    open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  }`}
                  // har card thori der baad aata hai (stagger)
                  style={{ transitionDelay: open ? `${80 + index * 60}ms` : "0ms" }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => go(index)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex min-h-32 flex-col justify-between rounded-3xl p-4 ring-1 transition-colors ${
                      isActive
                        ? "bg-[#c5eb53] text-neutral-900 ring-black/5"
                        : "bg-white/80 text-neutral-900 ring-black/5 active:bg-white"
                    }`}
                  >
                    <span className="flex items-start justify-between">
                      <span className="grid size-11 place-items-center rounded-2xl bg-white shadow-sm shadow-black/5">
                        <Icon className="size-5" />
                      </span>
                      <span className="text-xs font-medium text-neutral-500">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <span className="text-base font-semibold">{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <Link
            href={CONTACT_HREF}
            onClick={() => setOpen(false)}
            className={`group mt-4 flex h-14 items-center justify-center gap-3 rounded-full bg-neutral-900 px-6 text-base font-semibold text-white transition-all duration-500 ${
              open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: open ? `${80 + LINKS.length * 60}ms` : "0ms" }}
          >
            Get in touch
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </>
  );
}