"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Check, X, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const allPosts = Array.from({ length: 50 }, (_, i) => ({
  id: `${i + 1}`,
  content: `Sample post content ${i + 1} — testing our social media automation`,
  platform: ["facebook", "instagram", "twitter", "linkedin", "tiktok", "youtube"][i % 6],
  status: ["published", "published", "published", "failed", "pending"][i % 5] as "published" | "failed" | "pending",
  date: new Date(Date.now() - i * 86400000).toLocaleDateString(),
  likes: Math.floor(Math.random() * 500),
  views: Math.floor(Math.random() * 10000),
}));

const statusIcons = { published: Check, failed: X, pending: Clock };
const statusColors = { published: "text-emerald-500", failed: "text-red-500", pending: "text-amber-500" };

export default function PostHistory() {
  const [page, setPage] = useState(0);
  const perPage = 8;
  const totalPages = Math.ceil(allPosts.length / perPage);
  const posts = allPosts.slice(page * perPage, (page + 1) * perPage);

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800">
      <h3 className="font-semibold mb-4">Post History</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-800">
              <th className="text-left py-3 px-2 font-medium text-zinc-400">Content</th>
              <th className="text-left py-3 px-2 font-medium text-zinc-400">Platform</th>
              <th className="text-left py-3 px-2 font-medium text-zinc-400">Status</th>
              <th className="text-left py-3 px-2 font-medium text-zinc-400">Date</th>
              <th className="text-right py-3 px-2 font-medium text-zinc-400">Likes</th>
              <th className="text-right py-3 px-2 font-medium text-zinc-400">Views</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => {
              const Icon = statusIcons[post.status];
              return (
                <tr key={post.id} className="border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-all">
                  <td className="py-3 px-2 text-zinc-700 dark:text-zinc-300 max-w-[200px] truncate">{post.content}</td>
                  <td className="py-3 px-2 capitalize">{post.platform}</td>
                  <td className="py-3 px-2">
                    <span className={cn("flex items-center gap-1 text-xs font-medium", statusColors[post.status])}>
                      <Icon className="w-3 h-3" /> {post.status}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-zinc-400">{post.date}</td>
                  <td className="py-3 px-2 text-right">{post.likes}</td>
                  <td className="py-3 px-2 text-right">{post.views.toLocaleString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
        <span className="text-xs text-zinc-400">Page {page + 1} of {totalPages}</span>
        <div className="flex items-center gap-2">
          <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={() => setPage(Math.min(totalPages - 1, page + 1))} disabled={page >= totalPages - 1} className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
