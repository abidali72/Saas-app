import PublicHeader from "@/components/PublicHeader";
import Link from "next/link";
import { ArrowRight, Sparkles, Calendar, BarChart3, Video, ShieldCheck, Users, Globe } from "lucide-react";

const features = [
  { title: "Publish Everywhere", description: "One dashboard to create, schedule, and publish across Facebook, Instagram, LinkedIn, X, TikTok, and more.", icon: Globe },
  { title: "AI Caption & Hashtag", description: "Generate optimized captions and hashtag suggestions that boost engagement and save time.", icon: Sparkles },
  { title: "Smart Scheduling", description: "Schedule posts with calendar drag-and-drop and auto-optimized publishing windows.", icon: Calendar },
  { title: "Unified Analytics", description: "Track reach, likes, comments, shares, and follower growth across every platform.", icon: BarChart3 },
  { title: "Team Collaboration", description: "Invite teammates, set roles, and review activity logs from one secure workspace.", icon: Users },
  { title: "Enterprise Security", description: "Protect your brand with strong authentication, role-based access, and audit-ready controls.", icon: ShieldCheck },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      <PublicHeader currentPath="/features" />
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.9fr] items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-600 dark:text-violet-400">All-in-one automation</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">All the social media management features your team needs.</h1>
            <p className="max-w-2xl text-zinc-600 dark:text-zinc-300 leading-8">SocialSync brings content creation, scheduling, publishing, analytics, and team collaboration into a single premium SaaS experience built for modern brands.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 hover:bg-violet-700 transition">Start Free Trial <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/pricing" className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-700 hover:border-violet-500 hover:text-violet-700 transition dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-200">View Pricing</Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-semibold mb-2">{feature.title}</h2>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-7">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <section className="mt-20 grid gap-10 lg:grid-cols-3">
          <Link href="/create" className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-xl font-semibold mb-3">Create & collaborate</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-7">Build posts with rich media, preview multi-platform layouts, assign drafts to collaborators, and publish with confidence from one creative hub.</p>
          </Link>
          <Link href="/calendar" className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-xl font-semibold mb-3">Calendar & workflow</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-7">Use weekly and monthly views, drag-and-drop scheduling, and bulk actions to keep every campaign on time and every deadline visible.</p>
          </Link>
          <Link href="/analytics" className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-xl font-semibold mb-3">Analytics & insights</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-7">Track impressions, engagement, follower growth, and platform performance with clean charts and AI-powered recommendations.</p>
          </Link>
        </section>
      </main>
    </div>
  );
}
