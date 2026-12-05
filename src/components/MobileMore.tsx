"use client";

import { useState } from "react";

/**
 * On small screens, shows only the first part of a long text with a
 * "Read more" toggle. From the md breakpoint up everything is visible.
 */
export default function MobileMore({
  children,
  more,
  className = "",
  tone = "dark",
}: {
  children: React.ReactNode;
  more: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={className}>
      {children}
      <div className={open ? "contents" : "hidden md:contents"}>{more}</div>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          className={`mt-2 inline-flex items-center gap-2 text-[15px] font-medium md:hidden ${
            tone === "light" ? "text-sand" : "text-green"
          }`}
        >
          Read more <span aria-hidden>↓</span>
        </button>
      )}
    </div>
  );
}
