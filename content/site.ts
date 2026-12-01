// All site content lives here. Edit this file, not the components.

export const site = {
  name: "Wyatt Campbell",
  role: "Web Developer & Digital Marketer",
  tagline: "Developer and digital marketer in Tallahassee, FL, building apps, websites, and AI-powered content for small businesses.",
  // Hero headline; the accent word follows the last line in serif italic.
  headline: ["Software, websites &", "strategy that help", "businesses"],
  headlineAccent: "grow.",
  // Hero subheading: first line bright, the rest muted.
  intro: [
    "Developer and digital marketer based in Tallahassee, FL.",
    "Building apps, websites, and AI-powered content for small businesses.",
    "B.S. Information Communication & Technology, Florida State University (expected May 2027).",
  ],
  // TODO(wyatt): resume spells it "campbel10l"; confirm this is right.
  email: "wyatt.campbel10l@outlook.com",
  location: "Tallahassee, FL",
  resumePdf: "/wyatt-personal/Wambell_Resume-Updated.pdf",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/wyatt-campbell10/" },
    // TODO(wyatt): add { label: "Bitbucket", href: "https://bitbucket.org/<you>" } once you have the URL.
  ],
  // TODO(wyatt): drafted from your resume; rewrite in your own voice.
  about: [
    "I'm an Information Communication & Technology student at Florida State University and an IT support associate at Epyon Technologies, where I manage more than ten websites. Day to day that means SEO, Google Ads, WordPress builds, and AI workflows that automate content creation.",
    "I like the overlap between building things and getting them found. Outside of work I'm on the FSU Women's Basketball scout team, and you'll find me on a golf course or following FSU sports.",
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
    title: "Information Technology Support Associate",
    org: "Epyon Technologies",
    period: "Feb 2024 — Present",
    points: [
      "Manage 10+ websites, growing traffic through search engine optimization and Google Ads CPM campaigns.",
      "Run AI and machine-learning workflows that automate content creation across those sites.",
      "Build and support WordPress websites.",
      "Provide introductory support for IT systems and network topologies.",
    ],
  },
  {
    title: "Security Guard / Floor Manager",
    org: "Recess Club LLC",
    period: "Aug 2023 — Feb 2024",
    points: [
      "Cold called and texted to sell tables nightly, driving revenue.",
      "Managed large crowds and de-escalated conflicts with a small, communication-driven team.",
    ],
  },
];

export const education: Entry[] = [
  {
    title: "B.S. Information Communication & Technology",
    org: "Florida State University, College of Communication and Information",
    period: "Expected May 2027",
    points: ["Dean's List, Spring 2024 – Fall 2025"],
  },
];

export const skills: string[] = [
  "Python", "Java (Android Studio)", "HTML/CSS", "Git (Bitbucket/GitHub)", "Linux CLI", "Jupyter Notebooks", "VS Code",
  "SEO", "Google Ads (CPM)", "WordPress", "Shopify", "AI content automation",
];
