import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { footer, nav, site } from "@/content/site";
import { Btn, Icon, SmartLink } from "./ui";

export function Logo() {
  return (
    <Link aria-label="Graphic Shark Studios, home" className="logo" to="/">
      <img alt="" height="48" src="/assets/brand/emblem-small.webp" width="42" />
      <span className="logo__word">
        Graphic
        <br />
        Shark
        <i>Studios</i>
      </span>
    </Link>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className={scrolled || open ? "hdr is-scrolled" : "hdr"}>
        <div className="wrap hdr__in">
          <Logo />
          <nav aria-label="Main" className="nav">
            {nav.map((item) => (
              <Link activeProps={{ className: "is-active" }} key={item.to} to={item.to as never}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hdr__cta">
            <Btn size="sm" to="/contact" tone="ghost">
              Contact
            </Btn>
            <Btn arrow size="sm" to="/start">
              Start a project
            </Btn>
          </div>
          <a aria-label={`Call ${site.phone}`} className="hdr__icon" href={site.phoneHref}>
            <Icon name="phone" size={20} />
          </a>
          <button
            aria-controls="menu"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="hdr__icon"
            onClick={() => setOpen(!open)}
            type="button"
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </header>
      <div className="menu" hidden={!open} id="menu">
        <div className="menu__promo">
          <p>
            Fully custom sites.
            <br />
            No templates.
          </p>
          <Btn to="/start" tone="white">
            Start a project
          </Btn>
        </div>
        <nav aria-label="Menu">
          {[
            ...nav,
            { label: "FAQ", to: "/faq", note: "Straight answers" },
            { label: "Contact", to: "/contact", note: "Talk to us" },
          ].map((item) => (
            <Link key={item.to} onClick={() => setOpen(false)} to={item.to as never}>
              <span>
                <b>{item.label}</b>
                <small>{item.note}</small>
              </span>
              <Icon name="arrow" />
            </Link>
          ))}
        </nav>
        <p className="menu__foot">
          <a href={site.phoneHref}>{site.phone}</a>
          <span>{site.location}</span>
        </p>
      </div>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div>
            <Logo />
            <p>{site.descriptor}</p>
            <div className="row">
              <a className="pill pill--pink" href={site.phoneHref}>
                {site.phone}
              </a>
              {site.showEmail && (
                <a className="pill" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              )}
            </div>
          </div>
          {footer.map((column) => (
            <div key={column.title}>
              <h2 className="footer__title">{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <SmartLink search={link.search} to={link.to}>
                      {link.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="footer__big">
          Graphic Shark Studios
        </div>
        <div className="footer__bot">
          <span>© {new Date().getFullYear()} Graphic Shark Studios</span>
          <Link to="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}

/** Thumb-reach shortcuts on phones. */
export function TabBar() {
  return (
    <nav aria-label="Shortcuts" className="tabbar">
      <Link activeProps={{ className: "is-active" }} to="/work">
        <Icon name="grid" size={20} />
        Work
      </Link>
      <Link activeProps={{ className: "is-active" }} to="/pricing">
        <Icon name="tag" size={20} />
        Pricing
      </Link>
      <a href={site.phoneHref}>
        <Icon name="phone" size={20} />
        Call
      </a>
      <Link activeProps={{ className: "is-active" }} to="/start">
        <Icon name="bolt" size={20} />
        Start
      </Link>
    </nav>
  );
}
