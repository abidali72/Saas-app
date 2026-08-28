"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Send, Check, Filter, ArrowLeft } from "lucide-react";
import { FacebookIcon, InstagramIcon, TwitterIcon, LinkedinIcon, YoutubeIcon, TikTokIcon, PinterestIcon, SnapchatIcon, ThreadsIcon, RedditIcon, TumblrIcon, VimeoIcon, DailymotionIcon, BehanceIcon, DribbbleIcon, MediumIcon, ImgurIcon, GagIcon, FlickrIcon, RumbleIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

const platforms = [
  { id: "all", name: "All", icon: null },
  { id: "facebook", name: "Facebook", icon: FacebookIcon },
  { id: "instagram", name: "Instagram", icon: InstagramIcon },
  { id: "twitter", name: "X", icon: TwitterIcon },
  { id: "linkedin", name: "LinkedIn", icon: LinkedinIcon },
  { id: "tiktok", name: "TikTok", icon: TikTokIcon },
  { id: "youtube", name: "YouTube", icon: YoutubeIcon },
  { id: "pinterest", name: "Pinterest", icon: PinterestIcon },
  { id: "snapchat", name: "Snapchat", icon: SnapchatIcon },
  { id: "threads", name: "Threads", icon: ThreadsIcon },
  { id: "reddit", name: "Reddit", icon: RedditIcon },
  { id: "tumblr", name: "Tumblr", icon: TumblrIcon },
  { id: "vimeo", name: "Vimeo", icon: VimeoIcon },
  { id: "dailymotion", name: "Dailymotion", icon: DailymotionIcon },
  { id: "behance", name: "Behance", icon: BehanceIcon },
  { id: "dribbble", name: "Dribbble", icon: DribbbleIcon },
  { id: "medium", name: "Medium", icon: MediumIcon },
  { id: "imgur", name: "Imgur", icon: ImgurIcon },
  { id: "9gag", name: "9GAG", icon: GagIcon },
  { id: "flickr", name: "Flickr", icon: FlickrIcon },
  { id: "rumble", name: "Rumble", icon: RumbleIcon },
];

const mockMessages = [
  { id: "1", platform: "instagram", author: "Sarah Johnson", avatar: null, content: "Love this content! Keep it up! 🔥", read: false, date: new Date(Date.now() - 3600000) },
  { id: "2", platform: "twitter", author: "@techfan42", avatar: null, content: "Great thread on social media trends. Would love to see more on AI tools.", read: false, date: new Date(Date.now() - 7200000) },
  { id: "3", platform: "facebook", author: "Mike Peters", avatar: null, content: "When is the next webinar? I don't want to miss it!", read: true, date: new Date(Date.now() - 86400000) },
  { id: "4", platform: "instagram", author: "@creative_designs", avatar: null, content: "Your reels are amazing! What editing tool do you use?", read: true, date: new Date(Date.now() - 172800000) },
  { id: "5", platform: "linkedin", author: "Alex Chen", avatar: null, content: "I'd like to connect and discuss potential collaboration opportunities.", read: true, date: new Date(Date.now() - 259200000) },
  { id: "6", platform: "twitter", author: "@marketingpro", avatar: null, content: "Just shared your post with my network. Great insights!", read: true, date: new Date(Date.now() - 345600000) },
];

export default function InboxPage() {
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [selectedMessage, setSelectedMessage] = useState<typeof mockMessages[0] | null>(null);
  const [reply, setReply] = useState("");

  const filtered = selectedPlatform === "all" ? mockMessages : mockMessages.filter((m) => m.platform === selectedPlatform);
  const unreadCount = filtered.filter((m) => !m.read).length;

  const handleSendReply = () => {
    if (!reply.trim()) return;
    setReply("");
    setSelectedMessage(null);
  };

  const platformIcons: Record<string, React.ElementType> = { facebook: FacebookIcon, instagram: InstagramIcon, twitter: TwitterIcon, linkedin: LinkedinIcon, tiktok: TikTokIcon, youtube: YoutubeIcon, pinterest: PinterestIcon, snapchat: SnapchatIcon, threads: ThreadsIcon, reddit: RedditIcon, tumblr: TumblrIcon, vimeo: VimeoIcon, dailymotion: DailymotionIcon, behance: BehanceIcon, dribbble: DribbbleIcon, medium: MediumIcon, imgur: ImgurIcon, "9gag": GagIcon, flickr: FlickrIcon, rumble: RumbleIcon };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Inbox</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-1">Manage comments and messages across all platforms</p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {platforms.map((p) => {
          const Icon = p.icon;
          return (
            <button
              key={p.id}
              onClick={() => setSelectedPlatform(p.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap",
                selectedPlatform === p.id ? "bg-violet-50 dark:bg-violet-950/50 text-violet-600 dark:text-violet-400" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              )}
            >
              {Icon && <Icon className="w-4 h-4" />}
              <span>{p.name}</span>
              {p.id !== "all" && <span className="text-xs opacity-60">({mockMessages.filter(m => m.platform === p.id).length})</span>}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="p-3 border-b border-zinc-200 dark:border-zinc-800">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input type="text" placeholder="Search messages..." className="w-full pl-9 pr-3 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500" />
            </div>
          </div>
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800 max-h-[600px] overflow-y-auto">
            {filtered.map((msg) => {
              const Icon = platformIcons[msg.platform];
              return (
                <button
                  key={msg.id}
                  onClick={() => setSelectedMessage(msg)}
                  className={cn(
                    "w-full p-3 text-left hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-all",
                    !msg.read && "bg-violet-50/50 dark:bg-violet-950/20",
                    selectedMessage?.id === msg.id && "bg-zinc-50 dark:bg-zinc-800"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
                      {msg.author[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium truncate">{msg.author}</span>
                        <div className="flex items-center gap-1">
                          {Icon && <Icon className="w-3 h-3 text-zinc-400" />}
                          {!msg.read && <div className="w-2 h-2 rounded-full bg-violet-500" />}
                        </div>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">{msg.content}</p>
                      <p className="text-[10px] text-zinc-400 mt-1">{msg.date.toLocaleDateString()}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
          {selectedMessage ? (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <button onClick={() => setSelectedMessage(null)} className="lg:hidden p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white font-medium">
                  {selectedMessage.author[0]}
                </div>
                <div>
                  <h3 className="font-semibold">{selectedMessage.author}</h3>
                  <p className="text-xs text-zinc-400 capitalize">{selectedMessage.platform} · {selectedMessage.date.toLocaleDateString()}</p>
                </div>
              </div>
              <div className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-4 mb-6">
                <p className="text-sm">{selectedMessage.content}</p>
              </div>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Type your reply..."
                  className="flex-1 px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <button onClick={handleSendReply} className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white hover:from-violet-600 hover:to-indigo-600 transition-all">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-zinc-400">
              <MessageSquare className="w-12 h-12 mb-3" />
              <p className="text-sm font-medium">Select a message to reply</p>
              <p className="text-xs mt-1">Choose from the conversation list</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MessageSquare(props: any) {
  return (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  );
}
