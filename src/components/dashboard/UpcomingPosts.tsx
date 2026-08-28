"use client";
import { Clock, ExternalLink } from "lucide-react";
import { formatRelativeTime, truncate } from "@/lib/utils";

const upcomingPosts = [
  { id: "1", content: "Excited to announce our new feature launch! 🚀", platform: "twitter", scheduledAt: new Date(Date.now() + 3600000), status: "scheduled" },
  { id: "2", content: "Behind the scenes of our latest product photoshoot", platform: "instagram", scheduledAt: new Date(Date.now() + 7200000), status: "scheduled" },
  { id: "3", content: "Weekly industry insights: The future of social media marketing", platform: "linkedin", scheduledAt: new Date(Date.now() + 86400000), status: "scheduled" },
  { id: "4", content: "Quick tip: How to boost your engagement rate", platform: "facebook", scheduledAt: new Date(Date.now() + 172800000), status: "scheduled" },
];

const platformColors: Record<string, string> = {
  twitter: "bg-black",
  instagram: "bg-pink-500",
  linkedin: "bg-blue-600",
  facebook: "bg-blue-500",
};

export default function UpcomingPosts() {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800">
      <h3 className="font-semibold mb-4">Upcoming Posts</h3>
      <div className="space-y-3">
        {upcomingPosts.map((post) => (
          <div key={post.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-all group cursor-pointer">
            <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${platformColors[post.platform] || "bg-zinc-400"}`} />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-zinc-700 dark:text-zinc-300 truncate">{truncate(post.content, 60)}</p>
              <div className="flex items-center gap-1 mt-1 text-xs text-zinc-400">
                <Clock className="w-3 h-3" />
                {formatRelativeTime(post.scheduledAt)}
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-zinc-300 dark:text-zinc-600 opacity-0 group-hover:opacity-100 transition-all" />
          </div>
        ))}
      </div>
    </div>
  );
}
