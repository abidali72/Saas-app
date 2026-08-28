import Link from "next/link";
import {
  Zap,
  Check,
  ArrowRight,
  Sparkles,
  BarChart3,
  Upload,
  Share2,
  Clock,
  TrendingUp,
  Star,
  Shield,
  HeadphonesIcon,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const stats = [
  { label: "Platforms Supported", value: "20+" },
  { label: "Avg. Time Saved", value: "85%" },
  { label: "Posts Scheduled", value: "10K+" },
  { label: "Active Users", value: "5K+" },
];

const features = [
  {
    icon: Upload,
    title: "Upload Once",
    description: "Drag-and-drop your content into one place. No more juggling tabs across every social network.",
    gradient: "from-violet-500 to-indigo-500",
    bgLight: "bg-violet-100",
    textLight: "text-violet-600",
  },
  {
    icon: Share2,
    title: "Publish Everywhere",
    description: "Distribute to Facebook, Instagram, X, LinkedIn, TikTok, YouTube, and 14 more — all at once.",
    gradient: "from-blue-500 to-cyan-500",
    bgLight: "bg-blue-100",
    textLight: "text-blue-600",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Writing",
    description: "Generate captions, hashtags, and platform-optimized content with one click.",
    gradient: "from-amber-500 to-orange-500",
    bgLight: "bg-amber-100",
    textLight: "text-amber-600",
  },
  {
    icon: Clock,
    title: "Smart Scheduling",
    description: "Schedule at peak engagement times. Drag-and-drop calendar with best-time suggestions.",
    gradient: "from-emerald-500 to-teal-500",
    bgLight: "bg-emerald-100",
    textLight: "text-emerald-600",
  },
  {
    icon: BarChart3,
    title: "Unified Analytics",
    description: "Track likes, shares, comments, and reach across every platform in one dashboard.",
    gradient: "from-pink-500 to-rose-500",
    bgLight: "bg-pink-100",
    textLight: "text-pink-600",
  },
  {
    icon: TrendingUp,
    title: "Growth Insights",
    description: "AI-powered recommendations to boost engagement and grow your audience smarter.",
    gradient: "from-indigo-500 to-purple-500",
    bgLight: "bg-indigo-100",
    textLight: "text-indigo-600",
  },
];

const platforms = [
  { name: "Facebook", color: "bg-blue-600" },
  { name: "Instagram", color: "bg-pink-500" },
  { name: "X", color: "bg-black dark:bg-white" },
  { name: "LinkedIn", color: "bg-blue-700" },
  { name: "TikTok", color: "bg-black dark:bg-white" },
  { name: "YouTube", color: "bg-red-600" },
  { name: "Pinterest", color: "bg-red-700" },
  { name: "Snapchat", color: "bg-yellow-400" },
  { name: "Threads", color: "bg-black dark:bg-white" },
];

const testimonials = [
  { name: "Sarah Chen", role: "Social Media Manager", company: "TechCorp", text: "SocialSync cut our posting time by 70%. The AI captions alone are worth it." },
  { name: "Marcus Johnson", role: "Content Creator", company: "Travel Stories", text: "I manage 8 platforms daily. SocialSync makes it feel like 1. Absolute game-changer." },
  { name: "Emily Rodriguez", role: "Marketing Director", company: "GrowthLab", text: "The analytics across all platforms in one view is exactly what we needed." },
];

const pricingPlans = [
  { name: "Starter", price: "$19", period: "/month", description: "Perfect for individuals and small creators.", features: ["3 social accounts", "Basic analytics", "Schedule up to 30 posts", "AI caption generator"], popular: false },
  { name: "Professional", price: "$49", period: "/month", description: "For growing teams and businesses.", features: ["10 social accounts", "Advanced analytics", "Unlimited scheduling", "AI caption + hashtags", "Team collaboration", "Priority support"], popular: true },
  { name: "Enterprise", price: "$99", period: "/month", description: "For large organizations and agencies.", features: ["Unlimited accounts", "Custom analytics", "White-label reports", "API access", "Dedicated account manager", "24/7 phone support"], popular: false },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300 flex flex-col relative overflow-hidden">
      <div className="absolute top-[-15%] left-[-5%] w-[50%] aspect-square rounded-full bg-violet-400/10 dark:bg-violet-600/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-5%] w-[50%] aspect-square rounded-full bg-indigo-400/10 dark:bg-indigo-600/5 blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[60%] aspect-square rounded-full bg-amber-400/5 dark:bg-amber-600/3 blur-[200px] pointer-events-none" />

      <header className="sticky top-0 z-50 w-full border-b border-zinc-200/50 dark:border-zinc-800/50 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400 bg-clip-text text-transparent">
              SocialSync
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/features" className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Features</Link>
            <Link href="/pricing" className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Pricing</Link>
            <Link href="/about-us" className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">About</Link>
            <Link href="/blog" className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Blog</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors px-4 py-2"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className="text-sm font-semibold px-5 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl hover:from-violet-700 hover:to-indigo-700 transition-all shadow-md shadow-violet-500/10 hover:shadow-violet-500/25 active:scale-95"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-6 pt-20 pb-16 md:pt-28 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <div
                className="animate-fade-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-50 dark:bg-violet-950/40 border border-violet-200 dark:border-violet-800 text-xs font-medium text-violet-600 dark:text-violet-400 mb-6"
                style={{ animationDelay: "100ms" }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                AI-Powered Social Media Automation
              </div>

              <h1 className="animate-fade-up text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight mb-6" style={{ animationDelay: "150ms" }}>
                One Upload.{" "}
                <span className="bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400 bg-clip-text text-transparent">
                  Every Platform.
                </span>
              </h1>

              <p className="animate-fade-up text-lg sm:text-xl text-zinc-500 dark:text-zinc-400 mb-8 max-w-lg leading-relaxed" style={{ animationDelay: "200ms" }}>
                Upload your content once and publish across all your social channels with AI-powered optimization, smart scheduling, and unified analytics — all from one dashboard.
              </p>

              <div className="animate-fade-up flex flex-wrap gap-3 mb-10" style={{ animationDelay: "250ms" }}>
                <Link
                  href="/dashboard"
                  className="px-6 py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-violet-700 hover:to-indigo-700 transition-all shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 flex items-center gap-2 group active:scale-95"
                >
                  Start Free Trial <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/dashboard"
                  className="px-6 py-3.5 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 font-semibold rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 transition-all active:scale-95"
                >
                  Sign In
                </Link>
              </div>

              <div className="animate-fade-up flex flex-wrap gap-2" style={{ animationDelay: "300ms" }}>
                {platforms.map((p) => (
                  <div
                    key={p.name}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-600 dark:text-zinc-400"
                  >
                    <div className={`w-2 h-2 rounded-full ${p.color}`} />
                    {p.name}
                  </div>
                ))}
                <div className="flex items-center px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-medium text-zinc-500">
                  +11 more
                </div>
              </div>
            </div>

            <div
              className="animate-zoom-in hidden lg:flex items-center justify-center"
            >
              <div className="relative w-full max-w-lg">
                <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-100 dark:border-zinc-800">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    <div className="ml-4 text-[10px] text-zinc-400 font-mono">dashboard</div>
                  </div>
                  <div className="p-5 space-y-4">
                    <div className="flex gap-3">
                      <div className="flex-1 h-20 rounded-xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-violet-200/50 dark:border-violet-800/50 p-3 flex flex-col justify-between">
                        <span className="text-[10px] text-violet-600 dark:text-violet-400 font-medium">Total Posts</span>
                        <span className="text-2xl font-bold text-violet-700 dark:text-violet-300">128</span>
                      </div>
                      <div className="flex-1 h-20 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-200/50 dark:border-blue-800/50 p-3 flex flex-col justify-between">
                        <span className="text-[10px] text-blue-600 dark:text-blue-400 font-medium">Reach</span>
                        <span className="text-2xl font-bold text-blue-700 dark:text-blue-300">45.2K</span>
                      </div>
                      <div className="flex-1 h-20 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-200/50 dark:border-emerald-800/50 p-3 flex flex-col justify-between">
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Engagement</span>
                        <span className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">19.7%</span>
                      </div>
                    </div>
                    <div className="h-24 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800 p-3 flex items-end gap-2">
                      {[40, 25, 55, 30, 65, 45, 70, 50, 80, 60, 75, 85].map((h, i) => (
                        <div key={i} className="flex-1 bg-gradient-to-t from-violet-500 to-indigo-500 rounded-t-md" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex-1 h-10 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute -inset-4 bg-gradient-to-br from-violet-500/20 to-indigo-500/20 rounded-3xl blur-3xl -z-10" />
              </div>
            </div>
          </div>
        </section>

        <div
          className="animate-fade-in max-w-7xl mx-auto px-6 pb-16"
          style={{ animationDelay: "600ms" }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-200 dark:bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white dark:bg-zinc-900 py-6 px-4 text-center">
                <div className="text-2xl font-bold text-violet-600 dark:text-violet-400">{stat.value}</div>
                <div className="text-xs text-zinc-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Jump straight into the dashboard</h2>
            <p className="text-zinc-500 dark:text-zinc-400 mt-3 max-w-xl mx-auto">Access the exact tools you need to build posts, connect accounts, schedule campaigns, and review performance in one connected workspace.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {[
              { title: "Create Post", href: "/create", description: "Launch your next campaign with rich media and AI caption support.", accent: "from-violet-500 to-indigo-500" },
              { title: "Calendar", href: "/calendar", description: "Plan and publish with drag-and-drop scheduling across every channel.", accent: "from-blue-500 to-cyan-500" },
              { title: "Accounts", href: "/accounts", description: "Connect your social profiles and manage platform access in one place.", accent: "from-emerald-500 to-teal-500" },
              { title: "Analytics", href: "/analytics", description: "Track engagement, reach, and growth with unified analytics reports.", accent: "from-pink-500 to-rose-500" },
              { title: "Settings", href: "/settings", description: "Control your team, security, and account preferences securely.", accent: "from-slate-500 to-zinc-500" },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:hover:shadow-zinc-900/50"
              >
                <div className={`mb-4 h-2.5 w-16 rounded-full bg-gradient-to-r ${item.accent}`} />
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-7">{item.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Everything You Need</h2>
            <p className="text-zinc-500 dark:text-zinc-400 mt-3 max-w-xl mx-auto">A complete toolkit for managing your social media presence from one place.</p>
          </div>

          <Reveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Reveal
                  key={idx}
                  delay={idx * 60}
                  y={16}
                  className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group"
                >
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white shadow-md mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base mb-2">{feature.title}</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{feature.description}</p>
                </Reveal>
              );
            })}
          </Reveal>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Loved by creators</h2>
            <p className="text-zinc-500 dark:text-zinc-400 mt-3 max-w-xl mx-auto">See what our users have to say about SocialSync.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Reveal
                key={i}
                delay={i * 80}
                y={16}
                className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800"
              >
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-zinc-500">{t.role}, {t.company}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Simple, transparent pricing</h2>
            <p className="text-zinc-500 dark:text-zinc-400 mt-3 max-w-xl mx-auto">No hidden fees. No surprises. Start free and upgrade as you grow.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <Reveal
                key={i}
                delay={i * 80}
                y={16}
                className={`relative bg-white dark:bg-zinc-900 p-6 py-8 rounded-2xl border transition-all ${
                  plan.popular
                    ? "border-violet-500 dark:border-violet-400 shadow-lg shadow-violet-500/10 scale-[1.02]"
                    : "border-zinc-200 dark:border-zinc-800"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-semibold rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-lg font-bold mb-1">{plan.name}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-3xl font-extrabold">{plan.price}</span>
                  <span className="text-sm text-zinc-500">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span className="text-zinc-600 dark:text-zinc-400">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboard"
                  className={`block text-center py-2.5 rounded-xl font-semibold text-sm transition-all ${
                    plan.popular
                      ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-700 hover:to-indigo-700 shadow-md shadow-violet-500/20"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                  }`}
                >
                  Get Started
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-24">
          <div className="bg-gradient-to-br from-violet-600 via-indigo-600 to-violet-700 rounded-3xl p-8 sm:p-12 text-white text-center relative overflow-hidden shadow-2xl shadow-violet-500/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-3xl -translate-x-1/4 translate-y-1/4" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Ready to simplify your workflow?</h2>
              <p className="text-white/80 mb-8 max-w-lg mx-auto leading-relaxed">
                Connect your platforms, create your first post, and publish across every network — all in under 5 minutes.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-violet-600 font-bold rounded-xl hover:bg-zinc-50 transition-all shadow-lg shadow-black/10 active:scale-95 group"
                >
                  Get Started Free <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white border border-white/20 font-semibold rounded-xl hover:bg-white/20 transition-all active:scale-95"
                >
                  Talk to Sales
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200/50 dark:border-zinc-800/50 bg-white dark:bg-zinc-950 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-lg flex items-center justify-center">
                  <Zap className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">SocialSync</span>
              </div>
              <p className="text-xs text-zinc-500">AI-powered social media management for modern teams.</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">Product</h4>
              <div className="space-y-2">
                <Link href="/features" className="block text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">Features</Link>
                <Link href="/pricing" className="block text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">Pricing</Link>
                <Link href="/about-us" className="block text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">About</Link>
                <Link href="/blog" className="block text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">Blog</Link>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">Support</h4>
              <div className="space-y-2">
                <Link href="/contact-us" className="block text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">Contact</Link>
                <Link href="/faq" className="block text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">FAQ</Link>
                <Link href="/privacy-policy" className="block text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">Privacy</Link>
                <Link href="/terms-of-service" className="block text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">Terms</Link>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3">Trust</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <Shield className="w-3.5 h-3.5" /> 256-bit SSL
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <HeadphonesIcon className="w-3.5 h-3.5" /> 24/7 Support
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>&copy; {new Date().getFullYear()} SocialSync. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
