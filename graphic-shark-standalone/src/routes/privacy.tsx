import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/ui";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    seo({
      title: "Privacy",
      path: "/privacy",
      description: "What this site collects and what we do with it.",
    }),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <PageHero crumb="Privacy" eyebrow="Privacy" title="What we collect, and why." />
      <section className="sec sec--tight">
        <div className="wrap prose">
          <h2>What you send us</h2>
          <p>
            When you fill out a form on this site, we store what you typed: your name, email, phone
            number, business details and message. We use it to answer you and to scope your project.
          </p>
          <h2>What we don’t do</h2>
          <p>
            This site has no advertising trackers and sets no advertising cookies. We don’t sell your
            information.
          </p>
          <h2>Services behind the site</h2>
          <p>
            The site and its form database run on Cloudflare. Some project pages embed a YouTube
            video, and YouTube may collect data when you play it.
          </p>
          <h2>Payments</h2>
          <p>
            Payments run on Stripe’s own secure pages. Your card or bank details go to Stripe and
            never reach this site. We keep a record of who paid, how much and when.
          </p>
          <h2>Seeing or deleting your information</h2>
          <p>
            Call or text <a href={site.phoneHref}>{site.phone}</a> and we’ll show you what we have or
            delete it.
          </p>
        </div>
      </section>
    </>
  );
}
