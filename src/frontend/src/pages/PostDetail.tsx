import { ArrowLeft, Eye, MessageSquare, ThumbsUp } from "lucide-react";
import CategoryBadge from "../components/CategoryBadge";
import { mockPosts, mockReplies } from "../data/mockData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface PostDetailProps {
  postId: string;
  onNavigate: (path: string) => void;
}

export default function PostDetail({ postId, onNavigate }: PostDetailProps) {
  const post = mockPosts.find((p) => p.id === postId);
  const replies = mockReplies.filter((r) => r.postId === postId);
  const { identity } = useInternetIdentity();
  const isLoggedIn = !!identity && !identity.getPrincipal().isAnonymous();

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <p className="text-xl text-white">Post not found</p>
        <button
          type="button"
          onClick={() => onNavigate("/forum")}
          className="btn-primary mt-4"
        >
          Back to Forums
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <button
        type="button"
        onClick={() => onNavigate("/forum")}
        className="flex items-center gap-2 mb-6 text-sm transition-colors hover:text-white"
        style={{ color: "#9AA8B6" }}
      >
        <ArrowLeft size={16} /> Back to Forums
      </button>

      {/* Post */}
      <div className="gaming-card p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <CategoryBadge category={post.category} color={post.categoryColor} />
          <span className="text-xs" style={{ color: "#7C8794" }}>
            {post.createdAt}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-white mb-4">{post.title}</h1>
        <div
          className="flex items-center gap-4 mb-6 pb-4"
          style={{ borderBottom: "1px solid #2A3543" }}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-9 h-9 rounded-full text-sm font-bold text-white flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #2F7DFF, #8B5CF6)",
              }}
            >
              {post.authorAvatar[0]}
            </div>
            <div>
              <div className="font-semibold text-white text-sm">
                {post.author}
              </div>
              <div className="text-xs" style={{ color: "#7C8794" }}>
                Community Member
              </div>
            </div>
          </div>
          <div
            className="flex items-center gap-4 ml-auto text-xs"
            style={{ color: "#7C8794" }}
          >
            <span className="flex items-center gap-1">
              <MessageSquare size={12} /> {post.replies} replies
            </span>
            <span className="flex items-center gap-1">
              <Eye size={12} /> {post.views.toLocaleString()} views
            </span>
          </div>
        </div>
        <p className="leading-relaxed" style={{ color: "#C8D3DE" }}>
          {post.content}
        </p>
        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors hover:bg-white/5"
            style={{ color: "#9AA8B6", border: "1px solid #2A3543" }}
          >
            <ThumbsUp size={14} /> Like
          </button>
        </div>
      </div>

      {/* Replies */}
      <div className="mb-4">
        <h2 className="text-lg font-bold text-white mb-4">
          {replies.length} Replies
        </h2>
        {replies.length === 0 && (
          <p className="text-sm" style={{ color: "#7C8794" }}>
            No replies yet. Be the first to reply!
          </p>
        )}
        <div className="flex flex-col gap-4">
          {replies.map((reply) => (
            <div key={reply.id} className="gaming-card p-5">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-8 h-8 rounded-full text-xs font-bold text-white flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #2F7DFF, #22C55E)",
                  }}
                >
                  {reply.authorAvatar[0]}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">
                    {reply.author}
                  </div>
                  <div className="text-xs" style={{ color: "#7C8794" }}>
                    {reply.createdAt}
                  </div>
                </div>
                <div
                  className="ml-auto flex items-center gap-1 text-xs"
                  style={{ color: "#7C8794" }}
                >
                  <ThumbsUp size={11} /> {reply.likes}
                </div>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#C8D3DE" }}
              >
                {reply.content}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Reply box */}
      {isLoggedIn ? (
        <div className="gaming-card p-5">
          <h3 className="font-semibold text-white mb-3">Post a Reply</h3>
          <textarea
            className="w-full rounded-lg p-3 text-sm resize-none outline-none"
            style={{
              background: "#0B1119",
              border: "1px solid #2A3543",
              color: "#E2E8F0",
              minHeight: 100,
            }}
            placeholder="Write your reply..."
          />
          <button type="button" className="btn-primary mt-3 text-sm">
            Post Reply
          </button>
        </div>
      ) : (
        <div className="gaming-card p-5 text-center">
          <p className="mb-3" style={{ color: "#9AA8B6" }}>
            Sign in to join the discussion
          </p>
        </div>
      )}
    </div>
  );
}
