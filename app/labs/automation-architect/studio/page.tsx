import type { Metadata } from "next";
import ArchitectStudio from "@/automation-architect/components/ArchitectStudio";
export const metadata: Metadata = {
  title: { absolute: "Private Automation Studio | HAMID LABS" },
  description:
    "A browser-local automation planning workspace. Project inputs are private and are not part of a public webpage.",
  alternates: { canonical: "/labs/automation-architect/studio/" },
  robots: { index: false, follow: false, noarchive: true },
  openGraph: {
    title: "Private Automation Studio | HAMID LABS",
    description:
      "Create a private browser-local plan, or explore the public product page.",
    url: "https://itshamid.com/labs/automation-architect/",
  },
};
export default function StudioPage() {
  return <ArchitectStudio />;
}
