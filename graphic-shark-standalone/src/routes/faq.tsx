import { createFileRoute } from "@tanstack/react-router";

import { Btn, Icon, PageHero, TextLink } from "@/components/ui";
import { faq } from "@/content/faq";
import { site } from "@/content/site";
import { jsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...seo({
      title: "FAQ",
      path: "/faq",
      description: "How long a site takes, what it costs, who owns it and what happens after launch.",
    }),
    scripts: [
      jsonLd({
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }),
    ],
  }),
  component: Faq,
});

function Faq() {
  return (
    <>
      <PageHero
        crumb="FAQ"
        eyebrow="Answers"
        title={
          <>
            Questions, <em>answered.</em>
          </>
        }
      />
      <section className="sec sec--tight">
        <div className="wrap formwrap">
          <div className="faq">
            {faq.map((item, i) => (
              <details key={item.q} name="faq" open={i === 0}>
                <summary>
                  {item.q}
                  <i aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <aside>
            <div className="sidecard">
              <p className="eyebrow">Still stuck?</p>
              <h2>Call the studio.</h2>
              <p>A person answers.</p>
              <div className="row">
                <Btn size="sm" to={site.phoneHref}>
                  <Icon name="phone" size={14} /> {site.phone}
                </Btn>
                <Btn size="sm" to="/contact" tone="ghost">
                  Contact
                </Btn>
              </div>
            </div>
            <div className="sidecard">
              <p className="eyebrow">Or skip the questions</p>
              <TextLink to="/start">Start a project</TextLink>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
