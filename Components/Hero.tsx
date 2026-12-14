import Image from "next/image";
import { ArrowRight, CirclePlay, Star } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="hero-bg grid min-h-screen grid-cols-2 px-10 pt-28 text-ink">
      {/* LEFT: text */}
      <div className="pt-12">
        <h1 className="text-6xl font-semibold leading-tight tracking-tight">
          Clearer data.
          <span className="block text-primary">Faster growth.</span>
        </h1>

        <p className="mt-4 max-w-md text-muted">
          One simple workspace that turns your team&apos;s numbers into clear next steps.
        </p>

        <div className="mt-8 flex items-center gap-6 text-sm font-semibold">
          <a href="#pricing" className="flex items-center gap-4 rounded-full bg-accent py-1.5 pl-6 pr-1.5">
            Get started free
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>
          <a href="#how-it-works" className="flex items-center gap-2">
            Watch demo <CirclePlay className="h-7 w-7" />
          </a>
        </div>

        <div className="mt-8 flex items-center gap-3 text-xs text-muted">
          <div className="flex -space-x-2">
            {["bg-ink", "bg-primary", "bg-skyblue", "bg-muted"].map((color) => (
              <span key={color} className={`h-9 w-9 rounded-full border-2 border-white ${color}`} />
            ))}
          </div>
          <div>
            <p>X.X/5 from 000+ clients</p>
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
        {/* <Image src="" alt="" fill sizes="50vw" loading="eager" className="object-contain object-bottom" /> */}

        <div className="absolute right-0 top-1/4 w-52 rounded-2xl bg-white/60 p-4 shadow-xl backdrop-blur-md">
          <p className="text-xs font-medium">Growth overview</p>
          <p className="text-2xl font-semibold text-primary">+38.4%</p>
          <p className="text-xs text-muted">vs last quarter</p>
          <div className="mt-3 flex h-16 items-end justify-between">
            {[35, 50, 42, 68, 58, 92].map((h) => (
              <span key={h} style={{ height: `${h}%` }} className="w-2.5 rounded-full bg-primary" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}