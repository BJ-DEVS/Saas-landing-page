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
    <section id="home" className="hero-bg grid min-h-screen grid-cols-2 overflow-hidden  grid-rows-[1fr_auto] px-10 pt-28 text-ink">
      {/* LEFT: text */}
      <div className="pt-12">
        <h1 className="text-6xl font-semibold leading-tight tracking-tight">
          Smarter decisions
          <span className="block text-primary">Stonger tomorrow</span>
        </h1>

        <p className="mt-4 max-w-md text-muted">
          One simple workspace that turns your team&apos;s numbers into clear next steps.
        </p>

        <div className="mt-8 flex items-center gap-6 text-sm font-semibold">
          <a href="#pricing" className="flex items-center gap-4 rounded-full bg-[#c5eb53] py-1.5 pl-6 pr-1.5">
            Get started free
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>
          <a href="#how-it-works" className="flex items-center gap-2">
            Watch demo <CirclePlay className="h-7 w-7" />
          </a>
        </div>
         {/* imaes of avtars peoples  */}
         <div className="mt-8 flex items-center gap-6 text-xs text-muted">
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
     

      {/* RIGHT: image aur card */}
        <div className="relative">
  <Image
    src="/hero-person.png"
    alt="Product user"
    fill
    sizes="50vw"
    loading="eager"
    className="origin-bottom  mt-12 scale-105 object-contain object-bottom"
  />
</div>
     
         <div className="absolute right-5 top-1/4 w-40 rounded-2xl border border-white/80 bg-linear-to-b from-[#dbeffc]/90 to-white/80 p-3 shadow-xl shadow-skyblue/20 backdrop-blur-md">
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
      <div className="col-span-2 pb-10 pt-6">
  <Hcard />
</div>
    </section>
  );
}