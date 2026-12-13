import type { Metadata } from "next";
import Image from "next/image";
import { ClientsMarquee } from "@/components/clients-marquee";
import { Handwritten } from "@/components/handwritten";
import { LineIcon, type LineIconName } from "@/components/line-icons";
import { Reveal } from "@/components/reveal";
import { TeamSection } from "@/components/team-section";
import { site } from "@/data/site";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
};

type Point = { icon: LineIconName; title: string; copy: string };

const problems: Point[] = [
  {
    icon: "layers",
    title: "Fragmented process",
    copy: "Dealing with multiple vendors for creative, production and post slows things down and creates inconsistency.",
  },
  {
    icon: "clock",
    title: "Time & execution pressure",
    copy: "Tight timelines, shifting needs and the need for high-quality content, fast.",
  },
  {
    icon: "target",
    title: "Content that doesn't land",
    copy: "Content that looks good but doesn't fit the brand, the audience or the bigger picture.",
  },
];

const solutions: Point[] = [
  {
    icon: "bulb",
    title: "Creative development",
    copy: "Concepts, treatments and visual direction built for your brand.",
  },
  {
    icon: "camera",
    title: "Full production",
    copy: "Directing, cinematography, crew and equipment, all in-house.",
  },
  {
    icon: "sliders",
    title: "Post-production",
    copy: "Editing, color, sound and finishing that brings the vision together.",
  },
  {
    icon: "stack",
    title: "Content packages",
    copy: "Versatile deliverables for campaigns, social and always-on content.",
  },
];

const values: { icon: LineIconName; label: string }[] = [
  { icon: "bolt", label: "Creativity with purpose" },
  { icon: "people", label: "A collaborative mindset" },
  { icon: "diamond", label: "Differentiation that matters" },
  { icon: "trend", label: "Long-term partnerships" },
];

/** The three service posters, shown beside the mission. */
const servicePosters = [
  { src: "/media/posters/creative.jpg", alt: "Creative: strategy, stories, and ideas with purpose." },
  { src: "/media/posters/pre-production.jpg", alt: "Pre-production: every detail planned before the camera rolls." },
  { src: "/media/posters/production.jpg", alt: "Production: turning vision into moving images." },
] as const;

const heroStills = ["/media/bts/b12.jpg", "/media/bts/b11.jpg", "/media/bts/b16.jpg"] as const;
const faces = team.filter((member) => member.image);

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="font-display text-xl tracking-[0.18em] text-signal uppercase md:text-2xl">
      {children}
    </p>
  );
}

export default function AboutPage() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero: copy on the left, the crew at work bleeding off the right edge. */}
      <section className="relative overflow-hidden md:min-h-[82svh]">
        <div className="relative flex h-[58svh] gap-1 md:absolute md:inset-y-0 md:right-0 md:left-[34%] md:h-auto">
          {heroStills.map((src, index) => (
            <div key={src} className="relative flex-1 overflow-hidden">
              <Image
                src={src}
                alt={index === 0 ? "The TND crew lining up a shot" : ""}
                fill
                loading="eager"
                fetchPriority={index === 0 ? "high" : undefined}
                sizes="(min-width: 768px) 22vw, 34vw"
                className="object-cover"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-linear-to-t from-canvas via-canvas/20 to-canvas/30 md:bg-linear-to-r md:from-canvas md:via-canvas/35 md:to-canvas/10" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-canvas to-transparent" />
        </div>

        <div className="relative z-10 -mt-24 px-5 pb-16 md:mt-0 md:flex md:min-h-[82svh] md:max-w-[46rem] md:flex-col md:justify-center md:px-8 md:py-24 lg:px-14">
          <Reveal>
            <p className="text-[11px] tracking-[0.32em] text-ink/80 uppercase">About TND</p>
            <h1 className="font-display mt-4 text-[clamp(3.6rem,9vw,8rem)] leading-[0.84] tracking-tight uppercase">
              Tough nature
              <br />
              dominates.
            </h1>
            <Handwritten className="mt-4 block text-4xl md:text-5xl">
              A Creative Production House
            </Handwritten>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-ink/85">
              We turn ideas into powerful visual content, from the first concept to the final cut.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="px-5 md:px-8 lg:px-14">
        {/* The problem */}
        <section className="grid gap-10 border-t border-ink/12 py-16 md:grid-cols-12 md:py-20">
          <Reveal className="md:col-span-4 md:border-r md:border-ink/12 md:pr-10 lg:col-span-3">
            <Eyebrow>The problem</Eyebrow>
            <h2 className="font-display mt-3 text-5xl leading-[0.88] tracking-tight uppercase md:text-6xl">
              What brands are up against
            </h2>
          </Reveal>
          <div className="grid gap-10 sm:grid-cols-3 md:col-span-8 lg:col-span-9 lg:pl-6">
            {problems.map((point, index) => (
              <Reveal key={point.title} delay={index * 0.08}>
                <LineIcon name={point.icon} className="text-ink" />
                <h3 className="font-display mt-5 text-2xl tracking-tight uppercase md:text-[1.7rem]">
                  {point.title}
                </h3>
                <p className="mt-2 leading-relaxed text-mute">{point.copy}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Our solution */}
        <section className="grid gap-10 border-t border-ink/12 py-16 md:grid-cols-12 md:py-20">
          <Reveal className="md:col-span-4 lg:col-span-3">
            <Eyebrow>Our solution</Eyebrow>
            <h2 className="font-display mt-3 text-5xl leading-[0.88] tracking-tight uppercase md:text-6xl">
              A partner from idea to final cut
            </h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 md:col-span-8 lg:col-span-9 xl:grid-cols-4">
            {solutions.map((point, index) => (
              <Reveal key={point.title} delay={index * 0.06} className="h-full">
                <article className="group flex h-full flex-col rounded-lg border border-ink/15 bg-canvas-raised/60 p-6 transition-colors duration-300 hover:border-signal/70">
                  <LineIcon name={point.icon} className="text-signal" />
                  <h3 className="font-display mt-8 text-[1.7rem] leading-[0.95] tracking-tight uppercase">
                    {point.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-mute">{point.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Our mission */}
        <section className="grid items-center gap-10 border-t border-ink/12 py-16 md:grid-cols-12 md:py-20">
          <Reveal className="md:col-span-5 lg:col-span-4">
            <Eyebrow>Our mission</Eyebrow>
            <h2 className="font-display mt-3 text-5xl leading-[0.88] tracking-tight uppercase md:text-7xl">
              What drives us
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/85">
              To create bold, original and effective visual stories that give brands a distinctive
              voice, connect with the right audience, and drive real growth.
            </p>
            <span className="mt-8 block h-0.5 w-16 bg-signal" />
          </Reveal>
          <Reveal className="md:col-span-7 lg:col-span-8" delay={0.08}>
            <ul aria-label="Our services" className="grid grid-cols-3 gap-2 md:gap-4">
              {servicePosters.map((poster) => (
                <li key={poster.src}>
                  <figure className="group relative aspect-[9/16] overflow-hidden rounded-lg border border-ink/10">
                    <Image
                      src={poster.src}
                      alt={poster.alt}
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 768px) 18vw, 32vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </figure>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      </div>

      {/* The TND community: every face from the crew shoot. */}
      <section className="relative overflow-hidden border-t border-ink/12">
        <div className="grid grid-cols-5 gap-px bg-canvas md:absolute md:grid-rows-2 md:inset-y-0 md:right-0 md:left-[30%]">
          {faces.map((member) => (
            <div key={member.image} className="group relative aspect-[2/3] overflow-hidden md:aspect-auto">
              <Image
                src={member.image!}
                alt={`${member.first} ${member.last}`.trim()}
                fill
                sizes="(min-width: 768px) 14vw, 20vw"
                className="object-cover object-[50%_20%] grayscale transition-[filter,transform] duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-canvas from-30% via-canvas/50 via-45% to-transparent to-70% md:block" />
        <div className="relative px-5 py-14 md:flex md:min-h-[38rem] md:max-w-[34rem] md:flex-col md:justify-center md:px-8 md:py-24 lg:px-14">
          <Reveal>
            <Eyebrow>The TND</Eyebrow>
            <h2 className="font-display text-6xl leading-[0.86] tracking-tight uppercase md:text-7xl">
              Community
            </h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-ink/85">
              A collective of directors, producers, creatives, editors and specialists who share
              the same mindset: quality, speed and a real passion for visual storytelling.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our values */}
      <section className="border-y border-ink/12 px-5 py-10 md:px-8 lg:px-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
          <p className="font-display shrink-0 text-2xl tracking-[0.16em] text-signal uppercase lg:border-r lg:border-ink/12 lg:pr-12">
            Our values
          </p>
          <ul className="grid flex-1 grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 md:grid-cols-4">
            {values.map((value) => (
              <li key={value.label} className="flex items-center gap-4">
                <LineIcon name={value.icon} className="h-8 w-8 shrink-0 text-signal" />
                <span className="text-[13px] font-medium tracking-[0.14em] uppercase">
                  {value.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div id="crew">
        <TeamSection full />
      </div>
      <ClientsMarquee />
    </div>
  );
}
