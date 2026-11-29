import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { Hero } from "@/components/home/Hero";
import { WhyCollaboration } from "@/components/home/WhyCollaboration";
import { PowerOfDifferences } from "@/components/home/PowerOfDifferences";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { HowItWorks } from "@/components/home/HowItWorks";
import { CoreValues } from "@/components/home/CoreValues";
import { SeeDifferently } from "@/components/home/SeeDifferently";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = {
  ...pageMetadata({
    title: "Virtual Assistant Services for the USA & Canada",
    description: `${siteConfig.name} connects small businesses in the United States and Canada with reliable virtual assistants, through a global team built on trust, collaboration and complementary strengths.`,
    path: "/",
  }),
  // The homepage uses the full default title rather than the "%s | Brand" template.
  title: { absolute: `Virtual Assistant Services for the USA & Canada | ${siteConfig.name}` },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyCollaboration />
      <PowerOfDifferences />
      <WhatWeDo />
      <HowItWorks />
      <CoreValues />
      <SeeDifferently />
      <FinalCta />
    </>
  );
}
