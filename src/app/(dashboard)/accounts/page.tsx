"use client";
import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Check, AlertCircle, Search, Filter, Loader2, ExternalLink, X, Copy, LogOut } from "lucide-react";
import { toast } from "sonner";
import {
  FacebookIcon, InstagramIcon, TwitterIcon, LinkedinIcon, YoutubeIcon, TikTokIcon,
  PinterestIcon, SnapchatIcon, ThreadsIcon, RedditIcon, TumblrIcon, VimeoIcon,
  DailymotionIcon, BehanceIcon, DribbbleIcon, MediumIcon, ImgurIcon, GagIcon, FlickrIcon, RumbleIcon
} from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

interface SocialAccount {
  id: string;
  platform: string;
  username: string | null;
  displayName: string | null;
  avatarUrl: string | null;
  status: string;
  createdAt?: string;
  updatedAt?: string;
}

interface OAuthResponse {
  support: "oauth2" | "oauth1" | "manual";
  authUrl?: string;
  state?: string;
  note?: string;
  platform?: string;
  error?: string;
  message?: string;
  guide?: string;
}

const platformConfigs = [
  { id: "facebook", name: "Facebook", icon: FacebookIcon, color: "#1877F2", category: "Social" },
  { id: "instagram", name: "Instagram", icon: InstagramIcon, color: "#E4405F", category: "Social" },
  { id: "twitter", name: "X (Twitter)", icon: TwitterIcon, color: "#000000", category: "Social" },
  { id: "linkedin", name: "LinkedIn", icon: LinkedinIcon, color: "#0A66C2", category: "Professional" },
  { id: "tiktok", name: "TikTok", icon: TikTokIcon, color: "#000000", category: "Video" },
  { id: "youtube", name: "YouTube", icon: YoutubeIcon, color: "#FF0000", category: "Video" },
  { id: "pinterest", name: "Pinterest", icon: PinterestIcon, color: "#BD081C", category: "Social" },
  { id: "snapchat", name: "Snapchat", icon: SnapchatIcon, color: "#FFFC00", category: "Social" },
  { id: "threads", name: "Threads", icon: ThreadsIcon, color: "#000000", category: "Social" },
  { id: "reddit", name: "Reddit", icon: RedditIcon, color: "#FF4500", category: "Social" },
  { id: "tumblr", name: "Tumblr", icon: TumblrIcon, color: "#35465C", category: "Social" },
  { id: "vimeo", name: "Vimeo", icon: VimeoIcon, color: "#1AB7EA", category: "Video" },
  { id: "dailymotion", name: "Dailymotion", icon: DailymotionIcon, color: "#0D0D0D", category: "Video" },
  { id: "behance", name: "Behance", icon: BehanceIcon, color: "#1769FF", category: "Professional" },
  { id: "dribbble", name: "Dribbble", icon: DribbbleIcon, color: "#EA4C89", category: "Professional" },
  { id: "medium", name: "Medium", icon: MediumIcon, color: "#000000", category: "Professional" },
  { id: "imgur", name: "Imgur", icon: ImgurIcon, color: "#1BB76E", category: "Social" },
  { id: "9gag", name: "9GAG", icon: GagIcon, color: "#000000", category: "Social" },
  { id: "flickr", name: "Flickr", icon: FlickrIcon, color: "#0063DC", category: "Social" },
  { id: "rumble", name: "Rumble", icon: RumbleIcon, color: "#85C742", category: "Video" },
];

type FilterType = "all" | "connected" | "disconnected";

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<SocialAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [manualModal, setManualModal] = useState<{ platform: string; name: string; note: string } | null>(null);
  const [configModal, setConfigModal] = useState<{ platform: string; name: string; message: string; guide: string } | null>(null);
  const [vaultOpen, setVaultOpen] = useState(false);
  const [vaultPlatform, setVaultPlatform] = useState<string>(platformConfigs[0].id);
  const [vaultType, setVaultType] = useState<"credentials" | "cookies">("credentials");
  const [vaultUsername, setVaultUsername] = useState("");
  const [vaultPassword, setVaultPassword] = useState("");
  const [vaultCookies, setVaultCookies] = useState("");
  const [vaultSaving, setVaultSaving] = useState(false);
  const [vaultMessage, setVaultMessage] = useState<string | null>(null);

  const fetchAccounts = useCallback(async () => {
    try {
      const res = await fetch("/api/accounts");
      if (!res.ok) return;
      const data = await res.json();
      setAccounts(data);
    } catch {
      // fallback to empty
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAccounts();
  }, [fetchAccounts]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const oauth = params.get("oauth");
    const error = params.get("oauth_error");

    if (oauth === "success") {
      toast.success("Platform connected successfully!");
      window.history.replaceState({}, "", "/accounts");
    }

    if (error) {
      const messages: Record<string, string> = {
        no_code: "Authorization failed — no code received.",
        state_mismatch: "Security check failed. Please try again.",
        token_exchange_failed: "Failed to exchange authorization. Please try again.",
      };
      toast.error(messages[error] || "Connection failed. Please try again.");
      window.history.replaceState({}, "", "/accounts");
    }

    if (window.opener && (oauth === "success" || error)) {
      window.opener.postMessage({ type: "oauth-result", success: oauth === "success", platform: params.get("platform") }, "*");
      window.close();
    }

    const handleMessage = (e: MessageEvent) => {
      if (e.data?.type === "oauth-result") {
        if (!e.data.success) {
          toast.error("Connection failed. Please try again.");
        }
        fetchAccounts();
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [fetchAccounts]);

  const handleConnect = async (platformId: string) => {
    const config = platformConfigs.find((p) => p.id === platformId);
    if (!config) return;

    setConnecting(platformId);

    try {
      const res = await fetch(`/api/oauth/${platformId}`);
      if (!res.ok) {
        toast.error(`Failed to initiate connection for ${config.name}`);
        setConnecting(null);
        return;
      }

      const data: OAuthResponse = await res.json();

      if (data.error === "not_configured") {
        setConfigModal({ platform: platformId, name: config.name, message: data.message || "", guide: data.guide || "" });
        setConnecting(null);
        return;
      }

      if (data.support === "manual") {
        setManualModal({ platform: platformId, name: config.name, note: data.note || "" });
        setConnecting(null);
        return;
      }

      if (data.support === "oauth1") {
        setManualModal({ platform: platformId, name: config.name, note: data.note || `${config.name} uses OAuth 1.0a. Configure API keys in Settings > API Keys.` });
        setConnecting(null);
        return;
      }

      if (data.authUrl) {
        const width = 600;
        const height = 700;
        const left = window.screenX + (window.innerWidth - width) / 2;
        const top = window.screenY + (window.innerHeight - height) / 2;

        const popup = window.open(
          data.authUrl,
          `oauth-${platformId}`,
          `width=${width},height=${height},left=${left},top=${top},popup=1`
        );

        if (!popup || popup.closed) {
          toast.error("Pop-up was blocked. Please allow pop-ups for this site.");
          setConnecting(null);
        }
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setConnecting(null);
    }
  };

  const handleDisconnect = async (accountId: string) => {
    try {
      const res = await fetch(`/api/accounts?id=${accountId}`, { method: "DELETE" });
      if (!res.ok) {
        toast.error("Failed to disconnect account");
        return;
      }
      setAccounts((prev) => prev.filter((a) => a.id !== accountId));
      toast.success("Account disconnected");
    } catch {
      toast.error("Network error. Please try again.");
    }
  };

  const filteredPlatforms = useMemo(() => {
    return platformConfigs.filter((platform) => {
      const account = accounts.find((a) => a.platform === platform.id);
      const matchesSearch = platform.name.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;
      if (activeFilter === "connected") return !!account;
      if (activeFilter === "disconnected") return !account;
      return true;
    });
  }, [accounts, searchQuery, activeFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Connected Accounts</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-1">Authorize and manage your social platform connections</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-wrap gap-2 overflow-x-auto pb-1">
          {(["all", "connected", "disconnected"] as FilterType[]).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl capitalize transition-all cursor-pointer whitespace-nowrap",
                activeFilter === filter
                  ? "bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400"
                  : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
              )}
            >
              {filter === "all" ? "All Channels" : filter === "connected" ? "Connected" : "Disconnected"}
            </button>
          ))}
          <button
            onClick={() => setVaultOpen(true)}
            className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border border-dashed border-violet-400 text-violet-600 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950 transition-all"
          >
            Add Custom Account
          </button>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search platforms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-6 h-6 animate-spin text-violet-500" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredPlatforms.map((platform, i) => {
              const account = accounts.find((a) => a.platform === platform.id);
              const Icon = platform.icon;
              const isConnected = !!account;
              const isExpired = account?.status === "expired";
              const isConnecting = connecting === platform.id;

              return (
                <motion.div
                  key={platform.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2, delay: Math.min(i * 0.03, 0.3) }}
                  className={cn(
                    "bg-white dark:bg-zinc-900 rounded-2xl p-5 border transition-all flex flex-col justify-between min-h-[160px] shadow-sm",
                    isConnected && !isExpired
                      ? "border-transparent"
                      : isExpired
                      ? "border-amber-500/30 dark:border-amber-500/20"
                      : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
                  )}
                  style={{
                    borderColor: isConnected && !isExpired ? platform.color + "22" : undefined,
                    boxShadow: isConnected && !isExpired ? `${platform.color}08 0px 8px 24px` : undefined,
                  }}
                >
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm" style={{ backgroundColor: platform.color + "12" }}>
                          <Icon className="w-5 h-5" style={{ color: platform.color }} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm">{platform.name}</h3>
                          <p className="text-[10px] text-zinc-400 capitalize">{platform.category}</p>
                        </div>
                      </div>

                      <div className={cn(
                        "flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold transition-all",
                        isConnected && !isExpired ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400" :
                        isExpired ? "bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 animate-pulse" :
                        "bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500"
                      )}>
                        {isConnected && !isExpired ? <Check className="w-3 h-3" /> : isExpired ? <AlertCircle className="w-3 h-3" /> : null}
                        <span>{isConnected ? account.status : "Off"}</span>
                      </div>
                    </div>
                  </div>

                  {isConnected ? (
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white text-xs font-semibold shadow-sm flex-shrink-0">
                          {account.displayName?.[0] || account.username?.[0] || "U"}
                        </div>
                        <div className="text-left min-w-0">
                          <p className="text-xs font-semibold truncate">{account.displayName || platform.name}</p>
                          {account.username && (
                            <p className="text-[10px] text-zinc-400 truncate">{account.username}</p>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => handleDisconnect(account.id)}
                        className="p-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/20 text-zinc-400 hover:text-red-500 transition-all cursor-pointer flex-shrink-0"
                        title="Disconnect"
                      >
                        <LogOut className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleConnect(platform.id)}
                      disabled={isConnecting}
                      className={cn(
                        "w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-dashed text-xs font-semibold transition-all cursor-pointer mt-4",
                        isConnecting
                          ? "border-violet-500/50 bg-violet-500/5 text-violet-500"
                          : "border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-violet-500/50 hover:text-violet-500 hover:bg-violet-500/5"
                      )}
                    >
                      {isConnecting ? (
                        <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Connecting...</>
                      ) : (
                        <><ExternalLink className="w-3.5 h-3.5" /> Connect</>
                      )}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {!loading && filteredPlatforms.length === 0 && (
        <div className="p-12 text-center text-zinc-400 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-2xl">
          <Filter className="w-8 h-8 mx-auto mb-2 opacity-40" />
          <p className="text-sm font-semibold">No channels found</p>
          <p className="text-xs opacity-75 mt-1">Try a different search or filter.</p>
        </div>
      )}

      <AnimatePresence>
        {vaultOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setVaultOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 max-w-xl w-full shadow-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-xl">Add Custom Account</h3>
                <button onClick={() => setVaultOpen(false)} className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">Securely store manual credentials or browser cookies for headless agent publishing on platforms without official API support.</p>

              <div className="grid gap-4 sm:grid-cols-2 mb-4">
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                  Platform
                  <select
                    value={vaultPlatform}
                    onChange={(e) => setVaultPlatform(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white py-2 px-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
                  >
                    {platformConfigs.map((platform) => (
                      <option key={platform.id} value={platform.id}>{platform.name}</option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                  Storage Type
                  <select
                    value={vaultType}
                    onChange={(e) => setVaultType(e.target.value as "credentials" | "cookies")}
                    className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white py-2 px-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
                  >
                    <option value="credentials">Credentials</option>
                    <option value="cookies">Browser Cookies</option>
                  </select>
                </label>
              </div>

              {vaultType === "credentials" ? (
                <div className="grid gap-4">
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                    Username / Email
                    <input
                      value={vaultUsername}
                      onChange={(e) => setVaultUsername(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white py-2 px-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
                    />
                  </label>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                    Password
                    <input
                      type="password"
                      value={vaultPassword}
                      onChange={(e) => setVaultPassword(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white py-2 px-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
                    />
                  </label>
                </div>
              ) : (
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                  Cookie Payload
                  <textarea
                    value={vaultCookies}
                    onChange={(e) => setVaultCookies(e.target.value)}
                    rows={6}
                    placeholder="Paste your serialized cookie or session string here"
                    className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white py-2 px-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
                  />
                </label>
              )}

              <div className="mt-4 flex flex-col gap-3">
                {vaultMessage && <div className="text-sm text-emerald-600 dark:text-emerald-400">{vaultMessage}</div>}
                <button
                  onClick={async () => {
                    setVaultSaving(true);
                    setVaultMessage(null);
                    try {
                      const res = await fetch("/api/vault/credentials", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          platform: vaultPlatform,
                          type: vaultType,
                          username: vaultUsername,
                          password: vaultPassword,
                          cookies: vaultCookies,
                        }),
                      });
                      if (!res.ok) {
                        const error = await res.json();
                        setVaultMessage(error?.error || "Unable to save credentials.");
                      } else {
                        setVaultMessage("Saved securely. Your agent can use these credentials for future posts.");
                        setVaultUsername("");
                        setVaultPassword("");
                        setVaultCookies("");
                        setVaultOpen(false);
                      }
                    } catch (err) {
                      setVaultMessage("Network error while saving credentials.");
                    } finally {
                      setVaultSaving(false);
                    }
                  }}
                  disabled={vaultSaving}
                  className="w-full rounded-2xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white hover:bg-violet-700 transition-all disabled:opacity-60"
                >
                  {vaultSaving ? "Saving…" : "Save to Secure Vault"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
        {configModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setConfigModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 max-w-lg w-full shadow-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">{configModal.name} — Not Configured</h3>
                <button onClick={() => setConfigModal(null)} className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">{configModal.message}</p>
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 text-sm text-zinc-700 dark:text-zinc-300 whitespace-pre-line leading-relaxed">
                {configModal.guide}
              </div>
              <button
                onClick={() => setConfigModal(null)}
                className="mt-4 w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-sm font-semibold hover:from-violet-600 hover:to-indigo-600 transition-all"
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
        {manualModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setManualModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 max-w-md w-full shadow-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">{manualModal.name}</h3>
                <button onClick={() => setManualModal(null)} className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">{manualModal.note}</p>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 text-sm">
                <Copy className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                <span className="text-zinc-500">Content will be queued for manual posting via notification.</span>
              </div>
              <button
                onClick={() => setManualModal(null)}
                className="mt-4 w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-sm font-semibold hover:from-violet-600 hover:to-indigo-600 transition-all"
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
