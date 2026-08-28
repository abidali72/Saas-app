"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Zap, Globe, BarChart3, Calendar, Sparkles, ArrowRight, Check,
  Play, Star, Shield, Cpu, Menu, X, ChevronRight,
  Moon, Sun
} from "lucide-react";

/* ─────────────────────────── Data ─────────────────────────── */

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
];

const FEATURES = [
  {
    icon: Globe,
    title: "20+ Platform Publishing",
    desc: "Distribute across Instagram, X, LinkedIn, TikTok, YouTube, Facebook and 14 more channels simultaneously.",
    gradient: "from-blue-500 to-indigo-600",
    glow: "rgba(99,102,241,0.15)",
  },
  {
    icon: Sparkles,
    title: "AI Caption Engine",
    desc: "Generate platform-optimized captions, hashtag stacks, and tone variations powered by advanced language models.",
    gradient: "from-violet-500 to-indigo-600",
    glow: "rgba(168,85,247,0.15)",
  },
  {
    icon: Calendar,
    title: "Visual Smart Scheduler",
    desc: "Drag-and-drop calendar with best-time-to-post AI recommendations and bulk scheduling tools.",
    gradient: "from-amber-500 to-orange-600",
    glow: "rgba(245,158,11,0.15)",
  },
  {
    icon: BarChart3,
    title: "Unified Analytics",
    desc: "One clean dashboard for all your engagement, reach, and conversion metrics across every network.",
    gradient: "from-emerald-500 to-teal-600",
    glow: "rgba(16,185,129,0.15)",
  },
  {
    icon: Cpu,
    title: "AI Content Repurposer",
    desc: "Transform a blog post into a tweet thread, LinkedIn article, and Instagram carousel — automatically.",
    gradient: "from-indigo-500 to-blue-600",
    glow: "rgba(99,102,241,0.15)",
  },
  {
    icon: Shield,
    title: "Brand Safety Guard",
    desc: "Automated content review flags sensitive language before anything goes live across your channels.",
    gradient: "from-cyan-500 to-sky-600",
    glow: "rgba(6,182,212,0.15)",
  },
];

const STEPS = [
  { step: "01", title: "Connect Your Platforms", desc: "OAuth one-click authentication to all 20+ channels. No API keys needed." },
  { step: "02", title: "Upload or Create Content", desc: "Drop in images, videos, or text. Or let the AI generate starting copy for you." },
  { step: "03", title: "AI Optimize & Schedule", desc: "Tune captions per platform, pick times, and confirm — all in one flow." },
  { step: "04", title: "Track & Iterate", desc: "Analytics surface what works. Repurpose top performers with one click." },
];

const PLANS = [
  {
    name: "Starter", price: 0, desc: "Perfect to get started.",
    features: ["3 connected platforms", "15 posts / month", "Basic AI captions", "7-day analytics"],
    cta: "Get Started Free", highlight: false,
  },
  {
    name: "Pro", price: 29, desc: "For growing creators.",
    features: ["10 connected platforms", "Unlimited posts", "Advanced AI suite", "90-day analytics", "Priority support", "Smart Scheduler"],
    cta: "Start Pro Trial", highlight: true,
  },
  {
    name: "Agency", price: 99, desc: "For teams & agencies.",
    features: ["All 20+ platforms", "Unlimited posts & teams", "White-label reports", "180-day analytics", "Dedicated CSM", "Custom AI training"],
    cta: "Contact Sales", highlight: false,
  },
];

const TESTIMONIALS = [
  { name: "Sofia Reyes", role: "Content Creator · 280K followers", avatar: "SR", rating: 5, text: "Graphify cut my posting workflow from 3 hours down to 20 minutes. The AI captions are eerily good." },
  { name: "Marcus Chen", role: "Head of Social · TechFlow Inc.", avatar: "MC", rating: 5, text: "We manage 8 brand accounts and the unified analytics alone was worth switching. Absolutely class-leading." },
  { name: "Amara Obi", role: "Freelance Social Media Manager", avatar: "AO", rating: 5, text: "The brand safety guard saved me from an embarrassing publish during a PR crisis. Nothing else has that feature." },
  { name: "Jake Williams", role: "YouTuber & Podcaster", avatar: "JW", rating: 5, text: "Repurposing a long-form video into 12 platform-ready posts in 60 seconds changed how I work forever." },
];

const STATS = [
  { label: "Posts Published", value: "142M+" },
  { label: "Platforms Supported", value: "20+" },
  { label: "Active Users", value: "87K+" },
  { label: "Avg. Time Saved", value: "4h/wk" },
];

/* ─────────────────────────── Tiny Components ─────────────────────────── */

function StarRow({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

/* ─────────────────────────── Main Page ─────────────────────────── */

export default function GraphifyPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [activePlan, setActivePlan] = useState("Pro");
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -80]);

  // Apply dark/light mode
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="min-h-screen bg-white dark:bg-[#080B14] text-zinc-900 dark:text-zinc-50 transition-colors duration-300 overflow-x-hidden">

      {/* ── Noise texture overlay ── */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.025]"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")", backgroundRepeat: "repeat", backgroundSize: "128px" }}
      />

      {/* ── Ambient glow blobs ── */}
      <div className="fixed top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-violet-600/10 dark:bg-violet-500/8 blur-[140px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/10 dark:bg-indigo-500/8 blur-[120px] pointer-events-none z-0" />
      <div className="fixed top-[40%] right-[20%] w-[300px] h-[300px] rounded-full bg-blue-600/5 dark:bg-blue-500/5 blur-[100px] pointer-events-none z-0" />

      {/* ═══════════════════ NAV ═══════════════════ */}
      <header className="fixed top-0 inset-x-0 z-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between">
          {/* Glass pill nav wrapper */}
          <div className="absolute inset-0 h-[68px] bg-white/70 dark:bg-[#080B14]/70 backdrop-blur-2xl border-b border-zinc-200/40 dark:border-white/[0.04]" />

          {/* Logo */}
          <div className="relative flex items-center gap-2.5 z-10">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-black tracking-tight bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
              Graphify
            </span>
          </div>

          {/* Desktop nav links */}
          <nav className="relative hidden md:flex items-center gap-8 z-10">
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="relative flex items-center gap-3 z-10">
            <button onClick={() => setDark(!dark)} className="p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors">
              {dark ? <Sun className="w-4 h-4 text-zinc-400" /> : <Moon className="w-4 h-4 text-zinc-500" />}
            </button>
            <Link href="/dashboard" className="hidden sm:block text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
              Sign In
            </Link>
            <Link href="/dashboard" className="text-sm font-bold px-4 py-2 bg-gradient-to-r from-violet-500 to-indigo-600 text-white rounded-xl hover:brightness-110 transition-all shadow-md shadow-violet-500/20 active:scale-95">
              Get Started
            </Link>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5">
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white dark:bg-[#0D1120] border-b border-zinc-200 dark:border-white/5 px-5 py-4 flex flex-col gap-4"
            >
              {NAV_LINKS.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)} className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:text-violet-500 transition-colors">
                  {l.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ═══════════════════ HERO ═══════════════════ */}
      <section ref={heroRef} className="relative pt-36 pb-28 px-5 sm:px-8 flex flex-col items-center text-center z-10">
        <motion.div style={{ y: heroY }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/5 text-violet-500 dark:text-violet-400 text-xs font-bold mb-8"
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Social Media Automation Platform
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6 max-w-4xl mx-auto"
          >
            One Upload.{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
                Every Platform.
              </span>
              <span className="absolute -inset-x-2 -inset-y-1 bg-gradient-to-r from-violet-500/10 to-indigo-500/10 blur-2xl rounded-2xl" />
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-zinc-500 dark:text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Graphify uses AI to publish, schedule, and optimise your content across 20+ social platforms
            in seconds — so you can focus on creating.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-violet-500 to-indigo-600 text-white font-bold rounded-2xl hover:brightness-110 transition-all shadow-xl shadow-violet-500/25 active:scale-95 group"
            >
              Start Free — No Card Needed
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="flex items-center gap-2 px-7 py-3.5 bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 font-bold rounded-2xl border border-zinc-200 dark:border-white/10 hover:bg-zinc-200 dark:hover:bg-white/10 transition-all active:scale-95">
              <Play className="w-4 h-4 text-violet-500" /> Watch Demo (2 min)
            </button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-500 dark:text-zinc-500"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {["BK", "SR", "JL", "AM", "PO"].map((a, i) => (
                  <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 border-2 border-white dark:border-[#080B14] flex items-center justify-center text-[8px] font-bold text-white">
                    {a}
                  </div>
                ))}
              </div>
              <span><strong className="text-zinc-700 dark:text-zinc-300">87,000+</strong> creators trust Graphify</span>
            </div>
            <div className="flex items-center gap-1.5">
              <StarRow />
              <span><strong className="text-zinc-700 dark:text-zinc-300">4.9/5</strong> on G2 & Capterra</span>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Dashboard Preview Mockup ── */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" as const }}
          className="relative mt-16 max-w-5xl w-full mx-auto"
        >
          {/* Glow under mockup */}
          <div className="absolute -inset-4 bg-gradient-to-r from-violet-500/20 to-indigo-500/20 blur-3xl rounded-3xl" />

          {/* Mockup card */}
          <div className="relative rounded-2xl border border-zinc-200/80 dark:border-white/[0.06] bg-white dark:bg-[#0D1120] shadow-2xl overflow-hidden">
            {/* Browser chrome */}
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-zinc-100 dark:border-white/[0.04] bg-zinc-50 dark:bg-white/[0.02]">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <div className="flex-1 mx-4 h-5 rounded-md bg-zinc-200 dark:bg-white/5 flex items-center justify-center text-[9px] text-zinc-400 font-mono">
                app.graphify.io/dashboard
              </div>
            </div>

            {/* Dashboard inner mockup */}
            <div className="flex h-[420px] sm:h-[480px]">
              {/* Sidebar */}
              <div className="hidden sm:flex w-48 flex-shrink-0 flex-col bg-zinc-50 dark:bg-white/[0.02] border-r border-zinc-100 dark:border-white/[0.04] p-3 gap-1">
                {["Dashboard", "Create Post", "Calendar", "Analytics", "Accounts", "Settings"].map((item, i) => (
                  <div key={item} className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[11px] font-semibold transition-all ${i === 0 ? "bg-violet-500/10 text-violet-600 dark:text-violet-400" : "text-zinc-500 dark:text-zinc-500 hover:bg-zinc-100 dark:hover:bg-white/5"}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? "bg-violet-500" : "bg-zinc-300 dark:bg-zinc-700"}`} />
                    {item}
                  </div>
                ))}
              </div>

              {/* Main area */}
              <div className="flex-1 p-5 overflow-hidden flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-zinc-400 mb-0.5">Good morning</p>
                    <p className="text-sm font-bold">Welcome back, Creator 👋</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="px-3 py-1.5 bg-gradient-to-r from-violet-500 to-indigo-600 text-white text-[10px] font-bold rounded-lg shadow-md shadow-violet-500/20 cursor-pointer">
                      + New Post
                    </div>
                  </div>
                </div>

                {/* Stat cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { label: "Total Posts", val: "128", trend: "+12%", color: "from-violet-500 to-purple-600" },
                    { label: "Total Reach", val: "45.2K", trend: "+8%", color: "from-blue-500 to-indigo-600" },
                    { label: "Engagement", val: "19.7%", trend: "-2%", color: "from-emerald-500 to-teal-600" },
                    { label: "Scheduled", val: "15", trend: "+5", color: "from-amber-500 to-orange-600" },
                  ].map((s) => (
                    <div key={s.label} className="bg-zinc-50 dark:bg-white/[0.03] border border-zinc-100 dark:border-white/[0.04] rounded-xl p-3">
                      <p className="text-[9px] text-zinc-400 mb-1">{s.label}</p>
                      <p className="text-sm font-black">{s.val}</p>
                      <p className={`text-[9px] font-semibold mt-0.5 ${s.trend.startsWith("-") ? "text-red-400" : "text-emerald-500"}`}>{s.trend} vs last month</p>
                    </div>
                  ))}
                </div>

                {/* Chart area (minimal mock) */}
                <div className="flex-1 bg-zinc-50 dark:bg-white/[0.02] border border-zinc-100 dark:border-white/[0.04] rounded-xl p-4 overflow-hidden">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-[10px] font-bold">Post Performance — Last 14 days</p>
                    <div className="flex gap-3">
                      {[{ c: "#1877F2", l: "FB" }, { c: "#E4405F", l: "IG" }, { c: "#000", l: "X" }].map((p) => (
                        <div key={p.l} className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.c }} />
                          <span className="text-[8px] text-zinc-400">{p.l}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Fake chart bars */}
                  <div className="flex items-end gap-1 h-24">
                    {[40, 65, 50, 80, 55, 90, 70, 85, 60, 75, 95, 65, 80, 100].map((h, i) => (
                      <div key={i} className="flex-1 flex items-end gap-0.5">
                        <div className="flex-1 rounded-sm bg-blue-500/60" style={{ height: `${h * 0.4}%` }} />
                        <div className="flex-1 rounded-sm bg-indigo-500/60" style={{ height: `${h * 0.6}%` }} />
                        <div className="flex-1 rounded-sm bg-zinc-400/40" style={{ height: `${h * 0.3}%` }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════ STATS BAR ═══════════════════ */}
      <section className="relative z-10 py-14 border-y border-zinc-100 dark:border-white/[0.04] bg-zinc-50/50 dark:bg-white/[0.01]">
        <div className="max-w-5xl mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className=""
            >
              <p className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">{s.value}</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1.5 font-medium">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ FEATURES ═══════════════════ */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-28">
        <div className="text-center mb-16">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-violet-500 text-xs font-bold uppercase tracking-widest mb-3">
            Platform Features
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
            Everything you need to scale social
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-zinc-500 dark:text-zinc-400 text-base max-w-xl mx-auto">
            Built for creators, marketers, and agencies who want serious reach without the manual grind.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="group relative bg-white dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.06] rounded-2xl p-6 overflow-hidden cursor-default"
                style={{ boxShadow: `0 0 40px ${f.glow}` }}
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-5 shadow-md`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-bold mb-2">{f.title}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{f.desc}</p>
                {/* Hover glow line */}
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${f.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════ HOW IT WORKS ═══════════════════ */}
      <section id="how" className="relative z-10 bg-zinc-50/50 dark:bg-white/[0.01] border-y border-zinc-100 dark:border-white/[0.04] py-28 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-violet-500 text-xs font-bold uppercase tracking-widest mb-3">
              How It Works
            </motion.p>
            <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-5xl font-black tracking-tight">
              From idea to everywhere in minutes
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5 p-6 bg-white dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.06] rounded-2xl"
              >
                <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-sm font-black shadow-lg shadow-violet-500/20">
                  {s.step}
                </div>
                <div>
                  <h3 className="font-bold mb-1.5">{s.title}</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ PLATFORM LOGOS ═══════════════════ */}
      <section className="relative z-10 max-w-5xl mx-auto px-5 py-20 text-center">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-xs text-zinc-400 font-bold uppercase tracking-widest mb-8">
          Publish to all your channels at once
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4"
        >
          {[
            { name: "Facebook", color: "#1877F2", bg: "#1877F218" },
            { name: "Instagram", color: "#E4405F", bg: "#E4405F18" },
            { name: "X / Twitter", color: "#000", bg: "#00000018" },
            { name: "LinkedIn", color: "#0A66C2", bg: "#0A66C218" },
            { name: "YouTube", color: "#FF0000", bg: "#FF000018" },
            { name: "TikTok", color: "#010101", bg: "#01010118" },
            { name: "Pinterest", color: "#BD081C", bg: "#BD081C18" },
            { name: "Threads", color: "#101010", bg: "#10101018" },
            { name: "Reddit", color: "#FF4500", bg: "#FF450018" },
            { name: "Snapchat", color: "#FFFC00", bg: "#FFFC0018" },
          ].map((p) => (
            <div key={p.name} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-zinc-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] text-xs font-semibold text-zinc-600 dark:text-zinc-400">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
              {p.name}
            </div>
          ))}
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-dashed border-zinc-200 dark:border-white/[0.06] bg-transparent text-xs font-semibold text-zinc-400">
            + 10 more
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════ PRICING ═══════════════════ */}
      <section id="pricing" className="relative z-10 bg-zinc-50/50 dark:bg-white/[0.01] border-y border-zinc-100 dark:border-white/[0.04] py-28 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-violet-500 text-xs font-bold uppercase tracking-widest mb-3">
              Simple Pricing
            </motion.p>
            <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-5xl font-black tracking-tight mb-4">
              Plans for every scale
            </motion.h2>
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-zinc-500 dark:text-zinc-400 text-sm">
              All plans include a 14-day free trial. No credit card required.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PLANS.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setActivePlan(plan.name)}
                className={`relative flex flex-col p-6 rounded-2xl border cursor-pointer transition-all ${
                  plan.highlight
                    ? "border-violet-500/40 bg-gradient-to-b from-violet-500/5 to-indigo-500/5 dark:from-violet-500/8 dark:to-indigo-500/8 shadow-xl shadow-violet-500/10"
                    : "border-zinc-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02]"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-1 bg-gradient-to-r from-violet-500 to-indigo-600 text-white text-[10px] font-black rounded-full shadow-md shadow-violet-500/30 tracking-wide">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                <p className="font-bold text-sm mb-1">{plan.name}</p>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs mb-4">{plan.desc}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-black">${plan.price}</span>
                  <span className="text-zinc-400 text-sm">/month</span>
                </div>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboard"
                  className={`block text-center text-sm font-bold py-3 rounded-xl transition-all active:scale-95 ${
                    plan.highlight
                      ? "bg-gradient-to-r from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-500/25 hover:brightness-110"
                      : "bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-white/10"
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ TESTIMONIALS ═══════════════════ */}
      <section id="testimonials" className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-28">
        <div className="text-center mb-14">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-violet-500 text-xs font-bold uppercase tracking-widest mb-3">
            Testimonials
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-5xl font-black tracking-tight">
            Creators love Graphify
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.06] rounded-2xl p-6"
            >
              <StarRow count={t.rating} />
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed my-4">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-zinc-100 dark:border-white/[0.04]">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-bold">{t.name}</p>
                  <p className="text-[10px] text-zinc-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ FINAL CTA ═══════════════════ */}
      <section className="relative z-10 max-w-4xl mx-auto px-5 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-violet-600 to-indigo-600 rounded-3xl p-10 sm:p-16 text-white text-center overflow-hidden"
        >
          {/* Background orbs */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-x-1/3 translate-y-1/3" />

          <div className="relative z-10">
            <p className="text-sm font-bold opacity-80 mb-3 uppercase tracking-widest">Get started today</p>
            <h2 className="text-3xl sm:text-5xl font-black leading-tight mb-4">
              Your audience is waiting.<br />Are you ready?
            </h2>
            <p className="opacity-90 text-sm sm:text-base mb-8 max-w-lg mx-auto leading-relaxed">
              Join 87,000+ creators and brands publishing smarter with Graphify. Free forever — upgrade when you're ready to scale.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 px-8 py-4 bg-white text-violet-600 font-black rounded-2xl hover:bg-zinc-50 transition-all shadow-xl shadow-black/20 active:scale-95 group"
              >
                Create Free Account
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/dashboard"
                className="flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-bold rounded-2xl hover:bg-white/20 transition-all border border-white/20 active:scale-95"
              >
                Sign In
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════ FOOTER ═══════════════════ */}
      <footer className="relative z-10 border-t border-zinc-100 dark:border-white/[0.04] bg-zinc-50/50 dark:bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            {/* Brand */}
            <div className="col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                  <Zap className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-lg font-black bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">Graphify</span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-500 leading-relaxed max-w-xs">
                AI-powered social media automation. One upload, every platform, instant results.
              </p>
            </div>

            {/* Link columns */}
            {[
              { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
              { title: "Resources", links: ["Documentation", "Blog", "Community", "Status"] },
              { title: "Company", links: ["About", "Careers", "Press", "Contact"] },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200 mb-4 uppercase tracking-widest">{col.title}</p>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-xs text-zinc-500 dark:text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-zinc-100 dark:border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[10px] text-zinc-400">© {new Date().getFullYear()} Graphify Inc. All rights reserved.</p>
            <div className="flex gap-5">
              {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((l) => (
                <a key={l} href="#" className="text-[10px] text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
