"use client";
import { CheckCircle2, AlertCircle, Clock, ArrowUpRight } from "lucide-react";
import { FacebookIcon, InstagramIcon, TwitterIcon, LinkedinIcon, YoutubeIcon, TikTokIcon } from "@/components/ui/SocialIcons";
import { formatRelativeTime } from "@/lib/utils";

const activities = [
  {
    id: "1",
    type: "published",
    platform: "instagram",
    message: "Post successfully published to Instagram",
    detail: "Behind the scenes of our latest photoshoot",
    timestamp: new Date(Date.now() - 2 * 3600000), // 2h ago
  },
  {
    id: "2",
    type: "scheduled",
    platform: "twitter",
    message: "Post scheduled for X (Twitter)",
    detail: "Excited to announce our new feature launch! 🚀",
    timestamp: new Date(Date.now() - 4 * 3600000), // 4h ago
  },
  {
    id: "3",
    type: "expired",
    platform: "linkedin",
    message: "Platform connection expired",
    detail: "LinkedIn access token renewal required",
    timestamp: new Date(Date.now() - 24 * 3600000), // 1d ago
  },
  {
    id: "4",
    type: "published",
    platform: "facebook",
    message: "Post successfully published to Facebook",
    detail: "Weekly industry insights newsletter",
    timestamp: new Date(Date.now() - 36 * 3600000), // 1.5d ago
  },
];

const platformIcons: Record<string, React.ElementType> = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  twitter: TwitterIcon,
  linkedin: LinkedinIcon,
  youtube: YoutubeIcon,
  tiktok: TikTokIcon,
};

export default function ActivityFeed() {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Recent Activity Feed</h3>
        <button className="text-xs text-violet-500 hover:text-violet-600 font-medium flex items-center gap-0.5">
          View Audit Log <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="space-y-4 flex-1">
        {activities.map((act) => {
          const PlatformIcon = platformIcons[act.platform];
          return (
            <div
              key={act.id}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-all border border-transparent hover:border-zinc-100 dark:hover:border-zinc-800/80"
            >
              <div className="relative flex-shrink-0">
                <div className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                  {PlatformIcon && <PlatformIcon className="w-4 h-4 text-zinc-600 dark:text-zinc-300" />}
                </div>
                <div className="absolute -bottom-1 -right-1">
                  {act.type === "published" && (
                    <div className="w-4.5 h-4.5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                  )}
                  {act.type === "scheduled" && (
                    <div className="w-4.5 h-4.5 rounded-full bg-blue-500 text-white flex items-center justify-center shadow-sm">
                      <Clock className="w-3.5 h-3.5" />
                    </div>
                  )}
                  {act.type === "expired" && (
                    <div className="w-4.5 h-4.5 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-sm">
                      <AlertCircle className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 leading-tight">
                  {act.message}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                  {act.detail}
                </p>
                <span className="text-[10px] text-zinc-400 mt-1 block">
                  {formatRelativeTime(act.timestamp)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
