import { FileText, MessageSquare, Star } from "lucide-react";
import { mockUser } from "../data/mockData";

interface ProfileProps {
  onNavigate: (path: string) => void;
}

export default function Profile({ onNavigate: _onNavigate }: ProfileProps) {
  const user = mockUser;
  const xpPercent = Math.round((user.xp / user.xpToNext) * 100);

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      {/* Profile header */}
      <div className="gaming-card p-8 mb-6">
        <div className="flex items-start gap-6">
          <div
            className="w-20 h-20 rounded-2xl text-2xl font-black text-white flex items-center justify-center flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #2F7DFF, #8B5CF6)" }}
          >
            {user.username.substring(0, 2).toUpperCase()}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white">{user.username}</h1>
            <p className="text-sm mb-2" style={{ color: "#9AA8B6" }}>
              {user.handle}
            </p>
            <p className="text-sm mb-4" style={{ color: "#C8D3DE" }}>
              {user.bio}
            </p>
            <div
              className="flex items-center gap-4 text-sm"
              style={{ color: "#9AA8B6" }}
            >
              <span>
                Level <strong className="text-white">{user.level}</strong>
              </span>
              <span>&bull;</span>
              <span>
                Member since{" "}
                <strong className="text-white">{user.memberSince}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          {
            icon: <Star size={20} />,
            value: user.points.toLocaleString(),
            label: "Points",
            color: "#F5C84B",
          },
          {
            icon: <FileText size={20} />,
            value: user.posts,
            label: "Posts",
            color: "#3DB7FF",
          },
          {
            icon: <MessageSquare size={20} />,
            value: user.replies,
            label: "Replies",
            color: "#22C55E",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="gaming-card p-5 flex flex-col items-center gap-2"
          >
            <div style={{ color: stat.color }}>{stat.icon}</div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div
              className="text-xs uppercase tracking-wider"
              style={{ color: "#9AA8B6" }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* XP Progress */}
      <div className="gaming-card p-6 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="section-title">XP Progress</span>
          <span className="text-sm font-semibold text-white">
            {user.xp.toLocaleString()} / {user.xpToNext.toLocaleString()} XP
          </span>
        </div>
        <div className="xp-bar h-3 mt-3">
          <div className="xp-fill h-full" style={{ width: `${xpPercent}%` }} />
        </div>
        <p className="text-xs mt-2" style={{ color: "#9AA8B6" }}>
          {user.xpToNext - user.xp} XP to Level {user.level + 1}
        </p>
      </div>

      {/* Achievements */}
      <div className="gaming-card p-6">
        <h3 className="section-title mb-5">Achievements</h3>
        <div className="flex flex-wrap gap-3">
          {user.achievements.map((ach) => (
            <div
              key={ach.id}
              className="flex items-center gap-2 px-3 py-2 rounded-xl"
              style={{
                background: `${ach.color}15`,
                border: `1px solid ${ach.color}35`,
              }}
            >
              <span className="text-xl">{ach.icon}</span>
              <span
                className="text-sm font-semibold"
                style={{ color: ach.color }}
              >
                {ach.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
