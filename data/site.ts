export const person = {
  firstName: "Timilehin",
  lastName: "Adeniran",
  email: "timishotdotcom@gmail.com",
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
      "A rental platform for students in Nigeria. Landlords and agents have their ID checked, and tenants search, chat, book and pay in one place.",
    builtWith: "Next.js, NestJS and TypeScript",
    image: "/work/tu-casa.webp",
    imageAlt: "Tu Casa home page following a student called Ada as she rents a flat near FUTA",
    link: "https://tu-casa-frontend-ui.vercel.app/",
    tint: "#bcd3f2",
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
      "A place to share AI prompts, and to search what other people have posted by tag, username or text.",
    builtWith: "Next.js, MongoDB and Tailwind CSS",
    image: "/work/tpromptopia.webp",
    imageAlt: "Tpromptopia home page with the headline Discover and share AI-powered prompts",
    link: "https://tpromptopia.vercel.app/",
    tint: "#ffdf9e",
  },
];

export const steps = [
  {
    name: "Plan",
    text: "We agree what the site is for, who it serves and what it needs to do. Then we settle the structure, navigation and content.",
  },
  {
    name: "Build",
    text: "I write the code and update you at every step, so you can see it taking shape and change direction early.",
  },
  {
    name: "Launch",
    text: "We check it together on phones and laptops, fix what's left, and put it live.",
  },
];
