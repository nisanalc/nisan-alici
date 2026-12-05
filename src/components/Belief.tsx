"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BOOK_PATH } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Belief() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: () => (window.innerWidth < 1024 ? "+=70%" : "+=140%"), scrub: 0.8, pin: ".b-pin" },
        });
        tl.fromTo(
          ".b-frame",
          { clipPath: "inset(22% 30% 22% 30% round 28px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut", duration: 1 }
        )
          .fromTo(".b-img", { scale: 1.35 }, { scale: 1, ease: "power2.inOut", duration: 1 }, 0)
          .fromTo(".b-shade", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.45)
          .fromTo(".b-line", { yPercent: 110 }, { yPercent: 0, stagger: 0.08, duration: 0.4, ease: "power3.out" }, 0.6)
          .fromTo(".b-sub", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3 }, 0.95);
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative bg-paper">
      <div className="b-pin relative h-[100svh] overflow-hidden">
        <div className="b-frame absolute inset-0 overflow-hidden">
          <Image
            src="/img/library-lamps.jpg"
            alt="An empty library with wooden shelves and green reading lamps"
            fill
            sizes="100vw"
            className="b-img object-cover"
          />
          <div className="b-shade absolute inset-0 bg-gradient-to-t from-[#1f1950]/90 via-[#1f1950]/55 to-[#1f1950]/30" />
        </div>

        <div className="wrap relative flex h-full flex-col justify-end pb-[12vh] text-paper">
          <p className="b-sub eyebrow mb-6 text-sand">That&rsquo;s what coaching can do for you</p>
          <h2 className="serif max-w-[1100px] text-[clamp(38px,6vw,96px)] font-[330] leading-[1] tracking-[-0.025em]">
            <span className="line-mask"><span className="b-line block">You already have more</span></span>
            <span className="line-mask"><span className="b-line block">knowledge and skills</span></span>
            <span className="line-mask">
              <span className="b-line block">
                than you <span className="serif-i text-sand">might think.</span>
              </span>
            </span>
          </h2>
          <div className="b-sub mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[560px] text-[17px] leading-[1.7] text-paper/80">
              Coaching is a supportive space to make sense of where you are, draw on the skills you already
              have, and find a way forward that feels manageable, meaningful, and joyful. I can help you
              recognise it, use it, and move towards success that feels truly your own.
            </p>
            <a href={BOOK_PATH} className="btn btn-light shrink-0 self-start md:self-auto">
              Schedule a call <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
