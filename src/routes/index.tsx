import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { CursorFollower } from "@/components/CursorFollower";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Hero } from "@/components/sections/Hero";
import { Pain } from "@/components/sections/Pain";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { SocialProof } from "@/components/sections/SocialProof";
import { WhyUs } from "@/components/sections/WhyUs";
import { Faq } from "@/components/sections/Faq";
import { RoiCalculator } from "@/components/sections/RoiCalculator";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "jadav.ai - Best AI Agency & Automation Developers" },
      { name: "description", content: "The best AI agency for bespoke AI solutions. We build enterprise-grade chatbots, voice receptionists, and automation systems." },
      { property: "og:title", content: "jadav.ai - Best AI Agency & Automation Developers" },
      { property: "og:description", content: "The best AI agency for bespoke AI solutions. We build enterprise-grade chatbots, voice receptionists, and automation systems." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground min-h-screen">
      <ScrollProgress />
      <CursorFollower />
      <Navbar />
      <Hero />
      <Pain />
      <Services />
      <Process />
      <SocialProof />
      <WhyUs />
      <Faq />
      <RoiCalculator />
      <FinalCta />
      <Footer />
    </main>
  );
}
