import { Hero } from "@/components/hero/Hero";
import { Capabilities } from "@/components/sections/Capabilities";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { Work } from "@/components/projects/Work";
import { HumanBehindWork } from "@/components/sections/HumanBehindWork";
import { InteractiveCapabilitiesSection } from "@/components/sections/InteractiveCapabilitiesSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { site } from "@/data/site";
import { pageMeta, pageSchema } from "@/data/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ExploreFurther } from "@/components/sections/ExploreFurther";

export const metadata = pageMeta(site.title, site.description, "/");

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <LogoStrip kind="clients" />
      <Work />
      <Capabilities />
      <LogoStrip kind="technologies" />
      <HumanBehindWork />
      <Testimonials />
      <InteractiveCapabilitiesSection />
      <ExploreFurther />
      <Faq />
      <Contact />
      <JsonLd
        data={pageSchema("/", site.title, site.description, {
          mainEntity: "/#person",
        })}
      />
    </main>
  );
}
