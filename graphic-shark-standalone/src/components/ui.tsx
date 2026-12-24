import { Link } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

const paths = {
  arrow: "M5 12h13M13 6l6 6-6 6",
  out: "M8 16 17 7M9 7h8v8",
  check: "M5 12.5l4.5 4.5L20 7",
  phone:
    "M6 3h3l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  tag: "M4 4h8l8 8-8 8-8-8zM8 8h.01",
  bolt: "M13 3 5 14h6l-1 7 8-11h-6z",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5",
} as const;

export function Icon({ name, size = 16 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width={size}
    >
      <path d={paths[name]} />
    </svg>
  );
}

type Tone = "pink" | "yellow" | "ghost" | "dark" | "ghost-dark" | "white";

interface ActionProps {
  to: string;
  children: ReactNode;
  search?: Record<string, string>;
  tone?: Tone;
  size?: "sm" | "lg";
  arrow?: boolean;
}

/** True for links that leave the router: phone, text, email and other sites. */
const isExternal = (to: string) => /^(https?|tel|sms|mailto):/.test(to);
const newTab = (to: string) =>
  to.startsWith("http") ? { target: "_blank", rel: "noopener" } : {};

/** A link inside the site, or a plain anchor for phone numbers and other sites. */
export function SmartLink({
  to,
  search,
  className,
  children,
  onClick,
}: {
  to: string;
  search?: Record<string, string>;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  if (isExternal(to)) {
    return (
      <a className={className} href={to} onClick={onClick} {...newTab(to)}>
        {children}
      </a>
    );
  }
  return (
    <Link className={className} onClick={onClick} search={search as never} to={to as never}>
      {children}
    </Link>
  );
}

export function Btn({ to, children, search, tone = "pink", size, arrow }: ActionProps) {
  const className = ["btn", `btn--${tone}`, size && `btn--${size}`].filter(Boolean).join(" ");
  return (
    <SmartLink className={className} search={search} to={to}>
      {children}
      {arrow && <Icon name="arrow" size={14} />}
    </SmartLink>
  );
}

export function TextLink({
  to,
  children,
  search,
  dark,
}: {
  to: string;
  children: ReactNode;
  search?: Record<string, string>;
  dark?: boolean;
}) {
  return (
    <SmartLink className={dark ? "link link--dark" : "link"} search={search} to={to}>
      {children}
      <Icon name={to.startsWith("http") ? "out" : "arrow"} size={13} />
    </SmartLink>
  );
}

export function Checks({ items, single }: { items: string[]; single?: boolean }) {
  return (
    <ul className={single ? "checks checks--single" : "checks"}>
      {items.map((item) => (
        <li key={item}>
          <Icon name="check" size={16} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Eyebrow in the left column, heading and intro in the middle, link on the right. */
export function SectionHead({
  eyebrow,
  title,
  children,
  link,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  link?: ReactNode;
}) {
  return (
    <div className="sec-head reveal">
      <p className="eyebrow">{eyebrow}</p>
      <div>
        <h2>{title}</h2>
        {children && <p className="sec-head__intro">{children}</p>}
      </div>
      {link && <div className="sec-head__link">{link}</div>}
    </div>
  );
}

/** The dark opening band used by every page except Home and case studies. */
export function PageHero({
  eyebrow,
  title,
  children,
  glow = "pink",
  crumb,
  actions,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  glow?: "pink" | "blue" | "yellow";
  crumb: string;
  actions?: ReactNode;
}) {
  return (
    <section className={`page-hero page-hero--${glow}`}>
      <div className="glow" />
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <div className="page-hero__in">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
          </div>
          <div className="page-hero__side">
            {children}
            {actions && <div className="row">{actions}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Closing band at the bottom of a page. */
export function ClosingBand({
  title,
  text,
  children,
}: {
  title: string;
  text?: string;
  children: ReactNode;
}) {
  return (
    <section className="closing">
      <div className="wrap closing__in reveal">
        <div>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
        <div className="row">{children}</div>
      </div>
    </section>
  );
}

/**
 * Fades `.reveal` elements in as they scroll into view. Elements are only
 * hidden once this runs, so the page is complete without JavaScript.
 */
export function useReveal(key: string) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("is-waiting");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    for (const el of document.querySelectorAll<HTMLElement>(".reveal")) {
      // Anything already on screen stays put, so nothing flashes on load.
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      el.classList.add("is-waiting");
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [key]);
}
