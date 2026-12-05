"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Reveal } from "./Reveal";
import MobileMore from "./MobileMore";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const lead =
  "Nisan has had a significant positive impact on my confidence and professional growth through her consistent encouragement and support.";

export default function Testimonial() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".tw",
          { opacity: 0.15 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: ".t-lead", start: "top 80%", end: "bottom 50%", scrub: true },
          }
        );
        gsap.fromTo(
          ".t-mark",
          { rotate: -20, scale: 0.6, opacity: 0 },
          {
            rotate: 0,
            scale: 1,
            opacity: 1,
            ease: "back.out(1.6)",
            duration: 1.2,
            scrollTrigger: { trigger: root.current, start: "top 70%" },
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-paper-2 py-[clamp(96px,13vw,190px)]">
      <div className="wrap relative">
        <span
          aria-hidden
          className="t-mark serif-i pointer-events-none absolute -top-16 left-[clamp(4px,3vw,40px)] select-none text-[clamp(160px,22vw,320px)] leading-none text-red/90"
        >
          &ldquo;
        </span>
        <figure className="relative mx-auto max-w-[1080px] pt-20">
          <blockquote>
            <p className="t-lead serif text-[clamp(28px,3.6vw,54px)] font-[350] leading-[1.15] tracking-[-0.015em]">
              {lead.split(" ").map((w, i) => (
                <span key={i} className="tw inline-block whitespace-pre">
                  {w}{" "}
                </span>
              ))}
            </p>
            <MobileMore className="mt-10 grid gap-8 text-[17px] leading-[1.75] text-ink/75 md:mt-12 md:grid-cols-2" more={<>
              <Reveal as="p" delay={0.08}>
                What I particularly appreciate is the balance she maintains. She always makes her belief in me
                clear, yet never overwhelms me. She creates a sense of trust and support. This gives me the
                confidence to take on new challenges. I am grateful for the role she has played in my
                professional development.
              </Reveal>
            </>}>
              <Reveal as="p">
                She has an exceptional ability to motivate me in a constructive way, rather than making me feel
                pressured. She has encouraged me to pursue opportunities that I might otherwise have
                overlooked. She has expressed genuine confidence in my abilities. She has helped me see my own
                potential. She has also taken the initiative to identify opportunities for me, providing
                practical support in developing applications and proposals.
              </Reveal>
            </MobileMore>
          </blockquote>
          <Reveal>
            <figcaption className="mt-12 flex items-center gap-4">
              <span className="h-px w-12 bg-red" />
              <span className="eyebrow text-muted">Consultant and legal scholar</span>
            </figcaption>
          </Reveal>
        </figure>
      </div>
    </section>
  );
}
