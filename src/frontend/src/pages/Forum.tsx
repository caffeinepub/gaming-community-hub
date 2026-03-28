import { Skeleton } from "@/components/ui/skeleton";
import { Clock, Eye, MessageSquare, Plus } from "lucide-react";
import { useState } from "react";
import type { ForumPost as BackendForumPost } from "../backend.d";
import CategoryBadge from "../components/CategoryBadge";
import {
  CATEGORIES,
  type ForumPost as MockForumPost,
  mockPosts,
} from "../data/mockData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useForumPosts } from "../hooks/useQueries";

interface ForumProps {
  onNavigate: (path: string) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  General: "#3DB7FF",
  Strategy: "#8B5CF6",
  News: "#22C55E",
  Esports: "#F59E0B",
  Hardware: "#F2994A",
  Indie: "#EC4899",
};

function getCategoryColor(category: string) {
  return CATEGORY_COLORS[category] ?? "#7C8794";
}

function backendToMock(post: BackendForumPost): MockForumPost {
  return {
    id: String(post.id),
    title: post.title,
    content: post.content,
    category: post.category,
    categoryColor: getCategoryColor(post.category),
    author: post.author,
    authorAvatar: post.author.slice(0, 2).toUpperCase(),
    replies: Number(post.replies),
    views: Number(post.views),
    lastPost: post.createdAt,
    createdAt: post.createdAt,
    excerpt:
      post.content.slice(0, 120) + (post.content.length > 120 ? "..." : ""),
  };
}

export default function Forum({ onNavigate }: ForumProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const { identity } = useInternetIdentity();
  const isLoggedIn = !!identity && !identity.getPrincipal().isAnonymous();

  const { data: backendPosts, isLoading } = useForumPosts();

  const allPosts: MockForumPost[] = [
    ...(backendPosts ?? []).map(backendToMock),
    ...mockPosts,
  ];

  const filtered =
    selectedCategory === "All"
      ? allPosts
      : allPosts.filter((p) => p.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Forums</h1>
          <p style={{ color: "#9AA8B6" }}>
            Discuss, share, and connect with the community
          </p>
        </div>
        {isLoggedIn ? (
          <button
            type="button"
            onClick={() => alert("Create post coming soon!")}
            className="btn-primary flex items-center gap-2"
            data-ocid="forum.new_post.button"
          >
            <Plus size={16} /> New Post
          </button>
        ) : (
          <div
            className="text-sm px-4 py-2 rounded-lg"
            style={{
              background: "rgba(47,125,255,0.1)",
              color: "#3DB7FF",
              border: "1px solid rgba(47,125,255,0.3)",
            }}
          >
            Sign in to post
          </div>
        )}
      </div>

      {/* Category filter */}
      <div
        className="flex items-center gap-2 flex-wrap mb-6"
        data-ocid="forum.category.tab"
      >
        {["All", ...CATEGORIES].map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className="px-4 py-1.5 rounded-full text-sm font-semibold transition-all"
            style={{
              background:
                selectedCategory === cat ? "#2F7DFF" : "rgba(255,255,255,0.05)",
              color: selectedCategory === cat ? "white" : "#9AA8B6",
              border:
                selectedCategory === cat
                  ? "1px solid #2F7DFF"
                  : "1px solid #2A3543",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Posts table */}
      <div className="gaming-card overflow-hidden">
        <div
          className="grid grid-cols-12 px-5 py-3 text-xs font-bold uppercase tracking-widest"
          style={{ color: "#7C8794", borderBottom: "1px solid #2A3543" }}
        >
          <div className="col-span-6">Topic</div>
          <div className="col-span-2 text-center">Replies</div>
          <div className="col-span-2 text-center">Views</div>
          <div className="col-span-2 text-right">Last Post</div>
        </div>

        {isLoading && (
          <div className="p-5 space-y-3" data-ocid="forum.loading_state">
            {["ls1", "ls2", "ls3", "ls4", "ls5"].map((k) => (
              <Skeleton
                key={k}
                className="h-14 w-full"
                style={{ background: "#1E2D3D" }}
              />
            ))}
          </div>
        )}

        {!isLoading &&
          filtered.map((post, i) => (
            <button
              type="button"
              key={post.id}
              onClick={() => onNavigate(`/post/${post.id}`)}
              className="w-full grid grid-cols-12 px-5 py-4 text-left hover:bg-white/3 transition-colors"
              style={{
                borderBottom:
                  i < filtered.length - 1 ? "1px solid #2A3543" : undefined,
              }}
              data-ocid={`forum.item.${i + 1}`}
            >
              <div className="col-span-6 flex items-start gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center text-sm font-bold text-white"
                  style={{
                    background: `${post.categoryColor}25`,
                    color: post.categoryColor,
                  }}
                >
                  {post.authorAvatar[0]}
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-white mb-1 line-clamp-1">
                    {post.title}
                  </div>
                  <div className="flex items-center gap-2">
                    <CategoryBadge
                      category={post.category}
                      color={post.categoryColor}
                    />
                    <span className="text-xs" style={{ color: "#7C8794" }}>
                      by {post.author} &bull; {post.createdAt}
                    </span>
                  </div>
                </div>
              </div>
              <div
                className="col-span-2 flex items-center justify-center gap-1"
                style={{ color: "#E2E8F0" }}
              >
                <MessageSquare size={13} style={{ color: "#7C8794" }} />
                <span className="font-semibold">{post.replies}</span>
              </div>
              <div
                className="col-span-2 flex items-center justify-center gap-1"
                style={{ color: "#E2E8F0" }}
              >
                <Eye size={13} style={{ color: "#7C8794" }} />
                <span className="font-semibold">
                  {post.views.toLocaleString()}
                </span>
              </div>
              <div
                className="col-span-2 flex items-center justify-end gap-1 text-sm"
                style={{ color: "#9AA8B6" }}
              >
                <Clock size={12} />
                {post.lastPost}
              </div>
            </button>
          ))}

        {!isLoading && filtered.length === 0 && (
          <div
            className="text-center py-12"
            style={{ color: "#9AA8B6" }}
            data-ocid="forum.empty_state"
          >
            No posts in this category yet.
          </div>
        )}
      </div>
    </div>
  );
}
