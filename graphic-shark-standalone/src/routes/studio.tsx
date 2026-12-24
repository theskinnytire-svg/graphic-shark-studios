import { createFileRoute } from "@tanstack/react-router";

import { Btn, Checks, ClosingBand, PageHero } from "@/components/ui";
import { site } from "@/content/site";
import { beliefs, team } from "@/content/studio";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/studio")({
  head: () =>
    seo({
      title: "The studio",
      path: "/studio",
      description:
        "A small crew near Yosemite, California, building custom websites, brands and the systems behind them since 2010.",
    }),
  component: Studio,
});

function Studio() {
  return (
    <>
      <PageHero
        crumb="Studio"
        eyebrow="The studio"
        title={
          <>
            Small studio. <em>Whole surface.</em>
          </>
        }
      >
        <p>
          Graphic Shark Studios is a small crew based in the Sierra National Forest near Yosemite,
          California, building custom websites, brands and the systems behind them for businesses
          that sell real things. Our corporate and automotive work runs under our automotive
          division,{" "}
          <a className="inline" href="https://www.completewebsol.com/" rel="noopener" target="_blank">
            Complete Web Solutions
          </a>
          .
        </p>
      </PageHero>
      <section className="sec">
        <div className="wrap">
          <div className="heading-row">
            <div>
              <p className="eyebrow">The crew</p>
              <h2 className="display">Pick your player.</h2>
            </div>
            <p>
              Small team, every skill covered. The people who design your site are the same people
              who answer when you need something changed.
            </p>
          </div>
          <ul className="team">
            {team.map((member) => (
              <li className="player reveal" key={member.id}>
                <div className="player__art">
                  <img
                    alt={`Arcade-style portrait of ${member.people ?? member.name}`}
                    height="800"
                    loading="lazy"
                    src={`/assets/team/${member.id}-headshot.webp`}
                    width="800"
                  />
                  <img
                    alt=""
                    className="player__action"
                    height="800"
                    loading="lazy"
                    src={`/assets/team/${member.id}-action.webp`}
                    width="800"
                  />
                  <span className="wtag">{member.skill}</span>
                </div>
                <div className="player__b">
                  <h3>{member.name}</h3>
                  {member.people && <p className="player__people">{member.people}</p>}
                  <p className="meta">{member.title}</p>
                  <p>{member.text}</p>
                  {(member.phone || (site.showEmail && member.email)) && (
                    <p className="row">
                      {member.phone && (
                        <a className="pill pill--pink" href={`tel:+1${member.phone.replace(/\D/g, "")}`}>
                          {member.phone}
                        </a>
                      )}
                      {site.showEmail && member.email && (
                        <a className="pill" href={`mailto:${member.email}`}>
                          {member.email}
                        </a>
                      )}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sec sec--paper">
        <div className="wrap">
          <div className="heading-row">
            <div>
              <p className="eyebrow">Track record</p>
              <h2 className="display">Building since 2010.</h2>
            </div>
            <p>
              Our team has been building digital environments and custom integrations since 2010, for
              just about every kind of business you can name. We’re the crew that changed how
              e-commerce data works in the aftermarket automotive industry. We handled content and
              film editing for the VC Adventures YouTube channel, whose series The Impossible Route
              was picked up by Outside TV and DirecTV. And we rebuilt Rad Flo Shocks on a new digital
              platform that lifted sales 34%.
            </p>
          </div>
          <dl className="stats">
            {[
              ["2010", "Building since"],
              [String(site.liveSites), "Live sites"],
              ["+34%", "Rad Flo sales"],
              ["0", "Templates"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="sec">
        <div className="wrap split-2 split-2--top">
          <div className="reveal">
            <p className="eyebrow">Why custom</p>
            <h2 className="display">A template makes you look like everyone else.</h2>
          </div>
          <div className="reveal">
            <p className="lede">
              Most small business sites are a theme with a logo dropped in. They look fine for a
              month, then every competitor has the same layout, the same stock photo and the same
              checkout that fights the customer. We build the other way: start with the business,
              photograph the real place, write the real words, design every page, then wire the
              backend so the site handles the admin too.
            </p>
            <Checks items={beliefs} single />
          </div>
        </div>
      </section>
      <ClosingBand text="A person who builds the sites picks up." title="Come talk to us.">
        <Btn arrow size="lg" to="/start">
          Start a project
        </Btn>
        <Btn size="lg" to={site.phoneHref} tone="ghost">
          {site.phone}
        </Btn>
      </ClosingBand>
    </>
  );
}
