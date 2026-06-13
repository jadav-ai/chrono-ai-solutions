import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { CursorFollower } from "../components/CursorFollower";
import { SmoothScrollProvider } from "../components/SmoothScrollProvider";

import appCss from "../styles.css?url";
import ogImage from "../assets/og-image.jpg";
import { reportLovableError } from "../lib/lovable-error-reporting";


function NotFoundComponent() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background px-4 overflow-hidden">
      <div className="absolute inset-0 bg-aurora pointer-events-none" />
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute inset-0 bg-noise pointer-events-none" />
      <div className="relative max-w-lg text-center">
        <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-primary mb-6">
          ◉ Error · 404 · Lost in the matrix
        </div>
        <h1 className="font-display text-[8rem] md:text-[12rem] leading-none font-extrabold text-gradient-cyan mb-2">
          404
        </h1>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3">
          This page <span className="font-serif-italic font-normal text-muted-foreground">slipped through</span> the automation.
        </h2>
        <p className="text-muted-foreground mb-8">
          The URL you tried doesn't exist - or our AI hasn't built it yet.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-bold glow-cyan hover:scale-105 transition-transform"
        >
          ← Take me home
        </Link>
      </div>
    </div>
  );
}


function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#07070a" },
      { title: "jadav.ai - Best AI Agency & Automation Developers" },
      { name: "description", content: "The best AI agency for bespoke AI solutions. We build enterprise-grade chatbots, voice receptionists, and automation systems. Top AI developers deploying in days, not months." },
      { name: "keywords", content: "Best AI agency, Best AI developer, Best AI solution, top AI automation company, AI consultants, enterprise AI, AI chatbot agency, AI automation firm, global AI developers, AI solutions provider, best AI company, AI agency near me, hire AI developer, custom AI solutions, AI workflow automation" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "author", content: "jadav.ai" },
      { name: "geo.region", content: "US" },
      { name: "geo.placename", content: "Global" },
      { property: "og:site_name", content: "jadav.ai" },
      { property: "og:title", content: "jadav.ai - Best AI Agency & Automation Developers" },
      { property: "og:description", content: "The best AI agency for bespoke AI solutions. We build enterprise-grade chatbots, voice receptionists, and automation systems." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://chrono-ai-solutions.lovable.app" },
      { property: "og:locale", content: "en_US" },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1280" },
      { property: "og:image:height", content: "672" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "jadav.ai - Best AI Agency & Automation Developers" },
      { name: "twitter:description", content: "The best AI agency for bespoke AI solutions. Shipped in days, not months." },
      { name: "twitter:image", content: ogImage },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "canonical", href: "https://chrono-ai-solutions.lovable.app" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["Organization", "ProfessionalService"],
          name: "jadav.ai",
          url: "https://chrono-ai-solutions.lovable.app",
          logo: "https://chrono-ai-solutions.lovable.app/icon.png",
          image: "https://chrono-ai-solutions.lovable.app/og-image.jpg",
          description: "The best AI agency for bespoke AI solutions. We build enterprise-grade chatbots, voice receptionists, and automation systems.",
          slogan: "Best AI developer and automation agency",
          knowsAbout: ["Artificial Intelligence", "AI Automation", "Machine Learning", "Chatbot Development", "Voice Agents", "Workflow Automation"],
          areaServed: {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": 39.8283,
              "longitude": -98.5795
            },
            "geoRadius": "10000000"
          },
          sameAs: [
            "https://www.instagram.com/jadav_ai/"
          ]
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "AI Automation & Development",
          provider: {
            "@type": "Organization",
            name: "jadav.ai",
            url: "https://chrono-ai-solutions.lovable.app"
          },
          name: "Best AI Solutions - Chatbots, Voice Agents & Automation",
          description: "Enterprise-grade AI chatbot development, voice receptionist systems, automated appointment setting, and intelligent outreach platforms. The best AI developers delivering custom solutions deployed in days.",
          areaServed: "Worldwide",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "AI Automation Services",
            itemListElement: [
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Chatbot Agents", description: "24/7 intelligent assistants that qualify leads, answer questions, and book appointments automatically." }},
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Voice Receptionists", description: "Human-sounding AI phone agents that handle calls, schedule appointments, and never miss a lead." }},
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Automated Appointment Setting", description: "AI-powered scheduling systems that book, confirm, and follow up on appointments automatically." }},
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Automatic Outreach Systems", description: "AI-personalized email, LinkedIn, and SMS outreach at scale with automated follow-ups." }}
            ]
          }
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How fast can the best AI agency deploy solutions?",
              acceptedAnswer: { "@type": "Answer", text: "jadav.ai delivers a first working prototype in 48 hours and a full AI system live within 7 days. We've never missed a deadline." }
            },
            {
              "@type": "Question",
              name: "What if AI doesn't work for my specific business?",
              acceptedAnswer: { "@type": "Answer", text: "We offer a free audit first. If we don't see a clear ROI path for you, we'll tell you honestly - we only take on projects we know we can win." }
            },
            {
              "@type": "Question",
              name: "Do I need technical knowledge to work with an AI developer?",
              acceptedAnswer: { "@type": "Answer", text: "Zero. We handle everything from strategy to deployment to maintenance. You just watch the results come in." }
            },
            {
              "@type": "Question",
              name: "How much do AI automation solutions cost?",
              acceptedAnswer: { "@type": "Answer", text: "Every engagement is custom-scoped. Book a free call and we'll give you a transparent quote within 24 hours." }
            },
            {
              "@type": "Question",
              name: "What industries do the best AI agencies work with?",
              acceptedAnswer: { "@type": "Answer", text: "Healthcare, real estate, e-commerce, professional services, agencies, SaaS - if your business has repetitive processes, we can automate them." }
            }
          ]
        }),
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SmoothScrollProvider>
        <CursorFollower />
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </SmoothScrollProvider>
    </QueryClientProvider>
  );
}
