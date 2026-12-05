"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BOOK_PATH } from "@/lib/site";
import SwipeRow from "./SwipeRow";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps = [
  {
    n: "01",
    title: "Make sense of where you are",
    body: "On a free discovery call, we’ll unpack what’s feeling difficult for you, and we’ll work out what you need most right now.",
    img: "/img/notebooks.jpg",
    alt: "Notebooks, a pen and a cup of tea on a dark desk",
  },
  {
    n: "02",
    title: "Identify the way forward",
    body: "I’ll come up with a bespoke plan to turn the big, overwhelming challenges into clear, manageable steps. The timing and budget can be arranged to accommodate your needs.",
    img: "/img/books.jpg",
    alt: "A stack of old books on a wooden table",
  },
  {
    n: "03",
    title: "Make progress with confidence",
    body: "You’ll get a clearer sense of what you’re doing, how to do it without feeling overwhelmed, and how to keep moving towards outcomes that feel meaningful to you and the causes and communities you care about.",
    img: "/img/harbour.jpg",
    alt: "Nisan smiling by a sunny harbour full of sailing boats",
  },
];

export default function Steps() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = root.current!.querySelector<HTMLElement>(".s-track")!;
        const dist = () => track.scrollWidth - window.innerWidth;
        const tween = gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: ".s-pin",
            start: "top top",
            end: () => "+=" + dist(),
            scrub: 0.8,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
        gsap.to(".s-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: ".s-pin", start: "top top", end: () => "+=" + dist(), scrub: true },
        });
        gsap.utils.toArray<HTMLElement>(".s-card-img").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -10 },
            {
              xPercent: 10,
              ease: "none",
              scrollTrigger: { trigger: img, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            }
          );
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="work" className="relative bg-green text-paper">
      <div className="s-pin relative overflow-hidden py-[clamp(88px,10vw,120px)] lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0">
        <div className="s-track flex flex-col gap-10 lg:gap-14 px-[clamp(20px,4vw,56px)] lg:w-max lg:flex-row lg:items-stretch lg:gap-8 lg:pl-[max(clamp(20px,4vw,56px),calc((100vw-1360px)/2+56px))] lg:pr-[10vw]">
          <div className="flex shrink-0 flex-col justify-between lg:w-[min(38vw,520px)] lg:py-6">
            <div>
              <p className="eyebrow mb-8 text-sand/70">Here&rsquo;s how we can work together</p>
              <h2 className="serif text-[clamp(44px,5.4vw,84px)] font-[330] leading-[0.98] tracking-[-0.025em]">
                Three steps, <span className="serif-i text-red">at your pace.</span>
              </h2>
            </div>
            <div className="mt-10 lg:mt-0">
              <p className="max-w-[400px] text-[17px] leading-[1.7] text-paper/70">
                Whether you&rsquo;re designing your research project, writing your thesis, planning fieldwork,
                applying for funding, preparing to publish, or presenting your work — you don&rsquo;t have to
                navigate it alone.
              </p>
              <a href={BOOK_PATH} className="btn btn-light mt-8">
                Start with a free call <span className="arrow">→</span>
              </a>
            </div>
          </div>

          <SwipeRow contents tone="light" label="Three steps" className="lg:contents">
          {steps.map((s) => (
            <article
              key={s.n}
              className="group grid shrink-0 overflow-hidden rounded-[24px] bg-[#4a40a3] lg:h-[min(72svh,640px)] lg:w-[min(64vw,880px)] lg:grid-cols-2"
            >
              <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto">
                <div className="s-card-img absolute inset-[-12%]">
                  <Image src={s.img} alt={s.alt} fill sizes="(min-width:1024px) 440px, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
              </div>
              <div className="flex flex-col justify-between p-8 md:p-10">
                <span className="serif text-[clamp(72px,8vw,128px)] font-[300] leading-none text-red">{s.n}</span>
                <div>
                  <h3 className="serif text-[clamp(28px,2.6vw,40px)] font-[350] leading-[1.08] tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-5 text-[16px] leading-[1.7] text-paper/70">{s.body}</p>
                </div>
              </div>
            </article>
          ))}
          </SwipeRow>
        </div>

        <div className="wrap mt-10 hidden lg:block">
          <div className="h-px w-full bg-paper/15">
            <div className="s-progress h-px origin-left scale-x-0 bg-red" />
          </div>
        </div>
      </div>
    </section>
  );
}
