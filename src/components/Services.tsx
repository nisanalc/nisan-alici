"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { MaskHeading, Reveal } from "./Reveal";
import SwipeRow from "./SwipeRow";

type Service = { title: string; desc: string; note: string; ticks: [string, string] };

const services: Service[] = [
  {
    title: "Research design",
    desc: "Turning a big, blurry idea into a question you can actually answer.",
    note: "Start with the question you can’t stop thinking about. We’ll shape it into something researchable.",
    ticks: ["A clear research question", "A realistic plan and timeline"],
  },
  {
    title: "Thesis writing",
    desc: "Structure, momentum and a voice that sounds like you.",
    note: "A thesis is written one honest page at a time. Let’s find a rhythm that works for you.",
    ticks: ["A chapter map you trust", "Writing habits that stick"],
  },
  {
    title: "Fieldwork",
    desc: "Planning, ethics and staying steady when things don’t go to plan.",
    note: "The field rarely matches the proposal, and that’s fine. We plan for the surprises.",
    ticks: ["Access and ethics, sorted", "A plan B you feel calm about"],
  },
  {
    title: "Funding applications",
    desc: "Making the case for your work in the language funders expect.",
    note: "Funders want to believe in you as much as in the project. We’ll make both visible.",
    ticks: ["A sharper, fundable story", "Feedback before you submit"],
  },
  {
    title: "Publishing",
    desc: "Choosing the right journal, framing the argument, handling reviewers.",
    note: "Reviewer 2 is not the end of the world. Promise.",
    ticks: ["The right venue for your paper", "A calm response to reviews"],
  },
  {
    title: "Presenting your work",
    desc: "Conference talks, job talks and vivas without the dread.",
    note: "You know this material better than anyone in the room. Let’s help them see it.",
    ticks: ["A talk with a clear arc", "Answers for the hard questions"],
  },
  {
    title: "Teaching",
    desc: "Finding your feet in the seminar room and lecture hall.",
    note: "Good teaching starts with being yourself in front of the room.",
    ticks: ["Session plans that breathe", "Confidence with new cohorts"],
  },
  {
    title: "Networking",
    desc: "Building real relationships in a system that rarely explains its rules.",
    note: "Networking is just finding your people. Small, genuine steps count.",
    ticks: ["A few meaningful connections", "Emails you’ll actually send"],
  },
  {
    title: "Early-career paths",
    desc: "Postdocs, permanent posts and what comes next, inside or outside academia.",
    note: "There is more than one good path. Let’s map yours.",
    ticks: ["A realistic read on your options", "A CV and application that fit the role"],
  },
  {
    title: "Master’s and PhD applications",
    desc: "Turning your interests into a clear, confident application, wherever you apply.",
    note: "You don’t need to have it all figured out yet. We’ll find the programmes, the supervisors and the story that fit you.",
    ticks: ["A shortlist of programmes and supervisors", "A research proposal with direction"],
  },
];

function Card({ s, i, active, onActive }: { s: Service; i: number; active: boolean; onActive: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);

  return (
    <li
      ref={ref}
      className={`glass rounded-[26px] p-7 transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] md:p-8 lg:min-h-[34svh] lg:flex lg:flex-col lg:justify-center ${
        active ? "glass-active lg:scale-100 lg:opacity-100" : "lg:scale-[.96] lg:opacity-55"
      }`}
    >
      <div className="flex items-start justify-between gap-6">
        <span className="serif-i text-[17px] text-red">{String(i + 1).padStart(2, "0")}</span>
        <span
          className={`h-2.5 w-2.5 rounded-full transition-colors duration-500 ${active ? "bg-red" : "bg-ink/15"}`}
          aria-hidden
        />
      </div>
      <h3 className="serif mt-4 text-[clamp(28px,2.6vw,38px)] font-[350] leading-[1.05] tracking-tight">{s.title}</h3>
      <p className="mt-3 max-w-[460px] text-[16px] leading-[1.65] text-ink/75">{s.desc}</p>
      {/* on small screens the notebook is hidden, so show the note inline */}
      <p className="serif-i mt-5 border-l-2 border-amber pl-4 text-[17px] leading-snug text-green lg:hidden">{s.note}</p>
    </li>
  );
}

function Notebook({ active }: { active: number }) {
  const reduce = useReducedMotion();
  const s = services[active];
  return (
    <div className="relative mx-auto w-full max-w-[460px]" style={{ perspective: 1600 }}>
      {/* stacked pages behind */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-[2deg] rounded-[18px] bg-paper-2 shadow-[0_20px_60px_-30px_rgba(25,81,163,.45)]" />
      <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-1 rounded-[18px] bg-[#f8fafc]" />

      <div className="notebook relative aspect-[4/5] overflow-hidden rounded-[18px] bg-[#ffffff] shadow-[0_30px_80px_-35px_rgba(25,81,163,.55)]">
        {/* spiral */}
        <div className="absolute left-0 top-0 z-20 flex h-full w-9 flex-col justify-evenly py-6" aria-hidden>
          {Array.from({ length: 12 }).map((_, k) => (
            <span key={k} className="ml-3 h-3 w-3 rounded-full bg-paper-2 shadow-[inset_0_1px_2px_rgba(19,37,77,.35)]" />
          ))}
        </div>
        <div className="absolute inset-y-0 left-12 z-10 w-px bg-red/35" aria-hidden />

        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={active}
            className="notebook-lines absolute inset-0 bg-[#ffffff] pl-[4.25rem] pr-8 pt-10 pb-8"
            style={{ transformOrigin: "left center", backfaceVisibility: "hidden" }}
            initial={reduce ? { opacity: 0 } : { rotateY: 75, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { rotateY: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { rotateY: -95, opacity: 0, zIndex: 5 }}
            transition={{ duration: reduce ? 0.2 : 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between text-[12px] uppercase tracking-[0.18em] text-muted">
              <span>Notes</span>
              <span>
                {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
              </span>
            </div>
            <p className="serif-i mt-8 text-[clamp(30px,2.8vw,42px)] leading-[1.05] text-green">{s.title}</p>
            <svg className="mt-2 h-3 w-40 text-amber" viewBox="0 0 160 12" fill="none" aria-hidden>
              <path d="M2 8c30-6 60-6 90-2s45 2 66-3" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
            <p className="serif mt-7 text-[19px] leading-[2rem] text-ink/85">{s.note}</p>
            <ul className="mt-6 space-y-2 text-[16px] leading-[2rem] text-ink/80">
              {s.ticks.map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-red" fill="none" aria-hidden>
                    <path d="M3 10.5l4.2 4L17 5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" aria-label="Areas I coach in" className="relative isolate overflow-clip py-[clamp(96px,12vw,170px)]">
      {/* soft colour fields for the glass to sit on */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-40 top-[12%] h-[520px] w-[520px] rounded-full bg-green-2/45 blur-[110px]" />
        <div className="absolute right-[-10%] top-[40%] h-[480px] w-[480px] rounded-full bg-amber/50 blur-[110px]" />
        <div className="absolute bottom-[5%] left-[30%] h-[380px] w-[380px] rounded-full bg-orange/35 blur-[110px]" />
      </div>

      <div className="wrap">
        <div className="max-w-[720px]">
          <p className="eyebrow mb-8 text-red">Areas I coach in</p>
          <MaskHeading
            className="serif text-[clamp(38px,4.6vw,68px)] font-[350] leading-[1.02] tracking-[-0.02em]"
            lines={[<>Wherever you are stuck,</>, <span key="b" className="serif-i text-red">we start there.</span>]}
          />
          <Reveal>
            <p className="mt-6 max-w-[520px] text-[18px] leading-[1.6] text-ink/75">
              For international graduate students and early-career researchers.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <Reveal>
                <Notebook active={active} />
              </Reveal>
            </div>
          </div>

          <SwipeRow as="ol" contents label="Areas I coach in" className="flex flex-col gap-6 lg:col-span-7 lg:gap-8 lg:py-[8svh]">
            {services.map((s, i) => (
              <Card key={s.title} s={s} i={i} active={active === i} onActive={setActive} />
            ))}
          </SwipeRow>
        </div>
      </div>
    </section>
  );
}
