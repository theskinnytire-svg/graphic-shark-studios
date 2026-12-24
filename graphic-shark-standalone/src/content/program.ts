export type Message = { from: "client" | "studio"; text: string };

export const homeThread: Message[] = [
  { from: "client", text: "New summer menu goes live Thursday. Photos are in the drive." },
  { from: "studio", text: "On it. Menu page, online ordering and the email. Anything else?" },
  { from: "client", text: "Add the cold brew subscription while you’re in there." },
  { from: "studio", text: "Done. Live Thursday 7am, report Friday." },
];

export const programThread: Message[] = [
  { from: "client", text: "Holiday hours start Monday. Update the site and the Google listing." },
  { from: "studio", text: "Done. Site banner, hours page and Google. Anything else?" },
  { from: "client", text: "Add a gift card, $25 to $100." },
  { from: "studio", text: "Live. Email goes out Thursday." },
  { from: "client", text: "Send me last month’s numbers." },
  { from: "studio", text: "Report attached. Two slow sellers flagged." },
];

export const deliverables = [
  { title: "Domain", text: "We buy it, point it, renew it and keep the DNS off your plate." },
  { title: "Hosting", text: "Managed hosting, SSL, backups and uptime monitoring." },
  {
    title: "Content",
    text: "Copy, photos, product data, menus and service pages, written and loaded.",
  },
  { title: "Imagery", text: "On-site photography, shot for the site you actually have." },
  {
    title: "Operations",
    text: "Orders, bookings, email, reports and the day-to-day running of the store.",
  },
  {
    title: "Support",
    text: "Text the team any day of the week. Your change is made within 12 to 24 hours.",
  },
];
