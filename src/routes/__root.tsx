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
          The URL you tried doesn't exist — or our AI hasn't built it yet.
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
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "jadavai" },
      { name: "description", content: "Jadav AI Launchpad builds custom AI automation solutions for businesses, deployed in days." },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "jadavai" },
      { property: "og:description", content: "Jadav AI Launchpad builds custom AI automation solutions for businesses, deployed in days." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "jadavai" },
      { name: "twitter:description", content: "Jadav AI Launchpad builds custom AI automation solutions for businesses, deployed in days." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/e672ba95-4929-4979-b96e-422e8f815ba8/id-preview-36360a0d--ff09d7c9-ba16-498e-b411-152758552c1b.lovable.app-1780566169415.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/e672ba95-4929-4979-b96e-422e8f815ba8/id-preview-36360a0d--ff09d7c9-ba16-498e-b411-152758552c1b.lovable.app-1780566169415.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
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
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
