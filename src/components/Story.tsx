"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MaskHeading, Reveal, ImageReveal } from "./Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Places from the About text. Istanbul is home, London is now; the middle
// order follows the wording on the original site.
const stops = [
  { name: "Istanbul", x: 60, y: 120 },
  { name: "Spain", x: 300, y: 60 },
  { name: "Belgium", x: 540, y: 140 },
  { name: "Belfast", x: 780, y: 50 },
  { name: "London", x: 1020, y: 120 },
];

const pathD =
  "M60,120 C150,120 200,60 300,60 S440,140 540,140 S680,50 780,50 S940,120 1020,120";

export default function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const path = root.current!.querySelector<SVGPathElement>(".route")!;
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ".route-wrap", start: "top 75%", end: "bottom 35%", scrub: 0.6 },
        });
        tl.to(path, { strokeDashoffset: 0, ease: "none", duration: 1 });
        gsap.utils.toArray<SVGGElement>(".stop").forEach((s, i) => {
          tl.fromTo(
            s,
            { opacity: 0, scale: 0.4, transformOrigin: "center" },
            { opacity: 1, scale: 1, duration: 0.12, ease: "back.out(2)" },
            i * 0.22
          );
        });

        gsap.to(".plane-img", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="story" className="relative overflow-hidden bg-green py-[clamp(96px,13vw,190px)] text-paper">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="eyebrow mb-8 text-sand/80">My story</p>
          <MaskHeading
            className="serif text-[clamp(38px,5vw,76px)] font-[330] leading-[1.02] tracking-[-0.02em]"
            lines={[
              <>I know what it&rsquo;s like</>,
              <>to need guidance</>,
              <>
                and <span className="serif-i text-sand">not find it.</span>
              </>,
            ]}
          />
          <div className="mt-10 max-w-[540px] space-y-6 text-[18px] leading-[1.7] text-paper/80">
            <Reveal as="p">
              I&rsquo;ve moved countries several times to pursue my passion for research, and I know how
              overwhelming academic work can feel — especially when you&rsquo;re navigating unfamiliar
              expectations, a new environment, or a task that seems far bigger than you know how to tackle.
            </Reveal>
            <Reveal as="p" delay={0.05}>
              I&rsquo;ve also learned how much the right support can change things. Throughout my academic
              career, I&rsquo;ve worked across research, teaching, and international fieldwork, and I&rsquo;ve
              supported students and colleagues as they developed their scholarship, pursued career
              opportunities, and shared their work.
            </Reveal>
          </div>
        </div>

        <div className="relative lg:col-span-5 lg:col-start-8">
          <ImageReveal className="aspect-[9/14] w-full max-w-[440px] rounded-[22px] lg:ml-auto">
            <Image
              src="/img/writing.jpg"
              alt="Nisan writing in a notebook at a café table with a cup of coffee"
              fill
              sizes="(min-width:1024px) 440px, 92vw"
              className="object-cover object-[50%_40%]"
            />
          </ImageReveal>
          <div className="absolute -bottom-10 -left-4 hidden aspect-[4/3] w-[240px] overflow-hidden rounded-[18px] border-[6px] border-green shadow-2xl sm:block lg:-left-20">
            <Image
              src="/img/plane-window.jpg"
              alt="Clouds seen from an aeroplane window"
              fill
              sizes="240px"
              className="plane-img scale-125 object-cover"
            />
          </div>
        </div>
      </div>

      {/* journey line */}
      <div className="route-wrap wrap mt-[clamp(80px,10vw,150px)]">
        <p className="eyebrow mb-6 text-sand/70">Homes along the way</p>
        <ol className="relative ml-2 border-l border-red/70 md:hidden">
          {stops.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 0.06} className="relative pb-7 pl-8 last:pb-0">
              <span
                className={`absolute -left-[7px] top-[9px] h-[13px] w-[13px] rounded-full ${
                  i === stops.length - 1 ? "bg-red" : "bg-paper"
                }`}
              />
              <span className={`serif text-[30px] leading-none ${i === 0 || i === stops.length - 1 ? "serif-i" : ""}`}>
                {s.name}
              </span>
            </Reveal>
          ))}
        </ol>
        <div className="hidden md:block">
          <svg viewBox="0 0 1080 190" className="w-full" role="img" aria-label="Istanbul, Spain, Belgium, Belfast, London">
            <path d={pathD} fill="none" stroke="rgba(244,237,226,.15)" strokeWidth="1.5" strokeDasharray="4 8" />
            <path className="route" d={pathD} fill="none" stroke="var(--red)" strokeWidth="3" strokeLinecap="round" />
            {stops.map((s, i) => (
              <g key={s.name} className="stop">
                <circle cx={s.x} cy={s.y} r={i === stops.length - 1 ? 11 : 7} fill={i === stops.length - 1 ? "var(--red)" : "var(--paper)"} />
                {i === stops.length - 1 && (
                  <circle cx={s.x} cy={s.y} r="20" fill="none" stroke="var(--red)" strokeOpacity=".5">
                    <animate attributeName="r" values="12;26;12" dur="2.6s" repeatCount="indefinite" />
                    <animate attributeName="stroke-opacity" values=".7;0;.7" dur="2.6s" repeatCount="indefinite" />
                  </circle>
                )}
                <text
                  x={s.x}
                  y={s.y < 100 ? s.y - 22 : s.y + 38}
                  textAnchor="middle"
                  className="fill-paper"
                  style={{ fontFamily: "var(--font-fraunces)", fontSize: 24, fontStyle: i === 0 || i === stops.length - 1 ? "italic" : "normal" }}
                >
                  {s.name}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
