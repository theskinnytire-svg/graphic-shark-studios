import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useLocation,
  useRouter,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Footer, Header, TabBar } from "@/components/chrome";
import { Btn, useReveal } from "@/components/ui";
import { site } from "@/content/site";
import { jsonLd } from "@/lib/seo";
import css from "../styles/index.css?url";

const ogImage = `${site.url}/assets/brand/share.jpg`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: site.title },
      { name: "description", content: site.description },
      { name: "theme-color", content: site.themeColor },
      { property: "og:site_name", content: site.name },
      { property: "og:type", content: "website" },
      { property: "og:image", content: ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: ogImage },
    ],
    links: [
      { rel: "stylesheet", href: css },
      { rel: "icon", href: "/assets/brand/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/assets/brand/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
    scripts: [
      jsonLd({
        "@type": "ProfessionalService",
        name: site.name,
        url: site.url,
        description: site.description,
        telephone: "+1-559-352-3878",
        image: ogImage,
        priceRange: "From $299/mo",
        areaServed: "Worldwide",
      }),
    ],
  }),
  shellComponent: Shell,
  component: Root,
  notFoundComponent: NotFound,
  errorComponent: ErrorPage,
});

function Shell({ children }: { children: ReactNode }) {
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

function Root() {
  const { pathname } = useLocation();
  useReveal(pathname);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <TabBar />
    </>
  );
}

function NotFound() {
  return (
    <section className="lost">
      <div className="glow" />
      <div className="wrap lost__in">
        <div>
          <p className="eyebrow">404</p>
          <h1>
            Nothing at this <em>address.</em>
          </h1>
          <p>
            The page moved, or it never existed. Either way, the shark’s still here. Try the work,
            the services, or start a project.
          </p>
          <div className="row">
            <Btn to="/">Back to home</Btn>
            <Btn to="/work" tone="ghost">
              See the work
            </Btn>
          </div>
        </div>
        <img alt="" height="514" src="/assets/brand/emblem.webp" width="459" />
      </div>
    </section>
  );
}

function ErrorPage({ reset }: { error: unknown; reset: () => void }) {
  const router = useRouter();
  return (
    <section className="lost">
      <div className="glow" />
      <div className="wrap lost__in">
        <div>
          <p className="eyebrow">Something broke</p>
          <h1>
            That’s on <em>us.</em>
          </h1>
          <p>This page didn’t load. Try again, or call {site.phone} and we’ll sort it out.</p>
          <div className="row">
            <button
              className="btn btn--pink"
              onClick={() => {
                void router.invalidate();
                reset();
              }}
              type="button"
            >
              Try again
            </button>
            <Btn to="/" tone="ghost">
              Back to home
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}
