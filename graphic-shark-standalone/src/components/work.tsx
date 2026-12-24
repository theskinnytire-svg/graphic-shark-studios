import { useState } from "react";

import type { Project } from "@/content/work";
import { Icon, SmartLink } from "./ui";

export const shotPath = (slug: string, kind: "desktop" | "phone" | "before") =>
  `/assets/work/${slug}-${kind}.webp`;

export function BrowserBar({ label }: { label: string }) {
  return (
    <div className="bar">
      <i />
      <i />
      <i />
      <span>{label}</span>
    </div>
  );
}

/** Real capture of the site, or a branded title card until one exists. */
export function Shot({ project, eager }: { project: Project; eager?: boolean }) {
  if (!project.shots) {
    return (
      <div className={`shot-blank tint-${project.tint}`}>
        <b>{project.name}</b>
        <span>{project.domain}</span>
      </div>
    );
  }
  return (
    <img
      alt={`${project.name} homepage`}
      height="1800"
      loading={eager ? "eager" : "lazy"}
      src={shotPath(project.slug, "desktop")}
      width="1200"
    />
  );
}

export function WorkCard({ project }: { project: Project }) {
  const hasCase = Boolean(project.caseStudy);
  return (
    <article className="wcard reveal">
      <SmartLink className="wcard__link" to={hasCase ? `/work/${project.slug}` : project.url}>
        <div className={`wcard__art tint-${project.tint}`}>
          {project.inDevelopment && <span className="wtag">In development</span>}
          <div className="browser">
            <BrowserBar label={project.domain} />
            <div className="browser__view">
              <Shot project={project} />
            </div>
          </div>
        </div>
        <div className="wcard__b">
          <div>
            <h3>{project.name}</h3>
            <p className="meta">{project.line}</p>
            {project.blurb && <p className="wcard__blurb">{project.blurb}</p>}
          </div>
          <span className="arrow">
            <Icon name={hasCase ? "arrow" : "out"} />
          </span>
        </div>
      </SmartLink>
      {project.more && (
        <ul className="wcard__more">
          {project.more.map((item) => (
            <li key={item.url}>
              <SmartLink className="pill" to={item.url}>
                {item.label}
              </SmartLink>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

/** Drag slider between an old homepage and the one that replaced it. */
export function BeforeAfter({ project }: { project: Project }) {
  const [split, setSplit] = useState(50);
  const before = project.caseStudy?.before;
  if (!before) return null;
  return (
    <figure className="ba">
      <div className="ba__stage" style={{ "--split": `${split}%` } as React.CSSProperties}>
        <img alt={`New ${project.name} homepage`} src={shotPath(project.slug, "desktop")} />
        <img
          alt={`Previous ${project.name} homepage`}
          className="ba__before"
          src={shotPath(project.slug, "before")}
        />
        <span className="ba__handle" />
        <input
          aria-label="Compare before and after"
          max="100"
          min="0"
          onChange={(event) => setSplit(Number(event.target.value))}
          type="range"
          value={split}
        />
      </div>
      <figcaption>
        <span>Before · {before.domain}</span>
        <span>{before.caption}</span>
        <span>After · {project.domain}</span>
      </figcaption>
    </figure>
  );
}
