// Sample workspace data used to render the dashboard preview.
export const workspace = {
  name: "Kyle Solutions",
  kind: "Company Workspace",
  initials: "KY",
  role: "Owner",
  date: "Tuesday, December 1, 2026",
  phone: "073067 43274",
  website: "https://kylesolutions.com",
};

export const summary = [
  { label: "Published posts", value: "394", note: "12 this week", tone: "lilac" },
  { label: "In your queue", value: "0", note: "All clear", tone: "mint" },
  { label: "Connected channels", value: "6/6", note: "Synced 2 min ago", tone: "lemon" },
  { label: "Monthly target", value: "100%", note: "Goal reached", tone: "blush" },
];

export const channels = [
  { key: "youtube", mark: "YT", name: "YouTube", handle: "@kyle.solutions", tint: "#FF0033", stats: [{ label: "Views", value: "3,667" }, { label: "Videos", value: "34" }, { label: "Subs", value: "2" }] },
  { key: "instagram", mark: "IG", name: "Instagram", handle: "@kyle.solutions", tint: "#E1306C", stats: [{ label: "Followers", value: "83" }, { label: "Posts", value: "267" }, { label: "Following", value: "86" }] },
  { key: "google", mark: "GB", name: "Google Business", handle: "Kyle Solutions", tint: "#1A73E8", stats: [{ label: "Rating", value: "5.0" }, { label: "Reviews", value: "3" }, { label: "Published", value: "52" }] },
  { key: "linkedin", mark: "LI", name: "LinkedIn", handle: "Company page", tint: "#0A66C2", stats: [{ label: "Followers", value: "—" }, { label: "Type", value: "Company" }, { label: "Published", value: "5" }] },
  { key: "facebook", mark: "FB", name: "Facebook", handle: "Kyle Solutions Page", tint: "#1877F2", stats: [{ label: "Followers", value: "12" }, { label: "Likes", value: "12" }, { label: "Published", value: "59" }] },
  { key: "pinterest", mark: "PI", name: "Pinterest", handle: "Social Media Posts", tint: "#E60023", stats: [{ label: "Followers", value: "40" }, { label: "Pins", value: "199" }, { label: "Published", value: "201" }] },
];

export const targetChannels = [
  { key: "linkedin", name: "LinkedIn", color: "#0A66C2" },
  { key: "instagram", name: "Instagram", color: "#E1306C" },
  { key: "facebook", name: "Facebook", color: "#1877F2" },
  { key: "pinterest", name: "Pinterest", color: "#E60023" },
  { key: "youtube", name: "YouTube", color: "#FF0033" },
  { key: "google", name: "Google Business", color: "#1A73E8" },
];

export const reach = [
  { label: "25 Nov", reach: 620, engagement: 210 },
  { label: "26 Nov", reach: 980, engagement: 360 },
  { label: "27 Nov", reach: 760, engagement: 300 },
  { label: "28 Nov", reach: 1420, engagement: 520 },
  { label: "29 Nov", reach: 1180, engagement: 430 },
  { label: "30 Nov", reach: 1840, engagement: 690 },
  { label: "1 Dec", reach: 2260, engagement: 880 },
];

export const reachSummary = {
  total: "12,480",
  delta: "+18.4%",
  caption: "Estimated multi-channel visibility over the last 7 days.",
};

export const distribution = [
  { name: "Pinterest", value: 49, color: "#E60023" },
  { name: "Instagram", value: 14, color: "#E1306C" },
  { name: "Facebook", value: 14, color: "#1877F2" },
  { name: "Google Business", value: 13, color: "#1A73E8" },
  { name: "YouTube", value: 9, color: "#FF0033" },
  { name: "LinkedIn", value: 1, color: "#0A66C2" },
];

export const platformFilters = [
  { key: "all", name: "All Platforms", count: 394 },
  { key: "instagram", name: "Instagram", count: 56 },
  { key: "facebook", name: "Facebook", count: 59 },
  { key: "youtube", name: "YouTube", count: 35 },
  { key: "linkedin", name: "LinkedIn", count: 5 },
  { key: "google", name: "Google Business", count: 52 },
  { key: "pinterest", name: "Pinterest", count: 201 },
];

export const postStats = [
  { label: "All posts", value: "394", note: "Across all connected platforms", tone: "lilac" },
  { label: "Scheduled & queued", value: "0", note: "Awaiting autonomous delivery", tone: "lemon" },
  { label: "Live / published", value: "394", note: "Delivered to social feeds", tone: "mint" },
  { label: "Failed / needs review", value: "0", note: "API errors or retries", tone: "blush" },
];

const IMG = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=600&q=70`;

export const posts = [
  { id: "p1", caption: "Automate your social media operations with DailyPost! Multi-platform syndication across LinkedIn, Pinterest, Facebook and Instagram. Set it once and stay top of mind all week.", date: "11/28/2026", platforms: ["linkedin", "pinterest", "facebook", "instagram"], status: "published", likes: 0, comments: 0, shares: 0, reach: 0, image: IMG("1486312338219-ce68d9c0d9a4") },
  { id: "p2", caption: "The Dark Side of Agile — Agile has become a sacred cow in software development, but let's be honest, it's often an excuse for chaos dressed up as flexibility.", date: "11/30/2026", platforms: ["linkedin", "facebook"], status: "published", likes: 3, comments: 1, shares: 2, reach: 12, image: IMG("1517694712202-14dd9538aa97") },
  { id: "p3", caption: "Late replies = Missed leads. Missed leads = Lost business. Your customers won't wait forever for a response. Keep every conversation moving.", date: "11/26/2026", platforms: ["google"], status: "published", likes: 4, comments: 0, shares: 0, reach: 24, image: IMG("1551434678-e076cd223a9e") },
  { id: "p4", caption: "WhatsApp API Service Providers in Kerala. Late replies = Missed leads. Missed leads = Lost business. Keep every customer conversation instant.", date: "11/26/2026", platforms: ["pinterest"], status: "published", likes: 0, comments: 0, shares: 0, reach: 0, image: IMG("1542435503-956c469fe476") },
  { id: "p5", caption: "Behind every calm customer inbox is an automation that never sleeps. See how Kyle Solutions routes, replies and resolves in seconds.", date: "11/26/2026", platforms: ["instagram", "facebook", "youtube"], status: "published", likes: 6, comments: 5, shares: 0, reach: 100, image: IMG("1496181133206-80ce9b38a854") },
  { id: "p6", caption: "From queue to published in one tap. Studio composer handles every channel's quirks so you can write once and show up everywhere.", date: "11/25/2026", platforms: ["pinterest", "instagram"], status: "published", likes: 2, comments: 0, shares: 1, reach: 8, image: IMG("1531403009284-440f080d1e12") },
  { id: "p7", caption: "ERP & automation for growing teams. Connect sales, stock and support so nothing slips between the cracks.", date: "11/24/2026", platforms: ["linkedin", "facebook", "google"], status: "published", likes: 5, comments: 2, shares: 3, reach: 30, image: IMG("1556761175-b413da4de0ba") },
  { id: "p8", caption: "Your week, one step ahead. Let AI autopilot draft a campaign in your voice and review every post before it goes live.", date: "11/23/2026", platforms: ["youtube", "instagram"], status: "published", likes: 1, comments: 0, shares: 0, reach: 6, image: IMG("1521737711867-e3b97375f902") },
];

export const schedulerQueues = [
  { key: "linkedin", name: "LinkedIn", count: 0, color: "#0A66C2" },
  { key: "instagram", name: "Instagram", count: 0, color: "#E1306C" },
  { key: "facebook", name: "Facebook", count: 0, color: "#1877F2" },
  { key: "pinterest", name: "Pinterest", count: 0, color: "#E60023" },
  { key: "youtube", name: "YouTube", count: 0, color: "#FF0033" },
];

export const cadence = [
  { label: "T", value: 3 },
  { label: "W", value: 5 },
  { label: "T", value: 2 },
  { label: "F", value: 6 },
  { label: "S", value: 4 },
  { label: "S", value: 1 },
  { label: "M", value: 5 },
];

export const bestTimes = [
  { label: "Today 1:00 PM", note: "Peak reach" },
  { label: "Tomorrow 9:30 AM", note: "Engagement peak" },
  { label: "Tomorrow 5:00 PM", note: "Evening commute" },
];

export const previewTabs = [
  { key: "linkedin", label: "in LinkedIn Feed", color: "#0A66C2" },
  { key: "instagram", label: "Instagram Feed", color: "#E1306C" },
  { key: "facebook", label: "Facebook Page", color: "#1877F2" },
  { key: "google", label: "Google Business", color: "#1A73E8" },
  { key: "pinterest", label: "Pinterest Pin", color: "#E60023" },
  { key: "youtube", label: "YouTube Shorts", color: "#FF0033" },
];