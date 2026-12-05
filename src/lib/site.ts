export const SITE_URL = "https://nisanalici.com";

export const CALENDLY = "https://calendly.com/nisanalici";

// Contact email shown in the footer. Leave empty to hide it.
export const EMAIL = "nisanalicicoaching@gmail.com";

// Form submissions: set NEXT_PUBLIC_FORM_ENDPOINT (e.g. a Formspree endpoint
// such as https://formspree.io/f/xxxxxx) in .env.local / hosting env.
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

// Profile links shown in the footer. Replace the "#" with the real URLs.
export const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/nisanal%C4%B1c%C4%B1/",
  substack: "https://nisanalici.substack.com",
};

export const NAV_LINKS = [
  { href: "/#story", label: "My story" },
  { href: "/#services", label: "Services" },
  { href: "/#work", label: "How we work" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];
