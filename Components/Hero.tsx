import Image from "next/image";
import Hcard from "@/Components/Hcard";
import { ArrowRight, CirclePlay, Star } from "lucide-react";

const BARS = [
  { h: 32, color: "from-[#74baff] via-[#a9dcfc] to-[#e1f6ff]" },
  { h: 52, color: "from-[#74baff] via-[#a9dcfc] to-[#e1f6ff]" },
  { h: 46, color: "from-[#8fc6ff] via-[#5a6ff0] to-[#dfeeff]" },
  { h: 36, color: "from-[#74baff] via-[#a9dcfc] to-[#e1f6ff]" },
  { h: 72, color: "from-[#8fa4fa] via-[#6b79ff] to-[#8390f8]" },
  { h: 96, color: "from-[#6fb6ff] via-[#b4e4fc] via-65% to-[#e5fb6a]" }, // aakhri bar: upar lime
];

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-bg grid grid-cols-1 gap-y-8 overflow-hidden px-5 pt-24 text-ink sm:px-10 sm:pt-28 lg:min-h-screen lg:grid-cols-2 lg:grid-rows-[1fr_auto] lg:gap-y-0"
    >
      {/* LEFT: text */}
      <div className="pt-2 sm:pt-6 lg:pt-12">
        <h1 className="text-3xl font-semibold leading-tight tracking-tight min-[400px]:text-4xl sm:text-5xl xl:text-6xl">
          Smarter decisions
          <span className="block text-primary">Stronger tomorrow</span>
        </h1>

        <p className="mt-4 max-w-md text-sm text-muted sm:text-base">
          One simple workspace that turns your team&apos;s numbers into clear next steps.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4 text-sm font-semibold sm:gap-x-6">
          <a href="#pricing" className="flex items-center gap-3 rounded-full bg-[#c5eb53] py-1.5 pl-5 pr-1.5 sm:gap-4 sm:pl-6">
            Get started free
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>
          <a href="#how-it-works" className="flex items-center gap-2  whitespace-nowrap">
            Watch demo <CirclePlay className="h-7 w-7" />
          </a>
        </div>

        {/* avatars aur rating */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted">
          <div className="flex -space-x-2">
            {["/ai.webp", "/aii.jpg", "/aiii.jpg", "/aiiii.webp"].map((src) => (
              <Image
                key={src}
                src={src}
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 rounded-full border-2 border-white object-cover"
              />
            ))}
          </div>
          <div>
            <p>4.8/5 from 3000+ clients</p>
            <div className="mt-1 flex text-[#9bc400]">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT: photo aur Growth card (card isi relative div ke andar hona chahiye) */}
      <div className="relative h-[22rem] sm:h-[28rem] lg:h-auto">
        <Image
          src="/hero-person.png"
          alt="Product user"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          loading="eager"
          className="origin-bottom scale-105 object-contain object-bottom lg:mt-12"
        />

        <div className="absolute bottom-4 right-0 w-36 rounded-2xl border border-white/80 bg-linear-to-b from-[#dbeffc]/90 to-white/80 p-3 shadow-xl shadow-skyblue/20 backdrop-blur-md sm:w-40 lg:bottom-auto lg:right-5 lg:top-1/4">
          <p className="text-xs font-medium text-ink">Growth overview</p>
          <p className="mt-0.5 text-2xl font-semibold leading-tight text-primary">+38.4%</p>
          <p className="text-[11px] text-muted">vs last quarter</p>

          <div className="mt-3 flex h-14 items-end justify-between" aria-hidden="true">
            {BARS.map((bar, i) => (
              <span
                key={i}
                style={{ height: `${bar.h}%` }}
                className={`w-3 rounded-full bg-linear-to-t ${bar.color}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM: cards ki row (mobile par neeche navbar ke liye pb-24) */}
      <div className="pb-24 md:pb-10 lg:col-span-2 lg:pt-6">
        <Hcard />
      </div>
    </section>
  );
}