import { CALENDLY, EMAIL, NAV_LINKS, SOCIAL } from "@/lib/site";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.83v1.5h.05c.53-1 1.84-2.05 3.79-2.05 4.05 0 4.8 2.66 4.8 6.13v5.42h-4v-4.8c0-1.15-.02-2.62-1.6-2.62-1.6 0-1.84 1.25-1.84 2.54v4.88h-4v-11Z" />
    </svg>
  );
}

function SubstackIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden>
      <path d="M21 5.4H3V3h18v2.4Zm-18 2.3h18v2.4H3V7.7ZM3 12.3h18V21l-9-5.03L3 21v-8.7Z" />
    </svg>
  );
}

const socialItems = [
  { key: "linkedin", label: "LinkedIn", href: SOCIAL.linkedin, Icon: LinkedInIcon },
  { key: "substack", label: "Substack", href: SOCIAL.substack, Icon: SubstackIcon },
].filter((s) => s.href);

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-green pt-24 pb-8 text-paper">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="serif max-w-[560px] text-[clamp(26px,2.6vw,36px)] font-[350] leading-[1.2]">
              Your work matters.{" "}
              <span className="serif-i text-sand">You don&rsquo;t have to figure it out alone.</span>
            </p>
            <a href={CALENDLY} target="_blank" rel="noopener" className="btn btn-light mt-8">
              Book a free call <span className="arrow">→</span>
            </a>
          </div>

          <nav className="md:col-span-3 md:col-start-8" aria-label="Footer">
            <p className="eyebrow mb-5 text-paper/45">Explore</p>
            <ul className="space-y-3 text-[15px] text-paper/75">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="u-link hover:text-paper">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="eyebrow mb-5 text-paper/45">Connect</p>
            {EMAIL && (
              <a href={`mailto:${EMAIL}`} className="u-link mb-5 inline-block text-[15px] text-paper/85 hover:text-paper">
                {EMAIL}
              </a>
            )}
            <div className="flex gap-3">
              {socialItems.map(({ key, label, href, Icon }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener"
                  aria-label={label}
                  title={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-paper/25 text-paper/85 transition-colors duration-300 hover:border-sand hover:bg-sand hover:text-green"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-3 border-t border-paper/10 pt-6 text-[13px] text-paper/45 md:flex-row">
          <p>© 2026 Dr Nisan Alıcı. Academic coaching, London &amp; online.</p>
        </div>
      </div>
    </footer>
  );
}
