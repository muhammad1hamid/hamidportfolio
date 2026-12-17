import { site } from "@/data/site";
import styles from "./SocialLinks.module.css";

type Platform = "instagram" | "youtube" | "linkedin" | "whatsapp";

function SocialIcon({ platform }: { platform: Platform }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {platform === "instagram" && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </>
      )}
      {platform === "youtube" && (
        <>
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <path d="m10 9 6 3-6 3V9Z" fill="currentColor" stroke="none" />
        </>
      )}
      {platform === "linkedin" && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M7.5 10.5V17M11.5 17v-6.5m0 3a2.5 2.5 0 0 1 5 0V17" />
          <circle cx="7.5" cy="7.3" r="1" fill="currentColor" stroke="none" />
        </>
      )}
      {platform === "whatsapp" && (
        <>
          <path d="m3 21 1.8-5A9 9 0 1 1 8 20L3 21Z" />
          <path d="M8.2 7.5c.6 4 3 6.3 7 7l1.1-2-2-1.3-1 1a7.7 7.7 0 0 1-3.6-3.6l1-1L9.5 5.8l-1.3 1.7Z" />
        </>
      )}
    </svg>
  );
}

// Adapted from 21st.dev's Social Media pattern by ravikatiyar162.
// Uses local SVGs and portfolio tokens, with no animation/runtime dependency.
export function SocialLinks({
  includeWhatsApp = false,
  className = "",
  label = "Hamid on social media",
}: {
  includeWhatsApp?: boolean;
  className?: string;
  label?: string;
}) {
  const links: { platform: Platform; label: string; href: string }[] = [
    { platform: "instagram", label: "Instagram", href: site.instagram },
    { platform: "youtube", label: "YouTube", href: site.youtube },
    { platform: "linkedin", label: "LinkedIn", href: site.linkedin },
    ...(includeWhatsApp
      ? [
          {
            platform: "whatsapp" as const,
            label: "WhatsApp",
            href: site.whatsapp,
          },
        ]
      : []),
  ];

  return (
    <nav
      className={`${styles.socials} ${className}`}
      aria-label={label}
      data-social-links
    >
      <ul className={styles.list}>
        {links.map(({ platform, label: name, href }) => (
          <li className={styles.item} key={platform}>
            <a
              className={styles.link}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} (opens in a new tab)`}
            >
              <span className={styles.icon}>
                <SocialIcon platform={platform} />
              </span>
            </a>
            <span className={styles.tooltip} aria-hidden="true">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
}
