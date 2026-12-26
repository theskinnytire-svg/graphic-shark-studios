import { createFileRoute } from "@tanstack/react-router";

import { ContactForm } from "@/components/contact-form";
import { Btn, PageHero } from "@/components/ui";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { topic?: string } => ({
    topic: search.topic === "demo" ? "demo" : undefined,
  }),
  head: () =>
    seo({
      title: "Contact",
      path: "/contact",
      description: "Call, text or send the form. Open 24/7, and a person answers.",
    }),
  component: Contact,
});

function Contact() {
  const { topic } = Route.useSearch();
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Contact"
        title={
          <>
            Talk to the <em>studio.</em>
          </>
        }
      >
        <p>
          Call, text or send the form. Want to see a build on your own phone? Say so and we’ll text
          you a live link.
        </p>
        <p className="open-now">
          <i />
          Open 24/7. Emergencies handled immediately, routine changes within 12 to 24 hours.
        </p>
      </PageHero>
      <section className="sec sec--tight">
        <div className="wrap formwrap">
          <ContactForm topic={topic} />
          <aside>
            <div className="sidecard">
              <p className="eyebrow">Direct</p>
              <h2>{site.phone}</h2>
              <p>Call or text. A person answers, not a ticket system.</p>
              {site.showEmail && (
                <p>
                  <a className="inline" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </p>
              )}
              <div className="row">
                <Btn size="sm" to={site.phoneHref}>
                  Call
                </Btn>
                <Btn size="sm" to={site.smsHref} tone="ghost">
                  Text
                </Btn>
                {site.showEmail && (
                  <Btn size="sm" to={`mailto:${site.email}`} tone="ghost">
                    Email
                  </Btn>
                )}
              </div>
            </div>
            {site.showEmail && (
              <div className="sidecard">
                <p className="eyebrow">Already a client?</p>
                <p>
                  Need a change or a fix? Email{" "}
                  <a className="inline" href={`mailto:${site.supportEmail}`}>
                    {site.supportEmail}
                  </a>
                  .
                </p>
              </div>
            )}
            <div className="sidecard">
              <p className="eyebrow">Studio</p>
              <p>{site.location}. Visits by appointment. We’d rather come to you.</p>
            </div>
            <div className="sidecard">
              <p className="eyebrow">Service area</p>
              <p>
                We work with businesses anywhere in the world. Local clients near Yosemite and the
                Central Valley also get hands-on service and on-site photography.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
