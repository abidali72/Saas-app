"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  FacebookIcon, InstagramIcon, TwitterIcon, LinkedinIcon, YoutubeIcon, TikTokIcon,
  PinterestIcon, SnapchatIcon, ThreadsIcon, RedditIcon, TumblrIcon, VimeoIcon,
  DailymotionIcon, BehanceIcon, DribbbleIcon, MediumIcon, ImgurIcon, GagIcon, FlickrIcon, RumbleIcon
} from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";
import { PLATFORMS, PlatformId } from "@/lib/constants";
import { useState } from "react";

interface PlatformSelectorProps {
  selected: PlatformId[];
  onToggle: (platform: PlatformId) => void;
}

const platformIcons: Record<string, React.ElementType> = {
  facebook: FacebookIcon, instagram: InstagramIcon, twitter: TwitterIcon, linkedin: LinkedinIcon, tiktok: TikTokIcon, youtube: YoutubeIcon,
  pinterest: PinterestIcon, snapchat: SnapchatIcon, threads: ThreadsIcon, reddit: RedditIcon, tumblr: TumblrIcon,
  vimeo: VimeoIcon, dailymotion: DailymotionIcon, behance: BehanceIcon, dribbble: DribbbleIcon, medium: MediumIcon,
  imgur: ImgurIcon, "9gag": GagIcon, flickr: FlickrIcon, rumble: RumbleIcon,
};

export default function PlatformSelector({ selected, onToggle }: PlatformSelectorProps) {
  const allSelected = selected.length === PLATFORMS.length;
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Publish Channels</p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            if (allSelected) {
              PLATFORMS.forEach((p) => { if (selected.includes(p.id)) onToggle(p.id); });
            } else {
              PLATFORMS.forEach((p) => { if (!selected.includes(p.id)) onToggle(p.id); });
            }
          }}
          className="text-xs text-violet-500 hover:text-violet-600 font-semibold cursor-pointer px-3 py-1.5 rounded-lg hover:bg-violet-50 dark:hover:bg-violet-950/30 transition-all"
        >
          {allSelected ? "Deselect All" : "Select All"}
        </motion.button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {PLATFORMS.map((platform) => {
          const isSelected = selected.includes(platform.id);
          const Icon = platformIcons[platform.id];
          const isHovered = hoveredId === platform.id;

          return (
            <motion.button
              key={platform.id}
              layout
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onMouseEnter={() => setHoveredId(platform.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onToggle(platform.id)}
              className={cn(
                "relative flex items-center gap-3 p-3.5 rounded-2xl border-2 transition-all text-left cursor-pointer overflow-hidden",
                isSelected
                  ? "shadow-md"
                  : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700"
              )}
              style={{
                boxShadow: isSelected
                  ? `${platform.color}22 0px 4px 16px`
                  : isHovered
                  ? `${platform.color}0d 0px 2px 8px`
                  : undefined,
                borderColor: isSelected ? platform.color : undefined,
              }}
            >
              {/* Glow background on hover */}
              <AnimatePresence>
                {isHovered && !isSelected && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0"
                    style={{ backgroundColor: platform.color + "06" }}
                  />
                )}
              </AnimatePresence>

              {/* Checkbox circle */}
              <div
                className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200"
                style={{
                  borderColor: isSelected ? platform.color : "#d4d4d8",
                  backgroundColor: isSelected ? platform.color : "transparent",
                }}
              >
                <AnimatePresence>
                  {isSelected && (
                    <motion.svg
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3.5} d="M5 13l4 4L19 7" />
                    </motion.svg>
                  )}
                </AnimatePresence>
              </div>

              {/* Icon + Name */}
              <div className="flex items-center gap-2 min-w-0">
                {Icon && <Icon className="w-5 h-5 flex-shrink-0" style={{ color: platform.color }} />}
                <span className="text-sm font-semibold truncate">{platform.name}</span>
              </div>

              {/* Selected glow indicator */}
              {isSelected && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.4 }}
                  className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full blur-xl"
                  style={{ backgroundColor: platform.color }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {selected.length > 0 && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-zinc-500 text-center"
        >
          {selected.length} of {PLATFORMS.length} platforms selected
        </motion.p>
      )}
    </div>
  );
}
