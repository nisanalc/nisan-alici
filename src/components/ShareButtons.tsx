"use client";

import { useState } from "react";

const icons = {
  linkedin: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.83v1.5h.05c.53-1 1.84-2.05 3.79-2.05 4.05 0 4.8 2.66 4.8 6.13v5.42h-4v-4.8c0-1.15-.02-2.62-1.6-2.62-1.6 0-1.84 1.25-1.84 2.54v4.88h-4v-11Z" />
  ),
  x: <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z" />,
  facebook: (
    <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.56V4.63A20.9 20.9 0 0 0 14.25 4.5c-2.25 0-3.79 1.37-3.79 3.9v2.16H7.92v2.94h2.54V21h3.04Z" />
  ),
  whatsapp: (
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2.13 22l5.15-1.35A9.9 9.9 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.06.8.82-2.98-.2-.31a8.23 8.23 0 1 1 6.93 3.82Zm4.51-6.16c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.47-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
  ),
  email: (
    <path d="M3 5.5h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Zm.9 2v.3l8.1 5.4 8.1-5.4v-.3H3.9Zm16.2 2.7-7.55 5.04a1 1 0 0 1-1.1 0L3.9 10.2v6.3h16.2v-6.3Z" />
  ),
  link: (
    <path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.4-3.4a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0Zm-1.9 4.5a3.5 3.5 0 0 1-2.47-5.97l2.12-2.12a1 1 0 1 1 1.41 1.41l-2.12 2.12a1.5 1.5 0 0 0 2.12 2.12l2.12-2.12a1 1 0 1 1 1.41 1.41l-2.12 2.12a3.48 3.48 0 0 1-2.47 1.03Zm6.36-6.36a1 1 0 0 1-.7-1.71l2.12-2.12a1.5 1.5 0 0 0-2.12-2.12l-2.12 2.12a1 1 0 1 1-1.41-1.41l2.12-2.12a3.5 3.5 0 0 1 4.95 4.95l-2.12 2.12a1 1 0 0 1-.72.29Z" />
  ),
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
      {icons[name]}
    </svg>
  );
}

export default function ShareButtons({
  url,
  title,
  layout = "row",
  size = "md",
}: {
  url: string;
  title: string;
  layout?: "row" | "column";
  size?: "sm" | "md";
}) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const links: { name: keyof typeof icons; label: string; href: string }[] = [
    { name: "linkedin", label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: "x", label: "Share on X", href: `https://x.com/intent/post?url=${u}&text=${t}` },
    { name: "facebook", label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { name: "whatsapp", label: "Share on WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
    { name: "email", label: "Share by email", href: `mailto:?subject=${t}&body=${u}` },
  ];

  const btn =
    (size === "sm" ? "h-9 w-9 " : "h-11 w-11 ") +
    "grid place-items-center rounded-full border border-ink/15 bg-paper/70 text-ink/80 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-green hover:bg-green hover:text-paper";

  return (
    <div className={`flex items-center ${size === "sm" ? "gap-2" : "gap-2.5"} ${layout === "column" ? "flex-col" : "flex-wrap"}`}>
      {links.map((l) => (
        <a
          key={l.name}
          href={l.href}
          target={l.name === "email" ? undefined : "_blank"}
          rel="noopener"
          aria-label={l.label}
          title={l.label}
          className={btn}
        >
          <Icon name={l.name} />
        </a>
      ))}
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {}
        }}
        aria-label="Copy link"
        title={copied ? "Copied!" : "Copy link"}
        className={`${btn} relative`}
      >
        <Icon name="link" />
        <span
          aria-live="polite"
          className={`pointer-events-none absolute whitespace-nowrap rounded-full bg-green px-3 py-1 text-[12px] text-paper transition-all duration-300 ${
            layout === "column" ? "left-14" : "-top-9"
          } ${copied ? "opacity-100" : "translate-y-1 opacity-0"}`}
        >
          Link copied
        </span>
      </button>
    </div>
  );
}
