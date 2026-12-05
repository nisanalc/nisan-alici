"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { CALENDLY } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;

const lines: React.ReactNode[] = [
  <>Your work matters.</>,
  <>You don&rsquo;t have to</>,
  <>
    figure it out <span className="serif-i text-red">alone.</span>
  </>,
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-[110px] pb-16 lg:pt-[96px]"
    >
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="eyebrow mb-7 flex items-center gap-3 text-muted"
          >
            <span className="inline-block h-px w-10 bg-red" />
            Academic coaching · London &amp; online
          </motion.p>

          <h1 className="serif text-[clamp(44px,7.4vw,112px)] font-[350] leading-[0.95] tracking-[-0.025em]">
            {lines.map((l, i) => (
              <span key={i} className="line-mask">
                <motion.span
                  className="block"
                  initial={{ y: "110%", rotate: 2 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 1.1, ease, delay: 0.25 + i * 0.12 }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.85 }}
            className="mt-9 max-w-[560px]"
          >
            <p className="text-[18px] leading-relaxed text-ink/85 md:text-[19px]">
              I help international graduate students and early-career academics navigate unfamiliar
              academic systems with confidence, so they can do meaningful work without feeling
              overwhelmed or alone.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              My work particularly supports women, queer academics, and researchers working across
              cultures and borders.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={CALENDLY} target="_blank" rel="noopener" className="btn btn-red">
                Schedule a free call <span className="arrow">→</span>
              </a>
              <a href="#contact" className="btn btn-ghost">
                Send me a message
              </a>
            </div>
          </motion.div>
        </motion.div>

        <div className="relative lg:col-span-5">
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0 round 999px 999px 24px 24px)" }}
            animate={{ clipPath: "inset(0% 0 0 0 round 999px 999px 24px 24px)" }}
            transition={{ duration: 1.5, ease, delay: 0.35 }}
            className="relative mx-auto aspect-[3/4] w-full max-w-[460px] overflow-hidden"
          >
            <motion.div
              style={{ y: imgY }}
              initial={{ scale: 1.3 }}
              animate={{ scale: 1.08 }}
              transition={{ duration: 2.2, ease, delay: 0.35 }}
              className="absolute inset-[-8%]"
            >
              <Image
                src="/img/coast.jpg"
                alt="Green cliffs above a calm blue sea under a wide sky"
                fill
                priority
                sizes="(min-width: 1024px) 460px, 90vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>

          {/* rotating badge */}
          <motion.a
            href={CALENDLY}
            target="_blank"
            rel="noopener"
            aria-label="Book a free discovery call"
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease, delay: 1.3 }}
            whileHover={{ scale: 1.08 }}
            className="absolute -bottom-6 left-0 grid h-[132px] w-[132px] place-items-center rounded-full bg-green text-paper shadow-[0_20px_50px_-20px_rgba(61,52,139,.7)] sm:left-[4%] lg:-left-10"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite]">
              <defs>
                <path id="circ" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
              </defs>
              <text className="fill-paper text-[8.6px] uppercase" textLength="228" lengthAdjust="spacing">
                <textPath href="#circ" textLength="228" lengthAdjust="spacing">
                  Free discovery call · Free discovery call ·
                </textPath>
              </text>
            </svg>
            <span className="serif-i text-[30px] leading-none">↗</span>
          </motion.a>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="wrap mt-16 hidden items-center gap-3 text-muted lg:flex"
      >
        <span className="relative h-10 w-[22px] rounded-full border border-ink/30">
          <motion.span
            animate={{ y: [6, 18, 6] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-red"
          />
        </span>
        <span className="eyebrow">Scroll</span>
      </motion.div>
    </section>
  );
}
