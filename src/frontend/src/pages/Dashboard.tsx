import { ArrowRight, Clock, MessageSquare, Users } from "lucide-react";
import CategoryBadge from "../components/CategoryBadge";
import {
  mockActivity,
  mockFriends,
  mockPosts,
  mockUser,
} from "../data/mockData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface DashboardProps {
  onNavigate: (path: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const { identity, login } = useInternetIdentity();
  const isLoggedIn = !!identity && !identity.getPrincipal().isAnonymous();
  const user = mockUser;
  const xpPercent = Math.round((user.xp / user.xpToNext) * 100);

  if (!isLoggedIn) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <div className="text-6xl mb-6">🎮</div>
        <h2 className="text-2xl font-bold text-white mb-3">
          Sign in to access your Dashboard
        </h2>
        <p className="mb-8" style={{ color: "#9AA8B6" }}>
          Track your XP, see forum activity, and connect with friends.
        </p>
        <button type="button" onClick={login} className="btn-primary">
          Sign In with Internet Identity
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Hero banner */}
      <section
        style={{
          background:
            "linear-gradient(135deg, #0B1119 0%, #0D1B2A 50%, #091420 100%)",
          borderBottom: "1px solid #1E2D3D",
        }}
      >
        <div
          className="relative"
          style={{
            background:
              "radial-gradient(ellipse 80% 100% at 50% 0%, rgba(47,125,255,0.1) 0%, transparent 60%)",
          }}
        >
          <div className="max-w-7xl mx-auto px-6 py-12 text-center">
            <h1 className="font-black text-4xl text-white uppercase tracking-tight mb-2">
              Welcome Back,{" "}
              <span style={{ color: "#3DB7FF" }}>{user.username}!</span>
            </h1>
            <p style={{ color: "#9AA8B6" }}>
              Level {user.level} &bull; Member since {user.memberSince} &bull;{" "}
              {user.points.toLocaleString()} Points
            </p>
            <button
              type="button"
              onClick={() => onNavigate("/forum")}
              className="btn-primary mt-6"
            >
              EXPLORE FORUMS
            </button>
          </div>
        </div>
      </section>

      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="flex flex-col gap-5">
            {/* Quick Access */}
            <div className="gaming-card p-5">
              <h3 className="section-title mb-4">Quick Access</h3>
              <div className="flex flex-col gap-1">
                {[
                  {
                    icon: <MessageSquare size={15} />,
                    label: "My Posts",
                    action: () => onNavigate("/forum"),
                  },
                  {
                    icon: <Users size={15} />,
                    label: "Community",
                    action: () => onNavigate("/forum"),
                  },
                  {
                    icon: <Clock size={15} />,
                    label: "Recent Activity",
                    action: () => {},
                  },
                ].map((item) => (
                  <button
                    type="button"
                    key={item.label}
                    onClick={item.action}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors hover:bg-white/5"
                    style={{ color: "#C8D3DE" }}
                  >
                    <span style={{ color: "#3DB7FF" }}>{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Profile card */}
            <div className="gaming-card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl font-bold text-white text-sm flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #2F7DFF, #8B5CF6)",
                  }}
                >
                  {user.username.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="font-semibold text-white">
                    {user.username}
                  </div>
                  <div className="text-xs" style={{ color: "#7C8794" }}>
                    {user.handle}
                  </div>
                </div>
              </div>
              <div style={{ borderTop: "1px solid #2A3543" }} className="pt-3">
                <div className="flex justify-between text-sm mb-3">
                  <span style={{ color: "#9AA8B6" }}>XP</span>
                  <span className="font-semibold text-white">
                    {user.xp.toLocaleString()}
                  </span>
                </div>
                <div className="xp-bar h-2">
                  <div
                    className="xp-fill h-full"
                    style={{ width: `${xpPercent}%` }}
                  />
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {user.achievements.slice(0, 4).map((ach) => (
                    <span
                      key={ach.id}
                      title={ach.name}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-base"
                      style={{
                        background: `${ach.color}20`,
                        border: `1px solid ${ach.color}35`,
                      }}
                    >
                      {ach.icon}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Center column - Featured Topics */}
          <div className="lg:col-span-1">
            <div className="gaming-card h-full">
              <div
                className="px-5 py-4"
                style={{ borderBottom: "1px solid #2A3543" }}
              >
                <h3 className="section-title">Featured Forum Topics</h3>
              </div>
              <div>
                {mockPosts.slice(0, 5).map((post, i) => (
                  <button
                    type="button"
                    key={post.id}
                    onClick={() => onNavigate(`/post/${post.id}`)}
                    className="w-full flex items-center gap-3 px-5 py-3.5 text-left hover:bg-white/3 transition-colors"
                    style={{
                      borderBottom: i < 4 ? "1px solid #2A3543" : undefined,
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex-shrink-0 text-sm font-bold flex items-center justify-center"
                      style={{
                        background: `${post.categoryColor}20`,
                        color: post.categoryColor,
                      }}
                    >
                      {post.authorAvatar[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-white line-clamp-1">
                        {post.title}
                      </div>
                      <div
                        className="text-xs mt-0.5"
                        style={{ color: "#7C8794" }}
                      >
                        {post.author} &bull; {post.createdAt}
                      </div>
                    </div>
                    <div
                      className="text-xs font-semibold flex-shrink-0"
                      style={{ color: "#9AA8B6" }}
                    >
                      {post.replies}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-5">
            {/* Recent Activity */}
            <div className="gaming-card p-5">
              <h3 className="section-title mb-4">Recent Activity</h3>
              <div className="flex flex-col gap-3">
                {mockActivity.map((item) => (
                  <div key={item.id} className="flex items-start gap-3">
                    <div
                      className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold"
                      style={{ background: "#2A3543", color: "#9AA8B6" }}
                    >
                      {item.icon
                        ? item.icon
                        : item.avatar
                          ? item.avatar[0]
                          : "?"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm" style={{ color: "#C8D3DE" }}>
                        {item.text}
                      </p>
                      <p className="text-xs" style={{ color: "#7C8794" }}>
                        {item.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="mt-4 text-sm font-semibold"
                style={{ color: "#3DB7FF" }}
              >
                Show more
              </button>
            </div>

            {/* Online Friends */}
            <div className="gaming-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="section-title">Online Friends</h3>
                <span
                  className="text-xs font-semibold"
                  style={{ color: "#22C55E" }}
                >
                  {mockFriends.filter((f) => f.status === "online").length}{" "}
                  online
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {mockFriends.map((friend) => (
                  <div key={friend.id} className="flex items-center gap-3 py-1">
                    <div className="relative">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                        style={{
                          background:
                            "linear-gradient(135deg, #1A2430, #2A3543)",
                          color: "#9AA8B6",
                          border: "1px solid #2A3543",
                        }}
                      >
                        {friend.avatar[0]}
                      </div>
                      <div
                        className={`presence-${friend.status} absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2`}
                        style={{ borderColor: "#1A2430" }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-white">
                        {friend.name}
                      </div>
                      <div className="text-xs" style={{ color: "#7C8794" }}>
                        {friend.activity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Active Discussions */}
      <section className="max-w-7xl mx-auto px-6 pb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">
            Active Forum Discussions
          </h2>
          <button
            type="button"
            onClick={() => onNavigate("/forum")}
            className="flex items-center gap-1.5 text-sm font-semibold"
            style={{ color: "#3DB7FF" }}
          >
            View all <ArrowRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {mockPosts.slice(0, 3).map((post) => (
            <button
              type="button"
              key={post.id}
              onClick={() => onNavigate(`/post/${post.id}`)}
              className="gaming-card p-5 text-left hover:border-blue-500/40 transition-colors group"
            >
              <div className="flex items-center gap-2 mb-3">
                <CategoryBadge
                  category={post.category}
                  color={post.categoryColor}
                />
              </div>
              <h3 className="font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p
                className="text-sm mb-4 line-clamp-2"
                style={{ color: "#9AA8B6" }}
              >
                {post.excerpt}
              </p>
              <div className="flex items-center gap-2">
                <div
                  className="w-6 h-6 rounded-full text-xs font-bold text-white flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #2F7DFF, #8B5CF6)",
                  }}
                >
                  {post.authorAvatar[0]}
                </div>
                <span className="text-sm" style={{ color: "#9AA8B6" }}>
                  {post.author}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
