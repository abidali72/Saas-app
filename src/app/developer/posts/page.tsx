"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, ChevronLeft, ChevronRight, Eye, Trash2, Send, Clock, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const allPosts = Array.from({ length: 45 }, (_, i) => ({
  id: `post-${i + 1}`,
  content: [
    "Check out our new product launch! 🚀",
    "10 tips for better social media engagement",
    "We're hiring! Join our team",
    "Behind the scenes of our latest project",
    "Happy Monday! Start your week with motivation",
    "New blog post: The Future of AI in Marketing",
    "Customer spotlight: How Company X grew 300%",
    "Webinar alert: Learn from industry experts",
  ][i % 8],
  author: `User ${(i % 20) + 1}`,
  platforms: ["Twitter", "LinkedIn", "Instagram", "Facebook", "TikTok", "YouTube"].slice(0, (i % 4) + 1),
  status: ["draft", "scheduled", "published", "failed"][i % 4],
  scheduledAt: i % 2 === 0 ? new Date(Date.now() + (i * 86400000)).toLocaleDateString() : null,
  createdAt: new Date(Date.now() - i * 86400000 * 2).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
  engagement: Math.floor(Math.random() * 5000),
}));

const statusConfig: Record<string, { icon: any; color: string; label: string }> = {
  draft: { icon: Eye, color: "text-zinc-400 bg-zinc-500/10", label: "Draft" },
  scheduled: { icon: Clock, color: "text-blue-400 bg-blue-500/10", label: "Scheduled" },
  published: { icon: CheckCircle, color: "text-emerald-400 bg-emerald-500/10", label: "Published" },
  failed: { icon: XCircle, color: "text-red-400 bg-red-500/10", label: "Failed" },
};

export default function DevPostsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const perPage = 10;

  const filtered = allPosts.filter((p) => {
    const matchesSearch = p.content.toLowerCase().includes(search.toLowerCase()) || p.author.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const posts = filtered.slice(page * perPage, (page + 1) * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Posts</h1>
          <p className="text-zinc-400 mt-1">{filtered.length} posts across all users</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
            placeholder="Search posts by content or author..."
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-100 placeholder-zinc-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }}
          className="px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-300"
        >
          <option value="all">All Status</option>
          <option value="draft">Draft</option>
          <option value="scheduled">Scheduled</option>
          <option value="published">Published</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      <div className="space-y-3">
        {posts.map((post, i) => {
          const status = statusConfig[post.status];
          const StatusIcon = status.icon;
          return (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="bg-zinc-900 rounded-2xl border border-zinc-800 p-4 hover:border-zinc-700 transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-zinc-200 line-clamp-2">{post.content}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-zinc-500">
                    <span>By <strong className="text-zinc-400">{post.author}</strong></span>
                    <span>{post.createdAt}</span>
                    <span>{post.engagement} engagements</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <span className={cn("text-xs px-2 py-0.5 rounded-full flex items-center gap-1", status.color)}>
                      <StatusIcon className="w-3 h-3" />
                      {status.label}
                    </span>
                    {post.scheduledAt && (
                      <span className="text-xs text-zinc-500">Scheduled: {post.scheduledAt}</span>
                    )}
                    {post.platforms.map((p) => (
                      <span key={p} className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400">{p}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  {post.status === "draft" && (
                    <button className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-emerald-400 transition-all" title="Publish now">
                      <Send className="w-4 h-4" />
                    </button>
                  )}
                  <button className="p-2 rounded-lg hover:bg-red-950/30 text-zinc-500 hover:text-red-400 transition-all" title="Delete post">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-500">Page {page + 1} of {totalPages}</span>
        <div className="flex items-center gap-2">
          <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className="p-1.5 rounded-lg hover:bg-zinc-800 disabled:opacity-30 text-zinc-400">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={() => setPage(Math.min(totalPages - 1, page + 1))} disabled={page >= totalPages - 1} className="p-1.5 rounded-lg hover:bg-zinc-800 disabled:opacity-30 text-zinc-400">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
