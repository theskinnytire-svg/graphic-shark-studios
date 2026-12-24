import { createFileRoute, notFound } from "@tanstack/react-router";

import { Btn, SectionHead, TextLink } from "@/components/ui";
import { BeforeAfter, BrowserBar, Shot, shotPath } from "@/components/work";
import { findProject, type CaseStudy, type Project } from "@/content/work";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    if (!findProject(params.slug)?.caseStudy) throw notFound();
  },
  head: ({ params }) => {
    const project = findProject(params.slug);
    return project?.caseStudy
      ? seo({
          title: project.name,
          path: `/work/${project.slug}`,
          description: `${project.caseStudy.lede} ${project.line}.`,
        })
      : {};
  },
  component: CasePage,
});

function CasePage() {
  const { slug } = Route.useParams();
  const project = findProject(slug);
  if (!project?.caseStudy) return null;
  return <Case project={project} study={project.caseStudy} />;
}

function Case({ project, study }: { project: Project; study: CaseStudy }) {
  const next = findProject(study.next.slug);
  return (
    <>
      <section className="casehero">
        <div className="glow" />
        <div className="wrap">
          <div className="casehero__in">
            <div>
              <p className="eyebrow">{study.eyebrow}</p>
              <h1>{project.name}</h1>
              <p className="casehero__lede">{study.lede}</p>
              <p>{study.brief}</p>
              <div className="row">
                <Btn arrow to={project.url}>
                  Visit live site
                </Btn>
                <Btn to="/work" tone="ghost">
                  All work
                </Btn>
              </div>
            </div>
            <dl className="casemeta">
              {study.meta.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <dl className="metabar">
            {study.bar.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eyebrow">The screens</p>
          <div className={project.shots ? "shots" : "shots shots--single"}>
            <figure className="shotframe">
              <BrowserBar label={project.domain} />
              <div className="shotframe__desktop">
                <Shot eager project={project} />
              </div>
              <figcaption>Homepage, desktop. Scroll inside the frame.</figcaption>
            </figure>
            {project.shots && (
              <figure className="shotframe shotframe--phone">
                <BrowserBar label="On a phone" />
                <img
                  alt={`${project.name} on a phone`}
                  height="1560"
                  loading="lazy"
                  src={shotPath(project.slug, "phone")}
                  width="780"
                />
                <figcaption>Same page, phone first.</figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      {study.story && (
        <section className="sec sec--paper">
          <div className="wrap">
            <p className="eyebrow">The story</p>
            <ol className="story">
              {study.story.map((chapter, i) => (
                <li className="reveal" key={chapter.title}>
                  <span className="num">0{i + 1}</span>
                  <h2>{chapter.title}</h2>
                  <p>{chapter.text}</p>
                </li>
              ))}
            </ol>
            {study.video && (
              <div className="video">
                <iframe
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  loading="lazy"
                  src={`https://www.youtube-nocookie.com/embed/${study.video.id}`}
                  title={study.video.title}
                />
              </div>
            )}
          </div>
        </section>
      )}

      {study.before && project.shots && project.beforeShot && (
        <section className="sec sec--raised">
          <div className="wrap">
            <SectionHead eyebrow="Before and after" title="Same business. New front door." />
            <BeforeAfter project={project} />
          </div>
        </section>
      )}

      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="What we built" title="On the surface">
            The parts a customer touches.
          </SectionHead>
          <div className="grid-2">
            {study.surface.map((block) => (
              <article className="feat reveal" key={block.title}>
                <h3>{block.title}</h3>
                <p>{block.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--raised">
        <div className="wrap">
          <SectionHead
            eyebrow="Under the hood"
            link={<TextLink to="/backend">See the systems</TextLink>}
            title="The backend"
          >
            What runs behind it.
          </SectionHead>
          <div className={study.hood.length === 3 ? "grid-3" : "grid-2 grid-2--odd"}>
            {study.hood.map((block) => (
              <article className="feat reveal" key={block.title}>
                <h3>{block.title}</h3>
                <p>{block.text}</p>
              </article>
            ))}
          </div>
          <div className="result reveal">
            <div>
              <p className="eyebrow">The result</p>
              <p className="result__text">{study.result}</p>
            </div>
            {study.stat && (
              <p className="result__stat">
                <b>{study.stat.value}</b>
                {study.stat.label}
              </p>
            )}
          </div>
        </div>
      </section>

      {next && (
        <section className="sec sec--paper sec--tight">
          <div className="wrap nextcase">
            <div>
              <p className="eyebrow">Next case</p>
              <h2>{next.name}</h2>
              <p>{study.next.teaser}</p>
            </div>
            <Btn arrow to={`/work/${next.slug}`} tone="dark">
              Open case
            </Btn>
          </div>
        </section>
      )}
    </>
  );
}
