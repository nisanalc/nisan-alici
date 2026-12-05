"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Reveal } from "./Reveal";
import SwipeRow from "./SwipeRow";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const statement =
  "You care deeply about your work. But figuring out how to do it in an unfamiliar institution and culture can feel overwhelming.";

const paras = [
  "You’re doing meaningful research and you want to have an impact on your field. But sometimes you’re not sure where to start, what’s expected of you, or what to do next.",
  "Maybe you’re navigating a new academic system in a culture or language that’s not your own. Maybe you’re starting or finishing a PhD, or trying to find your feet as an early-career academic. You’re figuring out research, writing, publishing, funding, teaching, networking, or presenting your work – often without a clear roadmap.",
  "When something feels too big or unfamiliar, it’s easy to get stuck. You procrastinate, feel anxious or guilty, and you start wondering whether you’re good enough to survive (or thrive) in this space.",
  "And if you’re doing all of this in a new country, away from your usual support network, there can be even more to carry.",
];

export default function Problem() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".pw",
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: ".p-statement", start: "top 80%", end: "bottom 45%", scrub: true },
          }
        );
        gsap.fromTo(
          ".p-img",
          { scale: 1.25 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: ".p-grid", start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative py-[clamp(96px,14vw,200px)]">
      <div className="wrap">
        <p className="eyebrow mb-10 text-red">Sound familiar?</p>
        <h2 className="p-statement serif max-w-[1180px] text-[clamp(32px,4.8vw,72px)] font-[350] leading-[1.06] tracking-[-0.02em]">
          {statement.split(" ").map((w, i) => (
            <span key={i} className="pw inline-block whitespace-pre">
              {w}{" "}
            </span>
          ))}
        </h2>

        <div className="p-grid mt-[clamp(48px,9vw,140px)] grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
             <div className="relative aspect-[16/11] overflow-hidden rounded-[22px] lg:aspect-[4/5]">
              <Image
                src="/img/library-hall.jpg"
                alt="A quiet heritage library with wooden desks and tall shelves"
                fill
                sizes="(min-width:1024px) 40vw, 92vw"
                className="p-img object-cover"
              />
             </div>
            </div>
          </div>
          <div className="flex min-w-0 flex-col justify-center lg:col-span-6 lg:col-start-7">
            <SwipeRow as="ol" className="space-y-10">
              {paras.map((p, i) => (
                <Reveal as="li" key={i} className="grid grid-cols-[48px_1fr] gap-4 border-t border-line pt-8 max-lg:grid-cols-1 max-lg:content-start max-lg:gap-3 max-lg:rounded-[20px] max-lg:border max-lg:bg-paper-2/70 max-lg:p-6">
                  <span className="serif-i text-[22px] text-red">0{i + 1}</span>
                  <p className="text-[18px] leading-[1.7] text-ink/85">{p}</p>
                </Reveal>
              ))}
            </SwipeRow>
            <Reveal className="mt-10 lg:mt-14 rounded-[22px] bg-green p-8 text-paper md:p-10">
              <p className="serif text-[clamp(24px,2.4vw,32px)] font-[350] leading-[1.25]">
                You don&rsquo;t need to figure everything out alone.{" "}
                <span className="serif-i text-sand">
                  Sometimes you just need someone to help you make sense of it, break it down, and find a way
                  forward.
                </span>
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
