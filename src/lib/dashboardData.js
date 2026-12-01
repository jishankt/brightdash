// Sample workspace data used to render the dashboard preview.
export const workspace = {
  name: "Kyle Solutions",
  kind: "Company Workspace",
  initials: "KY",
  role: "Owner",
  date: "Tuesday, December 1, 2026",
};

export const summary = [
  { label: "Published posts", value: "394", note: "12 this week", tone: "lilac" },
  { label: "In your queue", value: "0", note: "All clear", tone: "mint" },
  { label: "Connected channels", value: "6/6", note: "Synced 2 min ago", tone: "peach" },
  { label: "Monthly target", value: "100%", note: "Goal reached", tone: "sky" },
];

export const channels = [
  {
    key: "youtube",
    mark: "YT",
    name: "YouTube",
    handle: "@kyle.solutions",
    tint: "#FF0033",
    stats: [
      { label: "Views", value: "3,667" },
      { label: "Videos", value: "34" },
      { label: "Subs", value: "2" },
    ],
  },
  {
    key: "instagram",
    mark: "IG",
    name: "Instagram",
    handle: "@kyle.solutions",
    tint: "#E1306C",
    stats: [
      { label: "Followers", value: "83" },
      { label: "Posts", value: "267" },
      { label: "Following", value: "86" },
    ],
  },
  {
    key: "google",
    mark: "GB",
    name: "Google Business",
    handle: "Kyle Solutions",
    tint: "#1A73E8",
    stats: [
      { label: "Rating", value: "5.0" },
      { label: "Reviews", value: "3" },
      { label: "Published", value: "52" },
    ],
  },
  {
    key: "linkedin",
    mark: "LI",
    name: "LinkedIn",
    handle: "Company page",
    tint: "#0A66C2",
    stats: [
      { label: "Followers", value: "—" },
      { label: "Type", value: "Company" },
      { label: "Published", value: "5" },
    ],
  },
  {
    key: "facebook",
    mark: "FB",
    name: "Facebook",
    handle: "Kyle Solutions Page",
    tint: "#1877F2",
    stats: [
      { label: "Followers", value: "12" },
      { label: "Likes", value: "12" },
      { label: "Published", value: "59" },
    ],
  },
  {
    key: "pinterest",
    mark: "PI",
    name: "Pinterest",
    handle: "Social Media Posts",
    tint: "#E60023",
    stats: [
      { label: "Followers", value: "40" },
      { label: "Pins", value: "199" },
      { label: "Published", value: "201" },
    ],
  },
];

export const reach = [
  { label: "25 Nov", value: 620 },
  { label: "26 Nov", value: 980 },
  { label: "27 Nov", value: 760 },
  { label: "28 Nov", value: 1420 },
  { label: "29 Nov", value: 1180 },
  { label: "30 Nov", value: 1840 },
  { label: "1 Dec", value: 2260 },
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