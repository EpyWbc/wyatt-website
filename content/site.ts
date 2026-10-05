// All site content lives here. Edit this file, not the components.
// TODO(wyatt): replace every placeholder below with real content.

export const site = {
  name: "Wyatt Campbell",
  roles: ["Software Developer", "Web Designer", "Problem Solver"],
  tagline: "I build fast, thoughtful software and websites that feel alive.",
  email: "you@example.com",
  location: "Your City, ST",
  resumePdf: "/resume.pdf",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-handle" },
    { label: "Bitbucket", href: "https://bitbucket.org/your-handle" },
  ],
  about: [
    "Placeholder bio paragraph one. Who you are, what you study or do, what you care about building.",
    "Placeholder bio paragraph two. What you're looking for next.",
  ],
  // Put files in public/images/ and reference as "/images/name.jpg"
  photos: [] as { src: string; alt: string }[],
};

export type Project = {
  title: string;
  course: string;
  description: string;
  stack: string[];
  repo: string;
  image?: string;
};

export const projects: Project[] = [
  {
    title: "Class Project One",
    course: "CS 101 — Intro to Programming",
    description: "One or two lines on what it does and what you personally built.",
    stack: ["Java", "JUnit"],
    repo: "https://bitbucket.org/your-handle/repo-one",
  },
  {
    title: "Class Project Two",
    course: "CS 201 — Data Structures",
    description: "One or two lines on what it does and what you personally built.",
    stack: ["C++"],
    repo: "https://bitbucket.org/your-handle/repo-two",
  },
  {
    title: "Class Project Three",
    course: "CS 301 — Web Development",
    description: "One or two lines on what it does and what you personally built.",
    stack: ["React", "Node.js"],
    repo: "https://bitbucket.org/your-handle/repo-three",
  },
];

export type WorkSite = {
  name: string;
  client: string;
  role: string;
  url: string;
  image?: string;
};

export const work: WorkSite[] = [
  { name: "Client Site One", client: "Client Name", role: "Design & Development", url: "https://example.com" },
  { name: "Client Site Two", client: "Client Name", role: "Development", url: "https://example.com" },
];

export type Entry = { title: string; org: string; period: string; points: string[] };

export const experience: Entry[] = [
  {
    title: "Job Title",
    org: "Company",
    period: "2025 — Present",
    points: ["What you did, with a result if you have one.", "Another accomplishment."],
  },
];

export const education: Entry[] = [
  { title: "B.S. Your Major", org: "Your University", period: "2022 — 2026", points: [] },
];

export const skills: string[] = ["TypeScript", "React", "Next.js", "Java", "Python", "SQL", "Git", "Tailwind CSS"];
