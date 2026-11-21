export interface Project {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  stack: string[];
  href: string;
  accent: "lime" | "coral" | "sky" | "violet";
}

export const projects: Project[] = [
  {
    slug: "better-food-pantry",
    title: "Better Food Pantry",
    eyebrow: "Hardware + web",
    description:
      "A pantry app for CSUN students, donors, and staff: a Wi-Fi scale logs donations into live stock, carts check food-group coverage, and staff run pickups from one dashboard.",
    stack: ["React", "Express", "Supabase", "ESP32", "C++"],
    href: "https://github.com/AvocadoGG1/sose-hackathon-2026",
    accent: "coral",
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
    href: "https://github.com/mirabhakta/inventoryIQ",
    accent: "violet",
  },
];
