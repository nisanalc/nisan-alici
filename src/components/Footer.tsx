"use client";

import { motion } from "motion/react";
import { CALENDLY, SOCIAL } from "@/lib/site";

export default function Footer() {
  const socials = Object.entries(SOCIAL).filter(([, url]) => url);
  return (
    <footer className="relative overflow-hidden bg-green pt-24 pb-8 text-paper">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <p className="serif max-w-[560px] text-[clamp(26px,2.6vw,36px)] font-[350] leading-[1.2]">
            Your work matters. <span className="serif-i text-sand">You don&rsquo;t have to figure it out alone.</span>
          </p>
          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] text-paper/70" aria-label="Footer">
            <a href="#story" className="u-link hover:text-paper">My story</a>
            <a href="#work" className="u-link hover:text-paper">How we work</a>
            <a href="#about" className="u-link hover:text-paper">About</a>
            <a href="#contact" className="u-link hover:text-paper">Contact</a>
            <a href={CALENDLY} target="_blank" rel="noopener" className="u-link hover:text-paper">Calendly</a>
            {socials.map(([k, url]) => (
              <a key={k} href={url} target="_blank" rel="noopener" className="u-link capitalize hover:text-paper">
                {k}
              </a>
            ))}
          </nav>
        </div>

        <motion.p
          initial={{ y: "40%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden
          className="serif mt-20 whitespace-nowrap text-center text-[clamp(64px,15.5vw,250px)] font-[300] leading-[0.8] tracking-[-0.045em] text-paper"
        >
          Nisan Alıcı<span className="text-red">.</span>
        </motion.p>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-paper/10 pt-6 text-[13px] text-paper/45 md:flex-row">
          <p>© 2026 Dr Nisan Alıcı. Academic coaching, London &amp; online.</p>
          <p>Some photographs: Freepik.</p>
        </div>
      </div>
    </footer>
  );
}
