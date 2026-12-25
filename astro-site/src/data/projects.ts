export interface Project {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  stack: string[];
  href: string;
  /** Where the card links to. Defaults to "Repository". */
  linkLabel?: string;
  accent: "lime" | "coral" | "sky" | "violet";
  /** Shown on the home page as well as /projects/. */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "profnudge",
    title: "ProfNudge",
    eyebrow: "Chrome extension",
    description:
      "Reminds students by email to review their professors when the term ends, then helps fill in the Rate My Professors form in about a minute. Review answers never leave the browser.",
    stack: ["TypeScript", "WXT", "Supabase", "PostgreSQL", "Resend"],
    href: "https://chromewebstore.google.com/detail/profnudge/iheikcnfpflpekidkiaimcioeoandgff",
    linkLabel: "Chrome Web Store",
    accent: "violet",
    featured: true,
  },
  {
    slug: "nc-lc-sync-tracker",
    title: "NC LC Sync Tracker",
    eyebrow: "Chrome extension",
    description:
      "Reads solved problems from LeetCode and NeetCode, matches the duplicates, and shows one real total, with difficulty counts, search, and CSV or JSON export.",
    stack: ["JavaScript", "Chrome APIs", "GraphQL", "HTML", "CSS"],
    href: "https://chromewebstore.google.com/detail/nc-lc-sync-tracker/pdedoigfpdcedlgikgllcnfdpaghdhjo",
    linkLabel: "Chrome Web Store",
    accent: "lime",
    featured: true,
  },
  {
    slug: "better-food-pantry",
    title: "Better Food Pantry",
    eyebrow: "Hardware + web",
    description:
      "A pantry app for CSUN students, donors, and staff: a Wi-Fi scale logs donations into live stock, carts check food-group coverage, and staff run pickups from one dashboard.",
    stack: ["React", "Express", "Supabase", "ESP32", "C++"],
    href: "https://github.com/AvocadoGG1/sose-hackathon-2026",
    accent: "coral",
    featured: true,
  },
  {
    slug: "parkii",
    title: "Parkii",
    eyebrow: "Real-time vision",
    description:
      "Live street-parking availability from public cameras: YOLO spots parked cars, Convex tracks open stalls in real time, and a Claude voice agent finds and holds a spot.",
    stack: ["TypeScript", "Python", "YOLO", "Convex", "Claude"],
    href: "https://github.com/nathanleung0/Parkii",
    accent: "sky",
    featured: true,
  },
  {
    slug: "csub-procurement-assistant",
    title: "CSUB Procurement Assistant",
    eyebrow: "Policy-aware AI",
    description:
      "A role-aware procurement assistant combining Bedrock, RAG, deterministic policy gates, citations, and fail-closed workflows.",
    stack: ["Python", "React", "AWS", "Bedrock", "RAG"],
    href: "https://github.com/jaydonkc/csub-procurement-assistant",
    accent: "lime",
  },
  {
    slug: "signspeak",
    title: "SignSpeak",
    eyebrow: "Computer vision",
    description:
      "An ASL-focused application linking a React experience to MediaPipe hand and pose keypoint extraction.",
    stack: ["JavaScript", "Node.js", "React", "MediaPipe", "Python"],
    href: "https://github.com/rakomw/SignSpeak",
    accent: "coral",
  },
  {
    slug: "thrifttinder",
    title: "ThriftTinder",
    eyebrow: "Discovery engine",
    description:
      "A swipe-driven thrift discovery platform with scraping, image enrichment, MongoDB persistence, and personalized recommendations.",
    stack: ["Python", "Flask", "MongoDB", "Selenium", "Gemini"],
    href: "https://github.com/trevordodge/Thrift-Finder",
    accent: "sky",
  },
  {
    slug: "inventoryiq",
    title: "inventoryIQ",
    eyebrow: "Forecasting systems",
    description:
      "A retail intelligence pipeline that turns messy sales data into forecasts, anomaly alerts, dashboards, and useful summaries.",
    stack: ["Python", "FastAPI", "React", "LightGBM", "Gemini"],
    href: "https://github.com/mirabhakta/inventoryIQ",
    accent: "violet",
  },
];
