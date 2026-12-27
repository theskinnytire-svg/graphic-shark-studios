/**
 * Everything the package builder on /pricing uses. Change a price here and the
 * cards, the live estimate and the budget tabs all follow.
 */
export type PlanId = "program" | "custom";

export const plans: Record<
  PlanId,
  { name: string; price: number; from?: boolean; tag: string; text: string }
> = {
  program: {
    name: "100% program",
    price: 299,
    tag: "$0 setup",
    text: "A fully custom 10-page site, designed from the ground up or rebuilt from your existing one. Custom design and graphics throughout, a sharper mobile experience, hosting included, and we can manage your contact forms and domain. Four hours of site management every month. Live in under 48 hours.",
  },
  custom: {
    name: "Full Custom",
    price: 899,
    from: true,
    tag: "Scoped on a call",
    text: "For larger companies with multiple employees. Custom backend systems, admin tools, integrations and B2B platforms built around how your business runs. Scoped on a discovery call.",
  },
};

export const included = [
  "10 custom pages",
  "Ground-up design or rework of your current site",
  "Full custom design and graphics",
  "Improved mobile experience",
  "Hosting",
  "Contact form and domain management",
  "4 hours of site management a month",
  "Live in under 48 hours",
];

/** Added to the monthly price when someone picks month to month. */
export const monthToMonthFee = 299;

export interface AddOn {
  id: string;
  name: string;
  text: string;
  price: number;
  /** Set for add-ons people can buy more than one of. */
  unit?: string;
}

export const addOns: AddOn[] = [
  { id: "social", name: "Social sharing", text: "Share products and posts straight to your social channels.", price: 9 },
  { id: "popups", name: "Promotion pop-ups", text: "Timed and triggered promos that turn visitors into buyers.", price: 9 },
  { id: "pages", name: "Extra pages", text: "Five more custom pages on top of your ten.", price: 19 },
  { id: "newsletter", name: "Newsletter tools", text: "Signup forms, list management and campaigns.", price: 19 },
  { id: "analytics", name: "Enhanced analytics", text: "Deeper insight into what visitors do and where sales come from.", price: 19 },
  { id: "admin", name: "Admin access", text: "Your own login to edit pages, swap photos and post updates.", price: 29 },
  { id: "seo", name: "SEO Growth", text: "Custom SEO fields, schema and structured data built into the site.", price: 29 },
  { id: "future", name: "Future features", text: "New features and tech updates added as we build them.", price: 29 },
  { id: "feeds", name: "Live product feeds", text: "Real-time product, price and stock feeds, per brand.", price: 39, unit: "brand" },
  { id: "booking", name: "Online booking", text: "Availability, deposits, reminders and calendar sync.", price: 49 },
  { id: "quotes", name: "Quotes & invoicing", text: "Build quotes, take approvals and send invoices with payment links.", price: 49 },
  { id: "graphics", name: "Brand graphics", text: "A monthly pack of fresh graphics for web, social or print.", price: 59 },
  { id: "b2b", name: "B2B / dealer portal", text: "Dealer logins, pricing tiers and a dealer application form.", price: 69 },
  { id: "integration", name: "Custom integration", text: "Connect one outside system, like QuickBooks, Stripe or your POS.", price: 79, unit: "system" },
  { id: "management", name: "Extra site management", text: "Two more hours of updates, data work or graphics each month.", price: 89 },
  { id: "content", name: "SEO content", text: "Custom articles every month to grow search traffic.", price: 89 },
];

export interface OneTime {
  id: string;
  name: string;
  text: string;
  /** null means it is quoted by scope. */
  price: number | null;
  unit?: string;
}

export const oneTime: OneTime[] = [
  { id: "internal", name: "Custom internal pages", text: "Extra designed pages, per page.", price: 45, unit: "page" },
  { id: "layout", name: "Customized layout", text: "Custom header, menu, footer or blocks.", price: 299 },
  { id: "brand", name: "Brand identity starter", text: "Logo, colors and a one-page brand sheet.", price: 399 },
  { id: "seosetup", name: "Full SEO package", text: "Research, keyword strategy, landing pages and setup for SEO Growth and SEO content.", price: 2500 },
  { id: "photo", name: "On-site photography", text: "A shoot at your location for products, space and team. Free on projects over $20,000.", price: null },
];

export type Selection = Record<string, number>;

export interface Budget {
  id: string;
  label: string;
  plan: PlanId;
  items: Selection;
  /** True when the package can only be priced on a call. */
  quoted?: boolean;
}

export const budgets: Budget[] = [
  {
    id: "5k",
    label: "$5,000 a year",
    plan: "program",
    items: { admin: 1, seo: 1, newsletter: 1, analytics: 1, popups: 1, social: 1 },
  },
  {
    id: "10k",
    label: "$10,000 a year",
    plan: "program",
    items: {
      admin: 1, seo: 1, content: 1, newsletter: 1, analytics: 1, booking: 1,
      quotes: 1, integration: 1, graphics: 1, management: 1, future: 1,
    },
  },
  {
    id: "20k",
    label: "$20,000 a year",
    plan: "custom",
    items: {
      content: 1, b2b: 1, integration: 2, feeds: 2, booking: 1, quotes: 1,
      graphics: 1, management: 1, analytics: 1, newsletter: 1, future: 1,
    },
  },
  { id: "50k", label: "$50,000+ a year", plan: "custom", items: {}, quoted: true },
];

export interface Package {
  plan: PlanId;
  monthToMonth: boolean;
  items: Selection;
}

export const emptyPackage: Package = { plan: "program", monthToMonth: false, items: {} };

export function totals(pkg: Package) {
  let monthly = plans[pkg.plan].price + (pkg.monthToMonth ? monthToMonthFee : 0);
  let once = 0;
  for (const item of addOns) monthly += item.price * (pkg.items[item.id] ?? 0);
  for (const item of oneTime) once += (item.price ?? 0) * (pkg.items[item.id] ?? 0);
  return { monthly, once, annual: monthly * 12 };
}

/**
 * Full Custom and by-quote items have no fixed price, so they can't be paid
 * for online. Bill those from the Stripe dashboard.
 */
export function canPayOnline(pkg: Package): boolean {
  return pkg.plan === "program" && !oneTime.some((i) => i.price === null && pkg.items[i.id]);
}

/** Packages travel in the URL as "program.admin.seo.feeds-2", so links can be shared. */
export function encodePackage(pkg: Package): string {
  const parts: string[] = [pkg.plan];
  if (pkg.monthToMonth) parts.push("monthly");
  for (const { id } of [...addOns, ...oneTime]) {
    const count = pkg.items[id] ?? 0;
    if (count > 0) parts.push(count > 1 ? `${id}-${count}` : id);
  }
  return parts.join(".");
}

export function decodePackage(value: string | undefined): Package | null {
  if (!value) return null;
  const [plan, ...rest] = value.split(".");
  if (plan !== "program" && plan !== "custom") return null;
  const known = new Map([...addOns, ...oneTime].map((i) => [i.id, i]));
  const pkg: Package = { plan, monthToMonth: false, items: {} };
  for (const part of rest) {
    if (part === "monthly") {
      pkg.monthToMonth = true;
      continue;
    }
    const [id, count] = part.split("-");
    const item = known.get(id);
    if (!item) continue;
    const n = Number.parseInt(count ?? "1", 10);
    pkg.items[id] = item.unit ? Math.min(Math.max(n || 1, 1), 20) : 1;
  }
  return pkg;
}

export function describePackage(pkg: Package): string {
  const { monthly, once } = totals(pkg);
  const names = [...addOns, ...oneTime]
    .filter((i) => pkg.items[i.id])
    .map((i) => (pkg.items[i.id] > 1 ? `${i.name} ×${pkg.items[i.id]}` : i.name));
  return [
    `${plans[pkg.plan].name}${pkg.monthToMonth ? " (month to month)" : ""}`,
    `${money(monthly)}/mo${once ? ` + ${money(once)} one time` : ""}`,
    names.length ? names.join(", ") : "No add-ons",
  ].join(" · ");
}

export const money = (n: number) => `$${n.toLocaleString("en-US")}`;
