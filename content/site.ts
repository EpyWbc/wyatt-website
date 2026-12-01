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
  email: "wyatt.campbell10@outlook.com",
  location: "Tallahassee, FL",
  resumePdf: "/wyatt-personal/Wambell_Resume-Updated.pdf",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/wyatt-campbell10/" },
    { label: "GitHub", href: "https://github.com/WyattC-FSU-Coursework" },
  ],
  // TODO(wyatt): drafted from your resume; rewrite in your own voice.
  about: [
    "I'm an Information Communication & Technology student at Florida State University and an IT support associate at Epyon Technologies, where I manage more than ten websites. Day to day that means SEO, Google Ads, and AI workflows that automate content creation.",
    "I like the overlap between building things and getting them found. Outside of work you'll find me on a golf course or following FSU sports.",
  ],
  portrait: { src: "/images/wyatt.jpg", alt: "Wyatt Campbell" },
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
    title: "Secure Java Web Application",
    course: "LIS4368 · Advanced Web Applications Development",
    description: "An MVC JSP/Servlet app on Tomcat with full CRUD on MySQL, client- and server-side validation, prepared statements against SQL injection, and JSTL escaping against XSS.",
    stack: ["Java", "JSP / Servlets", "Tomcat", "MySQL"],
    repo: "https://github.com/WyattC-FSU-Coursework/lis4368",
  },
  {
    title: "Android Apps & PHP Portfolio",
    course: "LIS4381 · Mobile Web Application Development",
    description: "Android apps built in Android Studio, plus a PHP and MySQL pet store with full create, read, update and delete, server-side regex validation, PDO prepared statements, and a live RSS feed page.",
    stack: ["Java", "Android Studio", "PHP", "MySQL", "Bootstrap"],
    repo: "https://github.com/WyattC-FSU-Coursework/lis4381",
  },
  {
    title: "Data Analysis in Python & R",
    course: "LIS4369 · Extensible Enterprise Solutions",
    description: "Cleaning and analyzing real data sets with pandas, pulling market and economic data from FRED and yfinance, charting it with Plotly, and writing statistical reports in R.",
    stack: ["Python", "pandas", "Jupyter", "Plotly", "R"],
    repo: "https://github.com/WyattC-FSU-Coursework/lis4369",
  },
];

export type WorkSite = {
  name: string;
  client: string;
  role: string;
  url: string;
  image?: string;
  tags?: string[];
};

export const work: WorkSite[] = [
  {
    name: "Mr. MowItAll",
    client: "Lawn care, Tallahassee",
    role: "Lead-generating website, plus a private dashboard where the owner receives client leads and plans his work weeks.",
    url: "https://mrmowitalltlh.com/",
    image: "/images/mr-mowitall.jpg",
    tags: ["Website", "Lead intake", "Scheduling dashboard"],
  },
  {
    name: "Ascension Football",
    client: "Athlete representation",
    role: "Website for a football agency covering services, team, testimonials and client roster. Client dashboard in progress.",
    url: "https://www.ascension-football.com/",
    image: "/images/ascension-football.jpg",
    tags: ["Website", "Dashboard (in progress)"],
  },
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
      "Built and supported WordPress websites, then helped migrate them to a modern web stack.",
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
