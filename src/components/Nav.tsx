"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { CALENDLY, NAV_LINKS as links } from "@/lib/site";

// Hash links stay plain <a> so the smooth-scroll handler can take them;
// page links use <Link> for client-side navigation.
function NavLink({ href, ...rest }: React.ComponentProps<"a"> & { href: string }) {
  return href.startsWith("/#") ? <a href={href} {...rest} /> : <Link href={href} {...rest} />;
}

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > 400);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden && !open ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1], delay: hidden ? 0 : 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,border-color] duration-500 ${
          scrolled && !open
            ? "border-b border-line/70 bg-paper/80 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="wrap flex h-[76px] items-center justify-between">
          <Link href="/" className="group flex items-baseline gap-2" aria-label="Dr Nisan Alıcı, home">
            <span className="serif text-[22px] leading-none tracking-tight">Nisan Alıcı</span>
            <span className="serif-i text-[15px] text-red transition-transform duration-500 group-hover:-rotate-6">
              PhD
            </span>
          </Link>


          <div className="flex items-center gap-3">
            <nav className="mr-5 hidden items-center gap-8 lg:flex" aria-label="Main">
              {links.map((l) => (
                <NavLink key={l.href} href={l.href} className="u-link text-[15px] text-ink/80 hover:text-ink">
                  {l.label}
                </NavLink>
              ))}
            </nav>
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener"
              className="btn btn-red hidden !h-11 !px-5 !text-[14px] sm:inline-flex"
            >
              Book a free call
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-ink/20 lg:hidden"
            >
              <span
                className={`absolute h-px w-5 bg-ink transition-transform duration-300 ${
                  open ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                className={`absolute h-px w-5 bg-ink transition-transform duration-300 ${
                  open ? "-rotate-45" : "translate-y-[4px]"
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-paper pt-[96px] lg:hidden"
          >
            <nav className="wrap flex flex-col gap-2" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.5 }}
                  className="serif border-b border-line py-4 text-[40px] leading-none"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="wrap mt-auto pb-10">
              <a href={CALENDLY} target="_blank" rel="noopener" className="btn btn-red w-full justify-center">
                Book a free call
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
