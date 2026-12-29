import { ABOUT_SOCIAL_LINKS } from "../about/about-content";

type SocialKey = "facebook" | "tiktok" | "instagram" | "email";

const SOCIAL_ITEMS: { key: SocialKey; label: string }[] = [
  { key: "facebook", label: "Facebook" },
  { key: "tiktok", label: "TikTok" },
  { key: "instagram", label: "Instagram" },
  { key: "email", label: "Email" },
];

const ICON_CLASS = "h-[17px] w-[17px]";

function SocialIcon({ platform }: { platform: SocialKey }) {
  if (platform === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className={ICON_CLASS}
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (platform === "email") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={ICON_CLASS}
        aria-hidden="true"
      >
        <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
        <path d="m3.5 7 8.5 6 8.5-6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={ICON_CLASS} aria-hidden="true">
      {platform === "facebook" ? (
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6H17V3.1c-.3-.1-1.3-.1-2.5-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7.2v3.2h2.9V21z" />
      ) : (
        <path d="M16.7 3c.2 2.2 1.4 3.7 3.6 3.9v3.3c-1.4.1-2.6-.3-3.7-.9v5.8a6.3 6.3 0 1 1-6.2-6.3c.4 0 .7 0 1 .1v3.4a3 3 0 1 0 1.8 2.8V3z" />
      )}
    </svg>
  );
}

const ITEM_CLASS =
  "inline-flex h-9 w-9 items-center justify-center rounded-full border border-crimson/25 bg-crimson/[0.06] text-crimson outline-none transition-[color,background-color,border-color,box-shadow] duration-300 focus-visible:ring-2 focus-visible:ring-crimson/70 focus-visible:ring-offset-2 focus-visible:ring-offset-void motion-reduce:transition-none";

const LINK_CLASS = `${ITEM_CLASS} hover:border-crimson/60 hover:bg-crimson/15 hover:text-ember hover:shadow-[0_0_18px_-4px_rgba(225,29,46,0.65)]`;

export function HeroSocialLinks() {
  return (
    <div className="mt-6 flex items-center gap-3">
      {SOCIAL_ITEMS.map(({ key, label }) => {
        const href =
          key === "email"
            ? `mailto:${ABOUT_SOCIAL_LINKS.email}`
            : ABOUT_SOCIAL_LINKS[key];

        if (!href) {
          return (
            <span
              key={key}
              aria-label={`${label} — link not set`}
              title={`${label} link coming soon`}
              className={`${ITEM_CLASS} cursor-default opacity-70`}
            >
              <SocialIcon platform={key} />
            </span>
          );
        }

        return (
          <a
            key={key}
            href={href}
            aria-label={label}
            title={label}
            {...(key === "email"
              ? {}
              : { target: "_blank", rel: "noopener noreferrer" })}
            className={LINK_CLASS}
          >
            <SocialIcon platform={key} />
          </a>
        );
      })}
    </div>
  );
}

export default HeroSocialLinks;
