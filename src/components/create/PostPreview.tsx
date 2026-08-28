"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart, MessageCircle, Repeat2, Bookmark, Share2, MoreHorizontal,
  ThumbsUp, MessageSquare, Send, Globe, Award, Sparkles
} from "lucide-react";
import {
  FacebookIcon, InstagramIcon, TwitterIcon, LinkedinIcon, YoutubeIcon, TikTokIcon,
  PinterestIcon, SnapchatIcon, ThreadsIcon, RedditIcon, TumblrIcon, VimeoIcon,
  DailymotionIcon, BehanceIcon, DribbbleIcon, MediumIcon, ImgurIcon, GagIcon, FlickrIcon, RumbleIcon
} from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";
import { PlatformId } from "@/types/platforms";

interface PostPreviewProps {
  content: string;
  mediaUrls: string[];
  platforms: PlatformId[];
}

const platformIcons: Record<string, React.ElementType> = {
  facebook: FacebookIcon, instagram: InstagramIcon, twitter: TwitterIcon, linkedin: LinkedinIcon, tiktok: TikTokIcon, youtube: YoutubeIcon,
  pinterest: PinterestIcon, snapchat: SnapchatIcon, threads: ThreadsIcon, reddit: RedditIcon, tumblr: TumblrIcon,
  vimeo: VimeoIcon, dailymotion: DailymotionIcon, behance: BehanceIcon, dribbble: DribbbleIcon, medium: MediumIcon,
  imgur: ImgurIcon, "9gag": GagIcon, flickr: FlickrIcon, rumble: RumbleIcon,
};

export default function PostPreview({ content, mediaUrls, platforms }: PostPreviewProps) {
  const defaultPlatform = platforms.length > 0 ? platforms[0] : "twitter";
  const [activePlatform, setActivePlatform] = useState<PlatformId>(defaultPlatform);

  // Auto switch active preview if selected platform changes
  React.useEffect(() => {
    if (platforms.length > 0 && !platforms.includes(activePlatform)) {
      setActivePlatform(platforms[0]);
    }
  }, [platforms, activePlatform]);

  const renderSocialCard = () => {
    const defaultMedia = mediaUrls.length > 0 ? mediaUrls : [];
    
    switch (activePlatform) {
      case "instagram":
        return (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden max-w-sm mx-auto shadow-sm">
            {/* Header */}
            <div className="flex items-center justify-between p-3 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-500 p-[1.5px]">
                  <div className="w-full h-full rounded-full bg-white dark:bg-zinc-900 p-[1.5px]">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-violet-500 to-indigo-500" />
                  </div>
                </div>
                <div className="text-xs">
                  <p className="font-bold">social_sync</p>
                  <p className="text-[10px] text-zinc-400">Los Angeles, California</p>
                </div>
              </div>
              <MoreHorizontal className="w-4 h-4 text-zinc-400" />
            </div>

            {/* Media Block */}
            <div className="aspect-square bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center relative border-b border-zinc-100 dark:border-zinc-850">
              {defaultMedia.length > 0 ? (
                <img src={defaultMedia[0]} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center justify-center p-6 text-center text-zinc-400">
                  <InstagramIcon className="w-8 h-8 opacity-40 mb-2" />
                  <p className="text-xs font-semibold">Image or Video Required</p>
                  <p className="text-[10px] opacity-70 mt-0.5">Instagram posts need media assets.</p>
                </div>
              )}
            </div>

            {/* Actions Bar */}
            <div className="p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <Heart className="w-5 h-5 hover:text-red-500 cursor-pointer" />
                  <MessageCircle className="w-5 h-5 hover:text-zinc-500 cursor-pointer" />
                  <Send className="w-5 h-5 hover:text-zinc-500 cursor-pointer" />
                </div>
                <Bookmark className="w-5 h-5 hover:text-zinc-500 cursor-pointer" />
              </div>

              {/* Likes */}
              <p className="text-xs font-bold mb-1">1,245 likes</p>

              {/* Caption */}
              <div className="text-xs leading-5">
                <span className="font-bold mr-1.5">social_sync</span>
                <span className="text-zinc-700 dark:text-zinc-300">{content || "Your caption here..."}</span>
              </div>

              <p className="text-[9px] text-zinc-400 mt-2 uppercase tracking-wide">2 minutes ago</p>
            </div>
          </div>
        );

      case "twitter":
        return (
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 max-w-sm mx-auto shadow-sm">
            {/* Header */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-sm truncate">SocialSync</span>
                  <span className="text-zinc-500 text-xs truncate">@socialsync_ · 1m</span>
                  <TwitterIcon className="w-3.5 h-3.5 text-zinc-400 ml-auto flex-shrink-0" />
                </div>
                {/* Text Content */}
                <p className="text-sm mt-1 text-zinc-800 dark:text-zinc-200 leading-normal break-words">
                  {content || "What's happening?"}
                </p>

                {/* Media Image Box */}
                {defaultMedia.length > 0 && (
                  <div className="mt-3 rounded-xl overflow-hidden border border-zinc-150 dark:border-zinc-800">
                    <img src={defaultMedia[0]} alt="" className="w-full object-cover max-h-56" />
                  </div>
                )}

                {/* Icons bar */}
                <div className="flex items-center justify-between text-zinc-400 mt-4 pt-1 border-t border-zinc-100 dark:border-zinc-900">
                  <div className="flex items-center gap-1 text-[11px] hover:text-blue-500 cursor-pointer transition-colors">
                    <MessageCircle className="w-4 h-4" /> 0
                  </div>
                  <div className="flex items-center gap-1 text-[11px] hover:text-green-500 cursor-pointer transition-colors">
                    <Repeat2 className="w-4 h-4" /> 0
                  </div>
                  <div className="flex items-center gap-1 text-[11px] hover:text-red-500 cursor-pointer transition-colors">
                    <Heart className="w-4 h-4" /> 0
                  </div>
                  <div className="flex items-center gap-1 text-[11px] hover:text-blue-500 cursor-pointer transition-colors">
                    <Bookmark className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-1 text-[11px] hover:text-blue-500 cursor-pointer transition-colors">
                    <Share2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "facebook":
        return (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl max-w-sm mx-auto shadow-sm overflow-hidden">
            {/* Profile Header */}
            <div className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500" />
                <div>
                  <div className="flex items-center gap-1">
                    <p className="text-xs font-bold">SocialSync App</p>
                    <span className="text-[10px] px-1.5 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 rounded-md flex items-center gap-0.5"><Award className="w-2.5 h-2.5" /> Author</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-0.5 flex items-center gap-1">Just now · <Globe className="w-2.5 h-2.5" /></p>
                </div>
              </div>
              <FacebookIcon className="w-4 h-4 text-blue-600" />
            </div>

            {/* Content text */}
            <p className="text-xs leading-5 px-3 pb-3 text-zinc-800 dark:text-zinc-200">{content || "Create a post on Facebook..."}</p>

            {/* Media Block */}
            {defaultMedia.length > 0 && (
              <div className="bg-zinc-50 dark:bg-zinc-950 border-t border-b border-zinc-100 dark:border-zinc-800">
                <img src={defaultMedia[0]} alt="" className="w-full object-cover max-h-60" />
              </div>
            )}

            {/* Likes summary */}
            <div className="px-3 py-2 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-[10px] text-zinc-400">
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center text-white scale-90">
                  <ThumbsUp className="w-2.5 h-2.5 fill-current" />
                </div>
                <span>You and 12 others</span>
              </div>
              <span>2 shares</span>
            </div>

            {/* Interaction Buttons */}
            <div className="grid grid-cols-3 text-center text-xs text-zinc-500 dark:text-zinc-400 py-1.5 border-t border-zinc-50 dark:border-zinc-800">
              <button className="flex items-center justify-center gap-1.5 py-1 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg cursor-pointer"><ThumbsUp className="w-3.5 h-3.5" /> Like</button>
              <button className="flex items-center justify-center gap-1.5 py-1 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg cursor-pointer"><MessageSquare className="w-3.5 h-3.5" /> Comment</button>
              <button className="flex items-center justify-center gap-1.5 py-1 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg cursor-pointer"><Share2 className="w-3.5 h-3.5" /> Share</button>
            </div>
          </div>
        );

      case "youtube":
        return (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden max-w-sm mx-auto shadow-sm">
            <div className="relative bg-zinc-100 dark:bg-zinc-800 aspect-video flex items-center justify-center">
              {defaultMedia.length > 0 ? (
                <img src={defaultMedia[0]} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center text-zinc-400">
                  <YoutubeIcon className="w-10 h-10 opacity-40 mb-2" />
                  <p className="text-xs font-medium">Video thumbnail</p>
                </div>
              )}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-black/70 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                </div>
              </div>
              <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">4:15</div>
            </div>
            <div className="p-3 flex gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold leading-tight line-clamp-2">{content || "Video title goes here"}</p>
                <p className="text-[10px] text-zinc-500 mt-1">SocialSync · 1.2K views · 2 hours ago</p>
              </div>
            </div>
          </div>
        );

      case "tiktok":
        return (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden max-w-sm mx-auto shadow-sm relative">
            <div className="aspect-[9/16] bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center relative">
              {defaultMedia.length > 0 ? (
                <img src={defaultMedia[0]} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center text-zinc-400">
                  <TikTokIcon className="w-10 h-10 opacity-40 mb-2" />
                  <p className="text-xs font-medium">TikTok Video</p>
                </div>
              )}
              <div className="absolute right-2 bottom-20 flex flex-col items-center gap-4 text-white">
                <div className="flex flex-col items-center gap-0.5"><Heart className="w-5 h-5" /><span className="text-[9px]">1.4K</span></div>
                <div className="flex flex-col items-center gap-0.5"><MessageCircle className="w-5 h-5" /><span className="text-[9px]">48</span></div>
                <div className="flex flex-col items-center gap-0.5"><Bookmark className="w-5 h-5" /><span className="text-[9px]">203</span></div>
              </div>
              <div className="absolute bottom-3 left-3 right-16">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 border-2 border-white" />
                  <div>
                    <p className="text-xs font-bold text-white drop-shadow-sm">@socialsync</p>
                    <p className="text-[9px] text-white/80 drop-shadow-sm">{content || "TikTok caption here..."}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "linkedin":
        return (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 max-w-sm mx-auto shadow-sm">
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex gap-2.5">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-500 flex-shrink-0" />
                <div className="text-xs">
                  <div className="flex items-center gap-1.5">
                    <p className="font-bold">SocialSync</p>
                    <span className="text-[10px] text-zinc-400 font-normal">· 1st</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-0.5 truncate max-w-[190px]">SaaS Automation Platform for Creators</p>
                  <p className="text-[9px] text-zinc-400 mt-0.5 flex items-center gap-0.5">1m · <Globe className="w-2.5 h-2.5" /></p>
                </div>
              </div>
              <LinkedinIcon className="w-4 h-4 text-blue-700" />
            </div>

            {/* Caption */}
            <p className="text-xs leading-5 text-zinc-800 dark:text-zinc-200 mb-3 whitespace-pre-wrap">{content || "Share your professional thoughts..."}</p>

            {/* Media Block */}
            {defaultMedia.length > 0 && (
              <div className="rounded-xl overflow-hidden border border-zinc-150 dark:border-zinc-800 mb-3 bg-zinc-50 dark:bg-zinc-950">
                <img src={defaultMedia[0]} alt="" className="w-full object-cover max-h-52" />
                <div className="p-2.5 border-t border-zinc-150 dark:border-zinc-800">
                  <p className="text-xs font-bold truncate">SocialSync Dashboard Optimization</p>
                  <p className="text-[10px] text-zinc-400 mt-0.5">socialsync.io</p>
                </div>
              </div>
            )}

            {/* Likes summary */}
            <div className="flex items-center justify-between text-[10px] text-zinc-400 pb-2 border-b border-zinc-100 dark:border-zinc-800 mb-2">
              <div className="flex items-center gap-1">
                <span className="flex -space-x-1.5">
                  <span className="w-4.5 h-4.5 rounded-full bg-blue-500 border border-white dark:border-zinc-900 flex items-center justify-center text-white scale-75"><ThumbsUp className="w-2.5 h-2.5 fill-current" /></span>
                  <span className="w-4.5 h-4.5 rounded-full bg-amber-500 border border-white dark:border-zinc-900 flex items-center justify-center text-white scale-75"><Sparkles className="w-2.5 h-2.5 fill-current" /></span>
                </span>
                <span>45 reactions</span>
              </div>
              <span>4 comments</span>
            </div>

            {/* Interactions buttons */}
            <div className="grid grid-cols-4 text-center text-[10px] text-zinc-500 dark:text-zinc-400 font-semibold">
              <button className="flex items-center justify-center gap-1 py-1.5 hover:bg-zinc-50 dark:hover:bg-zinc-850 rounded-lg cursor-pointer"><ThumbsUp className="w-3.5 h-3.5" /> Like</button>
              <button className="flex items-center justify-center gap-1 py-1.5 hover:bg-zinc-50 dark:hover:bg-zinc-850 rounded-lg cursor-pointer"><MessageSquare className="w-3.5 h-3.5" /> Comment</button>
              <button className="flex items-center justify-center gap-1 py-1.5 hover:bg-zinc-50 dark:hover:bg-zinc-850 rounded-lg cursor-pointer"><Repeat2 className="w-3.5 h-3.5" /> Repost</button>
              <button className="flex items-center justify-center gap-1 py-1.5 hover:bg-zinc-50 dark:hover:bg-zinc-850 rounded-lg cursor-pointer"><Send className="w-3.5 h-3.5" /> Send</button>
            </div>
          </div>
        );

      default:
        return (
          <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 overflow-hidden max-w-sm mx-auto p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500" />
              <div>
                <p className="text-xs font-semibold">Content Publisher</p>
                <p className="text-[10px] text-zinc-400">Post preview simulation</p>
              </div>
              {platformIcons[activePlatform] && React.createElement(platformIcons[activePlatform]!, { className: "w-4 h-4 text-zinc-400 ml-auto" })}
            </div>
            <p className="text-xs leading-5 text-zinc-700 dark:text-zinc-300">{content || "Write some content to preview..."}</p>
            {defaultMedia.length > 0 && (
              <div className="mt-3 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700">
                <img src={defaultMedia[0]} alt="" className="w-full object-cover max-h-48" />
              </div>
            )}
          </div>
        );
    }
  };

  if (platforms.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-2xl text-center text-zinc-400">
        <Globe className="w-8 h-8 opacity-40 mb-2" />
        <p className="text-xs font-semibold">No Platforms Selected</p>
        <p className="text-[10px] opacity-70 mt-1">Please select one or more platform channels in the previous step.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {platforms.map((platform) => {
          const Icon = platformIcons[platform];
          const isActive = activePlatform === platform;
          return (
            <button
              key={platform}
              onClick={() => setActivePlatform(platform)}
              className={cn(
                "flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer",
                isActive
                  ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-sm"
                  : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800"
              )}
            >
              {Icon && <Icon className="w-3.5 h-3.5" />}
              <span className="capitalize">{platform}</span>
            </button>
          );
        })}
      </div>

      <div className="bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200/50 dark:border-zinc-850 rounded-2xl p-6 flex flex-col justify-center min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePlatform}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.15 }}
          >
            {renderSocialCard()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
