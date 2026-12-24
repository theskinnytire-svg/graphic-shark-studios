/**
 * The portfolio. To add a project, add an entry to `projects`. Give it a
 * `caseStudy` and it gets its own page at /work/<slug>; without one, its card
 * links straight to the live site.
 *
 * Screenshots live in public/assets/work as <slug>-desktop.webp and
 * <slug>-phone.webp. Set `shots: true` once they exist. Only projects with a
 * case study need the phone one.
 */
export const industries = [
  { id: "e-commerce", label: "E-commerce" },
  { id: "automotive", label: "Automotive" },
  { id: "outdoors", label: "Outdoors" },
  { id: "events", label: "Events" },
  { id: "rentals-booking", label: "Rentals & booking" },
  { id: "service-business", label: "Service business" },
  { id: "media-personal", label: "Media & personal" },
] as const;

export type IndustryId = (typeof industries)[number]["id"];
export type Tint = "pink" | "blue" | "yellow" | "purple";
export type TextBlock = { title: string; text: string };

export interface CaseStudy {
  eyebrow: string;
  lede: string;
  brief: string;
  meta: { label: string; value: string }[];
  bar: { label: string; value: string }[];
  story?: TextBlock[];
  video?: { id: string; title: string };
  before?: { domain: string; caption: string };
  surface: TextBlock[];
  hood: TextBlock[];
  result: string;
  stat?: { value: string; label: string };
  next: { slug: string; teaser: string };
}

export interface Project {
  slug: string;
  name: string;
  domain: string;
  url: string;
  industry: IndustryId;
  line: string;
  tint: Tint;
  shots?: boolean;
  /** Set once <slug>-before.webp exists; turns on the before/after slider. */
  beforeShot?: boolean;
  featured?: boolean;
  inDevelopment?: boolean;
  blurb?: string;
  more?: { label: string; url: string }[];
  caseStudy?: CaseStudy;
}

export const projects: Project[] = [
  {
    slug: "rattlesnake-gravel",
    name: "Rattlesnake Gravel",
    domain: "rattlesnakegravel.com",
    url: "https://www.rattlesnakegravel.com/",
    industry: "events",
    line: "Events · Event & registration site",
    tint: "pink",
    shots: true,
    featured: true,
    caseStudy: {
      eyebrow: "Events · 100% program · Event & registration site",
      lede: "Zero to live in under 7 days.",
      brief:
        "Rattlesnake Gravel Grind is a gravel race on working ranch roads outside Sweetwater, Texas, and one of the fastest-growing events in the sport. When it came to us, it had two problems: getting found, and turning interest into riders who actually register and make the trip.",
      meta: [
        { label: "Industry", value: "Events" },
        { label: "Build type", value: "Event & registration site" },
        { label: "Scope", value: "Creator content, website, copy, domain, launch" },
        { label: "Program", value: "100%" },
        { label: "Timeline", value: "Under 7 days" },
        { label: "Studio role", value: "Everything" },
      ],
      bar: [
        { label: "Program", value: "100%" },
        { label: "Systems", value: "Adventure planner, registration routing" },
        { label: "Content", value: "Written by us" },
        { label: "Status", value: "Live" },
      ],
      story: [
        {
          title: "Get them talking.",
          text: "We flew a well-known cycling creator to Sweetwater two years in a row to ride and film the race. His two YouTube videos went viral and put Rattlesnake on the map.",
        },
        {
          title: "Handle the rush.",
          text: "The attention brought a flood of questions and riders who wanted to sign up fast. The old site couldn’t keep up, so we rebuilt it from zero: a new optimized domain, every word of copy, all the content and every function. Live in under 7 days.",
        },
        {
          title: "Run it 100%.",
          text: "Rattlesnake is a 100% program client. We built it, we wrote it, and we keep it current, so the race team can focus on race weekend.",
        },
      ],
      video: { id: "5txh5RYC-jY", title: "Was This The PERFECT Gravel Race Course For RACING?" },
      before: {
        domain: "rattlesnakegravelgrind.bike",
        caption: "Same race, new front door. One week apart.",
      },
      surface: [
        {
          title: "Plan Your Adventure",
          text: "A guided questionnaire that asks riders what they want to race and how they want their weekend to go, then hands back the right registration links and a personalized event schedule.",
        },
        {
          title: "Registration that routes itself",
          text: "Gravel and XCMTB riders land on BikeReg, runners on RunReg, and nobody signs up for the wrong event.",
        },
        {
          title: "A race-weekend hub",
          text: "Schedule, routes, lodging, race guide and every result since 2022, one tap away.",
        },
        {
          title: "Built for the start line",
          text: "Phone first, fast on a weak signal in West Texas.",
        },
      ],
      hood: [
        {
          title: "Planner logic",
          text: "Every combination of answers maps to the right links and a schedule, and it updates when the race adds an event.",
        },
        {
          title: "New domain, launched clean",
          text: "Registered, optimized and deployed from scratch to replace the old site.",
        },
        {
          title: "Content we run",
          text: "Updates, sponsors and race news go out through our 100% program.",
        },
      ],
      result:
        "Two viral videos brought the riders. A site built in under a week gave them a clear path from “what is this?” to “I’m registered.”",
      next: { slug: "book-bass-lake", teaser: "Vacation rentals" },
    },
  },
  {
    slug: "book-bass-lake",
    name: "Book Bass Lake",
    domain: "bookbasslake.com",
    url: "https://bookbasslake.com/",
    shots: true,
    industry: "rentals-booking",
    line: "Vacation rentals · Booking site",
    tint: "blue",
    featured: true,
    caseStudy: {
      eyebrow: "Rentals & booking · Booking site + team apps",
      lede: "Found on search. Booked from a phone.",
      brief:
        "Book Bass Lake manages vacation rentals at Bass Lake, just outside Yosemite. They had great properties and plenty of content, but guests couldn’t find them on search, and the old site was hard to use on a phone. We rebuilt the guest site for search and mobile, then built the tools the team runs the business on.",
      meta: [
        { label: "Industry", value: "Rentals & booking" },
        { label: "Build type", value: "Booking site + team apps" },
        { label: "Scope", value: "Site, SEO, photography, admin, two apps" },
        { label: "Timeline", value: "Under 15 business days" },
        { label: "Studio role", value: "Design, build, systems, photos" },
      ],
      bar: [
        { label: "Systems", value: "Booking sync, calendar sync, property engine, 2 apps" },
        { label: "Content", value: "Client copy, new photography by us" },
        { label: "Status", value: "Live" },
      ],
      before: {
        domain: "basslakehomerentals.com",
        caption: "Same properties. Built to be found and booked.",
      },
      surface: [
        {
          title: "Search that ranks",
          text: "Rebuilt structure, page speed and property pages written to show up when travelers search Bass Lake rentals.",
        },
        {
          title: "Mobile-first booking",
          text: "Browse, check dates and book from a phone without pinching and zooming.",
        },
        {
          title: "New photography",
          text: "We shot fresh photos of the properties so the listings sell the stay.",
        },
        {
          title: "Live availability",
          text: "Every property shows real dates, pulled straight from the booking system.",
        },
      ],
      hood: [
        {
          title: "Booking system integration",
          text: "The site connects to their existing booking platform and property feed, so nothing gets entered twice.",
        },
        {
          title: "Full calendar sync",
          text: "Bookings, blocks and availability stay in step everywhere.",
        },
        {
          title: "Property management engine",
          text: "The team adds new properties and edits existing ones from their own admin.",
        },
        {
          title: "Team app",
          text: "A custom app the staff uses to manage properties and bookings day to day.",
        },
        {
          title: "Cleaning crew app",
          text: "A second app for the cleaning service to manage cleanings and check-in times between guests.",
        },
      ],
      result:
        "More guests finding them on search, an easier booking path on mobile, and one set of tools for the office and the cleaning crew. Start to finish in under 15 business days.",
      stat: { value: "+5,000", label: "new unique visitors in the first 30 days" },
      next: { slug: "trail-lights-depot", teaser: "Lighting storefront" },
    },
  },
  {
    slug: "trail-lights-depot",
    name: "Trail Lights Depot",
    domain: "traillightsdepot.com",
    url: "https://traillightsdepot.com/",
    industry: "e-commerce",
    line: "Lighting · Storefront",
    tint: "yellow",
    shots: true,
    featured: true,
    caseStudy: {
      eyebrow: "E-commerce · Brand, storefront & SEO",
      lede: "From no name to the brightest in the business. Under 30 days.",
      brief:
        "Trail Lights Depot came to us with nothing: no logo, no brand, no site. They wanted to sell off-road and trail lighting from the top brands without hand-entering 4,000+ products. We built the brand, the store and the data behind it, then gave customers a reason to trust them over the big-box sellers.",
      meta: [
        { label: "Industry", value: "E-commerce" },
        { label: "Build type", value: "Brand, storefront & SEO" },
        { label: "Scope", value: "Identity, store, live data feeds, SEO, content" },
        { label: "Timeline", value: "0 to 100% in under 30 days" },
        { label: "Studio role", value: "Everything" },
      ],
      bar: [
        { label: "Systems", value: "Live brand feeds, bulk product editor, brightness sort" },
        { label: "Content", value: "Brand, articles and SEO by us" },
        { label: "Status", value: "Live" },
      ],
      story: [
        {
          title: "Build the brand.",
          text: "From zero to a full identity: name treatment, logo, colors and a voice that sounds like someone who actually runs lights on the trail.",
        },
        {
          title: "Fill the shelves.",
          text: "We connected them to ASAP Network for a live feed of the most popular lighting brands, so products, prices and stock update in real time without anyone touching them.",
        },
        {
          title: "Earn the search.",
          text: "An in-depth SEO campaign and one of the best lighting education libraries in the industry, linked from every page footer.",
        },
      ],
      surface: [
        {
          title: "Brightest of the Bright",
          text: "We saw customers searching for the brightest lights, so we built a sort that ranks every light by output.",
        },
        {
          title: "Best Bang for the Buck",
          text: "Articles that compare lumens per dollar, so buyers can see exactly what they get for the money.",
        },
        {
          title: "The lighting library",
          text: "Buying guides and how-tos that answer questions before a customer has to ask.",
        },
        {
          title: "A brand that looks established",
          text: "A full identity carried across the store, the products and the content.",
        },
      ],
      hood: [
        {
          title: "Live data feeds",
          text: "Brand catalogs from ASAP Network that update in real time.",
        },
        {
          title: "Bulk product editing",
          text: "Titles, images and custom lighting attributes (lumens, beam pattern, mount, voltage) updated across the whole catalog at once.",
        },
        {
          title: "SEO structure",
          text: "Product, category and article pages built to rank.",
        },
      ],
      result:
        "A brand-new lighting store with a full identity, 4,000+ SKUs on live feeds and a content library competitors can’t match. Zero to 100% in under 30 days.",
      stat: { value: "4,000+", label: "SKUs on live feeds" },
      next: { slug: "rattlesnake-gravel", teaser: "Events" },
    },
  },
  {
    slug: "complete-web-solutions",
    name: "Complete Web Solutions",
    domain: "completewebsol.com",
    url: "https://www.completewebsol.com/",
    shots: true,
    industry: "automotive",
    line: "Automotive commerce · Five storefronts",
    blurb: "Same concept, different look: one commerce engine, five storefront designs.",
    tint: "purple",
    more: [
      { label: "Full Send", url: "https://full-send.completewebdemo.com/" },
      { label: "Shopfront", url: "https://shopfront.completewebdemo.com/" },
      { label: "Nightfall", url: "https://nightfall.completewebdemo.com/" },
      { label: "Brightline", url: "https://brightline.completewebdemo.com/" },
      { label: "Brand Command", url: "https://brand-command.completewebdemo.com/" },
    ],
  },
  {
    slug: "rad-flo-shocks",
    name: "Rad Flo Shocks",
    domain: "radfloshocks.com",
    url: "https://radfloshocks.com/",
    shots: true,
    industry: "automotive",
    line: "Suspension · Storefront",
    blurb: "A new digital platform that lifted sales 34%.",
    tint: "pink",
  },
  {
    slug: "injected-motorsports",
    name: "Injected Motorsports",
    domain: "injectedmotorsports.com",
    url: "https://www.injectedmotorsports.com/",
    industry: "automotive",
    line: "Automotive · Storefront",
    tint: "blue",
    shots: true,
  },
  {
    slug: "op-mustang",
    name: "OP Mustang",
    domain: "opmustang.com",
    url: "https://www.opmustang.com/",
    shots: true,
    industry: "automotive",
    line: "Automotive · Parts storefront",
    tint: "yellow",
  },
  {
    slug: "carolina-clutch",
    name: "Carolina Clutch",
    domain: "carolina.cws.dev",
    url: "https://carolina.cws.dev/",
    shots: true,
    industry: "automotive",
    line: "Clutches · Storefront",
    tint: "purple",
    inDevelopment: true,
  },
  {
    slug: "out-there-adventure",
    name: "Out There Adventure Co.",
    domain: "otadvco.com",
    url: "https://www.otadvco.com/",
    industry: "outdoors",
    line: "Overlanding · Storefront",
    tint: "yellow",
    shots: true,
  },
  {
    slug: "where-we-dine",
    name: "Where We Dine",
    domain: "wherewedine.com",
    url: "https://www.wherewedine.com/",
    shots: true,
    industry: "e-commerce",
    line: "E-commerce · Dropship store",
    tint: "pink",
  },
  {
    slug: "terra-source-network",
    name: "Terra Source Network",
    domain: "tsn.cws.dev",
    url: "https://tsn.cws.dev/",
    shots: true,
    industry: "service-business",
    line: "Pond & landscape · B2B product data platform",
    blurb:
      "A B2B data distribution platform where dealers download website-ready load sheets from the top brands in the pond and landscaping industry.",
    tint: "blue",
    inDevelopment: true,
  },
  {
    slug: "terra-mesa-supply",
    name: "Terra Mesa Supply",
    domain: "terramesasupply.com",
    url: "https://www.terramesasupply.com/",
    shots: true,
    industry: "e-commerce",
    line: "Pond & landscape · Supply storefront",
    tint: "purple",
  },
  {
    slug: "golden-hour-turnovers",
    name: "Golden Hour Turnovers",
    domain: "goldenhourturnovers.com",
    url: "https://goldenhourturnovers.com/",
    shots: true,
    industry: "service-business",
    line: "Cleaning services · Site + custom scheduling app",
    tint: "yellow",
  },
  {
    slug: "above-avg-joe",
    name: "Above Avg Joe",
    domain: "aboveavgjoe.com",
    url: "https://aboveavgjoe.com/",
    shots: true,
    industry: "media-personal",
    line: "Podcast · Show site",
    tint: "blue",
  },
  {
    slug: "wynter-pearce",
    name: "Wynter Pearce",
    domain: "wynterpearce.com",
    url: "https://wynterpearce.com/",
    shots: true,
    industry: "media-personal",
    line: "Actor · Portfolio site",
    tint: "purple",
  },
];

export const featured = projects.filter((p) => p.featured);
export const caseStudies = projects.filter((p) => p.caseStudy);
export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
