import {
  ArrowRight,
  Gamepad2,
  MessageSquare,
  Star,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import type { Game } from "../backend.d";
import CategoryBadge from "../components/CategoryBadge";
import { mockPosts } from "../data/mockData";
import { useGames } from "../hooks/useQueries";

interface HomeProps {
  onNavigate: (path: string) => void;
}

const FALLBACK_GAMES = [
  { title: "Elden Ring", genre: "RPG", color: "#F5C84B", rating: "9.6" },
  { title: "Valorant", genre: "FPS", color: "#FF4D4F", rating: "8.8" },
  {
    title: "League of Legends",
    genre: "MOBA",
    color: "#3DB7FF",
    rating: "8.5",
  },
  { title: "Minecraft", genre: "Simulation", color: "#22C55E", rating: "9.1" },
  {
    title: "Hollow Knight",
    genre: "Adventure",
    color: "#8B5CF6",
    rating: "9.3",
  },
];

function FeaturedGameCard({
  game,
  onClick,
}: { game: Game; onClick: () => void }) {
  const rating = Number.parseFloat(game.rating);
  return (
    <button
      type="button"
      onClick={onClick}
      className="gaming-card overflow-hidden flex-shrink-0 w-52 text-left group hover:border-blue-500/40 transition-all"
      data-ocid="home.games.item.1"
    >
      <div
        className="h-28 flex items-center justify-center relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${game.coverColor}30, ${game.coverColor}10)`,
          borderBottom: `1px solid ${game.coverColor}25`,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 30% 40%, ${game.coverColor}60 0%, transparent 65%)`,
          }}
        />
        <Gamepad2
          size={36}
          className="relative opacity-25 group-hover:opacity-40 transition-opacity"
          style={{ color: game.coverColor }}
        />
        <div
          className="absolute top-2 right-2 flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-bold"
          style={{ background: "rgba(0,0,0,0.5)", color: "#F5C84B" }}
        >
          <Star size={10} fill="#F5C84B" />
          {rating.toFixed(1)}
        </div>
      </div>
      <div className="p-3">
        <div className="font-semibold text-white text-sm leading-tight mb-1 group-hover:text-blue-300 transition-colors line-clamp-1">
          {game.title}
        </div>
        <span
          className="text-xs font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
          style={{ background: `${game.coverColor}20`, color: game.coverColor }}
        >
          {game.genre}
        </span>
      </div>
    </button>
  );
}

export default function Home({ onNavigate }: HomeProps) {
  const featuredPosts = mockPosts.slice(0, 6);
  const { data: games, isLoading: gamesLoading } = useGames();
  const featuredGames = (games ?? []).slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section
        className="hero-gradient"
        style={{ borderBottom: "1px solid #1E2D3D" }}
      >
        <div
          className="relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #0B1119 0%, #0D1B2A 40%, #091420 100%)",
            minHeight: 320,
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(47,125,255,0.12) 0%, transparent 70%)",
            }}
          />
          <div className="relative max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center py-20 gap-6">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{
                background: "rgba(61,183,255,0.1)",
                border: "1px solid rgba(61,183,255,0.3)",
                color: "#3DB7FF",
              }}
            >
              <Zap size={12} />
              Season 12 is LIVE
            </div>
            <h1 className="font-black text-5xl md:text-6xl tracking-tight text-white uppercase leading-tight">
              Welcome to <span style={{ color: "#3DB7FF" }}>Gaming</span>Hub
            </h1>
            <p className="text-lg max-w-xl" style={{ color: "#9AA8B6" }}>
              Join the ultimate gaming community. Share strategies, discuss
              news, and connect with gamers worldwide.
            </p>
            <div className="flex gap-4 mt-2">
              <button
                type="button"
                onClick={() => onNavigate("/forum")}
                className="btn-primary flex items-center gap-2"
                data-ocid="home.explore_forums.button"
              >
                Explore Forums <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("/games")}
                className="px-6 py-2.5 rounded-lg font-semibold text-sm transition-colors"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  color: "#E2E8F0",
                  border: "1px solid #2A3543",
                }}
                data-ocid="home.games.button"
              >
                Browse Games
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section
        style={{ background: "#111A24", borderBottom: "1px solid #1E2D3D" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: <Users size={20} />, value: "84,210", label: "Members" },
              {
                icon: <MessageSquare size={20} />,
                value: "214,500",
                label: "Forum Posts",
              },
              {
                icon: <Trophy size={20} />,
                value: "3,821",
                label: "Achievements",
              },
              { icon: <Zap size={20} />, value: "1,240", label: "Online Now" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div
                  className="p-2 rounded-lg"
                  style={{
                    background: "rgba(47,125,255,0.1)",
                    color: "#3DB7FF",
                  }}
                >
                  {stat.icon}
                </div>
                <div>
                  <div className="font-bold text-white text-lg">
                    {stat.value}
                  </div>
                  <div className="text-xs" style={{ color: "#9AA8B6" }}>
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section
        className="max-w-7xl mx-auto px-6 py-12"
        style={{ borderBottom: "1px solid #1E2D3D" }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Featured Games</h2>
          <button
            type="button"
            onClick={() => onNavigate("/games")}
            className="flex items-center gap-1.5 text-sm font-semibold transition-colors"
            style={{ color: "#3DB7FF" }}
            data-ocid="home.view_all_games.button"
          >
            View all <ArrowRight size={14} />
          </button>
        </div>

        {gamesLoading ? (
          <div
            className="flex gap-4 overflow-x-auto pb-2"
            data-ocid="home.games.loading_state"
          >
            {FALLBACK_GAMES.map((g) => (
              <div
                key={g.title}
                className="gaming-card flex-shrink-0 w-52 h-44 animate-pulse"
                style={{ background: "#1A2430" }}
              />
            ))}
          </div>
        ) : featuredGames.length > 0 ? (
          <motion.div
            className="flex gap-4 overflow-x-auto pb-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {featuredGames.map((game) => (
              <FeaturedGameCard
                key={Number(game.id)}
                game={game}
                onClick={() => onNavigate("/games")}
              />
            ))}
          </motion.div>
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-2">
            {FALLBACK_GAMES.map((g) => (
              <button
                key={g.title}
                type="button"
                onClick={() => onNavigate("/games")}
                className="gaming-card overflow-hidden flex-shrink-0 w-52 text-left group hover:border-blue-500/40 transition-all"
              >
                <div
                  className="h-28 flex items-center justify-center relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${g.color}30, ${g.color}10)`,
                    borderBottom: `1px solid ${g.color}25`,
                  }}
                >
                  <Gamepad2
                    size={36}
                    className="opacity-25"
                    style={{ color: g.color }}
                  />
                  <div
                    className="absolute top-2 right-2 flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-bold"
                    style={{ background: "rgba(0,0,0,0.5)", color: "#F5C84B" }}
                  >
                    <Star size={10} fill="#F5C84B" />
                    {g.rating}
                  </div>
                </div>
                <div className="p-3">
                  <div className="font-semibold text-white text-sm leading-tight mb-1">
                    {g.title}
                  </div>
                  <span
                    className="text-xs font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
                    style={{ background: `${g.color}20`, color: g.color }}
                  >
                    {g.genre}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Featured discussions */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">
            Active Forum Discussions
          </h2>
          <button
            type="button"
            onClick={() => onNavigate("/forum")}
            className="flex items-center gap-1.5 text-sm font-semibold transition-colors"
            style={{ color: "#3DB7FF" }}
            data-ocid="home.view_all_forums.button"
          >
            View all <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredPosts.map((post) => (
            <button
              type="button"
              key={post.id}
              onClick={() => onNavigate(`/post/${post.id}`)}
              className="gaming-card p-5 text-left hover:border-blue-500/40 transition-colors group"
              data-ocid={`home.forum.item.${post.id}`}
            >
              <div className="flex items-center justify-between mb-3">
                <CategoryBadge
                  category={post.category}
                  color={post.categoryColor}
                />
                <span className="text-xs" style={{ color: "#9AA8B6" }}>
                  {post.lastPost}
                </span>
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
              <div className="flex items-center justify-between">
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
                <div
                  className="flex items-center gap-1 text-xs"
                  style={{ color: "#7C8794" }}
                >
                  <MessageSquare size={12} />
                  {post.replies}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
