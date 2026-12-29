import { AnimatedLogo } from "../ui/AnimatedLogo";
import { CurrentYear } from "../ui/CurrentYear";
import { Reveal } from "../ui/Reveal";
import { ABOUT_SOCIAL_LINKS } from "../about/about-content";

const QUICK_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  { label: "GitHub", href: "" },
  { label: "Facebook", href: ABOUT_SOCIAL_LINKS.facebook },
  { label: "Instagram", href: ABOUT_SOCIAL_LINKS.instagram },
  { label: "LinkedIn", href: "" },
];

export function Footer({ email = ABOUT_SOCIAL_LINKS.email }: { email?: string }) {
  return (
    <footer className="relative isolate overflow-hidden pt-16 text-bone sm:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_100%,rgba(160,15,39,0.28),transparent_48%),radial-gradient(ellipse_at_90%_95%,rgba(150,12,34,0.2),transparent_45%),linear-gradient(180deg,rgba(12,3,6,0.18),rgba(8,2,4,0.5))]" />
      <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-10 w-full overflow-visible text-crimson/75 drop-shadow-[0_0_6px_rgba(255,21,21,0.7)]" viewBox="0 0 1440 60" preserveAspectRatio="none" fill="none">
        <path d="M0 8C80 8 85 52 190 50S360 18 470 28 625 56 750 43 900 24 1010 42 1170 52 1270 40 1370 50 1440 19" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-36 h-[440px] w-[700px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(225,29,46,0.14),transparent_68%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[8%] top-12 h-1 w-1 rounded-full bg-crimson shadow-[0_0_9px_3px_rgba(255,21,21,0.55)]" />

      <Reveal className="relative mx-auto max-w-7xl px-5 sm:px-8" y={30}>
        <div className="grid gap-10 border-b border-bone/10 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <a href="#home" className="inline-flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-crimson/70">
              <AnimatedLogo idPrefix="contact-footer-logo" className="h-10 w-10" />
              <span className="text-sm font-bold tracking-[0.2em]">BORA</span>
            </a>
            <p className="mt-5 font-mono text-[13px] uppercase tracking-[0.12em] text-bone/60">Developer &amp; Problem Solver.</p>
            <p className="mt-4 font-serif text-xl italic text-crimson">“Keep coding, keep growing.”</p>
          </div>

          <nav aria-label="Footer quick links" className="lg:col-span-2">
            <h2 className="font-mono text-[13px] uppercase tracking-[0.22em] text-crimson">Quick Links</h2>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="group inline-flex items-center gap-2 text-sm text-bone/65 transition-colors duration-300 hover:text-bone motion-reduce:transition-none">
                    <span className="h-px w-0 bg-crimson shadow-[0_0_8px_rgba(255,21,21,0.6)] transition-[width] duration-300 group-hover:w-3 motion-reduce:transition-none" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-[13px] uppercase tracking-[0.22em] text-crimson">Connect With Me</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <li key={label}>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-sm text-bone/65 transition-[color,transform] duration-300 hover:-translate-y-0.5 hover:text-ember motion-reduce:transition-none">
                      {label}
                      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">↗</span>
                    </a>
                  ) : (
                    <span className="text-sm text-bone/65" aria-label={`${label} profile URL not set`}>{label}<span className="ml-1.5 font-mono text-[12px] text-bone/35">link not set</span></span>
                  )}
                </li>
              ))}
            </ul>
            <a href={`mailto:${email}`} className="mt-5 inline-block border-b border-crimson/30 pb-1 text-sm text-bone/75 transition-colors hover:border-crimson hover:text-ember">{email}</a>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-crimson/30 bg-[linear-gradient(135deg,rgba(32,7,13,0.85),rgba(7,4,6,0.9))] p-5 shadow-[0_0_28px_rgba(225,29,46,0.08)] sm:p-6 lg:col-span-4">
            <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(225,29,46,0.2),transparent_68%)]" />
            <div className="relative">
              <h2 className="font-serif text-3xl italic leading-tight text-bone sm:text-[2rem]">Let&apos;s Build Something Great</h2>
              <p className="mt-3 text-sm leading-relaxed text-ash">Have a project in mind? Feel free to reach out!</p>
              <a href="#contact" className="group mt-6 inline-flex items-center gap-2 rounded-full border border-red-400/55 bg-linear-to-b from-crimson to-[#a40f1d] px-5 py-3 text-sm font-medium text-bone shadow-[0_0_22px_-7px_rgba(225,29,46,0.8)] outline-none transition-all duration-300 hover:-translate-y-0.5 hover:from-ember hover:to-crimson hover:shadow-[0_0_30px_-5px_rgba(225,29,46,0.9)] focus-visible:ring-2 focus-visible:ring-crimson/70 focus-visible:ring-offset-2 focus-visible:ring-offset-void motion-reduce:transition-none">
                Contact Me <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-5 font-mono text-[12px] uppercase tracking-[0.14em] text-bone/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© <CurrentYear fallback={2026} /> BORA. All rights reserved.</p>
          <p>Thanks for visiting my portfolio!</p>
        </div>
      </Reveal>
    </footer>
  );
}

export default Footer;
