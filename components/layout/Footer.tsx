import Link from "next/link";
import { outreachName, outreachPath } from "@/data/client-outreach";
import { site } from "@/data/site";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { AnalyticsPreferences } from "@/components/seo/AnalyticsPreferences";
import { SocialLinks } from "@/components/shared/SocialLinks";

export function Footer() {
  return (
    <footer className="footer wrap">
      <div className="footer-top">
        <Link href="/" className="wordmark">
          HAMID<span>✳</span>
        </Link>
        <p>
          Web development.
          <br />
          Search & AI visibility. Automation.
        </p>
        <a href="#main" className="back-top">
          Back to top ↑
        </a>
      </div>
      <nav className="footer-pages" aria-label="Explore Hamid’s website">
        {[
          ["Services", "/services/"],
          ["For Agencies", "/for-agencies/"],
          ["Growth Engine", "/growth/"],
          ["Work", "/work/"],
          ["Project walkthroughs", "/case-studies/"],
          ["Client perspectives", "/testimonials/"],
          ["Insights", "/insights/"],
          ["Guides", "/blog/"],
          ["Questions", "/answers/"],
          ["Website planner", "/plan/"],
          ["Tools", "/labs/"],
          [outreachName, outreachPath],
          ["Automation Architect", "/labs/automation-architect/"],
          ["Enquiry demo", "/demos/enquiry-assistant/"],
          ["About Hamid", "/about/"],
          ["Contact", "/contact/"],
          ["Privacy", "/privacy/"],
          ["Content standards", "/editorial-policy/"],
        ].map(([label, href]) => (
          <Link
            href={href === "/contact/" ? "/contact/?source=footer" : href}
            key={href}
            data-site-event={href === "/plan/" ? "planner_open" : undefined}
            data-agency-placement={
              href === "/for-agencies/" ? "footer" : undefined
            }
            data-agency-destination={
              href === "/for-agencies/" ? "agency_page" : undefined
            }
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="footer-bottom">
        <span>
          © <CurrentYear initialYear={new Date().getFullYear()} /> Hamid
        </span>
        <span>Based in Pakistan · Working worldwide</span>
        <SocialLinks
          className="footer-socials"
          includeWhatsApp
          label="Hamid’s social and contact profiles"
        />
        <span>Thoughtfully built.</span>
      </div>
      {!site.noindex && <AnalyticsPreferences origin={site.url} />}
    </footer>
  );
}
