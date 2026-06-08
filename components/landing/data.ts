export const BRAND = "Tallgrass Digital";

export type Project = {
  num: string;
  client: string;
  category: string;
  blurb: string;
  metric: string;
  metricLabel: string;
  palette: { bg: string; ink: string; accent: string };
  tags: string[];
};

export const PROJECTS: Project[] = [
  {
    num: "01",
    client: "Red Dirt Plumbing Co.",
    category: "Home Services",
    blurb: "A no-nonsense site that turns 2 a.m. Google searches into booked calls.",
    metric: "3.4×",
    metricLabel: "more booked calls in 60 days",
    palette: {
      bg: "oklch(0.32 0.09 255)",
      ink: "oklch(0.99 0.005 90)",
      accent: "oklch(0.7 0.15 55)",
    },
    tags: ["Emergency CTA", "Local SEO", "Reviews"],
  },
  {
    num: "02",
    client: "Hartwell Family Law",
    category: "Professional Services",
    blurb: "Quiet authority, fast load, and an intake form that actually qualifies leads.",
    metric: "+58%",
    metricLabel: "qualified consultations",
    palette: {
      bg: "oklch(0.96 0.005 250)",
      ink: "oklch(0.22 0.05 260)",
      accent: "oklch(0.32 0.09 255)",
    },
    tags: ["Intake form", "Practice pages", "Schema"],
  },
  {
    num: "03",
    client: "Sooner State HVAC",
    category: "Home Services",
    blurb: "Tune-up specials, service-area pages, and click-to-call done right.",
    metric: "12s → 1.4s",
    metricLabel: "page load improvement",
    palette: {
      bg: "oklch(0.94 0.04 55)",
      ink: "oklch(0.32 0.09 255)",
      accent: "oklch(0.55 0.18 35)",
    },
    tags: ["Click-to-call", "Speed", "Service areas"],
  },
  {
    num: "04",
    client: "Cross Timbers Church",
    category: "Communities",
    blurb: "A warm online front door — sermons, events, and giving in one place.",
    metric: "1 hr",
    metricLabel: "from request to a published update",
    palette: {
      bg: "oklch(0.22 0.05 260)",
      ink: "oklch(0.99 0.005 90)",
      accent: "oklch(0.7 0.15 55)",
    },
    tags: ["Sermons", "Events", "Giving"],
  },
];

export const FAQS = [
  {
    question: "What's actually included in the $150/month?",
    answer:
      "Everything you need: a custom-designed website, fast hosting on a custom domain, ongoing security updates, and unlimited content edits (text, images, new pages). No hidden fees, no upsells.",
  },
  {
    question: "How long does a new site take to build?",
    answer:
      "Most sites are live within 2–3 weeks from our kickoff call. Complex projects with custom features may take a bit longer, but we keep you updated every step of the way.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. We don't lock you into long-term contracts. If you ever want to part ways, we help you transition your domain and assets smoothly.",
  },
  {
    question: "Do I own my website and domain?",
    answer:
      "Absolutely. Your domain is registered in your name, and if you ever move on, we provide you with all site files and assets.",
  },
  {
    question: "What if I need something not listed?",
    answer:
      "We're happy to scope out custom features — online booking, ecommerce, membership areas, and more. We'll give you a straightforward quote with no pressure.",
  },
];
