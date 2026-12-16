import Image from "next/image";
import { Box, ChartLine, Calendar, Cloud, Aperture, Workflow, Blocks, Hexagon, Layers } from "lucide-react";

const companies = [
  { name: "Cloudix", Icon: Cloud },
  { name: "Pulseway", Icon: Aperture },
  { name: "DataVinci", Icon: Workflow },
  { name: "SolidState", Icon: Blocks },
  { name: "Lightbox", Icon: Hexagon },
  { name: "LayerOps", Icon: Layers },
];

const avatars = ["/ai.webp", "/aii.jpg", "/aiii.jpg", "/aiiii.webp", "/hero-person.png"];
 const card = "flex min-h-64 flex-col rounded-2xl p-13 sm:min-h-80 xl:p-6";
const icon = "mb-auto grid size-14 place-items-center rounded-xl bg-white";
const value = "mt-2 text-4xl font-medium tracking-tight";
const label = "mt-8 text-sm font-medium";
const text = "text-sm leading-relaxed sm:text-base";

export default function StatsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 text-gray-900 sm:px-6 sm:py-12">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <article className={`${card} bg-indigo-50`}>
          <span className={`${icon} text-indigo-600`}>
            <Box className="size-8" aria-hidden="true" />
          </span>
          <p className={label}>Solutions</p>
          <h3 className={value}>25+</h3>
          <p className={`${text} mt-6`}>End-to-end solutions<br />tailored to your needs</p>
        </article>

        <article className={`${card} bg-lime-300`}>
          <span className={icon}>
            <ChartLine className="size-6" aria-hidden="true" />
          </span>
          <p className={label}>Client satisfaction</p>
          <h3 className={value}>98%</h3>
          <p className={`${text} mt-2`}>Average satisfaction<br />across all projects</p>
          <div className="mt-3 flex -space-x-2">
            {avatars.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt={`Client ${i + 1}`}
                width={32}
                height={32}
                className="size-8 rounded-full border-2 border-white object-cover"
              />
            ))}
          </div>
        </article>

        <article className={`${card} relative min-h-80 justify-end overflow-hidden bg-blue-200`}>
          <Image
            src="/stat.png"
            alt="Office building"
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
         <div className="absolute bottom-4 left-4 rounded-2xl bg-indigo-600 px-5 py-4 text-white">
            <h3 className="text-4xl font-medium">150+</h3>
            <p className="mt-1 text-sm leading-snug">Successful<br />transformations</p>
          </div>
        </article>

        <article className={`${card} bg-gray-100`}>
             <span className={icon}>
               <Calendar className="size-6" strokeWidth={1.5} aria-hidden="true" />
             </span>
             <p className="mb-11 text-xs font-medium xl:text-sm">Years of experience</p>
             <h3 className="mb-10 text-4xl font-normal tracking-tight">12+</h3>
             <p className="mts-5 text-sm leading-6">Helping businesses<br />navigate change</p>
           </article>
      </div>

      <ul className="mt-8 grid grid-cols-2 justify-items-center gap-6 border-t border-gray-100 pt-8 text-sm text-gray-500 sm:mt-12 sm:grid-cols-3 sm:text-base lg:flex lg:justify-between lg:px-6">
        {companies.map(({ name, Icon }) => (
          <li key={name} className="flex items-center gap-2">
            <Icon className="size-5" aria-hidden="true" />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}