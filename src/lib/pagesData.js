// Sample data for the Post management, Scheduler, Autopilot and Flows pages.
export const postStats = [
  { label: "All Posts", value: "394", note: "Across all connected platforms", tone: "ink" },
  { label: "Scheduled & Queued", value: "0", note: "Awaiting autonomous delivery", tone: "amber" },
  { label: "Live / Published", value: "394", note: "Delivered to social feeds", tone: "green" },
  { label: "Failed / Needs Review", value: "0", note: "API errors or retries", tone: "red" },
];

export const platformFilters = [
  { label: "All Platforms", count: 394, tint: "#2563EB" },
  { label: "Instagram", count: 56, tint: "#E1306C" },
  { label: "Facebook", count: 59, tint: "#1877F2" },
  { label: "YouTube", count: 35, tint: "#FF0033" },
  { label: "LinkedIn", count: 5, tint: "#0A66C2" },
  { label: "Google Business", count: 52, tint: "#1A73E8" },
  { label: "Pinterest", count: 201, tint: "#E60023" },
];

export const posts = [
  {
    id: 1,
    platform: "LinkedIn",
    tint: "#0A66C2",
    date: "1 Dec 2026",
    status: "Published",
    title: "The Dark Side of Agile",
    snippet:
      "Agile has become a sacred cow in software development. Here's where the framework quietly fails teams…",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80",
    likes: 24,
    comments: 6,
    shares: 3,
    reach: 4,
  },
  {
    id: 2,
    platform: "Instagram",
    tint: "#E1306C",
    date: "30 Nov 2026",
    status: "Published",
    title: "BEWARE! WhatsApp API",
    snippet:
      "Your competitors might be using the WhatsApp API to automate lead replies while you're still typing…",
    img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80",
    likes: 51,
    comments: 11,
    shares: 8,
    reach: 9,
  },
  {
    id: 3,
    platform: "Facebook",
    tint: "#1877F2",
    date: "28 Nov 2026",
    status: "Published",
    title: "Enterprise Automation",
    snippet:
      "Exclusive B2B executive update on enterprise automation and where the ROI really hides…",
    img: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=600&q=80",
    likes: 12,
    comments: 2,
    shares: 5,
    reach: 3,
  },
  {
    id: 4,
    platform: "Pinterest",
    tint: "#E60023",
    date: "26 Nov 2026",
    status: "Published",
    title: "5 Automations You Need",
    snippet:
      "Small business automations that pay for themselves in the first week. Save this pin…",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    likes: 88,
    comments: 4,
    shares: 22,
    reach: 12,
  },
];

export const queuePlatforms = [
  { label: "LinkedIn", count: 0, tint: "#0A66C2" },
  { label: "Instagram", count: 0, tint: "#E1306C" },
  { label: "Facebook", count: 0, tint: "#1877F2" },
  { label: "Pinterest", count: 0, tint: "#E60023" },
  { label: "YouTube", count: 0, tint: "#FF0033" },
];

export const cadenceDays = [
  { label: "T", value: 2 },
  { label: "W", value: 5 },
  { label: "T", value: 3 },
  { label: "F", value: 6 },
  { label: "S", value: 1 },
  { label: "S", value: 0 },
  { label: "M", value: 4 },
];

export const autopilotThemes = [
  "AI engineering & building with LLMs",
  "SaaS growth, bootstrapping & product lessons",
  "Software architecture & clean code frameworks",
  "Tech career lessons, leadership & hiring",
  "Contrarian developer opinions & engineering culture",
];

export const autopilotTones = [
  { key: "thought", title: "Thought leader", desc: "Bold, forward-looking insights & industry paradigms" },
  { key: "story", title: "Storyteller", desc: "Honest builder journeys, pivot moments & key lessons" },
  { key: "tactical", title: "Tactical breakdown", desc: "Step-by-step checklists & actionable frameworks" },
  { key: "punchy", title: "Punchy & minimal", desc: "High-signal one-liners with crisp white space" },
];

export const campaignChannels = [
  { key: "linkedin", label: "LinkedIn", mark: "in", tint: "#0A66C2" },
  { key: "instagram", label: "Instagram", mark: "IG", tint: "#E1306C" },
  { key: "facebook", label: "Facebook", mark: "f", tint: "#1877F2" },
  { key: "pinterest", label: "Pinterest", mark: "P", tint: "#E60023" },
  { key: "youtube", label: "YouTube", mark: "YT", tint: "#FF0033" },
];

export const flowNodes = [
  { id: "trigger", title: "Daily Cron Trigger", sub: "Schedule (Cron)", detail: "Cadence: daily at 10:00", icon: "Zap", x: 40, y: 120 },
  { id: "gpt", title: "ChatGPT (OpenAI)", sub: "ChatGPT (OpenAI)", detail: "Engine: gpt-4o", icon: "Bot", x: 340, y: 50 },
  { id: "mail", title: "Send Mail (Email)", sub: "Send Mail (Email)", detail: "To: jishanktm214@gmail.com", icon: "Mail", x: 640, y: 120 },
  { id: "inbound", title: "Inbound Mail", sub: "Inbound Mail", detail: "Filter: All Inbound", icon: "Inbox", x: 340, y: 210 },
];

export const flowEdges = [
  ["trigger", "gpt"],
  ["gpt", "mail"],
  ["mail", "inbound"],
];