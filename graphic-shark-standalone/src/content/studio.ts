export const beliefs = [
  "The business comes first",
  "Show the real thing",
  "Build the whole surface",
  "Stay on after launch",
  "The person who built it answers the phone",
];

export interface Member {
  id: string;
  name: string;
  people?: string;
  title: string;
  text: string;
  skill: string;
  phone?: string;
  email?: string;
}

/** Portraits are public/assets/team/<id>-headshot.webp and <id>-action.webp. */
export const team: Member[] = [
  {
    id: "tyler",
    name: "Tyler Pearce",
    title: "Team Leader · Lead Graphic Designer",
    text: "Tyler leads the Graphic Shark crew and owns the art direction and flow of every site we build. If it looks right and reads right, he signed off on it.",
    skill: "Design",
    phone: "559-352-3878",
    email: "tyler@graphicsharkstudios.com",
  },
  {
    id: "kristin",
    name: "Kristin Pearce",
    title: "Project Manager · Lead Customer Support",
    text: "Kristin is your main point of contact for every change, fix or improvement after launch. Text her, and it gets on the board.",
    skill: "Support",
    phone: "559-676-1016",
    email: "kristin@graphicsharkstudios.com",
  },
  {
    id: "matt",
    name: "Matt Schreiber",
    title: "Lead Engineer · Code & Digital Engineering",
    text: "Matt lives in the Matrix and makes all the code work. Integrations, backend systems, the stuff that has to just run: that’s his.",
    skill: "Code",
    email: "matt@graphicsharkstudios.com",
  },
  {
    id: "amanda",
    name: "Amanda Wickett",
    title: "Lead Data Engineer · Product & Company Data",
    text: "Amanda turns messy product and company data into clean, ready-to-load imports. If you have data, she’ll make it better.",
    skill: "Data",
    phone: "719-432-9415",
    email: "amanda@graphicsharkstudios.com",
  },
  {
    id: "social-team",
    name: "Social & Ads Team",
    people: "Athan, Wynter, Jason",
    title: "Social Media & Advertising",
    text: "The crew that brings your brand to life on social: content calendars, posts, ads and the campaigns that keep people coming back.",
    skill: "Social",
  },
  {
    id: "content-team",
    name: "Content Team",
    people: "Derek, Cody, James",
    title: "Copy & Content",
    text: "They write the words on your site so it sounds like you and speaks straight to your customer.",
    skill: "Copy",
  },
];
