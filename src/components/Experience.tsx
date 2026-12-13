"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, motion } from "motion/react";
import { MaskHeading, Reveal } from "./Reveal";
import SwipeRow from "./SwipeRow";

function Count({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease: [0.16, 1, 0.3, 1], onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {prefix}
      {v}
      {suffix}
    </span>
  );
}

const items = [
  {
    big: <Count to={200} prefix="£" suffix="k+" />,
    text: "Competitive research funding secured",
  },
  {
    big: <span className="serif-i">Award-winning</span>,
    text: "Routledge monograph, winner of the 2026 Serbest Best Book Award, alongside journal articles, book chapters, and policy reports",
  },
  {
    big: <>International</>,
    text: "Research and fieldwork experience across countries and contexts",
  },
  {
    big: <>Permanent</>,
    text: "Academic position and experience in teaching and mentoring",
  },
];

export default function Experience() {
  return (
    <section className="relative py-[clamp(96px,13vw,190px)]">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-8 text-red">Experience</p>
            <MaskHeading
              className="serif text-[clamp(38px,4.6vw,68px)] font-[350] leading-[1.02] tracking-[-0.02em]"
              lines={[<>My experience</>, <>includes</>]}
            />
          </div>
          <Reveal className="text-[18px] leading-[1.7] text-ink/80 lg:col-span-6 lg:col-start-7 lg:pt-14">
            But what helped me to achieve all this was guidance I received from people who had been through
            similar experiences and were a few steps ahead — people who could help me take a breath, see my
            work more clearly, and recognise its worth and how to move my career forward.
          </Reveal>
        </div>

        <SwipeRow bp="md" className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 md:mt-16 lg:grid-cols-4 max-md:rounded-none max-md:border-0 max-md:bg-transparent">
          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
              className="group relative flex min-h-[230px] flex-col max-md:rounded-[20px] max-md:border max-md:border-line md:min-h-[300px] justify-between overflow-hidden bg-paper p-8 transition-colors duration-500 hover:bg-green hover:text-paper"
            >
              <span className="serif-i text-[18px] text-red">0{i + 1}</span>
              <div>
                <p className="serif text-[clamp(32px,2.7vw,42px)] font-[350] leading-none tracking-tight">{it.big}</p>
                <p className="mt-5 text-[15px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-paper/70">
                  {it.text}
                </p>
              </div>
              <span className="absolute right-8 top-8 h-2 w-2 rounded-full bg-red transition-transform duration-500 group-hover:scale-[3]" />
            </motion.div>
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}
