import { contributions } from "../../public/dt";

export type ExperienceEntry = {
  id: string;
  company: string;
  position: string;
  period: string;
  location?: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  notableAchievements: string[];
  links?: { label: string; url: string }[];
};

const source = (ref: string) => contributions.find((item) => item.ref === ref);

const hominex = source("Hominex");
const lingofam = source("Lingofam");
const nazaninghodsi = source("Nazaninghodsi");
const mechanimix = source("Mechanimix");
const sharjino = source("Sharjino");

/**
 * Experience content is kept separate from presentation.
 * Add a new object to this array to add another role to the timeline.
 * Metrics/achievements are intentionally empty until real values are supplied.
 */
export const experiences: ExperienceEntry[] = [
  {
    id: "mechanimix",
    company: "Mechanimix",
    position: "Full-Stack Developer (Remote)",
    period: mechanimix?.Time ?? "",
    location: "Turkey",
    description: mechanimix?.Desc[0] ?? "",
    responsibilities: [
      "Building client and admin workflows for 3D modeling and CNC machining requests.",
      "Integrating payment processing into the platform.",
      "Collaborating with a distributed team through clear, async communication.",
    ],
    technologies: [],
    notableAchievements: [],
    links: mechanimix?.Links.filter((link) => link.url).map((link) => ({
      label: link.title,
      url: link.url,
    })),
  },
  {
    id: "hominex",
    company: "Hominex",
    position: "Frontend Developer / Full-Stack Developer",
    period: hominex?.Time ?? "",
    location: "Bojnord, Iran",
    description: hominex?.Desc[0] ?? "",
    responsibilities: [
      "Building responsive interfaces with Next.js, React and TypeScript.",
      "Maintaining consistent styling with Tailwind CSS.",
      "Supporting back-end tasks such as API proxy configuration for clean front-end data flow.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Redux",
      "NestJS",
    ],
    notableAchievements: [],
    links: hominex?.Links.filter((link) => link.url).map((link) => ({
      label: link.title,
      url: link.url,
    })),
  },
  {
    id: "lingofam",
    company: "Lingofam",
    position: "Full-Stack Developer",
    period: lingofam?.Time ?? "",
    description: lingofam?.Desc[0] ?? "",
    responsibilities: [
      "Developing the front-end for core teaching and scheduling flows.",
      "Keeping lessons and schedules clear and easy to navigate.",
      "Paying close attention to responsive layout, accessibility and usability.",
    ],
    technologies: [],
    notableAchievements: [],
    links: lingofam?.Links.filter((link) => link.url).map((link) => ({
      label: link.title,
      url: link.url,
    })),
  },
  {
    id: "nazaninghodsi",
    company: "Nazaninghodsi",
    position: "Portfolio Developer",
    period: nazaninghodsi?.Time ?? "",
    description: nazaninghodsi?.Desc[0] ?? "",
    responsibilities: [
      "Building an image-first portfolio for a professional photographer.",
      "Translating the photographer's aesthetic into a functional website.",
      "Tuning gallery layouts and page transitions for desktop and mobile.",
    ],
    technologies: [],
    notableAchievements: [],
    links: nazaninghodsi?.Links.filter((link) => link.url).map((link) => ({
      label: link.title,
      url: link.url,
    })),
  },
  {
    id: "sharjino",
    company: "Sharjino",
    position: "Frontend Developer",
    period: sharjino?.Time ?? "",
    location: "Mashhad, Iran",
    description: sharjino?.Desc[0] ?? "",
    responsibilities: [
      "Working on an apartment charge management system for residential complexes.",
      "Gaining hands-on experience with modern front-end technologies and agile workflows.",
    ],
    technologies: [],
    notableAchievements: [],
    links: sharjino?.Links.filter((link) => link.url).map((link) => ({
      label: link.title,
      url: link.url,
    })),
  },
];
