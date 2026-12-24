import type { MotifName } from "@/components/site/Adire";

export const person = {
  firstName: "Timilehin",
  lastName: "Adeniran",
  email: "timidotcom58@gmail.com",
  github: "https://github.com/timishot",
};

export type Project = {
  name: string;
  summary: string;
  builtWith?: string;
  image: string;
  imageAlt: string;
  /** Leave out when there is no public site to visit. */
  link?: string;
  /** Page colour while this project is in view, taken from the project itself. */
  tint: string;
};

export const projects: Project[] = [
  {
    name: "Tu Casa",
    summary:
      "A place for anyone in Nigeria to rent a home. Landlords and agents have their ID checked, and tenants search, chat, book and pay in one place.",
    builtWith: "Next.js, NestJS and TypeScript",
    image: "/work/tu-casa.webp",
    imageAlt: "Tu Casa home page following Ada from her first search to the keys of a flat in Akure",
    link: "https://tu-casa-frontend-ui.vercel.app/",
    tint: "#bcd3f2",
  },
  {
    name: "X Smarter",
    summary:
      "A learning site for secondary school students, with lessons, timed drills and a library. I built it with a team, working mostly on the student pages.",
    builtWith: "Next.js, TypeScript and React Query",
    image: "/work/x-smarter.webp",
    imageAlt: "X Smarter home page with the headline Get smarter, one question at a time, beside a maths question to try",
    link: "https://creativelearningsystem.com/",
    tint: "#f6e6c8",
  },
  {
    name: "B-Point",
    summary:
      "A bookshop you browse by the shelf. Every spine takes its colour from its cover, and picking one pulls the book out and turns it to face you.",
    builtWith: "Next.js, TypeScript and GSAP",
    image: "/work/b-point.webp",
    imageAlt: "B-Point home page with two shelves of colourful book spines on an orange wall",
    link: "https://b-point.vercel.app",
    tint: "#ffd0ae",
  },
  {
    name: "EventUp",
    summary:
      "What's on in one night, from sunset to sunrise. Scroll and the light changes hour by hour. Guests can join, vote in live polls and ask the host questions.",
    builtWith: "Next.js, TypeScript and SQLite",
    image: "/work/eventup.webp",
    imageAlt: "EventUp home page with the words What's on, from sunset to sunrise over an orange sky and city rooftops",
    link: "https://eventup-frontend.vercel.app",
    tint: "#cdc8f0",
  },
  {
    name: "Rotak",
    summary:
      "The website of a ship agency in Port Harcourt, with a private back office for making invoices and delivery notes.",
    builtWith: "Next.js, TypeScript and SQLite",
    image: "/work/rotak.webp",
    imageAlt: "Rotak Global Logistics home page with a large ship at anchor behind the headline",
    link: "https://sheri4globalservice.vercel.app",
    tint: "#bfdcdf",
  },
  {
    name: "Cara",
    summary:
      "A clothes shop with one rail, hung from the quietest shirt to the loudest. It also puts outfits together and tells you why they work.",
    builtWith: "Next.js and TypeScript",
    image: "/work/cara.webp",
    imageAlt: "Cara home page with patterned shirts on a clothes rail above the words How loud today?",
    link: "https://e-commerce-eight-eta-47.vercel.app",
    tint: "#f2c9ea",
  },
  {
    name: "Tpromptopia",
    summary:
      "AI prompts written as sentences with gaps. Fill in your own words, then copy the prompt or open it in an AI chat.",
    builtWith: "Next.js, TypeScript and MongoDB",
    image: "/work/tpromptopia-prompts.webp",
    imageAlt: "Tpromptopia showing a prompt for a wedding toast in large green letters on yellow, with white gaps to fill in",
    link: "https://tpromptopia.vercel.app/",
    tint: "#cfe8d2",
  },
];

export type Skill = {
  name: string;
  text: string;
  tools?: string;
  links: { label: string; href: string }[];
  pattern: [MotifName, MotifName];
};

export const skills: Skill[] = [
  {
    name: "Screens",
    text: "The pages people use. They work on a small phone as well as a laptop, and things move when it helps you follow what's going on.",
    tools: "React, Next.js, TypeScript and GSAP",
    links: [
      { label: "Visit B-Point", href: "https://b-point.vercel.app" },
      { label: "Visit Cara", href: "https://e-commerce-eight-eta-47.vercel.app" },
    ],
    pattern: ["sun", "leaves"],
  },
  {
    name: "Servers",
    text: "The part you don't see. It keeps accounts, bookings, chat and payments in order, on a database I design to fit the job.",
    tools: "NestJS, Node.js, PostgreSQL, MongoDB and SQLite",
    links: [
      { label: "Visit Tu Casa", href: "https://tu-casa-frontend-ui.vercel.app/" },
      { label: "Visit EventUp", href: "https://eventup-frontend.vercel.app" },
    ],
    pattern: ["diamonds", "rings"],
  },
  {
    name: "People",
    text: "You talk to me, the person writing the code. I live in Nigeria and work with clients in any time zone, on my own or in a team like the one behind X Smarter.",
    links: [{ label: "Get in touch", href: "#contact" }],
    pattern: ["dots", "chevrons"],
  },
];

export const steps = [
  {
    name: "Plan",
    text: "We agree what the site is for and who will use it. Nothing gets built until that's clear.",
    you: "The idea, who it's for, and a few sites you like.",
    me: "A list of pages, how they connect, and what to build first.",
  },
  {
    name: "Build",
    text: "I write the code and show you each part as it's ready, so changing your mind early costs little.",
    you: "A look at each part, and an honest opinion.",
    me: "Working pages you can open on your own phone.",
  },
  {
    name: "Launch",
    text: "We check it together on phones and laptops, fix what's left and put it live.",
    you: "One last look, then your yes.",
    me: "The final fixes, then a site anyone can visit.",
  },
];
