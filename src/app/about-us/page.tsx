import PublicHeader from "@/components/PublicHeader";
import { Globe, Heart, Users, Sparkles } from "lucide-react";

const pillars = [
  { title: "Build with purpose", description: "We help teams tell consistent stories across every channel with clarity and confidence.", icon: Globe },
  { title: "Designed for teams", description: "From growing agencies to enterprise brands, our workflows keep content aligned and approvals smooth.", icon: Users },
  { title: "AI meets human creativity", description: "Powerful automation supports your workflow without sacrificing authenticity.", icon: Sparkles },
  { title: "Customer-first support", description: "Every customer gets proactive onboarding, robust resources, and fast response times.", icon: Heart },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      <PublicHeader currentPath="/about-us" />
      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-violet-600 dark:text-violet-400">About Us</p>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">A social media platform built to scale modern teams.</h1>
            <p className="mt-6 text-zinc-600 dark:text-zinc-300 leading-8">SocialSync was founded to eliminate the chaos of managing multiple channels. We combine smart automation, premium design, and enterprise-grade collaboration for teams who need speed without compromise.</p>
          </div>
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="grid gap-6">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="flex items-start gap-4">
                    <div className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-violet-500/10 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold">{pillar.title}</h2>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400 leading-7">{pillar.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <section className="mt-20 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-10 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-2xl font-bold mb-4">Our mission</h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-8">We believe social media should be manageable, powerful, and delightful. SocialSync empowers marketers to publish smarter, collaborate faster, and grow audiences with confidence.</p>
          </div>
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-10 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-2xl font-bold mb-4">Our promise</h2>
            <p className="text-zinc-600 dark:text-zinc-400 leading-8">Every update is built around user feedback, security, and speed. We ship modern workflows and analytics that help teams scale without sacrificing brand quality.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
