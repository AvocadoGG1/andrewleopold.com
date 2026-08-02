export interface Project {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  stack: string[];
  image: string;
  href: string;
  accent: "lime" | "coral" | "sky" | "violet";
}

export const projects: Project[] = [
  {
    slug: "csub-procurement-assistant",
    title: "CSUB Procurement Assistant",
    eyebrow: "Policy-aware AI",
    description:
      "A role-aware procurement assistant combining Bedrock, RAG, deterministic policy gates, citations, and fail-closed workflows.",
    stack: ["Python", "React", "AWS", "Bedrock", "RAG"],
    image: "/projects/procurement-assistant.png",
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
    image: "/projects/signspeak.png",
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
    image: "/projects/thrifttinder.png",
    href: "https://github.com/trevordodge/sbhacks-project",
    accent: "sky",
  },
  {
    slug: "inventoryiq",
    title: "inventoryIQ",
    eyebrow: "Forecasting systems",
    description:
      "A retail intelligence pipeline that turns messy sales data into forecasts, anomaly alerts, dashboards, and useful summaries.",
    stack: ["Python", "FastAPI", "React", "LightGBM", "Gemini"],
    image: "/projects/inventoryiq.png",
    href: "https://github.com/mirabhakta/inventoryIQ",
    accent: "violet",
  },
];
