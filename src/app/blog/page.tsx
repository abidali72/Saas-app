import PublicHeader from "@/components/PublicHeader";
import Link from "next/link";

const posts = [
  {
    title: "How to schedule high-performing social posts",
    excerpt: "Discover the best posting cadence, caption strategies, and automation tactics that drive reach.",
    category: "Content Strategy",
    date: "June 2026",
  },
  {
    title: "A step-by-step guide to multi-platform publishing",
    excerpt: "Learn how to plan, preview, and publish cross-network campaigns without repetitive work.",
    category: "Workflow",
    date: "June 2026",
  },
  {
    title: "Boost engagement with AI hashtag recommendations",
    excerpt: "Use AI-backed hashtag and caption suggestions to make every post more discoverable.",
    category: "AI Tools",
    date: "May 2026",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      <PublicHeader currentPath="/blog" />
      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-violet-600 dark:text-violet-400">Insights</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">Latest from the SocialSync blog.</h1>
          <p className="mt-4 text-zinc-600 dark:text-zinc-300 leading-8">Actionable ideas, product updates, and social media trends to help your team grow faster.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.title} className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-violet-600 dark:text-violet-400 font-semibold mb-4">{post.category}</div>
              <h2 className="text-2xl font-semibold mb-3">{post.title}</h2>
              <p className="text-zinc-600 dark:text-zinc-400 leading-7 mb-6">{post.excerpt}</p>
              <div className="flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400">
                <span>{post.date}</span>
                <Link href="#" className="font-semibold text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300">Read more</Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
