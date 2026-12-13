"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MaskHeading, Reveal, ImageReveal } from "./Reveal";
import MobileMore from "./MobileMore";

const facts = [
  ["Lecturer in Social Sciences", "University of Derby"],
  ["Research Associate", "SOAS, University of London"],
  ["PhD in Transitional Justice", "Ulster University, Belfast"],
  ["Co-founder", "DEMOS Research Collective"],
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const rot = useTransform(scrollYProgress, [0, 1], [-6, 4]);

  return (
    <section ref={ref} id="about" className="relative py-[clamp(96px,13vw,190px)]">
      <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-5">
          <ImageReveal className="aspect-[4/5] w-full max-w-[480px] sm:aspect-[733/1072] rounded-t-[999px] rounded-b-[22px]">
            <Image
              src="/img/graduation.jpg"
              alt="Nisan in red doctoral robes and cap, smiling in front of a painting"
              fill
              sizes="(min-width:1024px) 480px, 92vw"
              className="object-cover"
            />
          </ImageReveal>

          {/* book card */}
          <motion.div
            style={{ y, rotate: rot }}
            className="absolute -bottom-10 right-0 w-[210px] rounded-[14px] bg-red p-5 text-paper shadow-[0_30px_60px_-25px_rgba(10,127,136,.6)] sm:right-[6%] lg:-right-6"
          >
            <p className="eyebrow text-[10px] text-paper/70">Routledge · 2025</p>
            <p className="serif mt-3 text-[19px] leading-[1.15]">
              Transitional Justice and the Kurdish Conflict
            </p>
            <p className="serif-i mt-2 text-[14px] text-paper/80">A Grassroots Approach</p>
            <p className="mt-5 flex items-center gap-2 text-[12px] text-paper/90">
              <span className="text-sand">✦</span> Winner, 2026 Serbest Best Book Award
            </p>
          </motion.div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow mb-8 text-red">About me</p>
          <MaskHeading
            className="serif text-[clamp(38px,4.6vw,68px)] font-[350] leading-[1.02] tracking-[-0.02em]"
            lines={[
              <>London-based.</>,
              <>
                Istanbul <span className="serif-i text-red">at heart.</span>
              </>,
            ]}
          />
          <MobileMore className="mt-10 flex flex-col gap-6 text-[18px] leading-[1.75] text-ink/80" more={<>
            <Reveal as="p">
              I hold a PhD in Transitional Justice from Ulster University in Belfast, and I am particularly
              interested in community-based approaches to justice and social transformation. In 2025 I
              published my award-winning monograph, <em>Transitional Justice and the Kurdish Conflict: A
              Grassroots Approach</em>, with Routledge. Alongside my academic work, I co-founded the DEMOS
              Research Collective, where I have been involved in international research on peace, gender and
              justice, managed research teams, and mentored students and other researchers.
            </Reveal>
            <Reveal as="p">
              Before moving to London with my husband and our cat Mero, I lived in Spain, Belgium and Northern
              Ireland. Studying and working across so many countries taught me how much the right support can
              change things, and it is why I now coach international researchers who are finding their way in
              a new academic system.
            </Reveal>
          </>}>
            <Reveal as="p">
              I am a London-based Lecturer in Social Sciences at the University of Derby and a Research
              Associate at SOAS. Although I have lived outside Turkey since 2015, I still call Istanbul home.
            </Reveal>
          </MobileMore>

          <dl className="mt-12 grid grid-cols-2 border-t border-line">
            {facts.map(([a, b], i) => (
              <Reveal key={a} delay={i * 0.05} className="group border-b border-line py-4 pr-3 odd:pr-4 even:border-l even:pl-4 sm:py-5 sm:odd:pr-6 sm:even:pl-6">
                <dt className="font-medium transition-colors group-hover:text-red">{a}</dt>
                <dd className="text-[15px] text-muted">{b}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
