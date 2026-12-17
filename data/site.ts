import { isSearchPrivate } from "./search-policy.mjs";

const configuredOrigin = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://itshamid.com",
);
if (
  configuredOrigin.protocol !== "https:" ||
  configuredOrigin.username ||
  configuredOrigin.password ||
  configuredOrigin.port ||
  configuredOrigin.pathname !== "/" ||
  configuredOrigin.search ||
  configuredOrigin.hash ||
  /^(localhost|127\.|\[::1\])/.test(configuredOrigin.hostname)
) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL must be a public HTTPS origin without a path, port or credentials.",
  );
}

export const site = {
  name: "Hamid",
  personName: "Muhammad Hamid",
  role: "Independent Developer & Digital Growth Builder",
  expertise: [
    "Web development",
    "Search engine optimization",
    "AI search visibility",
    "AI automation",
    "Chatbot development",
  ],
  title: "Web Development, SEO & AI Automation | Hamid",
  description:
    "I’m Hamid, an independent developer building distinctive websites, improving search and AI visibility, and creating practical automations for businesses and agencies.",
  url: configuredOrigin.origin,
  noindex: isSearchPrivate({
    SEO_NOINDEX: process.env.SEO_NOINDEX,
    VERCEL_ENV: process.env.VERCEL_ENV,
    VERCEL_TARGET_ENV: process.env.VERCEL_TARGET_ENV,
  }),
  telephone: "+923356709222",
  // Owner confirmed in-person client meetings on 7 December 2026.
  // A service market is not a claim of a staffed public office.
  serviceArea: "Islamabad",
  meetingNote:
    "Based in Pakistan, working with Islamabad businesses and remote teams worldwide. In-person project meetings are available by arrangement; confirm the time and location before travelling.",
  // Contact destinations supplied by the owner.
  email: "hamidwork360@gmail.com",
  whatsapp: "https://wa.me/923356709222",
  linkedin: "https://www.linkedin.com/in/muhammad-hamid-2072b6401/",
  instagram: "https://www.instagram.com/m.hamid_2006/",
  youtube: "https://www.youtube.com/@itshamid006",
  agency: {
    name: "ElevateX",
    alternateName: "ElevateX Lab",
    url: "https://elevatexlab.org/",
  },
};
