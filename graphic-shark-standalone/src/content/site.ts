/** Studio details, navigation and everything that repeats on every page. */
export const site = {
  name: "Graphic Shark Studios",
  url: "https://graphicsharkstudios.com",
  title: "Graphic Shark Studios | Custom Websites, Backend Systems & Business Tools",
  description:
    "Custom websites, e-commerce, backend systems and in-house business tools, designed and built from scratch for how your company works. No templates. No startup costs.",
  descriptor:
    "Custom websites, backend systems and business tools. Built in the Sierra National Forest, near Yosemite, California.",
  location: "Sierra National Forest, near Yosemite, California",
  themeColor: "#120C1F",
  phone: "559-352-3878",
  phoneHref: "tel:+15593523878",
  smsHref: "sms:+15593523878",
  email: "tyler@graphicsharkstudios.com",
  /** Second contact, for current clients who need a change or a fix. */
  supportEmail: "support@graphicsharkstudios.com",
  /** Set to false to hide every email address on the site. */
  showEmail: true,
  /** Marks for the "live sites" stats. Update when a new site launches. */
  liveSites: 13,
};

export type NavItem = { label: string; to: string; note: string };

export const nav: NavItem[] = [
  { label: "Work", to: "/work", note: "Live sites, real businesses" },
  { label: "Services", to: "/services", note: "Front end and back end" },
  { label: "Backend", to: "/backend", note: "The part nobody shows" },
  { label: "Process", to: "/process", note: "How a build runs" },
  { label: "100% Program", to: "/100-percent-program", note: "We run it. You text." },
  { label: "Pricing", to: "/pricing", note: "Build your package" },
  { label: "Studio", to: "/studio", note: "Meet the crew" },
];

export const marquee = [
  "Fully custom",
  "No templates",
  "No page builders",
  "Phone first",
  "Built to sell",
  "Backend included",
  "$0 setup",
];

export type FooterLink = { label: string; to: string; search?: Record<string, string> };

export const footer: { title: string; links: FooterLink[] }[] = [
  {
    title: "Work",
    links: [
      { label: "All work", to: "/work" },
      { label: "E-commerce", to: "/work", search: { industry: "e-commerce" } },
      { label: "Automotive", to: "/work", search: { industry: "automotive" } },
      { label: "Events", to: "/work", search: { industry: "events" } },
      { label: "Rentals & booking", to: "/work", search: { industry: "rentals-booking" } },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Services", to: "/services" },
      { label: "Backend", to: "/backend" },
      { label: "Process", to: "/process" },
      { label: "100% Program", to: "/100-percent-program" },
      { label: "Pricing", to: "/pricing" },
      { label: "Studio", to: "/studio" },
      { label: "FAQ", to: "/faq" },
    ],
  },
  {
    title: "Start",
    links: [
      { label: "Start a project", to: "/start" },
      { label: "Contact", to: "/contact" },
      { label: "Request a demo", to: "/contact", search: { topic: "demo" } },
      { label: "Make a payment", to: "/pay" },
    ],
  },
];
