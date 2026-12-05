"use client";

import { Children, useEffect, useRef, useState } from "react";

/**
 * Below the breakpoint the children become a horizontal, snap-scrolling row
 * with dots; at and above it, `className` lays them out as usual (grid, list…).
 * Set `contents` to make the wrapper disappear on desktop (display: contents),
 * e.g. when the children must stay direct flex items of a parent.
 */
export default function SwipeRow({
  children,
  className = "",
  as: Tag = "div",
  bp = "lg",
  contents = false,
  label,
  tone = "dark",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ol" | "ul" | "dl";
  bp?: "md" | "lg";
  contents?: boolean;
  label?: string;
  tone?: "dark" | "light";
}) {
  const ref = useRef<HTMLElement>(null);
  const count = Children.count(children);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const first = el.firstElementChild as HTMLElement | null;
      if (!first) return;
      const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
      const i = Math.round(el.scrollLeft / Math.max(step, 1));
      setActive(Math.min(count - 1, Math.max(0, i)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [count]);

  const go = (i: number) => {
    const el = ref.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (el && child) el.scrollTo({ left: child.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: "smooth" });
  };

  const dotOn = tone === "light" ? "bg-paper" : "bg-green";
  const dotOff = tone === "light" ? "bg-paper/30" : "bg-ink/20";

  return (
    <div className={`min-w-0 ${contents ? (bp === "lg" ? "lg:contents" : "md:contents") : ""}`}>
      <Tag
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ref={ref as any}
        className={`${className} swipe-${bp}`}
        aria-label={label}
      >
        {children}
      </Tag>
      {count > 1 && (
        <div className={`swipe-dots-${bp} mt-5 flex justify-center gap-2`} aria-hidden>
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              onClick={() => go(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === active ? `w-6 ${dotOn}` : `w-2 ${dotOff}`}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
