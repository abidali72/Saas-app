"use client";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Download, Calendar, BarChart3, TrendingUp, Users, Eye } from "lucide-react";
import TopPosts from "@/components/analytics/TopPosts";
import PostHistory from "@/components/analytics/PostHistory";
import AISuggestions from "@/components/analytics/AISuggestions";
import StatsCard from "@/components/dashboard/StatsCard";
import { Skeleton, SkeletonCard } from "@/components/ui/Skeleton";

const EngagementChart = dynamic(() => import("@/components/analytics/EngagementChart"), {
  ssr: false,
  loading: () => (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800">
      <div className="h-72 animate-pulse bg-zinc-100 dark:bg-zinc-800 rounded-xl" />
    </div>
  ),
});

const PlatformBreakdown = dynamic(() => import("@/components/analytics/PlatformBreakdown"), {
  ssr: false,
  loading: () => (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800">
      <div className="h-72 animate-pulse bg-zinc-100 dark:bg-zinc-800 rounded-xl" />
    </div>
  ),
});

const tabs = ["Overview", "Engagement", "Content", "Audience"];

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-10 w-36 rounded-xl" />
        </div>
        <div className="flex gap-2 pb-2">
          {tabs.map((t) => (
            <Skeleton key={t} className="h-8 w-24 rounded-lg" />
          ))}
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SkeletonCard />
          <SkeletonCard />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2"><SkeletonCard /></div>
          <SkeletonCard />
        </div>
        <SkeletonCard />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Track your content performance across platforms</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all active:scale-95">
            <Calendar className="w-4 h-4" /> Last 30 Days
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 text-white text-sm hover:from-violet-600 hover:to-indigo-600 transition-all active:scale-95">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </div>

      <div className="flex gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${activeTab === tab ? "bg-violet-50 dark:bg-violet-950/50 text-violet-600 dark:text-violet-400" : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <StatsCard title="Total Reach" value={45230} icon={<Eye className="w-5 h-5" />} trend={12.5} color="violet" />
        <StatsCard title="Engagement" value={8921} icon={<TrendingUp className="w-5 h-5" />} trend={8.2} color="green" />
        <StatsCard title="Total Posts" value={128} icon={<BarChart3 className="w-5 h-5" />} trend={5} color="blue" />
        <StatsCard title="Active Platforms" value={6} icon={<Users className="w-5 h-5" />} trend={0} color="orange" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EngagementChart />
        <PlatformBreakdown />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TopPosts />
        </div>
        <AISuggestions />
      </div>

      <PostHistory />
    </div>
  );
}
