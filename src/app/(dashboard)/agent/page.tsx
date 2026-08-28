"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Bot, Play, Pause, RefreshCw, Activity, Clock, BarChart3, TrendingUp,
  Globe, Settings, Zap, AlertTriangle, CheckCircle, XCircle, Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/Skeleton";
import AgentLogFeed from "@/components/agent/AgentLogFeed";
import AgentStatsCard from "@/components/agent/AgentStatsCard";

const tabs = ["Overview", "Jobs", "Logs", "Growth", "Feeds", "Settings"];

export default function AgentPage() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [loading, setLoading] = useState(true);
  const [agentRunning, setAgentRunning] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <Skeleton className="h-8 w-64 mb-2" />
          <Skeleton className="h-4 w-96" />
        </div>
        <div className="flex gap-2 pb-2">
          {tabs.map((t) => <Skeleton key={t} className="h-8 w-24 rounded-lg" />)}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-3">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-3 w-16" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center shadow-md">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Browser Agent</h1>
              <p className="text-zinc-500 dark:text-zinc-400 mt-1">Automated publishing across all platforms</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all",
            agentRunning ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500"
          )}>
            <div className={cn("w-2 h-2 rounded-full", agentRunning ? "bg-emerald-500 animate-pulse" : "bg-zinc-400")} />
            {agentRunning ? "Agent Active" : "Agent Paused"}
          </div>
          <button
            onClick={() => setAgentRunning(!agentRunning)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all"
          >
            {agentRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {agentRunning ? "Pause" : "Resume"}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-sm font-medium hover:from-violet-600 hover:to-indigo-600 transition-all">
            <Settings className="w-4 h-4" /> Configure
          </button>
        </div>
      </div>

      <div className="flex gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-4 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap",
              activeTab === tab ? "bg-violet-50 dark:bg-violet-950/50 text-violet-600 dark:text-violet-400" : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Overview" && <AgentOverview />}
      {activeTab === "Jobs" && <AgentJobs />}
      {activeTab === "Logs" && <AgentLogFeed />}
      {activeTab === "Growth" && <AgentGrowth />}
      {activeTab === "Feeds" && <AgentFeeds />}
      {activeTab === "Settings" && <AgentSettings />}
    </div>
  );
}

function AgentOverview() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <AgentStatsCard title="Active Jobs" value={3} icon={<Activity className="w-5 h-5" />} trend={0} color="violet" />
        <AgentStatsCard title="Queued" value={12} icon={<Clock className="w-5 h-5" />} trend={2} color="blue" />
        <AgentStatsCard title="Published Today" value={28} icon={<Globe className="w-5 h-5" />} trend={15} color="green" />
        <AgentStatsCard title="Success Rate" value={94.2} suffix="%" icon={<CheckCircle className="w-5 h-5" />} trend={1.8} color="emerald" />
        <AgentStatsCard title="Failed Today" value={2} icon={<XCircle className="w-5 h-5" />} trend={-1} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800">
          <h3 className="font-semibold mb-3">Agent Activity (Last 24h)</h3>
          <div className="flex items-end gap-2 h-32">
            {Array.from({ length: 24 }, (_, i) => {
              const height = Math.floor(Math.random() * 80) + 10;
              const isNow = i === 23;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className={cn("w-full rounded-t-md transition-all", isNow ? "bg-violet-500" : "bg-violet-200 dark:bg-violet-900")}
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-[8px] text-zinc-400">{i.toString().padStart(2, "0")}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800">
          <h3 className="font-semibold mb-3">Platform Health</h3>
          <div className="space-y-2">
            {[
              { name: "Facebook", status: "operational", color: "text-emerald-500" },
              { name: "Instagram", status: "operational", color: "text-emerald-500" },
              { name: "Twitter", status: "operational", color: "text-emerald-500" },
              { name: "LinkedIn", status: "degraded", color: "text-amber-500" },
              { name: "TikTok", status: "operational", color: "text-emerald-500" },
              { name: "YouTube", status: "operational", color: "text-emerald-500" },
              { name: "Telegram", status: "operational", color: "text-emerald-500" },
              { name: "Discord", status: "rate_limited", color: "text-amber-500" },
              { name: "Pinterest", status: "operational", color: "text-emerald-500" },
              { name: "Reddit", status: "operational", color: "text-emerald-500" },
            ].map((p) => (
              <div key={p.name} className="flex items-center justify-between py-1.5">
                <span className="text-sm">{p.name}</span>
                <span className={cn("text-xs font-medium flex items-center gap-1.5", p.color)}>
                  <div className={cn("w-1.5 h-1.5 rounded-full", p.color.replace("text-", "bg-"))} />
                  {p.status.replace("_", " ")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AgentLogFeed compact />
    </motion.div>
  );
}

function AgentJobs() {
  const mockJobs = Array.from({ length: 8 }, (_, i) => ({
    id: `job_${i + 1}`,
    platform: ["facebook", "instagram", "twitter", "linkedin", "tiktok", "telegram", "discord", "reddit"][i],
    status: ["completed", "completed", "running", "completed", "queued", "failed", "completed", "queued"][i],
    content: [
      "Excited to announce our new feature launch!",
      "Behind the scenes of our latest photoshoot",
      "Industry insights you need to know",
      "Product update: What's new this month",
      "Quick tip for better engagement",
      "Customer success story",
      "Behind the brand video",
      "Throwback Thursday post",
    ][i],
    createdAt: new Date(Date.now() - i * 3600000).toISOString(),
    retries: i === 5 ? 2 : 0,
  }));

  const statusIcon: Record<string, any> = {
    completed: CheckCircle, running: Loader2, queued: Clock, failed: XCircle,
  };
  const statusColor: Record<string, string> = {
    completed: "text-emerald-500", running: "text-violet-500", queued: "text-zinc-400", failed: "text-red-500",
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <h3 className="font-semibold">Recent Jobs</h3>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all">
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
        </div>
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {mockJobs.map((job) => {
            const Icon = statusIcon[job.status] || Clock;
            return (
              <div key={job.id} className="flex items-center gap-4 p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-all">
                <Icon className={cn("w-5 h-5 flex-shrink-0", statusColor[job.status], job.status === "running" && "animate-spin")} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{job.content}</p>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-[10px] font-medium uppercase text-zinc-400">{job.platform}</span>
                    <span className="text-[10px] text-zinc-400">{new Date(job.createdAt).toLocaleString()}</span>
                    {job.retries > 0 && (
                      <span className="text-[10px] text-amber-500">Retries: {job.retries}</span>
                    )}
                  </div>
                </div>
                <span className={cn(
                  "text-xs font-medium px-2.5 py-1 rounded-full capitalize",
                  job.status === "completed" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400" :
                  job.status === "running" ? "bg-violet-50 text-violet-600 dark:bg-violet-950/20 dark:text-violet-400" :
                  job.status === "failed" ? "bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400" :
                  "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                )}>
                  {job.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

function AgentGrowth() {
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/growth").then((r) => r.json()).then((data) => {
      setReport(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 animate-spin text-violet-500" />
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800 text-center">
          <p className="text-sm text-zinc-500 mb-1">Growth Score</p>
          <p className="text-4xl font-bold text-violet-600">{report?.summary?.overallScore || 0}</p>
          <p className="text-xs text-zinc-400 mt-1">out of 100</p>
        </div>
        <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800 text-center">
          <p className="text-sm text-zinc-500 mb-1">Projected Growth</p>
          <p className="text-4xl font-bold text-emerald-500">{report?.summary?.projectedGrowth || 0}%</p>
          <p className="text-xs text-zinc-400 mt-1">next 30 days</p>
        </div>
        <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800 col-span-2">
          <p className="text-sm text-zinc-500 mb-3">Recommendations</p>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {report?.recommendations?.slice(0, 5).map((rec: any) => (
              <div key={rec.id} className="flex items-center gap-2 text-sm">
                <div className={cn(
                  "w-2 h-2 rounded-full flex-shrink-0",
                  rec.priority === "critical" ? "bg-red-500" : rec.priority === "high" ? "bg-amber-500" : "bg-blue-500"
                )} />
                <span className="truncate">{rec.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function AgentFeeds() {
  const [feeds, setFeeds] = useState<any[]>([]);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800">
        <h3 className="font-semibold mb-4">RSS Content Feeds</h3>
        {feeds.length === 0 ? (
          <div className="text-center py-12 text-zinc-400">
            <Zap className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm font-medium">No feeds configured</p>
            <p className="text-xs mt-1">Add RSS feeds to automatically ingest and repurpose content</p>
          </div>
        ) : (
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {feeds.map((feed) => (
              <div key={feed.id} className="py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{feed.name}</p>
                  <p className="text-xs text-zinc-400">{feed.url}</p>
                </div>
                <span className="text-xs text-zinc-400 capitalize">{feed.category}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function AgentSettings() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 space-y-6">
        <div>
          <h3 className="font-semibold mb-1">Browser Settings</h3>
          <p className="text-sm text-zinc-500 mb-4">Configure how the headless browser agent operates</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800">
              <div>
                <span className="text-sm font-medium">Headless Mode</span>
                <p className="text-xs text-zinc-400">Run browser without visible UI</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-violet-500" />
            </label>
            <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800">
              <div>
                <span className="text-sm font-medium">Auto-Retry Failed Jobs</span>
                <p className="text-xs text-zinc-400">Retry up to 3 times on failure</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-violet-500" />
            </label>
            <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800">
              <div>
                <span className="text-sm font-medium">Auto-Screenshot on Error</span>
                <p className="text-xs text-zinc-400">Capture screenshot when job fails</p>
              </div>
              <input type="checkbox" className="w-4 h-4 rounded text-violet-500" />
            </label>
            <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800">
              <div>
                <span className="text-sm font-medium">Rate Limit Protection</span>
                <p className="text-xs text-zinc-400">Respect platform rate limits</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-violet-500" />
            </label>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-1">Post Intervals</h3>
          <p className="text-sm text-zinc-500 mb-4">Minimum time between posts per platform (seconds)</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {["Facebook", "Instagram", "Twitter", "LinkedIn", "TikTok", "Telegram", "Discord", "Reddit"].map((p) => (
              <div key={p} className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800">
                <p className="text-xs text-zinc-400 mb-1">{p}</p>
                <input type="number" defaultValue={60} className="w-full bg-white dark:bg-zinc-900 rounded-lg px-2 py-1 text-sm border border-zinc-200 dark:border-zinc-700" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <button className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-sm font-medium hover:from-violet-600 hover:to-indigo-600 transition-all">
            Save Settings
          </button>
        </div>
      </div>
    </motion.div>
  );
}
