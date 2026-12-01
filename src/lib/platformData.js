// Data shared by the Platform dashboards and Analytics pages.

export const platformMetrics = {
  instagram: [
    { label: "Followers", value: "83", note: "Meta Graph Live" },
    { label: "Following", value: "86", note: "Account Following" },
    { label: "Total Posts", value: "267", note: "Published" },
    { label: "Avg Engagement", value: "98.5%", note: "Computed from feed" },
  ],
  facebook: [
    { label: "Followers", value: "12", note: "Meta Graph Live" },
    { label: "Page Likes", value: "12", note: "Page engagement" },
    { label: "Total Posts", value: "59", note: "Published" },
    { label: "Avg Engagement", value: "41.2%", note: "Computed from feed" },
  ],
  linkedin: [
    { label: "Followers", value: "—", note: "Company page" },
    { label: "Impressions", value: "1,240", note: "Last 30 days" },
    { label: "Total Posts", value: "5", note: "Published" },
    { label: "Avg Engagement", value: "12.4%", note: "Computed from feed" },
  ],
  google: [
    { label: "Rating", value: "5.0", note: "Google Business" },
    { label: "Reviews", value: "3", note: "Verified reviews" },
    { label: "Total Posts", value: "52", note: "Published" },
    { label: "Avg Engagement", value: "22.8%", note: "Computed from feed" },
  ],
  youtube: [
    { label: "Subscribers", value: "2", note: "YouTube Studio" },
    { label: "Views", value: "3,667", note: "Total views" },
    { label: "Total Videos", value: "34", note: "Published" },
    { label: "Avg Engagement", value: "6.1%", note: "Computed from feed" },
  ],
  pinterest: [
    { label: "Followers", value: "40", note: "Pinterest API" },
    { label: "Total Pins", value: "199", note: "Published" },
    { label: "Total Posts", value: "201", note: "Published" },
    { label: "Avg Engagement", value: "18.9%", note: "Computed from feed" },
  ],
};

export const composeColor = {
  instagram: "#E11D48",
  facebook: "#1877F2",
  linkedin: "#0A66C2",
  google: "#1A73E8",
  youtube: "#FF0033",
  pinterest: "#E60023",
};

export const platformGaugeLegend = [
  { name: "Instagram", value: "14%", color: "#A78BFA" },
  { name: "Facebook", value: "15%", color: "#FBBF24" },
  { name: "YouTube", value: "9%", color: "#22D3EE" },
];

export const trajectorySeries = [
  { name: "Impressions", color: "#22D3EE", data: [120, 160, 140, 210, 260, 300, 280, 360, 420, 390, 460, 520] },
  { name: "Reach", color: "#A78BFA", data: [80, 110, 100, 150, 180, 220, 200, 260, 300, 280, 330, 380] },
  { name: "Engagement", color: "#FBBF24", data: [30, 40, 38, 60, 72, 88, 80, 110, 130, 120, 150, 170] },
];

export const trajectoryLabelsDay = ["Day 19", "Day 20", "Day 21", "Day 22", "Day 23", "Day 24", "Day 25", "Day 26", "Day 27", "Day 28", "Day 29", "Day 30"];
export const trajectoryLabelsWeek = ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6", "Week 7", "Week 8", "Week 9", "Week 10", "Week 11", "Week 12"];

export const momentumLabels = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"];
export const momentumData = [80, 120, 90, 150, 130, 200, 180, 240, 210, 300, 720, 1400];
export const momentumTotal = "1.4K Total Impressions";

export const interactionLabels = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"];
export const interactionSeries = [
  { name: "Likes / Direct", color: "#A78BFA", data: [40, 60, 50, 80, 70, 100, 90, 120, 110, 140, 160, 200] },
  { name: "Comments / Shares", color: "#FBBF24", data: [12, 20, 16, 28, 24, 36, 30, 44, 40, 52, 60, 78] },
];

export const publishingActivity = {
  labels: ["W 11/18", "T 11/19", "F 11/20", "S 11/21", "S 11/22", "M 11/23", "T 11/24", "W 11/25", "T 11/26", "F 11/27", "S 11/28", "S 11/29", "M 11/30", "T 12/1"],
  data: [2, 1, 2, 3, 0, 0, 1, 4, 4, 0, 8, 0, 1, 0],
};

export const contentStructure = [
  { label: "Punchy / Short (<300 chars)", count: 6, total: 55, color: "#22D3EE" },
  { label: "Balanced Insight (300-800 chars)", count: 44, total: 55, color: "#7C3AED" },
  { label: "Long-Form Story (>800 chars)", count: 5, total: 55, color: "#A78BFA" },
];

export const contentMeta = [
  { label: "AI Automation", value: "100%" },
  { label: "Avg Length", value: "542 chars" },
  { label: "First Comment", value: "0%" },
];

export const bestPractices = [
  "Maintain consistency: Accounts with daily posting schedules experience 3.4x faster growth.",
  "Test multi-channel broadcasting: Repurposing content across networks doubles content ROI.",
  "Review your publishing reliability rate regularly to guarantee seamless background cron execution.",
];

export const analyticsMetrics = [
  { label: "Published Posts", value: "55", note: "100% of total pipeline completed" },
  { label: "Scheduled Pipeline", value: "0", note: "Ready to publish automatically" },
  { label: "Est. Total Impressions", value: "1,352", note: "Calculated visibility across feed" },
  { label: "Est. Interactions", value: "174", note: "Likes, comments, shares & clicks" },
  { label: "Image Content Ratio", value: "100%", note: "55 of 55 posts with visual assets" },
  { label: "API Reliability", value: "100%", note: "100% clean dispatch record" },
];