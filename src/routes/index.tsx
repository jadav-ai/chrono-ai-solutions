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
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "jadav.ai — AI Automation Agency | Deployed in Days" },
      { name: "description", content: "AI chatbots, voice receptionists, appointment setters & outreach systems for businesses. From strategy to deployment in 7 days." },
      { property: "og:title", content: "jadav.ai — AI Automation Agency | Deployed in Days" },
      { property: "og:description", content: "AI chatbots, voice receptionists, appointment setters & outreach systems. Deployed in days, not months." },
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
      <FinalCta />
      <Footer />
    </main>
  );
}
