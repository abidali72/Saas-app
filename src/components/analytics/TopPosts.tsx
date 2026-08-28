"use client";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Repeat2, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

const topPosts = [
  { id: "1", content: "Excited to announce our new feature launch! 🚀", platform: "twitter", likes: 342, comments: 56, shares: 128, views: 12400 },
  { id: "2", content: "Behind the scenes of our latest photoshoot", platform: "instagram", likes: 891, comments: 124, shares: 45, views: 28900 },
  { id: "3", content: "Weekly tip: Consistency is key to growth", platform: "linkedin", likes: 234, comments: 67, shares: 89, views: 8900 },
  { id: "4", content: "Customer success story: How we helped a small business grow", platform: "facebook", likes: 456, comments: 89, shares: 234, views: 15600 },
  { id: "5", content: "Quick tutorial: Mastering social media analytics", platform: "youtube", likes: 1234, comments: 234, shares: 567, views: 45000 },
];

const platformColors: Record<string, string> = {
  twitter: "bg-black", instagram: "bg-pink-500", linkedin: "bg-blue-600", facebook: "bg-blue-500", youtube: "bg-red-600", tiktok: "bg-black",
};

export default function TopPosts() {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800">
      <h3 className="font-semibold mb-4">Top Performing Posts</h3>
      <div className="space-y-3">
        {topPosts.map((post, i) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-start gap-3 p-3 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-all cursor-pointer"
          >
            <span className="text-xs font-bold text-zinc-300 w-5 mt-1">{i + 1}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-zinc-700 dark:text-zinc-300 truncate">{post.content}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className={cn("text-xs px-1.5 py-0.5 rounded text-white", platformColors[post.platform] || "bg-zinc-400")}>
                  {post.platform}
                </span>
                <span className="flex items-center gap-1 text-xs text-zinc-400"><Heart className="w-3 h-3" />{post.likes}</span>
                <span className="flex items-center gap-1 text-xs text-zinc-400"><MessageCircle className="w-3 h-3" />{post.comments}</span>
                <span className="flex items-center gap-1 text-xs text-zinc-400"><Repeat2 className="w-3 h-3" />{post.shares}</span>
                <span className="flex items-center gap-1 text-xs text-zinc-400"><Eye className="w-3 h-3" />{post.views.toLocaleString()}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
