export interface ForumPost {
  id: string;
  title: string;
  content: string;
  category: string;
  categoryColor: string;
  author: string;
  authorAvatar: string;
  replies: number;
  views: number;
  lastPost: string;
  createdAt: string;
  excerpt: string;
}

export interface Reply {
  id: string;
  postId: string;
  author: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
  likes: number;
}

export interface Friend {
  id: string;
  name: string;
  avatar: string;
  status: "online" | "away" | "offline";
  activity: string;
}

export interface Activity {
  id: string;
  type: "post" | "reply" | "achievement" | "friend";
  text: string;
  time: string;
  avatar?: string;
  icon?: string;
}

export interface Achievement {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const CATEGORIES = [
  "General",
  "Strategy",
  "News",
  "Esports",
  "Hardware",
  "Indie",
];

export const mockPosts: ForumPost[] = [
  {
    id: "1",
    title: "Best strategies for ranked play in Season 12",
    content:
      "With Season 12 launching last week, the meta has shifted significantly. Here are some strategies that have been working well for me in high-elo ranked games. First, let's talk about early game prioritization...",
    category: "Strategy",
    categoryColor: "#8B5CF6",
    author: "ProGamer99",
    authorAvatar: "PG",
    replies: 47,
    views: 1284,
    lastPost: "2 hours ago",
    createdAt: "3 days ago",
    excerpt:
      "Season 12 meta breakdown — the strategies that are winning in high-elo right now.",
  },
  {
    id: "2",
    title: "Major esports tournament results thread",
    content:
      "The World Championship finals just concluded! What an incredible series. Team Alpha came back from a 0-2 deficit to win 3-2 in a stunning reverse sweep. Discuss your thoughts here.",
    category: "Esports",
    categoryColor: "#F59E0B",
    author: "EsportsWatcher",
    authorAvatar: "EW",
    replies: 128,
    views: 5621,
    lastPost: "45 min ago",
    createdAt: "1 day ago",
    excerpt: "World Championship finals recap and community reactions.",
  },
  {
    id: "3",
    title: "New patch notes analysis — what changed?",
    content:
      "Patch 14.3 dropped today with some significant balance changes. The biggest changes are to the support role items and a few key character adjustments. Let's break down what matters...",
    category: "News",
    categoryColor: "#22C55E",
    author: "DataAnalyst",
    authorAvatar: "DA",
    replies: 83,
    views: 3190,
    lastPost: "1 hour ago",
    createdAt: "6 hours ago",
    excerpt:
      "Full breakdown of Patch 14.3 balance changes and what they mean for the meta.",
  },
  {
    id: "4",
    title: "Introduce yourself to the community!",
    content:
      "New to GamingHub? This is the perfect place to say hi, share your gaming history, and find friends who play the same games as you. Drop a comment below!",
    category: "General",
    categoryColor: "#3DB7FF",
    author: "CommunityMod",
    authorAvatar: "CM",
    replies: 312,
    views: 12450,
    lastPost: "5 min ago",
    createdAt: "2 weeks ago",
    excerpt:
      "New members, come say hi and introduce yourself to our growing community.",
  },
  {
    id: "5",
    title: "RTX 5090 vs RX 9900 XT — gaming benchmarks",
    content:
      "I spent the weekend running comprehensive benchmarks on both cards across 15 different games at 4K. The results might surprise you — the performance gap is much smaller than expected.",
    category: "Hardware",
    categoryColor: "#F2994A",
    author: "TechReviewer",
    authorAvatar: "TR",
    replies: 67,
    views: 8932,
    lastPost: "3 hours ago",
    createdAt: "2 days ago",
    excerpt:
      "Comprehensive 4K gaming benchmarks comparing the latest flagship GPUs.",
  },
  {
    id: "6",
    title: "Hidden gem indie games you probably missed",
    content:
      "The indie game scene has been incredible this year. Here are 10 under-the-radar titles that deserve way more attention. From a brilliant puzzle-platformer to a deeply atmospheric RPG...",
    category: "Indie",
    categoryColor: "#EC4899",
    author: "IndieHunter",
    authorAvatar: "IH",
    replies: 44,
    views: 2103,
    lastPost: "6 hours ago",
    createdAt: "4 days ago",
    excerpt:
      "10 incredible indie games from this year that flew under most people's radars.",
  },
  {
    id: "7",
    title: "Weekly community challenge — speed run contest",
    content:
      'This week\'s community challenge is a speed run competition for the platformer "Neon Rush." Post your times in this thread with a screenshot or video. Best time wins a profile badge!',
    category: "General",
    categoryColor: "#3DB7FF",
    author: "EventOrganizer",
    authorAvatar: "EO",
    replies: 29,
    views: 1840,
    lastPost: "30 min ago",
    createdAt: "5 days ago",
    excerpt:
      "Join the weekly speed run challenge and compete for exclusive community badges.",
  },
  {
    id: "8",
    title: "Top 10 esports plays of the month",
    content:
      "Every month I compile the most jaw-dropping plays from across all major esports titles. This month features insane clips from FPS, MOBA, and fighting game tournaments.",
    category: "Esports",
    categoryColor: "#F59E0B",
    author: "HighlightReel",
    authorAvatar: "HR",
    replies: 95,
    views: 7241,
    lastPost: "1 day ago",
    createdAt: "1 week ago",
    excerpt:
      "The best competitive gaming moments from across all esports this month.",
  },
];

export const mockReplies: Reply[] = [
  {
    id: "r1",
    postId: "1",
    author: "StratMaster",
    authorAvatar: "SM",
    content:
      "Great analysis! I'd add that controlling vision has become even more critical this season. The new ward changes completely shift how you approach map control.",
    createdAt: "2 hours ago",
    likes: 24,
  },
  {
    id: "r2",
    postId: "1",
    author: "CasualPlayer",
    authorAvatar: "CP",
    content:
      "Thanks for the tips! I've been struggling in ranked lately. Will try the early game focus approach you mentioned.",
    createdAt: "3 hours ago",
    likes: 8,
  },
  {
    id: "r3",
    postId: "1",
    author: "CoachZero",
    authorAvatar: "CZ",
    content:
      "This is solid advice. One thing I'd emphasize more is the mental game — tilt management is underrated at every rank.",
    createdAt: "4 hours ago",
    likes: 31,
  },
  {
    id: "r4",
    postId: "2",
    author: "BigFan99",
    authorAvatar: "BF",
    content:
      "That reverse sweep was unreal. I genuinely thought it was over after game 2. Team Alpha showed incredible resilience.",
    createdAt: "1 hour ago",
    likes: 56,
  },
  {
    id: "r5",
    postId: "2",
    author: "EsportsAnalyst",
    authorAvatar: "EA",
    content:
      "The draft in game 4 was where it all turned around. Their coach made genius adjustments to counter the enemy composition.",
    createdAt: "2 hours ago",
    likes: 43,
  },
  {
    id: "r6",
    postId: "3",
    author: "MetaTracker",
    authorAvatar: "MT",
    content:
      "The item changes are going to shake up the meta significantly. Support players will need to rethink their builds entirely.",
    createdAt: "30 min ago",
    likes: 19,
  },
];

export const mockFriends: Friend[] = [
  {
    id: "f1",
    name: "BladeRunner_X",
    avatar: "BR",
    status: "online",
    activity: "Playing Ranked",
  },
  {
    id: "f2",
    name: "PixelWarrior",
    avatar: "PW",
    status: "online",
    activity: "In Lobby",
  },
  {
    id: "f3",
    name: "ShadowNinja99",
    avatar: "SN",
    status: "away",
    activity: "Away",
  },
  {
    id: "f4",
    name: "CyberDragon",
    avatar: "CD",
    status: "online",
    activity: "Playing Story Mode",
  },
  {
    id: "f5",
    name: "NeonHunter",
    avatar: "NH",
    status: "away",
    activity: "AFK",
  },
  {
    id: "f6",
    name: "VortexStrike",
    avatar: "VS",
    status: "offline",
    activity: "Last seen 2h ago",
  },
];

export const mockActivity: Activity[] = [
  {
    id: "a1",
    type: "post",
    text: "You created a new post in Strategy",
    time: "2h ago",
    avatar: "YOU",
  },
  {
    id: "a2",
    type: "reply",
    text: "BladeRunner_X replied to your post",
    time: "3h ago",
    avatar: "BR",
  },
  {
    id: "a3",
    type: "achievement",
    text: "Achievement unlocked: Forum Legend",
    time: "1d ago",
    icon: "🏆",
  },
  {
    id: "a4",
    type: "friend",
    text: "CyberDragon joined your party",
    time: "1d ago",
    avatar: "CD",
  },
  {
    id: "a5",
    type: "reply",
    text: "StratMaster liked your comment",
    time: "2d ago",
    avatar: "SM",
  },
];

export const mockAchievements: Achievement[] = [
  { id: "ach1", name: "First Post", icon: "📝", color: "#3DB7FF" },
  { id: "ach2", name: "Forum Legend", icon: "🏆", color: "#F5C84B" },
  { id: "ach3", name: "Helper", icon: "🤝", color: "#22C55E" },
  { id: "ach4", name: "Veteran", icon: "⚔️", color: "#8B5CF6" },
  { id: "ach5", name: "Top Contributor", icon: "🌟", color: "#F2994A" },
];

export const mockUser = {
  username: "AlexGamer",
  handle: "@alexgamer",
  level: 38,
  xp: 14200,
  xpToNext: 15000,
  points: 14000,
  memberSince: "2021",
  bio: "Hardcore gamer & community moderator. Strategy games are my passion.",
  posts: 247,
  replies: 1082,
  achievements: mockAchievements,
};
